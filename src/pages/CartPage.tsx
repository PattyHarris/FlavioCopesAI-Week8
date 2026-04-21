import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { formatCurrency } from "../lib/format";
import type { Product } from "../types/store";

export function CartPage({ products }: { products: Product[] }) {
  const { items, addItem, decrementItem, removeItem, subtotalCents } = useCart();
  const entries = items
    .map((item) => ({ item, product: products.find((product) => product.id === item.productId) }))
    .filter((entry) => entry.product);

  return (
    <main className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <div className="mb-10 max-w-2xl">
        <p className="text-xs uppercase tracking-[0.35em] text-secondary">Cart</p>
        <h1 className="mt-3 text-5xl font-headline italic text-on-surface">Complete your order</h1>
      </div>
      <div className="grid gap-10 lg:grid-cols-[1fr_360px]">
        <section className="space-y-5">
          {entries.length === 0 ? (
            <div className="rounded-[2rem] bg-surface-container-low p-8">
              <p className="text-on-surface-variant">Your cart is empty.</p>
              <Link to="/collections/all" className="mt-6 inline-flex rounded-full bg-primary px-5 py-3 text-sm font-semibold text-on-primary">
                Browse products
              </Link>
            </div>
          ) : (
            entries.map(({ item, product }) => {
              const resolvedProduct = product!;
              const image = resolvedProduct.images.find((entry) => entry.isPrimary) ?? resolvedProduct.images[0];
              return (
                <article key={resolvedProduct.id} className="grid gap-5 rounded-[2rem] bg-surface p-5 shadow-[0_18px_50px_rgba(37,26,1,0.05)] sm:grid-cols-[150px_1fr]">
                  <div className="overflow-hidden rounded-[1.5rem] bg-surface-container-low">
                    {image ? (
                      <img src={image.publicUrl ?? ""} alt={image.altText ?? resolvedProduct.name} className="h-full w-full object-cover" />
                    ) : null}
                  </div>
                  <div className="space-y-4">
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <h2 className="text-2xl font-headline text-on-surface">{resolvedProduct.name}</h2>
                        <p className="mt-1 text-sm text-on-surface-variant">{resolvedProduct.shortDescription}</p>
                      </div>
                      <button type="button" className="text-sm text-secondary hover:text-on-surface" onClick={() => removeItem(resolvedProduct.id)}>
                        Remove
                      </button>
                    </div>
                    <div className="flex items-center justify-between">
                      <div className="inline-flex items-center gap-4 rounded-full border border-outline-variant/30 px-4 py-2">
                        <button type="button" onClick={() => decrementItem(resolvedProduct.id)}>-</button>
                        <span>{item.quantity}</span>
                        <button type="button" onClick={() => addItem(resolvedProduct.id)}>+</button>
                      </div>
                      <p className="font-semibold text-primary">
                        {formatCurrency(resolvedProduct.priceCents * item.quantity, resolvedProduct.currency)}
                      </p>
                    </div>
                  </div>
                </article>
              );
            })
          )}
        </section>
        <aside className="rounded-[2rem] bg-surface-container-low p-6">
          <h2 className="text-2xl font-headline italic text-on-surface">Order summary</h2>
          <div className="mt-6 space-y-4 text-sm">
            <div className="flex justify-between">
              <span className="text-on-surface-variant">Subtotal</span>
              <span className="font-semibold text-on-surface">{formatCurrency(subtotalCents(products))}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-on-surface-variant">Shipping</span>
              <span className="text-on-surface">Calculated at checkout</span>
            </div>
          </div>
          <Link to="/checkout" className="mt-8 inline-flex w-full justify-center rounded-full bg-primary px-6 py-4 text-sm font-semibold text-on-primary">
            Continue to checkout
          </Link>
        </aside>
      </div>
    </main>
  );
}
