import {
  Product,
  ProductsResponse,
  ProductDetailResponse,
  SortBy,
  SortOrder,
  Category,
} from "@/types/product";

const BASE_URL = process.env.NEXT_PUBLIC_API_URL || "https://dummyjson.com";

/**
 * Lightweight API Error class
 */
class ApiError extends Error {
  constructor(
    public status: number,
    message: string,
  ) {
    super(message);
  }
}

/**
 * Fetch products with pagination, search, and filtering
 * Uses force-cache for 60 seconds to reduce API calls while keeping data relatively fresh
 */
export async function fetchProducts({
  limit = 20,
  skip = 0,
  search = "",
  category = "",
  sortBy,
  sortOrder,
  signal,
}: {
  limit?: number;
  skip?: number;
  search?: string;
  category?: string;
  sortBy?: SortBy;
  sortOrder?: SortOrder;
  signal?: AbortSignal;
}): Promise<ProductsResponse> {
  let endpoint = `${BASE_URL}/products`;

  // Determine correct endpoint
  if (search) {
    endpoint = `${BASE_URL}/products/search`;
  } else if (category) {
    endpoint = `${BASE_URL}/products/category/${category}`;
  }

  const params = new URLSearchParams({
    limit: limit.toString(),
    skip: skip.toString(),
  });

  if (search) params.append("q", search);
  if (sortBy) params.append("sortBy", sortBy);
  if (sortOrder) params.append("order", sortOrder);

  // Reduce payload size
  params.append(
    "select",
    "id,title,price,thumbnail,category,rating,brand,stock,discountPercentage",
  );

  const response = await fetch(`${endpoint}?${params}`, {
    signal,
    next: {
      revalidate: 60,
    },
    cf: { cacheEverything: true, cacheTtl: 60 },
  });

  if (!response.ok) {
    throw new ApiError(
      response.status,
      `Failed to fetch products: ${response.status} ${response.statusText}`,
    );
  }

  const data: ProductsResponse = await response.json();

  // Basic runtime validation
  if (!data || !Array.isArray(data.products)) {
    throw new Error("Invalid products response");
  }

  return data;
}

/**
 * Fetch a single product by ID
 * Uses force-cache for 5 minutes since product details don't change often
 */
export async function fetchProduct(id: number): Promise<ProductDetailResponse> {
  const response = await fetch(`${BASE_URL}/products/${id}`, {
    next: {
      // Product details are relatively static, cache for 5 minutes
      revalidate: 300,
    },
    cf: { cacheEverything: true, cacheTtl: 300 },
  });

  if (!response.ok) {
    if (response.status === 404) {
      throw new ApiError(404, "Product not found");
    }

    throw new ApiError(
      response.status,
      `Failed to fetch product: ${response.status} ${response.statusText}`,
    );
  }

  return response.json();
}

/**
 * Fetch all categories for filtering
 * DummyJSON returns array of category objects
 * Cache for 1 hour as categories rarely change
 */
export async function fetchCategories(): Promise<Category[]> {
  const response = await fetch(`${BASE_URL}/products/categories`, {
    next: {
      revalidate: 3600,
    },
    cf: { cacheEverything: true, cacheTtl: 3600 },
  });

  if (!response.ok) {
    throw new Error(
      `Failed to fetch categories: ${response.status} ${response.statusText}`,
    );
  }

  const categories: Category[] = await response.json();

  return categories;
}

/**
 * Search function with debounce-friendly interface
 * This is just a wrapper around fetchProducts but named for clarity
 */
export async function searchProducts(
  query: string,
  options: {
    limit?: number;
    skip?: number;
    category?: string;
    sortBy?: SortBy;
    sortOrder?: SortOrder;
    signal?: AbortSignal;
  } = {},
): Promise<ProductsResponse> {
  return fetchProducts({
    search: query,
    ...options,
  });
}
