import { useDeferredValue, useState } from "react";
import { ProductCard } from "../components/store/ProductCard";
import type { Product } from "../types/store";

export function SearchPage({ products }: { products: Product[] }) {
  const [query, setQuery] = useState("");
  const deferredQuery = useDeferredValue(query);
  const normalizedQuery = deferredQuery.trim().toLowerCase();

  const results = normalizedQuery
    ? products.filter((product) =>
        [product.name, product.shortDescription, product.description, product.collection?.name]
          .filter(Boolean)
          .some((value) => value!.toLowerCase().includes(normalizedQuery)),
      )
    : products;

  return (
    <main className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <div className="mb-10 max-w-3xl">
        <p className="text-xs uppercase tracking-[0.35em] text-secondary">Search</p>
        <h1 className="mt-3 text-5xl font-headline italic text-on-surface">Find the right piece</h1>
        <input
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          type="search"
          placeholder="Search products, collections, or materials"
          className="mt-6 w-full rounded-full border border-outline-variant/30 bg-surface px-6 py-4 text-base outline-none ring-0"
        />
      </div>
      <div className="mb-6 text-sm text-on-surface-variant">{results.length} matching products</div>
      <div className="grid gap-8 md:grid-cols-2 xl:grid-cols-3">
        {results.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </main>
  );
}
