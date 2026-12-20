import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Link from "next/link";
import "./globals.css";

// shadcn's globals.css expects --font-sans, so expose Geist under that name.
const geistSans = Geist({
  variable: "--font-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Mini E-commerce | Products",
  description: "A tiny Next.js store powered by DummyJSON and shadcn/ui",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        {/* This header appears on every route because it lives in the layout. */}
        <header className="border-b bg-background">
          <div className="mx-auto flex w-full max-w-7xl items-center justify-between px-4 py-4">
            <Link href="/products" className="font-semibold tracking-tight">
              Mini E-commerce
            </Link>
            <span className="text-sm text-muted-foreground">Powered by DummyJSON</span>
          </div>
        </header>
        {children}
      </body>
    </html>
  );
}
