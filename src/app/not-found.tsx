import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";

// Rendered when notFound() is called on the details page.
export default function NotFound() {
  return (
    <main className="mx-auto flex w-full max-w-xl flex-1 flex-col items-center justify-center gap-4 px-4 py-20 text-center">
      <h1 className="text-4xl font-bold">Product not found</h1>
      <p className="text-muted-foreground">
        That id does not exist in DummyJSON. Try the products list instead.
      </p>
      <Link href="/products" className={buttonVariants()}>
        Browse products
      </Link>
    </main>
  );
}
