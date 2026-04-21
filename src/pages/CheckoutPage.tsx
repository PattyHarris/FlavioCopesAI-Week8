import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { formatCurrency } from "../lib/format";
import { buildApiUrl } from "../lib/api";
import { supabase } from "../lib/supabase";
import type { Product } from "../types/store";

export function CheckoutPage({ products }: { products: Product[] }) {
  const { items, subtotalCents } = useCart();
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const lineItems = useMemo(
    () =>
      items
        .map((item) => ({
          item,
          product: products.find((product) => product.id === item.productId) ?? null,
        }))
        .filter((entry) => entry.product),
    [items, products],
  );

  const handleCheckout = async () => {
    if (lineItems.length === 0) {
      setError("Add a piece to your cart before heading to checkout.");
      return;
    }

    setSubmitting(true);
    setError(null);

    try {
      const session = supabase ? await supabase.auth.getSession() : { data: { session: null } };
      const response = await fetch(buildApiUrl("/api/checkout/session"), {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          ...(session.data.session?.access_token
            ? { Authorization: `Bearer ${session.data.session.access_token}` }
            : {}),
        },
        body: JSON.stringify({
          email: session.data.session?.user.email ?? null,
          items: lineItems.map(({ item, product }) => ({
            productId: product!.id,
            quantity: item.quantity,
          })),
        }),
      });

      const data = (await response.json()) as { url?: string; error?: string };
      if (!response.ok || !data.url) {
        throw new Error(data.error ?? "Unable to begin Stripe checkout.");
      }

      window.location.assign(data.url);
    } catch (checkoutError) {
      setError(
        checkoutError instanceof Error
          ? checkoutError.message
          : "Unable to begin Stripe checkout.",
      );
      setSubmitting(false);
    }
  };

  return (
    <main className="mx-auto max-w-5xl px-4 py-16 sm:px-6 lg:px-8">
      <div className="grid gap-10 lg:grid-cols-[1fr_360px]">
        <section className="rounded-[2rem] bg-surface p-8 shadow-[0_18px_50px_rgba(37,26,1,0.05)]">
          <p className="text-xs uppercase tracking-[0.35em] text-secondary">Checkout</p>
          <h1 className="mt-3 text-5xl font-headline italic text-on-surface">Final details</h1>
          <p className="mt-6 text-lg leading-8 text-on-surface-variant">
            Review your order before continuing to Stripe’s secure checkout. Shipping and taxes will be finalized there.
          </p>
          <div className="mt-8 rounded-[1.5rem] bg-surface-container-low p-6 text-sm leading-7 text-on-surface-variant">
            You’ll be redirected to Stripe to complete payment. Once the order is confirmed, it will appear in your account history.
          </div>
          {error ? <p className="mt-6 text-sm text-red-700">{error}</p> : null}
          <div className="mt-8 flex gap-4">
            <button
              type="button"
              onClick={() => void handleCheckout()}
              disabled={submitting || lineItems.length === 0}
              className="rounded-full bg-primary px-6 py-4 text-sm font-semibold text-on-primary disabled:opacity-60"
            >
              {submitting ? "Redirecting..." : "Continue to payment"}
            </button>
            <Link to="/cart" className="rounded-full border border-outline-variant/30 px-6 py-4 text-sm font-semibold text-on-surface">
              Back to cart
            </Link>
          </div>
        </section>
        <aside className="rounded-[2rem] bg-surface-container-low p-6">
          <h2 className="text-2xl font-headline italic text-on-surface">Order summary</h2>
          <p className="mt-4 text-sm text-on-surface-variant">A final look at your current selection.</p>
          <p className="mt-8 text-3xl font-semibold text-primary">{formatCurrency(subtotalCents(products))}</p>
          <div className="mt-8 space-y-4 text-sm text-on-surface-variant">
            {lineItems.map(({ item, product }) => (
              <div key={product!.id} className="flex items-center justify-between gap-4">
                <span>
                  {product!.name} x {item.quantity}
                </span>
                <span>{formatCurrency(product!.priceCents * item.quantity, product!.currency)}</span>
              </div>
            ))}
          </div>
        </aside>
      </div>
    </main>
  );
}
