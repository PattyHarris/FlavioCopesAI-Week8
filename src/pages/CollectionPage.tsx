import { Link, useParams } from "react-router-dom";
import { ProductCard } from "../components/store/ProductCard";
import type { Collection, Product } from "../types/store";

export function CollectionPage({
  collections,
  products,
}: {
  collections: Collection[];
  products: Product[];
}) {
  const { handle } = useParams();
  const collection = collections.find((entry) => entry.slug === handle);
  const filteredProducts = collection
    ? products.filter((product) => product.collectionId === collection.id)
    : products;

  if (!collection) {
    return (
      <main className="mx-auto max-w-4xl px-4 py-20 text-center sm:px-6 lg:px-8">
        <h1 className="text-4xl font-headline italic text-on-surface">Collection not found</h1>
        <p className="mt-4 text-on-surface-variant">Try the full catalog instead.</p>
        <Link to="/collections/all" className="mt-8 inline-flex rounded-full bg-primary px-6 py-3 text-sm font-semibold text-on-primary">
          Shop All
        </Link>
      </main>
    );
  }

  return (
    <main className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <div className="mb-10 max-w-3xl">
        <p className="text-xs uppercase tracking-[0.35em] text-secondary">Collection</p>
        <h1 className="mt-3 text-5xl font-headline italic text-on-surface">{collection.name}</h1>
        <p className="mt-4 text-lg leading-8 text-on-surface-variant">{collection.description}</p>
      </div>
      <div className="grid gap-8 md:grid-cols-2 xl:grid-cols-3">
        {filteredProducts.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </main>
  );
}
