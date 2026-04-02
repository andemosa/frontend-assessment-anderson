/**
 * Skeleton loader for ProductCard component
 * Mimics the layout of ProductCard for smooth loading transitions
 */

const ProductCardSkeleton = () => {
  return (
    <div className="flex flex-col overflow-hidden rounded-lg border bg-white shadow-sm animate-pulse">
      <div className="relative aspect-square w-full bg-gray-200" />

      <div className="flex flex-1 flex-col p-4">
        <div className="h-4 w-3/4 rounded bg-gray-200" />
        <div className="mt-1 h-4 w-1/2 rounded bg-gray-200" />

        <div className="mt-2 flex gap-2">
          <div className="h-5 w-16 rounded-full bg-gray-200" />
          <div className="h-4 w-12 rounded bg-gray-200" />
        </div>

        <div className="mt-auto pt-3">
          <div className="h-6 w-24 rounded bg-gray-200" />
          <div className="mt-1 h-3 w-20 rounded bg-gray-200" />
        </div>
      </div>
    </div>
  );
};

export default ProductCardSkeleton;
