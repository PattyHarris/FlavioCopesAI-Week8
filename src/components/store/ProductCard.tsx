import { Link } from "react-router-dom";
import { formatCurrency } from "../../lib/format";
import type { Product } from "../../types/store";

export function ProductCard({ product }: { product: Product }) {
  const image = product.images.find((entry) => entry.isPrimary) ?? product.images[0];

  return (
    <Link
      to={`/products/${product.slug}`}
      className="group block overflow-hidden rounded-[2rem] bg-surface shadow-[0_20px_60px_rgba(37,26,1,0.05)] transition hover:-translate-y-1 hover:shadow-[0_28px_80px_rgba(37,26,1,0.08)]"
    >
      <div className="aspect-[4/5] overflow-hidden bg-surface-container-low">
        {image ? (
          <img
            src={image.publicUrl ?? ""}
            alt={image.altText ?? product.name}
            className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
          />
        ) : (
          <div className="flex h-full items-center justify-center text-sm text-secondary">No image</div>
        )}
      </div>
      <div className="space-y-2 p-6">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-2xl font-headline text-on-surface">{product.name}</p>
            <p className="mt-1 text-sm text-on-surface-variant">{product.collection?.name ?? product.category}</p>
          </div>
          <p className="font-semibold text-primary">{formatCurrency(product.priceCents, product.currency)}</p>
        </div>
        <p className="line-clamp-2 text-sm leading-7 text-on-surface-variant">{product.shortDescription}</p>
      </div>
    </Link>
  );
}
