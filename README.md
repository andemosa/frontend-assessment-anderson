# Content Explorer - Frontend Assessment

A production-quality web application built with Next.js 14, TypeScript, and Tailwind CSS. This app demonstrates advanced frontend engineering skills including server-side rendering, data fetching, search, filtering, performance optimization, and clean architecture.

## Table of Contents

- [Setup Instructions](#setup-instructions)
- [Architecture Decisions](#architecture-decisions)
- [Performance Optimizations](#performance-optimizations)
- [Trade-offs & Known Limitations](#trade-offs--known-limitations)
- [Testing](#testing)
- [Deployment](#deployment)
- [Bonus Tasks](#bonus-tasks)
- [Future Improvements](#future-improvements)

---

## Setup Instructions

**Prerequisites:** Node.js 18+ installed.

1. Clone the repository:
   ```bash
   git clone https://github.com/andemosa/frontend-assessment-anderson.git
   cd code
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Run the development server:
   ```bash
   npm run dev
   ```

4. Open [http://localhost:3000](http://localhost:3000) in your browser.

That's it — the application will hot-reload as you edit files.

---

## Architecture Decisions

### Folder Structure

```
├── app/
│   ├── products/
│   │   ├── page.tsx          # Server component listing page
│   │   ├── loading.tsx       # Loading skeleton
│   │   ├── error.tsx         # Error boundary
│   │   └── [id]/
│   │       ├── page.tsx      # Detail page with metadata
│   │       └── not-found.tsx # 404 handler
│   ├── layout.tsx            # Root layout with fonts
│   └── page.tsx              # Redirects to /products
├── components/
│   ├── products/
│   │   ├── ProductCard.tsx   # Product display card
│   │   └── ProductsClient.tsx # Client state logic
│   └── ui/
│       ├── ProductCardSkeleton.tsx
│       └── ErrorBoundary.tsx
├── lib/
│   └── api.ts                # API layer with fetch wrappers
├── types/
│   └── product.ts            # TypeScript interfaces
└── test/
    ├── ProductCard.test.tsx
    └── ProductCardSkeleton.test.tsx
```

### Key Decisions

1. **App Router + Server Components by default:** Maximizes performance by reducing client bundle. Only `ProductsClient` uses `'use client'` due to interactive state (search, URL updates, pagination).

2. **API Abstraction (`lib/api.ts`):** All data fetching goes through typed functions with appropriate Next.js cache settings. Components never call `fetch` directly.

3. **Client-side State Isolation:** Search state, pagination, and URL sync are encapsulated in `ProductsClient`. The server component handles all data fetching via `searchParams`.

4. **Error Handling Strategy:**
   - Global `error.tsx` for server component failures (e.g., API down)
   - `ErrorBoundary` around individual cards to isolate failures
   - Graceful empty states for no results

5. **Search & Filtering via URL:** The URL (`?search=foo&page=2`) is the single source of truth. This enables sharing, bookmarking, and browser navigation.

---

## Performance Optimizations

### Implemented (Target: Lighthouse ≥ 90)

1. **`next/image` with explicit sizing:**
   - All images use `<Image fill>` with `sizes` attribute for responsive loading
   - Priority on LCP image in product detail page
   - Proper aspect ratios prevent layout shift (CLS ≈ 0)

2. **Fetch Caching Strategy:**
   - Product listing: `revalidate: 60` (1 min cache) — balances freshness with load
   - Product detail: `revalidate: 300` (5 min cache) — product data is relatively static
   - Categories: `revalidate: 3600` (1 hour cache) — categories rarely change

3. **Route-level Code Splitting:**
   - `SearchandFilter` component is dynamically loaded as a client component
   - Each product card is a separate component for granular hydration
   - Dynamic routes (`[id]`) are code-split automatically

4. **Font Optimization:**
   - `next/font/google` loads Inter with `display: swap` and subset optimization
   - No layout shift from font loading

5. **Suspense & Streaming:**
   - Server component uses `<Suspense>` with custom skeleton
   - Loads page shell immediately, streams content when ready

6. **Responsive Grid:**
   - Tailwind grid: `grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4`
   - No client-side layout recalculations

### Why Pagination Over Infinite Scroll?

I chose traditional pagination because:
- Better for SEO (each page is a unique URL)
- Simpler mental model for users
- Predictable load on the API
- Easier to implement robust error states

---

## Trade-offs & Known Limitations

1. **Image Optimization on Cloudflare:**
   - OpenNext's image optimization function experiences issues on Windows during build due to path handling. The build still succeeds but may require WSL for edge deployment or Vercel as alternative.

2. **No React Query for Server State:**
   - The assessment prefers TanStack Query, but it's overkill for SSR-first listing. Server components with native fetch+cache are lighter and faster. TanStack Query would be used more for client-side mutations.

3. **No Advanced Filtering:**
   - Only category filter implemented due to time. Could add price range, rating filter, etc.

---

## Testing

Tests use Vitest + React Testing Library:

- `ProductCard.test.tsx`: 13 test cases covering rendering, accessibility, formatting, and edge cases.
- `ProductCardSkeleton.test.tsx`: Verifies loading UI structure.

Run tests:
```bash
npm run test:run
```

Coverage is focused on critical UI components. With more time, I'd add:
- Integration tests for search/filter logic
- API layer unit tests with mocked fetch

---

## Deployment

### Cloudflare Workers (Preferred by Assessment)

Cloudflare Workers offers edge computing at lower cost, but requires additional configuration.

1. Ensure you have WSL2 (recommended on Windows) or Linux/macOS.

2. Build and deploy with OpenNext:
   ```bash
   npm run deploy
   ```

3. Build and preview locally:
   ```bash
   npm run preview
   ```

4. Configuration files:
   - `wrangler.jsonc` — Cloudflare configuration
   - `.open-next/` — generated artifacts

**Known Issue:** On Windows, the image optimization function may fail to build due to path edge cases. Use WSL for reliable builds.

---

## Bonus Tasks

### B-1: Cloudflare Workers Edge Caching (Partial)

- OpenNext adapter added (`@opennextjs/cloudflare`)
- Cache TTLs are configured in `lib/api.ts` using Next.js fetch cache semantics
- OpenNext maps `revalidate` to Workers Cache API with `cacheTtl` and `cacheEverything`


### B-2: React 18 Streaming with Suspense

- Implemented at listing page: `<Suspense fallback={<LoadingGrid />}>` wraps `ProductsClient`
- Server component streams content while skeleton shows
- No client-side loading state for the initial page render

### B-3: Accessibility Audit (In Progress)

- Semantic HTML (nav, header, main, button, a)
- ARIA labels on interactive elements
- Focus rings for keyboard navigation
- Color contrast meets WCAG AA

---

## Future Improvements (2-Hour Sprint)

1. **Virtual Scrolling:** Replace pagination with intersection observer infinite scroll for smoother UX.
2. **Price Filtering:** Range slider for price with URL sync.
3. **Image Gallery:** Full-screen modal or carousel on product detail for additional images.
4. **Better Caching:** Service worker for offline browsing of cached products.
5. **Error Logging:** Integrate Sentry to track production errors.
6. **Metrics:** Add Web Vitals reporting with custom analytics.
7. **GraphQL API:** Swap DummyJSON for a real backend with proper schema.

---

## Live Demo

**Deployment URL:** 

- Cloudflare: `https://my-next-app.ademusa291.workers.dev/`

---

## License

This project is created for assessment purposes only.
