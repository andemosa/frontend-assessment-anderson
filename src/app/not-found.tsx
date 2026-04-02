import Link from "next/link";

const PageNotFound = () => {
  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="container mx-auto px-4">
        <div className="flex min-h-100 flex-col items-center justify-center rounded-lg border-2 border-dashed border-gray-300 p-8 text-center">
          <div className="mb-4 text-6xl">❓</div>
          <h2 className="mb-2 text-2xl font-bold text-gray-900">
            Page Not Found
          </h2>
          <p className="mb-6 max-w-md text-gray-600">
            The Page you&apos;re looking for doesn&apos;t exist or has been
            removed.
          </p>
          <Link
            href="/products"
            className="rounded-lg bg-blue-600 px-6 py-3 font-semibold text-white transition-colors hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
          >
            Browse Products
          </Link>
        </div>
      </div>
    </div>
  );
};

export default PageNotFound;
