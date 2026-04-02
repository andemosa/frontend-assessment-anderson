import Link from "next/link";

import ImageWithFallback from "@/components/ui/ImageWithFallback";

import { Product } from "@/types/product";

interface ProductCardProps {
  product: Product;
  priority?: boolean;
}

/**
 * ProductCard displays a product in the listing grid.
 * Uses next/image for optimized loading with proper dimensions.
 * Graceful fallback for image errors.
 */
const ProductCard = ({ product, priority = false }: ProductCardProps) => {
  return (
    <Link
      href={`/products/${product.id}`}
      className="group relative flex flex-col overflow-hidden rounded-lg border bg-white shadow-sm transition-all hover:shadow-md focus:outline-none"
      aria-label={`View details for ${product.title}`}
    >
      {/* Image container with fixed aspect ratio */}
      <div className="relative aspect-square w-full overflow-hidden bg-gray-100">
        <ImageWithFallback
          src={product.thumbnail}
          alt={product.title}
          fill
          preload={priority}
          fetchPriority={priority ? "high" : "auto"}
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="object-cover transition-transform duration-300 group-hover:scale-105"
        />
        {product.stock === 0 ? (
          <div className="absolute inset-0 flex items-center justify-center bg-black bg-opacity-60">
            <span className="rounded bg-red-500 px-3 py-1 text-sm font-semibold text-white">
              Out of Stock
            </span>
          </div>
        ) : null}
      </div>

      <div className="flex flex-1 flex-col p-4">
        <h2 className="line-clamp-2 text-sm font-medium text-gray-900 group-hover:text-blue-600">
          {product.title}
        </h2>

        <div className="mt-2 flex items-center gap-2">
          <span className="rounded-full bg-blue-100 px-2 py-1 text-xs font-medium text-blue-800">
            {product.category}
          </span>
          <span className="flex items-center text-xs text-yellow-500">
            ★ {product.rating.toFixed(1)}
          </span>
        </div>

        <div className="mt-auto pt-3">
          <div className="flex items-center gap-2">
            <span className="text-lg font-bold text-gray-900">
              ${product.price.toFixed(2)}
            </span>
            {product.discountPercentage > 0 ? (
              <span className="text-sm text-green-600">
                -{product.discountPercentage.toFixed(0)}%
              </span>
            ) : null}
          </div>
          <p className="mt-1 text-xs text-gray-500">{product.brand}</p>
        </div>
      </div>
    </Link>
  );
};

export default ProductCard;
