"use client";

import { Suspense, useEffect, useState, useCallback } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { Search, SlidersHorizontal, RotateCcw, ChevronLeft, ChevronRight } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ProductCard from "@/components/ProductCard";
import api from "@/lib/api";

function ExploreProductsContent() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const [products, setProducts] = useState([]);
  const [meta, setMeta] = useState({ categories: [], fileTypes: [] });
  const [pagination, setPagination] = useState({
    total: 0,
    page: 1,
    limit: 9,
    totalPages: 1,
  });
  const [loading, setLoading] = useState(true);

  const [filters, setFilters] = useState({
    q: searchParams.get("q") || "",
    category: searchParams.get("category") || "all",
    minPrice: searchParams.get("minPrice") || "",
    maxPrice: searchParams.get("maxPrice") || "",
    rating: searchParams.get("rating") || "",
    fileType: searchParams.get("fileType") || "all",
    sort: searchParams.get("sort") || "newest",
    page: Number(searchParams.get("page")) || 1,
  });

  // Sync local state if user navigates from HeroSearch
  useEffect(() => {
    setFilters({
      q: searchParams.get("q") || "",
      category: searchParams.get("category") || "all",
      minPrice: searchParams.get("minPrice") || "",
      maxPrice: searchParams.get("maxPrice") || "",
      rating: searchParams.get("rating") || "",
      fileType: searchParams.get("fileType") || "all",
      sort: searchParams.get("sort") || "newest",
      page: Number(searchParams.get("page")) || 1,
    });
  }, [searchParams]);

  // Fetch filter metadata
  useEffect(() => {
    api
      .get("/api/products/meta")
      .then((res) => {
        if (res.data?.success) {
          setMeta({
            categories: res.data.categories || [],
            fileTypes: res.data.fileTypes || [],
          });
        }
      })
      .catch(() => {});
  }, []);

  // Push updated query params to URL
  const updateUrl = useCallback(
    (nextFilters) => {
      const params = new URLSearchParams();
      Object.entries(nextFilters).forEach(([key, value]) => {
        if (value !== "" && value !== "all" && !(key === "page" && Number(value) === 1)) {
          params.set(key, String(value));
        }
      });
      const qs = params.toString();
      router.push(qs ? `/products?${qs}` : "/products");
    },
    [router]
  );

  // Fetch matching products from backend
  useEffect(() => {
    const fetchProducts = async () => {
      setLoading(true);
      try {
        const params = {
          q: searchParams.get("q") || "",
          category: searchParams.get("category") || "",
          minPrice: searchParams.get("minPrice") || "",
          maxPrice: searchParams.get("maxPrice") || "",
          rating: searchParams.get("rating") || "",
          fileType: searchParams.get("fileType") || "",
          sort: searchParams.get("sort") || "newest",
          page: searchParams.get("page") || "1",
          limit: "9",
        };
        const { data } = await api.get("/api/products", { params });
        setProducts(data?.data || []);
        if (data?.pagination) setPagination(data.pagination);
      } catch (err) {
        console.error("Failed to fetch products:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchProducts();
  }, [searchParams]);

  const handleApplySearch = (e) => {
    e.preventDefault();
    updateUrl({ ...filters, page: 1 });
  };

  const handleFilterChange = (key, value) => {
    const next = { ...filters, [key]: value, page: 1 };
    setFilters(next);
    updateUrl(next);
  };

  const handleReset = () => {
    const reset = {
      q: "",
      category: "all",
      minPrice: "",
      maxPrice: "",
      rating: "",
      fileType: "all",
      sort: "newest",
      page: 1,
    };
    setFilters(reset);
    router.push("/products");
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      {/* Header & Search */}
      <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
        <div>
          <h1 className="text-3xl font-bold text-white">Explore Digital Products</h1>
          <p className="mt-1 text-sm text-slate-400">
            Showing {products.length} of {pagination.total} approved assets
          </p>
        </div>

        <form onSubmit={handleApplySearch} className="flex w-full max-w-md items-center gap-2">
          <div className="flex flex-1 items-center gap-2 rounded-xl border border-slate-700 bg-slate-900 px-3.5 py-2.5 focus-within:border-sky-500">
            <Search className="h-4 w-4 text-sky-400" />
            <input
              type="text"
              value={filters.q}
              onChange={(e) => setFilters({ ...filters, q: e.target.value })}
              placeholder="Search name, description, tags..."
              className="w-full bg-transparent text-sm text-white placeholder-slate-500 outline-none"
            />
          </div>
          <button type="submit" className="pm-btn-primary px-4 py-2.5 text-sm">
            Search
          </button>
        </form>
      </div>

      {/* Filters & Sorting Bar */}
      <div className="mt-8 rounded-2xl border border-slate-800 bg-[#111827] p-5">
        <div className="mb-4 flex items-center justify-between">
          <span className="inline-flex items-center gap-2 text-sm font-semibold text-white">
            <SlidersHorizontal className="h-4 w-4 text-sky-400" /> Filters &amp; Sorting
          </span>
          <button
            onClick={handleReset}
            className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-400 transition hover:text-sky-400"
          >
            <RotateCcw className="h-3.5 w-3.5" /> Reset All
          </button>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-6">
          <select
            value={filters.category}
            onChange={(e) => handleFilterChange("category", e.target.value)}
            className="rounded-xl border border-slate-700 bg-slate-950 px-3 py-2.5 text-sm text-white outline-none focus:border-sky-500"
          >
            <option value="all">All Categories</option>
            {meta.categories.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>

          <select
            value={filters.fileType}
            onChange={(e) => handleFilterChange("fileType", e.target.value)}
            className="rounded-xl border border-slate-700 bg-slate-950 px-3 py-2.5 text-sm text-white outline-none focus:border-sky-500"
          >
            <option value="all">All File Types</option>
            {meta.fileTypes.map((ft) => (
              <option key={ft} value={ft}>
                {ft}
              </option>
            ))}
          </select>

          <input
            type="number"
            min="0"
            value={filters.minPrice}
            onChange={(e) => handleFilterChange("minPrice", e.target.value)}
            placeholder="Min Price ($)"
            className="rounded-xl border border-slate-700 bg-slate-950 px-3 py-2.5 text-sm text-white placeholder-slate-500 outline-none focus:border-sky-500"
          />

          <input
            type="number"
            min="0"
            value={filters.maxPrice}
            onChange={(e) => handleFilterChange("maxPrice", e.target.value)}
            placeholder="Max Price ($)"
            className="rounded-xl border border-slate-700 bg-slate-950 px-3 py-2.5 text-sm text-white placeholder-slate-500 outline-none focus:border-sky-500"
          />

          <select
            value={filters.rating}
            onChange={(e) => handleFilterChange("rating", e.target.value)}
            className="rounded-xl border border-slate-700 bg-slate-950 px-3 py-2.5 text-sm text-white outline-none focus:border-sky-500"
          >
            <option value="">Any Rating</option>
            <option value="4">4★ &amp; Up</option>
            <option value="3">3★ &amp; Up</option>
            <option value="2">2★ &amp; Up</option>
          </select>

          <select
            value={filters.sort}
            onChange={(e) => handleFilterChange("sort", e.target.value)}
            className="rounded-xl border border-slate-700 bg-slate-950 px-3 py-2.5 text-sm text-white outline-none focus:border-sky-500"
          >
            <option value="newest">Recently Added</option>
            <option value="popular">Best Selling</option>
            <option value="price_asc">Price: Low to High</option>
            <option value="price_desc">Price: High to Low</option>
          </select>
        </div>
      </div>

      {/* Product Grid */}
      {loading ? (
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {[...Array(6)].map((_, i) => (
            <div key={i} className="h-80 animate-pulse rounded-2xl bg-slate-800/70" />
          ))}
        </div>
      ) : products.length > 0 ? (
        <>
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {products.map((product) => (
              <ProductCard key={product._id} product={product} />
            ))}
          </div>

          {/* Pagination */}
          {pagination.totalPages > 1 && (
            <div className="mt-10 flex items-center justify-center gap-2">
              <button
                disabled={pagination.page <= 1}
                onClick={() => updateUrl({ ...filters, page: pagination.page - 1 })}
                className="flex items-center gap-1 rounded-xl border border-slate-700 bg-slate-900 px-3.5 py-2 text-sm text-slate-200 disabled:opacity-40"
              >
                <ChevronLeft className="h-4 w-4" /> Prev
              </button>

              {[...Array(pagination.totalPages)].map((_, idx) => {
                const pageNum = idx + 1;
                return (
                  <button
                    key={pageNum}
                    onClick={() => updateUrl({ ...filters, page: pageNum })}
                    className={`h-10 w-10 rounded-xl text-sm font-semibold transition ${
                      pagination.page === pageNum
                        ? "bg-sky-500 text-white"
                        : "border border-slate-800 bg-slate-900 text-slate-300 hover:border-sky-500/60"
                    }`}
                  >
                    {pageNum}
                  </button>
                );
              })}

              <button
                disabled={pagination.page >= pagination.totalPages}
                onClick={() => updateUrl({ ...filters, page: pagination.page + 1 })}
                className="flex items-center gap-1 rounded-xl border border-slate-700 bg-slate-900 px-3.5 py-2 text-sm text-slate-200 disabled:opacity-40"
              >
                Next <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          )}
        </>
      ) : (
        <div className="mt-10 rounded-2xl border border-slate-800 bg-[#111827] p-12 text-center">
          <h3 className="text-lg font-semibold text-white">No matching products found</h3>
          <p className="mt-2 text-sm text-slate-400">
            Try adjusting your search keywords or resetting the filters.
          </p>
          <button onClick={handleReset} className="pm-btn-primary mt-5 px-5 py-2.5 text-sm">
            Clear Filters
          </button>
        </div>
      )}
    </div>
  );
}

export default function ProductsPage() {
  return (
    <div className="flex min-h-screen flex-col bg-[#0b1120]">
      <Navbar />
      <main className="flex-1">
        <Suspense
          fallback={
            <div className="flex min-h-[60vh] items-center justify-center">
              <span className="loading loading-spinner loading-lg text-sky-400" />
            </div>
          }
        >
          <ExploreProductsContent />
        </Suspense>
      </main>
      <Footer />
    </div>
  );
}