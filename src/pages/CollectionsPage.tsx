import { CollectionCard } from "../components/store/CollectionCard";
import type { Collection, Product } from "../types/store";

export function CollectionsPage({
  collections,
  products,
}: {
  collections: Collection[];
  products: Product[];
}) {
  return (
    <main className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <div className="mb-10 max-w-2xl">
        <p className="text-xs uppercase tracking-[0.35em] text-secondary">Collections</p>
        <h1 className="mt-3 text-5xl font-headline italic text-on-surface">The Art of Patient Observation</h1>
        <p className="mt-4 text-lg leading-8 text-on-surface-variant">
          Our curated retro analog timepieces. Crafted for those who appreciate the tactile rhythm
          of seconds passing in a quiet room.
        </p>
      </div>
      <div className="space-y-8">
        {collections.map((collection) => (
          <CollectionCard
            key={collection.id}
            collection={collection}
            products={products.filter((product) => product.collectionId === collection.id)}
          />
        ))}
      </div>
    </main>
  );
}
