import crypto from "node:crypto";
import express from "express";
import cors from "cors";
import Stripe from "stripe";
import { Resend } from "resend";
import { createClient } from "@supabase/supabase-js";

const {
  STRIPE_SECRET_KEY,
  STRIPE_WEBHOOK_SECRET,
  STRIPE_CURRENCY = "usd",
  SUPABASE_URL,
  SUPABASE_SERVICE_ROLE_KEY,
  FRONTEND_URL,
  ALLOWED_ORIGINS,
  RESEND_API_KEY,
  RESEND_FROM_EMAIL,
  RESEND_REPLY_TO,
  PORT = "8787",
} = process.env;

const requiredEnv = {
  STRIPE_SECRET_KEY,
  SUPABASE_URL,
  SUPABASE_SERVICE_ROLE_KEY,
  FRONTEND_URL,
};

for (const [key, value] of Object.entries(requiredEnv)) {
  if (!value) {
    throw new Error(`Missing required environment variable: ${key}`);
  }
}

const stripe = new Stripe(STRIPE_SECRET_KEY);
const resend = RESEND_API_KEY ? new Resend(RESEND_API_KEY) : null;
const supabase = createClient(SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY, {
  auth: {
    autoRefreshToken: false,
    persistSession: false,
  },
});

const app = express();

function buildAllowedOrigins() {
  const origins = new Set(["http://localhost:5173", FRONTEND_URL]);
  for (const value of (ALLOWED_ORIGINS ?? "").split(",")) {
    const trimmed = value.trim();
    if (trimmed) {
      origins.add(trimmed);
    }
  }
  return origins;
}

const allowedOrigins = buildAllowedOrigins();

app.use(
  cors({
    origin(origin, callback) {
      if (!origin || allowedOrigins.has(origin)) {
        callback(null, true);
        return;
      }

      callback(new Error("Origin not allowed by CORS"));
    },
  }),
);

app.get("/health", (_request, response) => {
  response.json({ ok: true });
});

app.post(
  "/api/stripe/webhook",
  express.raw({ type: "application/json" }),
  async (request, response) => {
    if (!STRIPE_WEBHOOK_SECRET) {
      response.status(500).json({ error: "Missing STRIPE_WEBHOOK_SECRET." });
      return;
    }

    const signature = request.headers["stripe-signature"];
    if (!signature) {
      response.status(400).json({ error: "Missing Stripe signature." });
      return;
    }

    let event;
    try {
      event = stripe.webhooks.constructEvent(
        request.body,
        signature,
        STRIPE_WEBHOOK_SECRET,
      );
    } catch (error) {
      response.status(400).json({
        error: error instanceof Error ? error.message : "Invalid webhook signature.",
      });
      return;
    }

    try {
      if (event.type === "checkout.session.completed") {
        await finalizeOrder(event.data.object);
      }

      response.json({ received: true });
    } catch (error) {
      console.error("Stripe webhook handling failed", error);
      response.status(500).json({
        error: error instanceof Error ? error.message : "Webhook processing failed.",
      });
    }
  },
);

app.use(express.json());

app.post("/api/checkout/session", async (request, response) => {
  try {
    const body = parseCheckoutRequest(request.body);
    const authenticatedUser = await getAuthenticatedUser(request);
    const cartProducts = await fetchCartProducts(body.items);
    const frontendUrl = resolveFrontendUrl(request);

    if (cartProducts.length === 0) {
      response.status(400).json({ error: "Your cart is empty." });
      return;
    }

    const subtotalCents = cartProducts.reduce(
      (sum, entry) => sum + entry.product.price_cents * entry.quantity,
      0,
    );
    const orderNumber = createOrderNumber();
    const email = authenticatedUser?.email ?? body.email ?? "guest@example.com";

    const session = await stripe.checkout.sessions.create({
      mode: "payment",
      success_url: `${frontendUrl}/checkout/success?session_id={CHECKOUT_SESSION_ID}&clearCart=1`,
      cancel_url: `${frontendUrl}/checkout`,
      billing_address_collection: "required",
      shipping_address_collection: {
        allowed_countries: ["US"],
      },
      allow_promotion_codes: true,
      phone_number_collection: {
        enabled: true,
      },
      customer_email: email === "guest@example.com" ? undefined : email,
      client_reference_id: authenticatedUser?.id ?? orderNumber,
      metadata: {
        order_number: orderNumber,
        user_id: authenticatedUser?.id ?? "",
      },
      line_items: cartProducts.map(({ product, quantity, imageUrl }) => ({
        quantity,
        price_data: {
          currency: product.currency.toLowerCase(),
          unit_amount: product.price_cents,
          product_data: {
            name: product.name,
            description: product.short_description ?? undefined,
            images: imageUrl ? [imageUrl] : undefined,
            metadata: {
              product_id: product.id,
              product_slug: product.slug,
            },
          },
        },
      })),
    });

    await insertPendingOrder({
      orderNumber,
      sessionId: session.id,
      userId: authenticatedUser?.id ?? null,
      email,
      subtotalCents,
      currency: cartProducts[0]?.product.currency?.toUpperCase() ?? STRIPE_CURRENCY.toUpperCase(),
      items: cartProducts.map(({ product, quantity }) => ({
        productId: product.id,
        productName: product.name,
        productSlug: product.slug,
        unitPriceCents: product.price_cents,
        quantity,
        lineTotalCents: product.price_cents * quantity,
      })),
    });

    response.json({ url: session.url });
  } catch (error) {
    console.error("Checkout session creation failed", error);
    response.status(400).json({
      error: error instanceof Error ? error.message : "Unable to start checkout.",
    });
  }
});

