function FilterBox({
  search,
  setSearch,
  typeFilter,
  setTypeFilter,
  categoryFilter,
  setCategoryFilter,
  types,
  categories,
  resetFilters,
}) {
  const inputClasses =
    "w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 outline-none transition-all duration-200 focus:border-emerald-500 focus:bg-white focus:ring-2 focus:ring-emerald-500/20";

  return (
    <div className="mx-auto mb-10 max-w-7xl rounded-2xl border border-slate-200/80 bg-white p-6 shadow-sm transition-shadow duration-300 hover:shadow-md animate-fadeUp delay-200">
      <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
        {/* Search */}
        <div>
          <label
            htmlFor="product-search"
            className="mb-2 block text-sm font-semibold text-slate-700"
          >
            Search Product
          </label>

          <input
            id="product-search"
            type="text"
            placeholder="Search by name, composition..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className={inputClasses}
          />
        </div>

        {/* Type */}
        <div>
          <label
            htmlFor="product-type"
            className="mb-2 block text-sm font-semibold text-slate-700"
          >
            Product Type
          </label>

          <select
            id="product-type"
            value={typeFilter}
            onChange={(e) => setTypeFilter(e.target.value)}
            className={inputClasses}
          >
            {types.map((type) => (
              <option key={type} value={type}>
                {type}
              </option>
            ))}
          </select>
        </div>

        {/* Category */}
        <div>
          <label
            htmlFor="product-category"
            className="mb-2 block text-sm font-semibold text-slate-700"
          >
            Category
          </label>

          <select
            id="product-category"
            value={categoryFilter}
            onChange={(e) => setCategoryFilter(e.target.value)}
            className={inputClasses}
          >
            {categories.map((category) => (
              <option key={category} value={category}>
                {category}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Reset Button */}
      <div className="mt-5 flex justify-end">
        <button
          type="button"
          onClick={resetFilters}
          className="cursor-pointer rounded-full bg-slate-900 px-6 py-2.5 text-sm font-semibold text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-emerald-600"
        >
          Reset Filters
        </button>
      </div>
    </div>
  );
}

export default FilterBox;
