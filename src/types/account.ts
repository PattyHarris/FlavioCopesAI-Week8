export type Profile = {
  id: string;
  email: string | null;
  fullName: string | null;
  isAdmin: boolean;
};

export type OrderItem = {
  id: string;
  orderId: string;
  productId: string | null;
  productName: string;
  productSlug: string | null;
  unitPriceCents: number;
  quantity: number;
  lineTotalCents: number;
};

export type Order = {
  id: string;
  orderNumber: string;
  userId: string | null;
  email: string;
  status: "pending" | "paid" | "fulfilled" | "cancelled" | "refunded";
  currency: string;
  subtotalCents: number;
  shippingCents: number;
  taxCents: number;
  totalCents: number;
  stripeCheckoutSessionId: string | null;
  stripePaymentIntentId: string | null;
  customerName: string | null;
  shippingMethod: string | null;
  shippingAddress: Record<string, unknown> | null;
  createdAt: string;
  items: OrderItem[];
};
