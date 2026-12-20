import { ProductGrid } from "@/components/product-grid";
import { getProducts } from "@/lib/api";

// Server Component: the fetch happens on the server before HTML is sent.
export default async function ProductsPage() {
  const products = await getProducts(12);

  return (
    <main className="mx-auto w-full max-w-7xl flex-1 px-4 py-10">
      <h1 className="text-3xl font-bold tracking-tight">Products</h1>
      <p className="mt-2 text-muted-foreground">
        Click any product to see its details.
      </p>
      <div className="mt-8">
        <ProductGrid products={products} />
      </div>
    </main>
  );
}
