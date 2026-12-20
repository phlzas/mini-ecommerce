import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { getProduct } from "@/lib/api";

// Next.js 16 passes dynamic route params as a Promise.
type ProductPageProps = {
  params: Promise<{ id: string }>;
};

export default async function ProductDetailsPage({ params }: ProductPageProps) {
  const { id } = await params;
  const product = await getProduct(id);

  // لو المنتج مش موجود، notFound بيعرض صفحة 404 بدل صفحة فاضية
  if (!product) {
    notFound();
  }

  return (
    <main className="mx-auto w-full max-w-5xl flex-1 px-4 py-10">
      {/* Base UI buttons use `render`, so styling a Link with buttonVariants is simpler. */}
      <Link
        href="/products"
        className={buttonVariants({ variant: "ghost", className: "mb-6 -ms-3" })}
      >
        ← Back to products
      </Link>

      <Card className="overflow-hidden">
        <CardContent className="grid gap-8 p-0 md:grid-cols-2">
          <div className="relative min-h-80 bg-muted md:min-h-[28rem]">
            <Image
              src={product.images[0] ?? product.thumbnail}
              alt={product.title}
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-contain p-6"
            />
          </div>

          <div className="space-y-5 p-6 md:p-10">
            <div className="flex flex-wrap items-center gap-2">
              <Badge variant="secondary" className="capitalize">
                {product.category}
              </Badge>
              <Badge variant="outline">{product.brand}</Badge>
            </div>

            <h1 className="text-3xl font-bold tracking-tight">{product.title}</h1>
            <p className="text-muted-foreground">{product.description}</p>

            <div className="flex items-baseline gap-3">
              <span className="text-3xl font-bold">${product.price.toFixed(2)}</span>
              <span className="text-sm text-muted-foreground line-through">
                ${(product.price / (1 - product.discountPercentage / 100)).toFixed(2)}
              </span>
            </div>

            {/* Fact table built from the fields DummyJSON returns. */}
            <dl className="grid grid-cols-2 gap-4 border-t pt-5 text-sm">
              <div>
                <dt className="text-muted-foreground">Rating</dt>
                <dd className="font-medium">★ {product.rating.toFixed(1)}</dd>
              </div>
              <div>
                <dt className="text-muted-foreground">Stock</dt>
                <dd className="font-medium">{product.stock} units</dd>
              </div>
              <div>
                <dt className="text-muted-foreground">SKU</dt>
                <dd className="font-medium">{product.sku}</dd>
              </div>
              <div>
                <dt className="text-muted-foreground">Availability</dt>
                <dd className="font-medium">{product.availabilityStatus}</dd>
              </div>
              <div>
                <dt className="text-muted-foreground">Shipping</dt>
                <dd className="font-medium">{product.shippingInformation}</dd>
              </div>
              <div>
                <dt className="text-muted-foreground">Warranty</dt>
                <dd className="font-medium">{product.warrantyInformation}</dd>
              </div>
            </dl>
          </div>
        </CardContent>
      </Card>
    </main>
  );
}
