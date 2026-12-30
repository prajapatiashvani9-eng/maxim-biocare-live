function EmptyState({ resetFilters }) {
  return (
    <div className="col-span-full py-16 text-center animate-fadeUp">
      <h3 className="text-xl font-semibold text-slate-800">
        No products found
      </h3>

      <p className="mt-2 text-slate-500">
        Try changing your search or filter selections.
      </p>

      <button
        type="button"
        onClick={resetFilters}
        className="mt-5 cursor-pointer rounded-full bg-emerald-600 px-6 py-2.5 text-sm font-semibold text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-slate-900"
      >
        Clear Filters
      </button>
    </div>
  );
}

export default EmptyState;
