import { Link, useParams } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { formatCurrency } from "../lib/format";
import type { Product } from "../types/store";

export function ProductPage({ products }: { products: Product[] }) {
  const { handle } = useParams();
  const { addItem, getQuantity } = useCart();
  const product = products.find((entry) => entry.slug === handle);

  if (!product) {
    return (
      <main className="mx-auto max-w-4xl px-4 py-20 text-center sm:px-6 lg:px-8">
        <h1 className="text-4xl font-headline italic text-on-surface">Product not found</h1>
        <Link to="/collections/all" className="mt-8 inline-flex rounded-full bg-primary px-6 py-3 text-sm font-semibold text-on-primary">
          Back to catalog
        </Link>
      </main>
    );
  }

  const primaryImage = product.images.find((entry) => entry.isPrimary) ?? product.images[0];
  const currentQuantity = getQuantity(product.id);

  return (
    <main className="mx-auto grid max-w-7xl gap-12 px-4 py-16 sm:px-6 lg:grid-cols-[1.1fr_0.9fr] lg:px-8">
      <section className="space-y-6">
        <div className="overflow-hidden rounded-[2.5rem] bg-surface-container-low">
          {primaryImage ? (
            <img src={primaryImage.publicUrl ?? ""} alt={primaryImage.altText ?? product.name} className="h-full w-full object-cover" />
          ) : (
            <div className="aspect-[4/5] flex items-center justify-center text-sm text-secondary">No image</div>
          )}
        </div>
        {product.images.length > 1 ? (
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
            {product.images.map((image) => (
              <div key={image.id} className="overflow-hidden rounded-[1.5rem] bg-surface-container-low">
                <img src={image.publicUrl ?? ""} alt={image.altText ?? product.name} className="aspect-square w-full object-cover" />
              </div>
            ))}
          </div>
        ) : null}
      </section>

      <section className="lg:sticky lg:top-24">
        <p className="text-xs uppercase tracking-[0.35em] text-secondary">{product.collection?.name ?? product.category}</p>
        <h1 className="mt-3 text-5xl font-headline italic text-on-surface">{product.name}</h1>
        <p className="mt-4 text-2xl font-semibold text-primary">{formatCurrency(product.priceCents, product.currency)}</p>
        <p className="mt-6 text-lg leading-8 text-on-surface-variant">
          {product.description ?? product.shortDescription ?? "A thoughtfully made piece designed to bring warmth and presence into the room."}
        </p>

        <dl className="mt-8 grid gap-4 rounded-[2rem] bg-surface-container-low p-6 sm:grid-cols-2">
          <div>
            <dt className="text-xs uppercase tracking-[0.25em] text-secondary">Inventory</dt>
            <dd className="mt-2 text-base text-on-surface">{product.inventoryCount} available</dd>
          </div>
          <div>
            <dt className="text-xs uppercase tracking-[0.25em] text-secondary">Material</dt>
            <dd className="mt-2 text-base text-on-surface">{product.material ?? "Handcrafted mixed materials"}</dd>
          </div>
          <div>
            <dt className="text-xs uppercase tracking-[0.25em] text-secondary">SKU</dt>
            <dd className="mt-2 text-base text-on-surface">{product.sku ?? "Not set"}</dd>
          </div>
          <div>
            <dt className="text-xs uppercase tracking-[0.25em] text-secondary">In cart</dt>
            <dd className="mt-2 text-base text-on-surface">{currentQuantity}</dd>
          </div>
        </dl>

        <div className="mt-8 flex flex-wrap gap-4">
          <button
            type="button"
            onClick={() => addItem(product.id)}
            className="rounded-full bg-primary px-6 py-4 text-sm font-semibold text-on-primary shadow-lg shadow-primary/10"
          >
            Add to cart
          </button>
          <Link to="/cart" className="rounded-full border border-outline-variant/30 px-6 py-4 text-sm font-semibold text-on-surface">
            View cart
          </Link>
        </div>
      </section>
    </main>
  );
}
