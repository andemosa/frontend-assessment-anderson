"use client";

import dynamic from "next/dynamic";
import { useRouter, useSearchParams, usePathname } from "next/navigation";

import ProductCard from "./ProductCard";
import ErrorBoundary from "@/components/ui/ErrorBoundary";
import { Category, Product } from "@/types/product";

// Lazy-load SearchAndFilter
const SearchAndFilter = dynamic(
  () => import("./SearchAndFilter").then((mod) => mod.default),
  {
    loading: () => (
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative skeleton h-10 w-full max-w-md" />
        <div className="skeleton h-10 min-w-50" />
      </div>
    ),
    ssr: false,
  },
);


interface ProductsClientProps {
  initialProducts: Product[];
  total: number;
  limit: number;
  skip: number;
  categories: Category[];
}

const ProductsClient = ({
  initialProducts,
  total,
  limit,
  skip,
  categories,
}: ProductsClientProps) => {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  
  const currentSearch = searchParams.get("search") || "";
  const currentPage = limit ? Math.floor(skip / limit) + 1 : 1;
  const totalPages = Math.ceil(total / limit);

  const handlePageChange = (newPage: number) => {
    const params = new URLSearchParams(searchParams.toString());
    params.set("page", newPage.toString());

    router.replace(`${pathname}?${params.toString()}`, {
      scroll: false,
    });
  };

  const clearFilters = () => {
    router.replace(pathname, { scroll: false });
  };

  return (
    <div className="space-y-6">
      <ErrorBoundary
        fallback={<div className="skeleton h-10 w-full max-w-md" />}
      >
        <SearchAndFilter
          categories={categories}
          initialSearch={currentSearch}
        />
      </ErrorBoundary>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        <ErrorBoundary
          fallback={
            <p className="col-span-full text-center text-gray-600">
              Failed to load product card
            </p>
          }
        >
          {initialProducts.map((product, index) => (
            <ProductCard
              key={product.id}
              product={product}
              priority={index < 4}
            />
          ))}
        </ErrorBoundary>
      </div>

      {!initialProducts?.length && (
        <div className="flex min-h-75 flex-col items-center justify-center rounded-lg border-2 border-dashed border-gray-300 p-8 text-center">
          <div className="mb-4 text-6xl">🔍</div>
          <h2 className="mb-2 text-xl font-semibold text-gray-900">
            No products found
          </h2>
          <p className="text-gray-700">Try adjusting your search or filters.</p>
          <button
            onClick={clearFilters}
            className="mt-4 rounded-lg bg-blue-600 px-6 py-2 font-medium text-white hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            Clear Filters
          </button>
        </div>
      )}

      {totalPages > 1 ? (
        <div className="flex items-center justify-center gap-2 text-sm sm:text-base text-black">
          <button
            onClick={() => currentPage > 1 && handlePageChange(currentPage - 1)}
            disabled={currentPage === 1}
            className="rounded-lg border border-gray-300 px-4 py-2 disabled:opacity-50 hover:bg-gray-50"
          >
            Previous
          </button>

          <span className="px-4 py-2 text-gray-600">
            Page {currentPage} of {totalPages}
          </span>

          <button
            onClick={() =>
              currentPage < totalPages && handlePageChange(currentPage + 1)
            }
            disabled={currentPage >= totalPages}
            className="rounded-lg border border-gray-300 px-4 py-2 disabled:opacity-50 hover:bg-gray-50"
          >
            Next
          </button>
        </div>
      ) : null}
    </div>
  );
};

export default ProductsClient;
