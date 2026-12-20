import type { Product, ProductListResponse } from "@/lib/types";

// One base URL means the endpoint is changed in exactly one place.
const BASE_URL = "https://dummyjson.com/products";

// Every request goes through this helper so error handling is shared.
// revalidate = 60 means Next.js may reuse the response for up to 60 seconds.
async function getJson<T>(url: string): Promise<T> {
  const response = await fetch(url, { next: { revalidate: 60 } });

  if (!response.ok) {
    throw new Error(`DummyJSON request failed: ${response.status} ${response.statusText}`);
  }

  return response.json() as Promise<T>;
}

// لاحظ: الـ limit بيقلل عدد الكروت في الصفحة، مش بيحذف المنتجات من الـ API
export async function getProducts(limit = 12): Promise<Product[]> {
  const data = await getJson<ProductListResponse>(`${BASE_URL}?limit=${limit}`);
  return data.products;
}

// The details page passes the id from the URL (e.g. /products/1).
export async function getProduct(id: string): Promise<Product | null> {
  try {
    return await getJson<Product>(`${BASE_URL}/${id}`);
  } catch (error) {
    // لو الـ id مش موجود الـ API بيرجع 404 — بنرجع null بدل ما الصفحة تنهار
    if (error instanceof Error && error.message.includes("404")) {
      return null;
    }
    throw error;
  }
}
