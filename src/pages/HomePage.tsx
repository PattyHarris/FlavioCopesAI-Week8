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
              Thoughtfully chosen clocks and watches designed to bring warmth, calm, and a sense of
              ritual to the rooms you return to every day.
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
            <h2 className="mt-3 text-4xl font-headline italic text-on-surface">Seconds made meaningful.</h2>
            <p className="mt-4 max-w-2xl text-lg leading-8 text-on-surface-variant">
              Handcrafted analog timepieces designed to ground you in the present. Escape the
              digital noise with the soft hum of tradition.
            </p>
          </div>
          <Link to="/collections/all" className="text-sm font-semibold text-primary">See all products</Link>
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
            ["Crafted Character", "Warm materials, quiet silhouettes, and measured details make each piece feel at home the moment it arrives."],
            ["Collected Slowly", "Our assortment is intentionally small, shaped around pieces that reward daily use and lasting attention."],
            ["Made To Live With", "From bedside tables to gallery walls, these pieces are chosen to bring rhythm and atmosphere into the home."],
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
          <h2 className="mt-3 text-4xl font-headline italic text-on-surface">Arranged by room and rhythm</h2>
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