app.get("/api/checkout/session/:sessionId", async (request, response) => {
  const { sessionId } = request.params;

  const { data, error } = await supabase
    .from("orders")
    .select(
      "id, order_number, email, status, currency, subtotal_cents, shipping_cents, tax_cents, total_cents, customer_name, created_at",
    )
    .eq("stripe_checkout_session_id", sessionId)
    .maybeSingle();

  if (error) {
    response.status(500).json({ error: error.message });
    return;
  }

  if (!data) {
    response.status(404).json({ error: "Order not found yet." });
    return;
  }

  response.json({
    orderNumber: data.order_number,
    email: data.email,
    status: data.status,
    currency: data.currency,
    subtotalCents: data.subtotal_cents,
    shippingCents: data.shipping_cents,
    taxCents: data.tax_cents,
    totalCents: data.total_cents,
    customerName: data.customer_name,
    createdAt: data.created_at,
  });
});

app.listen(Number(PORT), () => {
  console.log(`Stripe server listening on port ${PORT}`);
});

function parseCheckoutRequest(body) {
  const items = Array.isArray(body?.items) ? body.items : [];
  const normalizedItems = items
    .map((item) => ({
      productId:
        typeof item?.productId === "string" ? item.productId : "",
      quantity:
        typeof item?.quantity === "number" && Number.isFinite(item.quantity)
          ? Math.max(1, Math.floor(item.quantity))
          : 1,
    }))
    .filter((item) => item.productId);

  if (normalizedItems.length === 0) {
    throw new Error("Add at least one item before checking out.");
  }

  return {
    email: typeof body?.email === "string" ? body.email : null,
    items: normalizedItems,
  };
}

async function getAuthenticatedUser(request) {
  const authorization = request.headers.authorization;
  if (!authorization?.startsWith("Bearer ")) {
    return null;
  }

  const token = authorization.slice("Bearer ".length);
  const { data, error } = await supabase.auth.getUser(token);
  if (error) {
    throw new Error("Unable to verify the signed-in customer.");
  }

  return data.user ?? null;
}

async function fetchCartProducts(items) {
  const productIds = items.map((item) => item.productId);
  const [productsResult, imagesResult] = await Promise.all([
    supabase
      .from("products")
      .select("id, slug, name, short_description, price_cents, currency, inventory_count, status")
      .in("id", productIds),
    supabase
      .from("product_images")
      .select("product_id, public_url, is_primary, position")
      .in("product_id", productIds)
      .order("is_primary", { ascending: false })
      .order("position", { ascending: true }),
  ]);

  if (productsResult.error) {
    throw new Error(productsResult.error.message);
  }

  if (imagesResult.error) {
    throw new Error(imagesResult.error.message);
  }

  const imagesByProductId = new Map();
  for (const row of imagesResult.data ?? []) {
    if (!imagesByProductId.has(row.product_id)) {
      imagesByProductId.set(row.product_id, row.public_url ?? null);
    }
  }

  const productsById = new Map((productsResult.data ?? []).map((row) => [row.id, row]));

  return items.map((item) => {
    const product = productsById.get(item.productId);
    if (!product) {
      throw new Error("One of the selected products is no longer available.");
    }

    if (product.status !== "active") {
      throw new Error(`${product.name} is not currently available.`);
    }

    if (product.inventory_count < item.quantity) {
      throw new Error(`Only ${product.inventory_count} of ${product.name} remain in stock.`);
    }

    return {
      product,
      quantity: item.quantity,
      imageUrl: imagesByProductId.get(item.productId) ?? null,
    };
  });
}

