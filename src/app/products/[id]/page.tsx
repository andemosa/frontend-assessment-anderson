import { notFound } from "next/navigation";
import Link from "next/link";
import { Metadata } from "next";

import ImageWithFallback from "@/components/ui/ImageWithFallback";

import { fetchProduct } from "@/lib/api";

interface PageProps {
  params: Promise<{
    id: string;
  }>;
}

/**
 * Generate metadata for SEO
 */
export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { id } = await params;
  const productId = parseInt(id, 10);

  try {
    const product = await fetchProduct(productId);

    return {
      title: `${product.title} | Content Explorer`,
      description: product.description.substring(0, 160),
      openGraph: {
        title: product.title,
        description: product.description.substring(0, 160),
        images: [
          {
            url: product.thumbnail,
            width: 300,
            height: 300,
            alt: product.title,
          },
        ],
        type: "website",
      },
      twitter: {
        card: "summary_large_image",
        title: product.title,
        description: product.description.substring(0, 160),
        images: [product.thumbnail],
      },
    };
  } catch {
    return {
      title: "Product Not Found | Content Explorer",
      description: "The requested product could not be found.",
    };
  }
}

/**
 * Server component for product detail page
 * Fetches data server-side with proper caching
 */
const ProductDetailPage = async ({ params }: PageProps) => {
  const { id } = await params;
  const productId = parseInt(id, 10);

  if (isNaN(productId)) {
    notFound();
  }

  let product;
  try {
    product = await fetchProduct(productId);
  } catch (error) {
    if (error instanceof Error && error.message === "Product not found") {
      notFound();
    }
    throw error;
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="container mx-auto px-4">
        <nav className="mb-6" aria-label="Breadcrumb">
          <ol className="flex items-center space-x-2 text-sm text-gray-500">
            <li>
              <Link
                href="/products"
                className="text-blue-600 hover:text-blue-800 focus:outline-none focus:underline"
              >
                Products
              </Link>
            </li>
            <li aria-hidden="true">
              <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 20 20">
                <path
                  fillRule="evenodd"
                  d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z"
                  clipRule="evenodd"
                />
              </svg>
            </li>
            <li
              className="truncate font-medium text-gray-900"
              aria-current="page"
            >
              {product.title}
            </li>
          </ol>
        </nav>

        <div className="rounded-lg bg-white p-6 shadow-lg sm:flex">
          <div className="mb-6 sm:mb-0 sm:mr-8 sm:w-1/2">
            <div className="relative aspect-square overflow-hidden rounded-lg bg-gray-100">
              <ImageWithFallback
                src={product.thumbnail}
                alt={product.title}
                fill
                preload
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
            {product.images && product.images.length > 1 && (
              <div className="mt-4 grid grid-cols-4 gap-2">
                {product.images.slice(0, 4).map((img, idx) => (
                  <div
                    key={idx}
                    className="relative aspect-square overflow-hidden rounded-md bg-gray-100"
                  >
                    <ImageWithFallback
                      src={img}
                      alt={`${product.title} view ${idx + 1}`}
                      fill
                      sizes="(max-width: 768px) 25vw, 12vw"
                      className="object-cover"
                    />
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="flex-1">
            <div className="mb-2">
              <span className="rounded-full bg-blue-100 px-3 py-1 text-sm font-medium text-blue-800">
                {product.category}
              </span>
            </div>

            <h1 className="mb-4 text-3xl font-bold text-gray-900">
              {product.title}
            </h1>

            <div className="mb-4 flex items-center gap-4">
              <div className="flex items-center text-yellow-500">
                <span className="text-lg font-semibold">
                  ★ {product.rating.toFixed(1)}
                </span>
              </div>
              {product.brand ? (
                <>
                  <span className="text-gray-500">|</span>
                  <span className="text-gray-600">{product.brand}</span>
                </>
              ) : null}
            </div>

            <div className="mb-6">
              <div className="flex items-baseline gap-3">
                <span className="text-4xl font-bold text-gray-900">
                  ${product.price.toFixed(2)}
                </span>
                {product.discountPercentage > 0 && (
                  <span className="text-xl text-green-600">
                    {product.discountPercentage.toFixed(0)}% off
                  </span>
                )}
              </div>
              {product.discountPercentage > 0 && (
                <p className="mt-1 text-sm text-gray-500">
                  Original price: $
                  {(
                    product.price /
                    (1 - product.discountPercentage / 100)
                  ).toFixed(2)}
                </p>
              )}
            </div>

            <div className="mb-6">
              <h2 className="mb-2 text-lg font-semibold text-gray-900">
                Description
              </h2>
              <p className="text-gray-600 leading-relaxed">
                {product.description}
              </p>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="rounded-lg bg-gray-50 p-4">
                <p className="text-sm text-gray-500">Stock Status</p>
                <p
                  className={`font-semibold ${product.stock > 0 ? "text-green-600" : "text-red-600"}`}
                >
                  {product.stock > 0
                    ? `${product.stock} available`
                    : "Out of stock"}
                </p>
              </div>
              {product.brand ? (
                <div className="rounded-lg bg-gray-50 p-4">
                  <p className="text-sm text-gray-500">Brand</p>
                  <p className="font-semibold text-gray-900">{product.brand}</p>
                </div>
              ) : null}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetailPage;
