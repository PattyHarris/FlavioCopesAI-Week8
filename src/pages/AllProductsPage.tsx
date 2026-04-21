import { ProductCard } from "../components/store/ProductCard";
import type { Product } from "../types/store";

export function AllProductsPage({ products }: { products: Product[] }) {
  return (
    <main className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <div className="mb-10 max-w-3xl">
        <p className="text-xs uppercase tracking-[0.35em] text-secondary">Catalog</p>
        <h1 className="mt-3 text-5xl font-headline italic text-on-surface">All products</h1>
        <p className="mt-4 text-lg leading-8 text-on-surface-variant">
          This page replaces the hardcoded Stitch catalog with the actual products in your
          Supabase database.
        </p>
      </div>
      <div className="grid gap-8 md:grid-cols-2 xl:grid-cols-3">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </main>
  );
}
