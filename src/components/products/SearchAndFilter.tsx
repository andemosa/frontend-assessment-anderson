import { useRouter, usePathname, useSearchParams } from "next/navigation";
import { useState, useRef } from "react";

import { Category } from "@/types/product";

interface SearchAndFilterProps {
  categories: Category[];
  initialSearch: string;
}

const SearchAndFilter = ({
  categories,
  initialSearch,
}: SearchAndFilterProps) => {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const [search, setSearch] = useState(initialSearch);

  // Debounce ref persists across renders
  const debounceRef = useRef<NodeJS.Timeout | null>(null);

  const updateURL = (paramsObj: Record<string, string | undefined>) => {
    const params = new URLSearchParams(searchParams.toString());

    Object.entries(paramsObj).forEach(([key, value]) => {
      if (value) {
        params.set(key, value);
      } else {
        params.delete(key);
      }
    });

    const query = params.toString();
    router.replace(query ? `${pathname}?${query}` : pathname, {
      scroll: false,
    });
  };

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setSearch(value);

    if (debounceRef.current) {
      clearTimeout(debounceRef.current);
    }

    debounceRef.current = setTimeout(() => {
      updateURL({
        search: value || undefined,
        category: value ? undefined : searchParams.get("category") || undefined,
        page: undefined, // Reset page when search changes
      });
    }, 300);
  };

  const handleCategoryChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const value = e.target.value;

    setSearch(""); // Clear search state
    updateURL({
      category: value || undefined,
      search: undefined,
      page: undefined, // Reset page when category changes
    });
  };

  return (
    <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between text-black">
      <div className="relative flex-1 max-w-md">
        <label htmlFor="search" className="sr-only">
          Search products
        </label>

        <input
          type="text"
          id="search"
          value={search}
          onChange={handleSearchChange}
          placeholder="Search products..."
          className="w-full rounded-lg border border-gray-300 px-4 py-2 pl-10 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
          aria-label="Search products"
        />

        <svg
          className="absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-gray-400"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
          />
        </svg>
      </div>

      <div className="min-w-50">
        <label htmlFor="category" className="sr-only">
          Filter by category
        </label>

        <select
          id="category"
          value={searchParams.get("category") || ""}
          onChange={handleCategoryChange}
          className="w-full rounded-lg border border-gray-300 px-4 py-2 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
          aria-label="Filter by category"
        >
          <option value="">All Categories</option>
          {categories.map((category) => (
            <option key={category.slug} value={category.slug}>
              {category.name}
            </option>
          ))}
        </select>
      </div>
    </div>
  );
};

export default SearchAndFilter;
