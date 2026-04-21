export type Collection = {
  id: string;
  slug: string;
  name: string;
  description: string | null;
  sortOrder: number;
};

export type ProductImage = {
  id: string;
  productId: string;
  storageBucket: string;
  storagePath: string;
  publicUrl: string | null;
  altText: string | null;
  position: number;
  isPrimary: boolean;
};

export type Product = {
  id: string;
  collectionId: string | null;
  slug: string;
  name: string;
  shortDescription: string | null;
  description: string | null;
  costCents: number | null;
  priceCents: number;
  currency: string;
  sku: string | null;
  inventoryCount: number;
  category: string | null;
  material: string | null;
  status: "draft" | "active" | "archived";
  featured: boolean;
  collection?: Collection | null;
  images: ProductImage[];
};

export type CartItem = {
  productId: string;
  quantity: number;
};
