import { useEffect, useMemo, useState } from "react";
import type { User } from "@supabase/supabase-js";
import { supabase } from "../lib/supabase";
import type { Order } from "../types/account";
import type { Product } from "../types/store";

type AdminProductRow = {
  id: string;
  slug: string;
  name: string;
  price_cents: number;
  inventory_count: number;
  status: Product["status"];
  featured: boolean;
  collections: Array<{ name: string | null }> | null;
};

type AdminOrderRow = {
  id: string;
  order_number: string;
  email: string;
  status: Order["status"];
  total_cents: number;
  created_at: string;
};

export function useAdminData(user: User | null, isAdmin: boolean) {
  const [products, setProducts] = useState<AdminProductRow[]>([]);
  const [orders, setOrders] = useState<AdminOrderRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!supabase || !user || !isAdmin) {
      setProducts([]);
      setOrders([]);
      setLoading(false);
      return;
    }

    setLoading(true);
    setError(null);

    Promise.all([
      supabase
        .from("products")
        .select("id, slug, name, price_cents, inventory_count, status, featured, collections(name)")
        .order("created_at", { ascending: false }),
      supabase
        .from("orders")
        .select("id, order_number, email, status, total_cents, created_at")
        .order("created_at", { ascending: false })
        .limit(20),
    ]).then(([productsResult, ordersResult]) => {
      if (productsResult.error || ordersResult.error) {
        setError(productsResult.error?.message || ordersResult.error?.message || "Unable to load admin data.");
        setLoading(false);
        return;
      }

      setProducts((productsResult.data ?? []) as AdminProductRow[]);
      setOrders((ordersResult.data ?? []) as AdminOrderRow[]);
      setLoading(false);
    });
  }, [user, isAdmin]);

  const summary = useMemo(() => {
    const activeProducts = products.filter((product) => product.status === "active").length;
    const featuredProducts = products.filter((product) => product.featured).length;
    const paidOrders = orders.filter((order) => order.status === "paid" || order.status === "fulfilled");
    const revenueCents = paidOrders.reduce((sum, order) => sum + order.total_cents, 0);

    return {
      productCount: products.length,
      activeProducts,
      featuredProducts,
      orderCount: orders.length,
      revenueCents,
    };
  }, [products, orders]);

  return { products, orders, summary, loading, error };
}
