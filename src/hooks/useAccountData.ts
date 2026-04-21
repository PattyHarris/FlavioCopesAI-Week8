import { useEffect, useState } from "react";
import type { User } from "@supabase/supabase-js";
import { supabase } from "../lib/supabase";
import type { Order, OrderItem, Profile } from "../types/account";

type OrderRow = {
  id: string;
  order_number: string;
  user_id: string | null;
  email: string;
  status: Order["status"];
  currency: string;
  subtotal_cents: number;
  shipping_cents: number;
  tax_cents: number;
  total_cents: number;
  stripe_checkout_session_id: string | null;
  stripe_payment_intent_id: string | null;
  customer_name: string | null;
  shipping_method: string | null;
  shipping_address: Record<string, unknown> | null;
  created_at: string;
  order_items: Array<{
    id: string;
    order_id: string;
    product_id: string | null;
    product_name: string;
    product_slug: string | null;
    unit_price_cents: number;
    quantity: number;
    line_total_cents: number;
  }>;
};

function mapOrderItem(row: OrderRow["order_items"][number]): OrderItem {
  return {
    id: row.id,
    orderId: row.order_id,
    productId: row.product_id,
    productName: row.product_name,
    productSlug: row.product_slug,
    unitPriceCents: row.unit_price_cents,
    quantity: row.quantity,
    lineTotalCents: row.line_total_cents,
  };
}

function mapOrder(row: OrderRow): Order {
  return {
    id: row.id,
    orderNumber: row.order_number,
    userId: row.user_id,
    email: row.email,
    status: row.status,
    currency: row.currency,
    subtotalCents: row.subtotal_cents,
    shippingCents: row.shipping_cents,
    taxCents: row.tax_cents,
    totalCents: row.total_cents,
    stripeCheckoutSessionId: row.stripe_checkout_session_id,
    stripePaymentIntentId: row.stripe_payment_intent_id,
    customerName: row.customer_name,
    shippingMethod: row.shipping_method,
    shippingAddress: row.shipping_address,
    createdAt: row.created_at,
    items: (row.order_items ?? []).map(mapOrderItem),
  };
}

export function useAccountData(user: User | null) {
  const [profile, setProfile] = useState<Profile | null>(null);
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!supabase || !user) {
      setProfile(null);
      setOrders([]);
      setLoading(false);
      return;
    }

    setLoading(true);
    setError(null);

    Promise.all([
      supabase.from("profiles").select("id, email, full_name, is_admin").eq("id", user.id).single(),
      supabase
        .from("orders")
        .select(
          "id, order_number, user_id, email, status, currency, subtotal_cents, shipping_cents, tax_cents, total_cents, stripe_checkout_session_id, stripe_payment_intent_id, customer_name, shipping_method, shipping_address, created_at, order_items (id, order_id, product_id, product_name, product_slug, unit_price_cents, quantity, line_total_cents)",
        )
        .order("created_at", { ascending: false }),
    ]).then(([profileResult, ordersResult]) => {
      if (profileResult.error || ordersResult.error) {
        setError(profileResult.error?.message || ordersResult.error?.message || "Unable to load account data.");
        setLoading(false);
        return;
      }

      setProfile(
        profileResult.data
          ? {
              id: profileResult.data.id,
              email: profileResult.data.email,
              fullName: profileResult.data.full_name,
              isAdmin: profileResult.data.is_admin,
            }
          : null,
      );
      setOrders(((ordersResult.data ?? []) as OrderRow[]).map(mapOrder));
      setLoading(false);
    });
  }, [user]);

  return { profile, orders, loading, error };
}
