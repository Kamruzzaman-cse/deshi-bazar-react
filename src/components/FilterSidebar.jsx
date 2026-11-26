export default function FilterSidebar({ filters, setFilters, categories, counts, maxPrice }) {
  const update = (key, value) => setFilters((prev) => ({ ...prev, [key]: value }));

  return (
    <div className="space-y-8">
      <fieldset>
        <legend className="mb-3 font-display font-bold">Category</legend>
        <div className="space-y-1">
          {["All", ...categories].map((cat) => {
            const active = filters.category === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => update("category", cat)}
                aria-pressed={active}
                className={`flex w-full items-center justify-between rounded-lg px-3 py-2 text-left text-sm transition ${
                  active ? "bg-brand-tint font-semibold text-brand" : "hover:bg-mist"
                }`}
              >
                {cat}
                <span className="text-xs text-ink-soft">{counts[cat]}</span>
              </button>
            );
          })}
        </div>
      </fieldset>

      <fieldset>
        <legend className="mb-3 font-display font-bold">Price</legend>
        <input
          type="range"
          min="0"
          max={maxPrice}
          step="100"
          value={filters.maxPrice}
          onChange={(e) => update("maxPrice", Number(e.target.value))}
          className="w-full accent-brand"
          aria-label="Maximum price"
        />
        <p className="mt-1 text-sm text-ink-soft">Up to ৳{filters.maxPrice.toLocaleString("en-BD")}</p>
      </fieldset>

      <fieldset>
        <legend className="mb-3 font-display font-bold">Rating</legend>
        <label className="flex cursor-pointer items-center gap-2 text-sm">
          <input
            type="checkbox"
            checked={filters.topRated}
            onChange={(e) => update("topRated", e.target.checked)}
            className="h-4 w-4 accent-brand"
          />
          4.7 stars and above
        </label>
      </fieldset>
    </div>
  );
}