function createOrderNumber() {
  const stamp = new Date().toISOString().slice(0, 10).replace(/-/g, "");
  const suffix = crypto.randomBytes(2).toString("hex").toUpperCase();
  return `FAGT-${stamp}-${suffix}`;
}

function resolveFrontendUrl(request) {
  const origin = request.headers.origin;
  if (typeof origin === "string" && allowedOrigins.has(origin)) {
    return origin;
  }

  return FRONTEND_URL;
}

async function insertPendingOrder({
  orderNumber,
  sessionId,
  userId,
  email,
  subtotalCents,
  currency,
  items,
}) {
  const { data: order, error: orderError } = await supabase
    .from("orders")
    .insert({
      order_number: orderNumber,
      user_id: userId,
      email,
      status: "pending",
      currency,
      subtotal_cents: subtotalCents,
      shipping_cents: 0,
      tax_cents: 0,
      total_cents: subtotalCents,
      stripe_checkout_session_id: sessionId,
    })
    .select("id")
    .single();

  if (orderError || !order) {
    throw new Error(orderError?.message ?? "Unable to save pending order.");
  }

  const { error: itemsError } = await supabase.from("order_items").insert(
    items.map((item) => ({
      order_id: order.id,
      product_id: item.productId,
      product_name: item.productName,
      product_slug: item.productSlug,
      unit_price_cents: item.unitPriceCents,
      quantity: item.quantity,
      line_total_cents: item.lineTotalCents,
    })),
  );

  if (itemsError) {
    throw new Error(itemsError.message);
  }
}

async function finalizeOrder(session) {
  const shippingCents = session.total_details?.amount_shipping ?? 0;
  const taxCents = session.total_details?.amount_tax ?? 0;
  const subtotalCents = session.amount_subtotal ?? 0;
  const totalCents = session.amount_total ?? subtotalCents + shippingCents + taxCents;
  const customerEmail =
    session.customer_details?.email ?? session.customer_email ?? "guest@example.com";

  const { data: order, error } = await supabase
    .from("orders")
    .update({
      email: customerEmail,
      status: "paid",
      subtotal_cents: subtotalCents,
      shipping_cents: shippingCents,
      tax_cents: taxCents,
      total_cents: totalCents,
      stripe_payment_intent_id:
        typeof session.payment_intent === "string" ? session.payment_intent : null,
      customer_name: session.customer_details?.name ?? null,
      shipping_method: session.shipping_cost?.shipping_rate ?? null,
      shipping_address: session.shipping_details?.address ?? null,
    })
    .select(
      "id, order_number, email, status, currency, subtotal_cents, shipping_cents, tax_cents, total_cents, customer_name, confirmation_email_sent_at, confirmation_email_id, created_at",
    )
    .eq("stripe_checkout_session_id", session.id);

  if (error || !order || order.length === 0) {
    throw new Error(error?.message ?? "Unable to find the completed order.");
  }

  const savedOrder = order[0];

  if (!savedOrder.confirmation_email_sent_at) {
    await sendOrderConfirmationEmail(savedOrder);
  }
}

async function sendOrderConfirmationEmail(order) {
  if (!resend || !RESEND_FROM_EMAIL) {
    return;
  }

  const { data: items, error: itemsError } = await supabase
    .from("order_items")
    .select("product_name, quantity, line_total_cents")
    .eq("order_id", order.id)
    .order("created_at", { ascending: true });

  if (itemsError) {
    throw new Error(itemsError.message);
  }

  const html = renderOrderConfirmationEmail(order, items ?? []);
  const text = renderOrderConfirmationText(order, items ?? []);

  const { data, error } = await resend.emails.send({
    from: RESEND_FROM_EMAIL,
    to: order.email,
    subject: `Your order ${order.order_number} is confirmed`,
    html,
    text,
    ...(RESEND_REPLY_TO ? { replyTo: RESEND_REPLY_TO } : {}),
    headers: {
      "Idempotency-Key": `order-confirmation-${order.id}`,
    },
  });

  if (error) {
    throw new Error(error.message);
  }

  const { error: updateError } = await supabase
    .from("orders")
    .update({
      confirmation_email_sent_at: new Date().toISOString(),
      confirmation_email_id: data?.id ?? null,
    })
    .eq("id", order.id);

  if (updateError) {
    throw new Error(updateError.message);
  }
}

