import ProductsClient from "@/components/products/ProductsClient";

import { fetchProducts, fetchCategories } from "@/lib/api";
import { SortBy, SortOrder } from "@/types/product";

interface ProductsGridProps {
  searchParams: Promise<{
    search?: string;
    category?: string;
    page?: string;
    sortBy?: SortBy;
    order?: SortOrder;
  }>;
}

/**
 * Async server component that fetches product data.
 * Wrapped in Suspense by the parent page to enable streaming.
 */
const ProductsGrid = async ({ searchParams }: ProductsGridProps) => {
  const { search, category, page, sortBy, order } = await searchParams;

  const currentPage = page ? parseInt(page, 10) : 1;
  const skip = (currentPage - 1) * 20;

  const [productsData, categories] = await Promise.all([
    fetchProducts({
      limit: 20,
      skip,
      search: search || undefined,
      category: category || undefined,
      sortBy: sortBy || undefined,
      sortOrder: order || undefined,
    }),
    fetchCategories(),
  ]);

  return (
    <ProductsClient
      initialProducts={productsData.products}
      total={productsData.total}
      limit={productsData.limit}
      skip={productsData.skip}
      categories={categories}
    />
  );
};

export default ProductsGrid;
