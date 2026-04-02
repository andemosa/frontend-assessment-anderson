"use client"

import { useEffect } from "react";

/**
 * Global error UI for the products route
 * Shows when the server component fails to render
 */
const ErrorComp = ({ error, reset }: { error: Error; reset: () => void }) => {
  useEffect(() => {
    console.error("Products page error:", error);
  }, [error]);

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="container mx-auto px-4">
        <div className="flex min-h-100 flex-col items-center justify-center rounded-lg border-2 border-dashed border-red-200 bg-red-50 p-8 text-center">
          <div className="mb-4 text-6xl">⚠️</div>
          <h2 className="mb-2 text-2xl font-bold text-red-800">
            Unable to Load Products
          </h2>
          <p className="mb-6 max-w-md text-red-700">
            {error.message ||
              "An unexpected error occurred while loading the product catalog."}
          </p>
          <button
            onClick={() => reset()}
            className="rounded-lg bg-red-600 px-6 py-3 font-medium text-white transition-colors hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-2"
          >
            Try Again
          </button>
        </div>
      </div>
    </div>
  );
};

export default ErrorComp;
