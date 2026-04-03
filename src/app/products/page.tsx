import { Suspense } from "react";

import ProductsGrid from "./_components/ProductsGrid";
import LoadingGrid from "./_components/LoadingGrid";

interface PageProps {
  searchParams: Promise<{
    search?: string;
    category?: string;
    page?: string;
  }>;
}


export const revalidate = 60;

// Explicit Cloudflare headers
export async function headers() {
  return {
    'Cache-Control': 'public, max-age=60, stale-while-revalidate=30',
  };
}

/**
 * Server component - renders page layout immediately
 * Uses Suspense to stream ProductsGrid after initial HTML
 */
export async function generateMetadata() {
  return {
    title: "Content Explorer - Discover Amazing Products",
    description:
      "Browse and search through thousands of products with detailed information, ratings, and pricing.",
    keywords: "products, ecommerce, shop, search, catalog",
  };
}

const ProductsPage = async ({ searchParams }: PageProps) => {
  return (
    <main className="min-h-screen bg-gray-50 py-8">
      <div className="container mx-auto px-4">
        <header className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Content Explorer</h1>
          <p className="mt-2 text-gray-700">
            Discover products across various categories
          </p>
        </header>

        {/* Stream the product grid - header renders immediately */}
        <Suspense fallback={<LoadingGrid />}>
          <ProductsGrid searchParams={searchParams} />
        </Suspense>
      </div>
    </main>
  );
};

export default ProductsPage;