function renderOrderConfirmationEmail(order, items) {
  const itemRows = items
    .map(
      (item) => `
        <tr>
          <td style="padding: 12px 0; color: #3c3c3b;">${escapeHtml(item.product_name)} x ${item.quantity}</td>
          <td style="padding: 12px 0; text-align: right; color: #3c3c3b;">${formatCurrency(item.line_total_cents, order.currency)}</td>
        </tr>
      `,
    )
    .join("");

  return `
    <table width="100%" border="0" cellspacing="0" cellpadding="0" style="background:#f6f2ea; padding: 32px 0;">
      <tr>
        <td align="center">
          <table width="620" border="0" cellspacing="0" cellpadding="0" style="background:#ffffff; border:1px solid #e8e2d6; border-radius:16px; overflow:hidden;">
            <tr>
              <td height="8" style="background:#556b2f;"></td>
            </tr>
            <tr>
              <td style="padding: 44px 40px; color:#3c3c3b;">
                <p style="margin:0; font-size:12px; letter-spacing:0.28em; text-transform:uppercase; color:#8b7a58;">For a Good Time</p>
                <h1 style="margin:18px 0 14px; font-size:30px; font-weight:500; color:#556b2f;">Your order is confirmed.</h1>
                <p style="margin:0 0 28px; font-size:16px; line-height:1.6; color:#6b665d;">
                  Thank you for choosing a piece from our collection. We’ve received your order and will keep you posted as it moves into packing and shipment.
                </p>
                <div style="padding:20px 24px; background:#f4f1ea; border-radius:12px; margin-bottom:28px;">
                  <p style="margin:0 0 8px; font-size:12px; letter-spacing:0.18em; text-transform:uppercase; color:#8b7a58;">Order number</p>
                  <p style="margin:0; font-size:24px; font-weight:600; color:#3c3c3b;">${escapeHtml(order.order_number)}</p>
                </div>
                <table width="100%" border="0" cellspacing="0" cellpadding="0" style="border-collapse:collapse;">
                  ${itemRows}
                </table>
                <table width="100%" border="0" cellspacing="0" cellpadding="0" style="margin-top:24px; border-top:1px solid #e8e2d6; padding-top:18px;">
                  <tr>
                    <td style="padding:6px 0; color:#6b665d;">Subtotal</td>
                    <td style="padding:6px 0; text-align:right; color:#3c3c3b;">${formatCurrency(order.subtotal_cents, order.currency)}</td>
                  </tr>
                  <tr>
                    <td style="padding:6px 0; color:#6b665d;">Shipping</td>
                    <td style="padding:6px 0; text-align:right; color:#3c3c3b;">${formatCurrency(order.shipping_cents, order.currency)}</td>
                  </tr>
                  <tr>
                    <td style="padding:6px 0; color:#6b665d;">Tax</td>
                    <td style="padding:6px 0; text-align:right; color:#3c3c3b;">${formatCurrency(order.tax_cents, order.currency)}</td>
                  </tr>
                  <tr>
                    <td style="padding:10px 0 0; font-weight:600; color:#3c3c3b;">Total</td>
                    <td style="padding:10px 0 0; text-align:right; font-weight:600; color:#3c3c3b;">${formatCurrency(order.total_cents, order.currency)}</td>
                  </tr>
                </table>
                <p style="margin:28px 0 0; font-size:14px; line-height:1.6; color:#8b7a58;">
                  You can revisit your account at any time to review your order history.
                </p>
              </td>
            </tr>
          </table>
        </td>
      </tr>
    </table>
  `;
}

function renderOrderConfirmationText(order, items) {
  const lines = [
    "Your order is confirmed.",
    "",
    `Order number: ${order.order_number}`,
    "",
    ...items.map(
      (item) =>
        `${item.product_name} x ${item.quantity} - ${formatCurrency(item.line_total_cents, order.currency)}`,
    ),
    "",
    `Subtotal: ${formatCurrency(order.subtotal_cents, order.currency)}`,
    `Shipping: ${formatCurrency(order.shipping_cents, order.currency)}`,
    `Tax: ${formatCurrency(order.tax_cents, order.currency)}`,
    `Total: ${formatCurrency(order.total_cents, order.currency)}`,
  ];

  return lines.join("\n");
}

function formatCurrency(amountInCents, currency = "USD") {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency,
  }).format(amountInCents / 100);
}

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}
