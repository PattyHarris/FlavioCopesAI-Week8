import { useMemo, useState } from "react";
import { Link, NavLink, Outlet } from "react-router-dom";
import { useCart } from "../../context/CartContext";
import { formatCurrency } from "../../lib/format";
import type { Product } from "../../types/store";

type StorefrontLayoutProps = {
  products: Product[];
};

function classNames(...values: Array<string | false | null | undefined>) {
  return values.filter(Boolean).join(" ");
}

export function StorefrontLayout({ products }: StorefrontLayoutProps) {
  const { items, itemCount, removeItem, addItem, decrementItem, subtotalCents } = useCart();
  const [drawerOpen, setDrawerOpen] = useState(false);

  const cartProducts = useMemo(
    () =>
      items
        .map((item) => {
          const product = products.find((entry) => entry.id === item.productId);
          if (!product) {
            return null;
          }

          return { item, product };
        })
        .filter(Boolean) as Array<{ item: (typeof items)[number]; product: Product }>,
    [items, products],
  );

  return (
    <div className="min-h-screen bg-background text-on-background">
      <header className="sticky top-0 z-40 border-b border-outline-variant/20 bg-[rgba(255,253,249,0.88)] backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-6 px-4 py-4 sm:px-6 lg:px-8">
          <Link to="/" className="text-2xl font-headline italic tracking-tight text-on-surface">
            For a Good Time
          </Link>
          <nav className="hidden items-center gap-6 md:flex">
            <NavLink to="/" className={({ isActive }) => classNames("nav-link", isActive && "nav-link--active")}>
              Home
            </NavLink>
            <NavLink to="/collections" className={({ isActive }) => classNames("nav-link", isActive && "nav-link--active")}>
              Collections
            </NavLink>
            <NavLink to="/collections/all" className={({ isActive }) => classNames("nav-link", isActive && "nav-link--active")}>
              Shop All
            </NavLink>
            <NavLink to="/search" className={({ isActive }) => classNames("nav-link", isActive && "nav-link--active")}>
              Search
            </NavLink>
            <NavLink to="/account" className={({ isActive }) => classNames("nav-link", isActive && "nav-link--active")}>
              Account
            </NavLink>
          </nav>
          <div className="flex items-center gap-3">
            <Link to="/admin" className="hidden rounded-full border border-outline-variant/30 px-4 py-2 text-sm font-medium text-on-surface-variant transition hover:border-primary/30 hover:text-on-surface lg:inline-flex">
              Admin
            </Link>
            <button
              type="button"
              className="inline-flex items-center gap-2 rounded-full bg-primary px-4 py-2 text-sm font-semibold text-on-primary shadow-lg shadow-primary/10 transition hover:opacity-90"
              onClick={() => setDrawerOpen(true)}
            >
              Cart
              <span className="rounded-full bg-white/20 px-2 py-0.5 text-xs">{itemCount}</span>
            </button>
          </div>
        </div>
      </header>

      <Outlet />

      <footer className="mt-24 border-t border-outline-variant/20 bg-surface-container-low">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 py-16 sm:px-6 lg:grid-cols-3 lg:px-8">
          <div className="space-y-4">
            <h2 className="text-2xl font-headline italic text-on-surface">For a Good Time</h2>
            <p className="max-w-sm text-sm leading-7 text-on-surface-variant">
              A quiet storefront for warm, handcrafted timepieces. Thoughtful objects,
              earthy tones, and an experience built around presence rather than noise.
            </p>
          </div>
          <div className="space-y-3">
            <p className="text-xs uppercase tracking-[0.3em] text-secondary">Browse</p>
            <Link to="/collections" className="footer-link">Collections</Link>
            <Link to="/collections/all" className="footer-link">All Products</Link>
            <Link to="/search" className="footer-link">Search</Link>
          </div>
          <div className="space-y-3">
            <p className="text-xs uppercase tracking-[0.3em] text-secondary">Customer</p>
            <Link to="/account" className="footer-link">Account</Link>
            <Link to="/cart" className="footer-link">Cart</Link>
            <Link to="/checkout/success" className="footer-link">Checkout Success</Link>
          </div>
        </div>
      </footer>

      <div className={classNames("cart-drawer-backdrop", drawerOpen && "cart-drawer-backdrop--open")} onClick={() => setDrawerOpen(false)} />
      <aside className={classNames("cart-drawer", drawerOpen && "cart-drawer--open")} aria-label="Shopping cart">
        <div className="flex items-center justify-between border-b border-outline-variant/20 px-6 py-5">
          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-secondary">Cart</p>
            <h2 className="mt-1 text-2xl font-headline italic text-on-surface">Your selection</h2>
          </div>
          <button type="button" className="rounded-full border border-outline-variant/30 px-3 py-1 text-sm" onClick={() => setDrawerOpen(false)}>
            Close
          </button>
        </div>
        <div className="flex h-full flex-col">
          <div className="flex-1 space-y-4 overflow-y-auto px-6 py-6">
            {cartProducts.length === 0 ? (
              <div className="rounded-3xl bg-surface-container-low p-6 text-sm text-on-surface-variant">
                Your cart is empty. Add a product from the collection pages to begin checkout.
              </div>
            ) : (
              cartProducts.map(({ item, product }) => {
                const image = product.images.find((entry) => entry.isPrimary) ?? product.images[0];
                return (
                  <article key={product.id} className="grid grid-cols-[96px_1fr] gap-4 rounded-3xl bg-surface-container-low p-4">
                    <div className="overflow-hidden rounded-2xl bg-surface-container-high">
                      {image ? (
                        <img src={image.publicUrl ?? ""} alt={image.altText ?? product.name} className="h-24 w-24 object-cover" />
                      ) : (
                        <div className="flex h-24 w-24 items-center justify-center text-xs text-secondary">No image</div>
                      )}
                    </div>
                    <div className="space-y-2">
                      <div className="flex items-start justify-between gap-3">
                        <div>
                          <p className="font-headline text-xl text-on-surface">{product.name}</p>
                          <p className="text-sm text-on-surface-variant">{product.shortDescription}</p>
                        </div>
                        <button type="button" className="text-sm text-secondary hover:text-on-surface" onClick={() => removeItem(product.id)}>
                          Remove
                        </button>
                      </div>
                      <div className="flex items-center justify-between">
                        <div className="inline-flex items-center gap-3 rounded-full border border-outline-variant/30 px-3 py-2">
                          <button type="button" onClick={() => decrementItem(product.id)}>-</button>
                          <span className="min-w-5 text-center text-sm font-semibold">{item.quantity}</span>
                          <button type="button" onClick={() => addItem(product.id)}>+</button>
                        </div>
                        <p className="font-semibold text-on-surface">
                          {formatCurrency(product.priceCents * item.quantity, product.currency)}
                        </p>
                      </div>
                    </div>
                  </article>
                );
              })
            )}
          </div>
          <div className="border-t border-outline-variant/20 px-6 py-5">
            <div className="mb-4 flex items-center justify-between text-sm">
              <span className="text-on-surface-variant">Subtotal</span>
              <span className="font-semibold text-on-surface">{formatCurrency(subtotalCents(products))}</span>
            </div>
            <div className="flex gap-3">
              <Link to="/cart" onClick={() => setDrawerOpen(false)} className="flex-1 rounded-full border border-outline-variant/30 px-4 py-3 text-center text-sm font-semibold text-on-surface">
                View Cart
              </Link>
              <Link to="/checkout" onClick={() => setDrawerOpen(false)} className="flex-1 rounded-full bg-primary px-4 py-3 text-center text-sm font-semibold text-on-primary">
                Checkout
              </Link>
            </div>
          </div>
        </div>
      </aside>
    </div>
  );
}
