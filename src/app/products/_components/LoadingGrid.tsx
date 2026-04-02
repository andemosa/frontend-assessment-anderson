import ProductCardSkeleton from "@/components/ui/ProductCardSkeleton";

/**
 * Loading skeleton with 8 cards
 * Shows while ProductsGrid is fetching data
 */
const LoadingGrid = () => {
  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="h-10 w-full max-w-md animate-pulse rounded-lg bg-gray-200" />
        <div className="h-10 min-w-50 animate-pulse rounded-lg bg-gray-200" />
      </div>
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {Array.from({ length: 8 }).map((_, i) => (
          <ProductCardSkeleton key={i} />
        ))}
      </div>
    </div>
  );
};

export default LoadingGrid;
