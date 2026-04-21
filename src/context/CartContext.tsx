import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import type { CartItem, Product } from "../types/store";

type CartContextValue = {
  items: CartItem[];
  itemCount: number;
  addItem: (productId: string, quantity?: number) => void;
  decrementItem: (productId: string) => void;
  removeItem: (productId: string) => void;
  clearCart: () => void;
  getQuantity: (productId: string) => number;
  subtotalCents: (products: Product[]) => number;
};

const STORAGE_KEY = "fagt-cart";
const CartContext = createContext<CartContextValue | null>(null);

function readInitialState(): CartItem[] {
  if (typeof window === "undefined") {
    return [];
  }

  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      return [];
    }
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>(readInitialState);

  useEffect(() => {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  }, [items]);

  const value = useMemo<CartContextValue>(() => {
    const addItem = (productId: string, quantity = 1) => {
      setItems((current) => {
        const existing = current.find((item) => item.productId === productId);
        if (!existing) {
          return [...current, { productId, quantity }];
        }

        return current.map((item) =>
          item.productId === productId
            ? { ...item, quantity: item.quantity + quantity }
            : item,
        );
      });
    };

    const decrementItem = (productId: string) => {
      setItems((current) =>
        current
          .map((item) =>
            item.productId === productId
              ? { ...item, quantity: Math.max(0, item.quantity - 1) }
              : item,
          )
          .filter((item) => item.quantity > 0),
      );
    };

    const removeItem = (productId: string) => {
      setItems((current) => current.filter((item) => item.productId !== productId));
    };

    const clearCart = () => setItems([]);
    const getQuantity = (productId: string) =>
      items.find((item) => item.productId === productId)?.quantity ?? 0;

    const subtotalCents = (products: Product[]) =>
      items.reduce((sum, item) => {
        const product = products.find((entry) => entry.id === item.productId);
        return sum + (product?.priceCents ?? 0) * item.quantity;
      }, 0);

    return {
      items,
      itemCount: items.reduce((sum, item) => sum + item.quantity, 0),
      addItem,
      decrementItem,
      removeItem,
      clearCart,
      getQuantity,
      subtotalCents,
    };
  }, [items]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error("useCart must be used within CartProvider");
  }
  return context;
}
