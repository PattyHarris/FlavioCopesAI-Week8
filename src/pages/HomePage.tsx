import { Link } from "react-router-dom";
import { ProductCard } from "../components/store/ProductCard";
import type { Collection, Product } from "../types/store";

export function HomePage({
  featuredProducts,
  collections,
}: {
  featuredProducts: Product[];
  collections: Collection[];
}) {
  return (
    <main>
      <section className="relative overflow-hidden">
        <div className="mx-auto grid max-w-7xl gap-14 px-4 py-20 sm:px-6 lg:grid-cols-[1.05fr_0.95fr] lg:px-8 lg:py-28">
          <div className="space-y-8">
            <p className="text-xs uppercase tracking-[0.35em] text-secondary">Warm clocks. Slow living.</p>
            <h1 className="max-w-3xl text-6xl font-headline italic leading-none text-on-surface sm:text-7xl lg:text-8xl">
              Timepieces with a softer point of view.
            </h1>
            <p className="max-w-xl text-lg leading-8 text-on-surface-variant">
              A premium storefront for handcrafted clocks and watches, with collections sourced from
              your Supabase catalog and imagery pulled from your uploaded product library.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link to="/collections/all" className="rounded-full bg-primary px-6 py-4 text-sm font-semibold text-on-primary shadow-lg shadow-primary/10">
                Shop All Products
              </Link>
              <Link to="/collections" className="rounded-full border border-outline-variant/30 px-6 py-4 text-sm font-semibold text-on-surface">
                Browse Collections
              </Link>
            </div>
          </div>
          <div className="relative">
            <div className="grid gap-5 sm:grid-cols-2">
              {featuredProducts.slice(0, 2).map((product, index) => {
                const image = product.images.find((entry) => entry.isPrimary) ?? product.images[0];
                return (
                  <article
                    key={product.id}
                    className={`overflow-hidden rounded-[2.5rem] bg-surface shadow-[0_24px_70px_rgba(37,26,1,0.06)] ${index === 0 ? "sm:translate-y-8" : ""}`}
                  >
                    <div className="aspect-[4/5] bg-surface-container-low">
                      {image ? (
                        <img src={image.publicUrl ?? ""} alt={image.altText ?? product.name} className="h-full w-full object-cover" />
                      ) : null}
                    </div>
                    <div className="p-6">
                      <p className="text-xs uppercase tracking-[0.25em] text-secondary">{product.collection?.name ?? product.category}</p>
                      <h2 className="mt-3 text-3xl font-headline text-on-surface">{product.name}</h2>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="mb-10 flex items-end justify-between gap-6">
          <div>
            <p className="text-xs uppercase tracking-[0.35em] text-secondary">Featured</p>
            <h2 className="mt-3 text-4xl font-headline italic text-on-surface">Hero products</h2>
          </div>
          <Link to="/collections/all" className="text-sm font-semibold text-primary">See full catalog</Link>
        </div>
        <div className="grid gap-8 md:grid-cols-2 xl:grid-cols-4">
          {featuredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      <section className="bg-surface-container-low">
        <div className="mx-auto grid max-w-7xl gap-8 px-4 py-16 sm:px-6 md:grid-cols-3 lg:px-8">
          {[
            ["Curated Images", "Product pages now use Supabase-backed images instead of the Stitch placeholders."],
            ["Local Cart", "A persistent cart drawer and full cart page are already wired with localStorage."],
            ["Data-Driven", "Collections, featured products, pricing, and copy now come from your database."],
          ].map(([title, body]) => (
            <article key={title} className="rounded-[2rem] bg-surface p-8 shadow-[0_18px_50px_rgba(37,26,1,0.05)]">
              <h3 className="text-2xl font-headline text-on-surface">{title}</h3>
              <p className="mt-4 text-sm leading-7 text-on-surface-variant">{body}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="mb-10">
          <p className="text-xs uppercase tracking-[0.35em] text-secondary">Collections</p>
          <h2 className="mt-3 text-4xl font-headline italic text-on-surface">A catalog arranged by room and rhythm</h2>
        </div>
        <div className="flex flex-wrap gap-3">
          {collections.map((collection) => (
            <Link key={collection.id} to={`/collections/${collection.slug}`} className="rounded-full border border-outline-variant/30 px-4 py-2 text-sm text-on-surface-variant transition hover:border-primary/30 hover:text-on-surface">
              {collection.name}
            </Link>
          ))}
        </div>
      </section>
    </main>
  );
}
