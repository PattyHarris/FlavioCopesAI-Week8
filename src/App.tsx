import { Route, Routes } from "react-router-dom";
import { CartProvider } from "./context/CartContext";
import { StorefrontLayout } from "./components/store/StorefrontLayout";
import { useStoreData } from "./hooks/useStoreData";
import { AccountPage } from "./pages/AccountPage";
import { AdminPage } from "./pages/AdminPage";
import { AllProductsPage } from "./pages/AllProductsPage";
import { CartPage } from "./pages/CartPage";
import { CheckoutPage } from "./pages/CheckoutPage";
import { CheckoutSuccessPage } from "./pages/CheckoutSuccessPage";
import { CollectionPage } from "./pages/CollectionPage";
import { CollectionsPage } from "./pages/CollectionsPage";
import { HomePage } from "./pages/HomePage";
import { NotFoundPage } from "./pages/NotFoundPage";
import { ProductPage } from "./pages/ProductPage";
import { SearchPage } from "./pages/SearchPage";

function LoadingState() {
  return (
    <main className="mx-auto max-w-4xl px-4 py-20 text-center sm:px-6 lg:px-8">
      <p className="text-xs uppercase tracking-[0.35em] text-secondary">Loading</p>
      <h1 className="mt-3 text-4xl font-headline italic text-on-surface">Pulling products from Supabase</h1>
    </main>
  );
}

function ErrorState({ message }: { message: string }) {
  return (
    <main className="mx-auto max-w-4xl px-4 py-20 text-center sm:px-6 lg:px-8">
      <p className="text-xs uppercase tracking-[0.35em] text-secondary">Configuration</p>
      <h1 className="mt-3 text-4xl font-headline italic text-on-surface">Storefront data is not ready yet</h1>
      <p className="mt-6 text-lg leading-8 text-on-surface-variant">{message}</p>
      <div className="mt-8 rounded-[1.5rem] bg-surface-container-low p-6 text-left text-sm leading-7 text-on-surface-variant">
        Add these client-safe vars to your `.env` and restart Vite:
        <pre className="mt-4 overflow-x-auto rounded-xl bg-surface px-4 py-4 text-xs text-on-surface">
{`VITE_SUPABASE_URL=...
VITE_SUPABASE_ANON_KEY=...`}
        </pre>
      </div>
    </main>
  );
}

export default function App() {
  const { collections, products, loading, error } = useStoreData();

  if (loading) {
    return <LoadingState />;
  }

  if (error) {
    return <ErrorState message={error} />;
  }

  const featuredProducts = products.filter((product) => product.featured).slice(0, 4);

  return (
    <CartProvider>
      <Routes>
        <Route element={<StorefrontLayout products={products} />}>
          <Route path="/" element={<HomePage featuredProducts={featuredProducts} collections={collections} />} />
          <Route path="/collections" element={<CollectionsPage collections={collections} products={products} />} />
          <Route path="/collections/all" element={<AllProductsPage products={products} />} />
          <Route path="/collections/:handle" element={<CollectionPage collections={collections} products={products} />} />
          <Route path="/products/:handle" element={<ProductPage products={products} />} />
          <Route path="/cart" element={<CartPage products={products} />} />
          <Route path="/checkout" element={<CheckoutPage products={products} />} />
          <Route path="/checkout/success" element={<CheckoutSuccessPage />} />
          <Route path="/search" element={<SearchPage products={products} />} />
          <Route path="/account" element={<AccountPage />} />
          <Route path="/admin" element={<AdminPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Route>
      </Routes>
    </CartProvider>
  );
}
