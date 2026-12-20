import { redirect } from "next/navigation";

// The root URL simply sends visitors to /products.
export default function Home() {
  redirect("/products");
}
