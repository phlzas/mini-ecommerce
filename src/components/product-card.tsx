import Image from "next/image";
import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import type { Product } from "@/lib/types";

// The whole card is a Link, so clicking anywhere opens the details page.
// لاحظ: الـ href هنا بيتبنى من id بتاع المنتج — /products/1 مثلًا
export function ProductCard({ product }: { product: Product }) {
  return (
    <Link href={`/products/${product.id}`} className="group block h-full">
      <Card className="flex h-full flex-col overflow-hidden transition-colors group-hover:border-foreground/40">
        <CardHeader className="p-0">
          <div className="relative aspect-square bg-muted">
            <Image
              src={product.thumbnail}
              alt={product.title}
              fill
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
              className="object-contain p-4"
            />
          </div>
        </CardHeader>

        <CardContent className="flex flex-1 flex-col gap-2 p-4">
          <Badge variant="secondary" className="w-fit capitalize">
            {product.category}
          </Badge>
          <CardTitle className="line-clamp-2 text-base">{product.title}</CardTitle>
          <p className="line-clamp-2 text-sm text-muted-foreground">
            {product.description}
          </p>
        </CardContent>

        <CardFooter className="items-center justify-between p-4 pt-0">
          <span className="text-lg font-semibold">${product.price.toFixed(2)}</span>
          <span className="text-sm text-muted-foreground">
            ★ {product.rating.toFixed(1)}
          </span>
        </CardFooter>
      </Card>
    </Link>
  );
}
