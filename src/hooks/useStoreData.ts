import { useEffect, useMemo, useState } from "react";
import { hasSupabaseConfig, supabase } from "../lib/supabase";
import type { Collection, Product, ProductImage } from "../types/store";

type StoreState = {
  collections: Collection[];
  products: Product[];
  loading: boolean;
  error: string | null;
  reload: () => Promise<void>;
};

type CollectionRow = {
  id: string;
  slug: string;
  name: string;
  description: string | null;
  sort_order: number;
};

type ProductRow = {
  id: string;
  collection_id: string | null;
  slug: string;
  name: string;
  short_description: string | null;
  description: string | null;
  cost_cents: number | null;
  price_cents: number;
  currency: string;
  sku: string | null;
  inventory_count: number;
  category: string | null;
  material: string | null;
  status: Product["status"];
  featured: boolean;
};

type ProductImageRow = {
  id: string;
  product_id: string;
  storage_bucket: string;
  storage_path: string;
  public_url: string | null;
  alt_text: string | null;
  position: number;
  is_primary: boolean;
};

function mapCollection(row: CollectionRow): Collection {
  return {
    id: row.id,
    slug: row.slug,
    name: row.name,
    description: row.description,
    sortOrder: row.sort_order,
  };
}

function mapImage(row: ProductImageRow): ProductImage {
  return {
    id: row.id,
    productId: row.product_id,
    storageBucket: row.storage_bucket,
    storagePath: row.storage_path,
    publicUrl: row.public_url,
    altText: row.alt_text,
    position: row.position,
    isPrimary: row.is_primary,
  };
}

function mapProduct(row: ProductRow, collection: Collection | null, images: ProductImage[]): Product {
  return {
    id: row.id,
    collectionId: row.collection_id,
    slug: row.slug,
    name: row.name,
    shortDescription: row.short_description,
    description: row.description,
    costCents: row.cost_cents,
    priceCents: row.price_cents,
    currency: row.currency,
    sku: row.sku,
    inventoryCount: row.inventory_count,
    category: row.category,
    material: row.material,
    status: row.status,
    featured: row.featured,
    collection,
    images,
  };
}

export function useStoreData(): StoreState {
  const [collections, setCollections] = useState<Collection[]>([]);
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const load = async () => {
    if (!hasSupabaseConfig || !supabase) {
      setError(
        "Missing VITE_SUPABASE_URL or VITE_SUPABASE_ANON_KEY. Add them to your .env so the storefront can read Supabase data.",
      );
      setLoading(false);
      return;
    }

    setLoading(true);
    setError(null);

    const [collectionsResult, productsResult, imagesResult] = await Promise.all([
      supabase
        .from("collections")
        .select("id, slug, name, description, sort_order")
        .eq("is_active", true)
        .order("sort_order", { ascending: true }),
      supabase
        .from("products")
        .select(
          "id, collection_id, slug, name, short_description, description, cost_cents, price_cents, currency, sku, inventory_count, category, material, status, featured",
        )
        .eq("status", "active")
        .order("featured", { ascending: false })
        .order("name", { ascending: true }),
      supabase
        .from("product_images")
        .select("id, product_id, storage_bucket, storage_path, public_url, alt_text, position, is_primary")
        .order("product_id", { ascending: true })
        .order("is_primary", { ascending: false })
        .order("position", { ascending: true }),
    ]);

    if (collectionsResult.error || productsResult.error || imagesResult.error) {
      setError(
        collectionsResult.error?.message ||
          productsResult.error?.message ||
          imagesResult.error?.message ||
          "Unable to load storefront data.",
      );
      setLoading(false);
      return;
    }

    const mappedCollections = (collectionsResult.data ?? []).map(mapCollection);
    const collectionById = new Map(mappedCollections.map((collection) => [collection.id, collection]));

    const imagesByProductId = new Map<string, ProductImage[]>();
    for (const row of (imagesResult.data ?? []) as ProductImageRow[]) {
      const image = mapImage(row);
      const list = imagesByProductId.get(image.productId) ?? [];
      list.push(image);
      imagesByProductId.set(image.productId, list);
    }

    const mappedProducts = ((productsResult.data ?? []) as ProductRow[]).map((row) =>
      mapProduct(row, row.collection_id ? collectionById.get(row.collection_id) ?? null : null, imagesByProductId.get(row.id) ?? []),
    );

    setCollections(mappedCollections);
    setProducts(mappedProducts);
    setLoading(false);
  };

  useEffect(() => {
    void load();
  }, []);

  return useMemo(
    () => ({
      collections,
      products,
      loading,
      error,
      reload: load,
    }),
    [collections, products, loading, error],
  );
}
