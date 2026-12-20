import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Normal server fetch caching is configured in src/lib/api.ts,
  // so we do not enable Next 16's opt-in Cache Components mode here.
  // لازم نسمح بصور الـ CDN بتاع DummyJSON عشان next/image يقدر يعرضها
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "cdn.dummyjson.com" },
    ],
  },
  // The workspace root is C:\Users\Omar, so pin tracing/build roots to this app.
  outputFileTracingRoot: process.cwd(),
  turbopack: {
    root: process.cwd(),
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
