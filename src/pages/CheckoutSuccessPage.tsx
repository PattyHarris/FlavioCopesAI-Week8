import { Link, useSearchParams } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { useEffect } from "react";

export function CheckoutSuccessPage() {
  const { clearCart } = useCart();
  const [searchParams] = useSearchParams();

  useEffect(() => {
    if (searchParams.get("clearCart") === "1") {
      clearCart();
    }
  }, [searchParams, clearCart]);

  return (
    <main className="mx-auto max-w-4xl px-4 py-20 text-center sm:px-6 lg:px-8">
      <p className="text-xs uppercase tracking-[0.35em] text-secondary">Checkout</p>
      <h1 className="mt-3 text-5xl font-headline italic text-on-surface">Order received</h1>
      <p className="mt-6 text-lg leading-8 text-on-surface-variant">
        This success page is ready for Stripe redirects. Once the webhook and order tables are in
        place, you can personalize it with real order details and confirmation email status.
      </p>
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
