import { Link } from "react-router-dom";
import type { Collection, Product } from "../../types/store";

export function CollectionCard({
  collection,
  products,
}: {
  collection: Collection;
  products: Product[];
}) {
  const heroImage =
    products
      .flatMap((product) => product.images)
      .sort((a, b) => Number(b.isPrimary) - Number(a.isPrimary) || a.position - b.position)[0] ?? null;

  return (
    <Link
      to={`/collections/${collection.slug}`}
      className="group grid overflow-hidden rounded-[2rem] bg-surface shadow-[0_20px_60px_rgba(37,26,1,0.05)] lg:grid-cols-[1.1fr_0.9fr]"
    >
      <div className="space-y-4 p-8">
        <p className="text-xs uppercase tracking-[0.3em] text-secondary">Collection</p>
        <h3 className="text-4xl font-headline italic text-on-surface">{collection.name}</h3>
        <p className="max-w-md text-sm leading-7 text-on-surface-variant">
          {collection.description ?? "A curated set of handcrafted products in the same visual family."}
        </p>
        <div className="inline-flex rounded-full bg-primary px-5 py-3 text-sm font-semibold text-on-primary">
          Explore {products.length} pieces
        </div>
      </div>
      <div className="aspect-[4/3] overflow-hidden bg-surface-container-low">
        {heroImage ? (
          <img
            src={heroImage.publicUrl ?? ""}
            alt={heroImage.altText ?? collection.name}
            className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
          />
        ) : (
          <div className="flex h-full items-center justify-center text-sm text-secondary">No image</div>
        )}
      </div>
    </Link>
  );
}
