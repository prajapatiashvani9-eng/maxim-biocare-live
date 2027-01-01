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
    "w-full min-w-0 rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-base text-slate-900 outline-none transition-all duration-200 focus:border-emerald-500 focus:bg-white focus:ring-2 focus:ring-emerald-500/20 sm:px-4 sm:py-3 sm:text-sm";

  return (
    <div className="mx-auto mb-6 max-w-7xl rounded-2xl border border-slate-200/80 bg-white p-4 shadow-sm transition-shadow duration-300 hover:shadow-md sm:mb-10 sm:p-6 animate-fadeUp delay-200">
      <div className="grid grid-cols-2 gap-3 sm:gap-5 md:grid-cols-3">
        <div className="col-span-2 md:col-span-1">
          <label
            htmlFor="product-search"
            className="mb-1.5 block text-xs font-semibold text-slate-700 sm:mb-2 sm:text-sm"
          >
            Search Product
          </label>

          <input
            id="product-search"
            type="text"
            placeholder="Search name or composition..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className={inputClasses}
          />
        </div>

        <div className="min-w-0">
          <label
            htmlFor="product-type"
            className="mb-1.5 block text-xs font-semibold text-slate-700 sm:mb-2 sm:text-sm"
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

        <div className="min-w-0">
          <label
            htmlFor="product-category"
            className="mb-1.5 block text-xs font-semibold text-slate-700 sm:mb-2 sm:text-sm"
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

      <div className="mt-4 flex justify-end sm:mt-5">
        <button
          type="button"
          onClick={resetFilters}
          className="min-h-[42px] w-full cursor-pointer rounded-full bg-slate-900 px-6 py-2.5 text-sm font-semibold text-white transition-all duration-300 active:scale-[0.98] hover:-translate-y-0.5 hover:bg-emerald-600 sm:w-auto"
        >
          Reset Filters
        </button>
      </div>
    </div>
  );
}

export default FilterBox;
