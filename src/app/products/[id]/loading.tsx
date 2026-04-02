const ProductDetailLoading = () => {
  return (
    <div className="min-h-screen bg-gray-50 py-8 animate-pulse">
      <div className="container mx-auto px-4 space-y-6">
        <div className="h-4 w-1/3 rounded bg-gray-200" />

        <div className="sm:flex sm:gap-8">
          <div className="mb-6 sm:mb-0 sm:w-1/2">
            <div className="aspect-square rounded-lg bg-gray-200" />
            <div className="mt-4 grid grid-cols-4 gap-2">
              {Array.from({ length: 4 }).map((_, idx) => (
                <div
                  key={idx}
                  className="aspect-square rounded-md bg-gray-200"
                />
              ))}
            </div>
          </div>

          <div className="flex-1 space-y-4">
            <div className="h-5 w-1/4 rounded bg-gray-200" />
            <div className="h-10 w-3/4 rounded bg-gray-200" />
            <div className="flex gap-4">
              <div className="h-6 w-16 rounded bg-gray-200" />
              <div className="h-6 w-24 rounded bg-gray-200" />
            </div>
            <div className="h-8 w-1/3 rounded bg-gray-200" />
            <div className="h-20 w-full rounded bg-gray-200" />
            <div className="grid grid-cols-2 gap-4">
              <div className="h-16 rounded bg-gray-200" />
              <div className="h-16 rounded bg-gray-200" />
            </div>
            <div className="h-12 w-full rounded bg-gray-200 mt-4" />
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetailLoading;
