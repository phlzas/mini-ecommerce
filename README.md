# Mini E-commerce

A small Next.js storefront with a products grid and a product details page. Product data comes from the [DummyJSON Products API](https://dummyjson.com/docs/products), and the UI uses shadcn/ui components.

## Routes

| URL | Description |
| --- | --- |
| `/` | Redirects to `/products` |
| `/products` | Lists 12 products |
| `/products/1` | Shows full details for one product |

## Run locally

```bash
npm install
npm run dev
```

Open <http://localhost:3000> and click any product card.

Other commands:

```bash
npm run build
npm start
npm run lint
npx tsc --noEmit
```

## Structure

- `src/app/products/page.tsx` — product listing (Server Component)
- `src/app/products/[id]/page.tsx` — product details; calls `notFound()` for unknown ids
- `src/app/not-found.tsx` — custom 404 page
- `src/lib/api.ts` — fetches from DummyJSON
- `src/lib/types.ts` — TypeScript shapes for the API response
- `src/components/` — product card, product grid, and shadcn UI components
