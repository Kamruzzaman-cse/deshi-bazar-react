import { useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import products from "../data/products.json";
import ProductCard from "../components/ProductCard";
import FilterSidebar from "../components/FilterSidebar";
import { CloseIcon } from "../components/Icons";

const categories = [...new Set(products.map((p) => p.category))];
const MAX_PRICE = Math.ceil(Math.max(...products.map((p) => p.price)) / 500) * 500;
const counts = Object.fromEntries([
  ["All", products.length],
  ...categories.map((c) => [c, products.filter((p) => p.category === c).length]),
]);
const SORTS = {
  default: "Featured",
  "price-asc": "Price: low to high",
  "price-desc": "Price: high to low",
  rating: "Top rated",
};

export default function Shop() {
  const [searchParams] = useSearchParams();
  const initial = {
    search: searchParams.get("q") ?? "",
    category: categories.includes(searchParams.get("category")) ? searchParams.get("category") : "All",
    maxPrice: MAX_PRICE,
    topRated: false,
    sort: SORTS[searchParams.get("sort")] ? searchParams.get("sort") : "default",
  };
  const [filters, setFilters] = useState(initial);
  const [showFilters, setShowFilters] = useState(false);

  const filtered = useMemo(() => {
    const q = filters.search.toLowerCase();
    let list = products.filter(
      (p) =>
        (p.name.toLowerCase().includes(q) || p.category.toLowerCase().includes(q)) &&
        (filters.category === "All" || p.category === filters.category) &&
        p.price <= filters.maxPrice &&
        (!filters.topRated || p.rating >= 4.7)
    );
    if (filters.sort === "price-asc") list = [...list].sort((a, b) => a.price - b.price);
    if (filters.sort === "price-desc") list = [...list].sort((a, b) => b.price - a.price);
    if (filters.sort === "rating") list = [...list].sort((a, b) => b.rating - a.rating);
    return list;
  }, [filters]);

  const update = (key, value) => setFilters((prev) => ({ ...prev, [key]: value }));
  const reset = () => setFilters({ ...initial, search: "", category: "All", sort: "default" });

  const chips = [
    filters.search && { label: `"${filters.search}"`, clear: () => update("search", "") },
    filters.category !== "All" && { label: filters.category, clear: () => update("category", "All") },
    filters.maxPrice < MAX_PRICE && {
      label: `Up to ৳${filters.maxPrice.toLocaleString("en-BD")}`,
      clear: () => update("maxPrice", MAX_PRICE),
    },
    filters.topRated && { label: "4.7+ stars", clear: () => update("topRated", false) },
  ].filter(Boolean);

  const title = filters.category === "All" ? "All products" : filters.category;

  return (
    <div className="mx-auto max-w-6xl px-4 py-10">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-4xl font-extrabold">{title}</h1>
          <p className="mt-1 text-ink-soft">{filtered.length} products</p>
        </div>
        <div className="flex items-center gap-3">
          <button
            onClick={() => setShowFilters(true)}
            className="rounded-full border border-stone-300 px-4 py-2 text-sm font-semibold md:hidden"
          >
            Filters{chips.length > 0 && ` (${chips.length})`}
          </button>
          <label className="flex items-center gap-2 text-sm">
            <span className="hidden text-ink-soft sm:inline">Sort by</span>
            <select
              value={filters.sort}
              onChange={(e) => update("sort", e.target.value)}
              className="rounded-full border border-stone-300 bg-white px-4 py-2 text-sm font-medium outline-none focus:border-brand"
            >
              {Object.entries(SORTS).map(([value, label]) => (
                <option key={value} value={value}>{label}</option>
              ))}
            </select>
          </label>
        </div>
      </div>

      <div className="stitch my-6 text-stone-300" />

      <div className="grid gap-10 md:grid-cols-[220px_1fr]">
        <aside className="hidden md:block">
          <FilterSidebar filters={filters} setFilters={setFilters} categories={categories} counts={counts} maxPrice={MAX_PRICE} />
        </aside>

        {showFilters && (
          <div className="fixed inset-0 z-40 md:hidden" role="dialog" aria-modal="true" aria-label="Filters">
            <div className="absolute inset-0 bg-ink/40" onClick={() => setShowFilters(false)} />
            <div className="toast-in absolute inset-x-0 bottom-0 max-h-[85vh] overflow-y-auto rounded-t-3xl bg-white p-6">
              <div className="mb-6 flex items-center justify-between">
                <h2 className="text-xl font-bold">Filters</h2>
                <button onClick={() => setShowFilters(false)} aria-label="Close filters"><CloseIcon /></button>
              </div>
              <FilterSidebar filters={filters} setFilters={setFilters} categories={categories} counts={counts} maxPrice={MAX_PRICE} />
              <button
                onClick={() => setShowFilters(false)}
                className="mt-8 w-full rounded-full bg-brand py-3 font-semibold text-white"
              >
                Show {filtered.length} products
              </button>
            </div>
          </div>
        )}

        <section>
          {chips.length > 0 && (
            <div className="mb-6 flex flex-wrap items-center gap-2">
              {chips.map((chip) => (
                <button
                  key={chip.label}
                  onClick={chip.clear}
                  className="flex items-center gap-1.5 rounded-full bg-brand-tint px-3 py-1.5 text-sm font-medium text-brand hover:bg-brand hover:text-white"
                  aria-label={`Remove filter ${chip.label}`}
                >
                  {chip.label} <CloseIcon width="14" height="14" />
                </button>
              ))}
              <button onClick={reset} className="px-2 text-sm font-medium text-ink-soft underline hover:text-ink">
                Clear all
              </button>
            </div>
          )}

          {filtered.length === 0 ? (
            <div className="rounded-3xl border-2 border-dashed border-stone-300 p-12 text-center">
              <h2 className="text-2xl font-bold">No products match these filters</h2>
              <p className="mt-2 text-ink-soft">Try a different search word or remove a filter.</p>
              <button onClick={reset} className="mt-6 rounded-full bg-brand px-6 py-3 font-semibold text-white hover:bg-brand-dark">
                Clear all filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-2 gap-x-5 gap-y-10 lg:grid-cols-3">
              {filtered.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
