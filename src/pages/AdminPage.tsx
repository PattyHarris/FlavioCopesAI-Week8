import { formatCurrency } from "../lib/format";
import { useAccountData } from "../hooks/useAccountData";
import { useAdminData } from "../hooks/useAdminData";
import { useAuthSession } from "../hooks/useAuthSession";

const configuredAdminEmail = import.meta.env.VITE_ADMIN_EMAIL?.toLowerCase() ?? null;

export function AdminPage() {
  const { user, loading: sessionLoading } = useAuthSession();
  const { profile, loading: profileLoading } = useAccountData(user);
  const isConfiguredAdmin = Boolean(
    configuredAdminEmail && user?.email && user.email.toLowerCase() === configuredAdminEmail,
  );
  const isAdmin = Boolean(profile?.isAdmin || isConfiguredAdmin);
  const { products, orders, summary, loading, error } = useAdminData(user, isAdmin);

  return (
    <main className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
      <section className="rounded-[2rem] bg-surface p-8 shadow-[0_18px_50px_rgba(37,26,1,0.05)]">
        <p className="text-xs uppercase tracking-[0.35em] text-secondary">Admin</p>
        <h1 className="mt-3 text-5xl font-headline italic text-on-surface">Curator portal</h1>
        {sessionLoading || profileLoading ? (
          <p className="mt-6 max-w-3xl text-lg leading-8 text-on-surface-variant">Checking your session...</p>
        ) : !user ? (
          <p className="mt-6 max-w-3xl text-lg leading-8 text-on-surface-variant">
            Sign in through the account page first. Then run `008_make_admin.sql` once to give your
            profile admin access in Supabase.
          </p>
        ) : !isAdmin ? (
          <div className="mt-6 max-w-3xl space-y-4 text-lg leading-8 text-on-surface-variant">
            <p>
              Signed in as {user.email}, but this profile is not marked as admin in Supabase yet.
            </p>
            <div className="rounded-[1.5rem] bg-surface-container-low p-5 text-sm leading-7 text-on-surface-variant">
              Run [008_make_admin.sql](/Users/pattyharris/Documents/FlavioCopesBootcamp/AIBootcamp/Week8/supabase/008_make_admin.sql) in Supabase and replace the email with your login address.
            </div>
          </div>
        ) : error ? (
          <p className="mt-6 max-w-3xl text-lg leading-8 text-red-700">{error}</p>
        ) : (
          <div className="mt-8 space-y-10">
            <div className="grid gap-4 md:grid-cols-5">
              {[
                ["Products", String(summary.productCount)],
                ["Active", String(summary.activeProducts)],
                ["Featured", String(summary.featuredProducts)],
                ["Orders", String(summary.orderCount)],
                ["Revenue", formatCurrency(summary.revenueCents)],
              ].map(([label, value]) => (
                <article key={label} className="rounded-[1.5rem] bg-surface-container-low p-5">
                  <p className="text-xs uppercase tracking-[0.25em] text-secondary">{label}</p>
                  <p className="mt-3 text-3xl font-headline text-on-surface">{value}</p>
                </article>
              ))}
            </div>

            <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
              <section className="rounded-[1.5rem] bg-surface-container-low p-6">
                <div className="flex items-center justify-between gap-4">
                  <h2 className="text-2xl font-headline italic text-on-surface">Recent orders</h2>
                  {loading ? <span className="text-sm text-on-surface-variant">Loading...</span> : null}
                </div>
                <div className="mt-5 space-y-3">
                  {orders.length === 0 ? (
                    <p className="text-sm text-on-surface-variant">No orders yet. Once Stripe is wired, revenue will start to populate here.</p>
                  ) : (
                    orders.map((order) => (
                      <article key={order.id} className="rounded-[1.25rem] bg-surface p-4">
                        <div className="flex items-start justify-between gap-4">
                          <div>
                            <p className="text-xs uppercase tracking-[0.25em] text-secondary">{order.order_number}</p>
                            <p className="mt-2 font-semibold text-on-surface">{order.email}</p>
                            <p className="text-sm text-on-surface-variant">{new Date(order.created_at).toLocaleString()}</p>
                          </div>
                          <div className="text-right">
                            <p className="font-semibold text-primary">{formatCurrency(order.total_cents)}</p>
                            <p className="text-sm text-on-surface-variant">{order.status}</p>
                          </div>
                        </div>
                      </article>
                    ))
                  )}
                </div>
              </section>

              <section className="rounded-[1.5rem] bg-surface-container-low p-6">
                <h2 className="text-2xl font-headline italic text-on-surface">Catalog snapshot</h2>
                <div className="mt-5 space-y-3">
                  {products.slice(0, 12).map((product) => (
                    <article key={product.id} className="rounded-[1.25rem] bg-surface p-4">
                      <div className="flex items-start justify-between gap-4">
                        <div>
                          <p className="font-semibold text-on-surface">{product.name}</p>
                          <p className="text-sm text-on-surface-variant">
                            {product.collections?.[0]?.name ?? "Unassigned"} • {product.status}
                          </p>
                        </div>
                        <div className="text-right">
                          <p className="font-semibold text-primary">{formatCurrency(product.price_cents)}</p>
                          <p className="text-sm text-on-surface-variant">Inventory {product.inventory_count}</p>
                        </div>
                      </div>
                    </article>
                  ))}
                </div>
              </section>
            </div>
          </div>
        )}
      </section>
    </main>
  );
}
