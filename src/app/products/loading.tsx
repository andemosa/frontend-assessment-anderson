import ProductCardSkeleton from "@/components/ui/ProductCardSkeleton";

/**
 * Default loading UI for the products page
 * Shows 8 skeleton cards in a responsive grid
 */
const Loading = () => {
  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="container mx-auto px-4">
        <header className="mb-8">
          <div className="skeleton h-8 w-64 rounded" />
          <div className="skeleton mt-2 h-4 w-96 rounded" />
        </header>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {Array.from({ length: 8 }).map((_, i) => (
            <ProductCardSkeleton key={i} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default Loading;
