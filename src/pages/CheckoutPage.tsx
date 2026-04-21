import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { formatCurrency } from "../lib/format";
import type { Product } from "../types/store";

export function CheckoutPage({ products }: { products: Product[] }) {
  const { subtotalCents } = useCart();

  return (
    <main className="mx-auto max-w-5xl px-4 py-16 sm:px-6 lg:px-8">
      <div className="grid gap-10 lg:grid-cols-[1fr_360px]">
        <section className="rounded-[2rem] bg-surface p-8 shadow-[0_18px_50px_rgba(37,26,1,0.05)]">
          <p className="text-xs uppercase tracking-[0.35em] text-secondary">Checkout</p>
          <h1 className="mt-3 text-5xl font-headline italic text-on-surface">Stripe checkout handoff</h1>
          <p className="mt-6 text-lg leading-8 text-on-surface-variant">
            The storefront UI is ready, but this button still needs a server endpoint to create a
            Stripe Checkout Session securely. That server function should read the cart, create the
            Stripe session, then redirect the customer to Stripe.
          </p>
          <div className="mt-8 rounded-[1.5rem] bg-surface-container-low p-6 text-sm leading-7 text-on-surface-variant">
            Next backend task: `POST /api/checkout` with free, express, and overnight shipping,
            automatic tax calculation, success and cancel URLs, plus Stripe webhooks for order
            persistence and Resend confirmation emails.
          </div>
          <div className="mt-8 flex gap-4">
            <button type="button" disabled className="rounded-full bg-primary/60 px-6 py-4 text-sm font-semibold text-on-primary">
              Create Stripe Session
            </button>
            <Link to="/cart" className="rounded-full border border-outline-variant/30 px-6 py-4 text-sm font-semibold text-on-surface">
              Back to cart
            </Link>
          </div>
        </section>
        <aside className="rounded-[2rem] bg-surface-container-low p-6">
          <h2 className="text-2xl font-headline italic text-on-surface">Order summary</h2>
          <p className="mt-4 text-sm text-on-surface-variant">Current subtotal from your live cart.</p>
          <p className="mt-8 text-3xl font-semibold text-primary">{formatCurrency(subtotalCents(products))}</p>
        </aside>
      </div>
    </main>
  );
}
