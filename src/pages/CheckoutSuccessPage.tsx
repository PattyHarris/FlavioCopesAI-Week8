import { Link, useSearchParams } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { useEffect, useState } from "react";
import { buildApiUrl } from "../lib/api";
import { formatCurrency } from "../lib/format";

type CheckoutOrderSummary = {
  orderNumber: string;
  email: string;
  status: string;
  currency: string;
  subtotalCents: number;
  shippingCents: number;
  taxCents: number;
  totalCents: number;
  customerName: string | null;
  createdAt: string;
};

export function CheckoutSuccessPage() {
  const { clearCart } = useCart();
  const [searchParams] = useSearchParams();
  const [order, setOrder] = useState<CheckoutOrderSummary | null>(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (searchParams.get("clearCart") === "1") {
      clearCart();
    }
  }, [searchParams, clearCart]);

  useEffect(() => {
    const sessionId = searchParams.get("session_id");
    if (!sessionId) {
      return;
    }

    setLoading(true);

    fetch(buildApiUrl(`/api/checkout/session/${sessionId}`))
      .then(async (response) => {
        if (!response.ok) {
          return null;
        }

        return (await response.json()) as CheckoutOrderSummary;
      })
      .then((data) => setOrder(data))
      .finally(() => setLoading(false));
  }, [searchParams]);

  return (
    <main className="mx-auto max-w-4xl px-4 py-20 text-center sm:px-6 lg:px-8">
      <p className="text-xs uppercase tracking-[0.35em] text-secondary">Checkout</p>
      <h1 className="mt-3 text-5xl font-headline italic text-on-surface">Order received</h1>
      <p className="mt-6 text-lg leading-8 text-on-surface-variant">
        Thank you for your order. We’ll keep the details close at hand while payment confirmation settles into place.
      </p>
      {loading ? (
        <p className="mt-6 text-sm text-on-surface-variant">Gathering your receipt details...</p>
      ) : order ? (
        <div className="mx-auto mt-10 max-w-xl rounded-[2rem] bg-surface-container-low p-8 text-left">
          <p className="text-xs uppercase tracking-[0.25em] text-secondary">{order.orderNumber}</p>
          <h2 className="mt-3 text-2xl font-headline text-on-surface">
            {order.customerName ?? order.email}
          </h2>
          <div className="mt-6 space-y-3 text-sm text-on-surface-variant">
            <div className="flex justify-between gap-4">
              <span>Status</span>
              <span className="font-medium text-on-surface capitalize">{order.status}</span>
            </div>
            <div className="flex justify-between gap-4">
              <span>Subtotal</span>
              <span>{formatCurrency(order.subtotalCents, order.currency)}</span>
            </div>
            <div className="flex justify-between gap-4">
              <span>Shipping</span>
              <span>{formatCurrency(order.shippingCents, order.currency)}</span>
            </div>
            <div className="flex justify-between gap-4">
              <span>Tax</span>
              <span>{formatCurrency(order.taxCents, order.currency)}</span>
            </div>
            <div className="flex justify-between gap-4 text-base font-semibold text-on-surface">
              <span>Total</span>
              <span>{formatCurrency(order.totalCents, order.currency)}</span>
            </div>
          </div>
        </div>
      ) : (
        <p className="mt-6 text-sm text-on-surface-variant">
          Your order is on its way into the account history. If it doesn’t appear right away, give the page a quick refresh.
        </p>
      )}
      <div className="mt-10 flex justify-center gap-4">
        <Link to="/collections/all" className="rounded-full bg-primary px-6 py-4 text-sm font-semibold text-on-primary">
          Continue Shopping
        </Link>
        <Link to="/account" className="rounded-full border border-outline-variant/30 px-6 py-4 text-sm font-semibold text-on-surface">
          View Account
        </Link>
      </div>
    </main>
  );
}
