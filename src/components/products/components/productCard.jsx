import { useState } from "react";
import { fallbackFor } from "../utils/fallbackGradient";

function ProductCard({ product, onViewDetails, index = 0 }) {
  const [imageError, setImageError] = useState(false);
  const showImage = Boolean(product.image) && !imageError;

  return (
    <div
      style={{ animationDelay: `${Math.min(index * 45, 360)}ms` }}
      className="group relative h-64 overflow-hidden rounded-2xl border border-slate-200/70 bg-white shadow-sm transition-all duration-500 hover:-translate-y-1.5 hover:border-emerald-200 hover:shadow-2xl animate-fadeUp"
    >
      {/* Product Image or Gradient Fallback */}
      <div className="absolute inset-0 flex items-center justify-center bg-white p-5">
        {showImage ? (
          <img
            src={product.image}
            alt={product.name}
            loading="lazy"
            decoding="async"
            onError={() => setImageError(true)}
            className="h-full w-full object-contain transition-transform duration-500 ease-out group-hover:scale-105"
          />
        ) : (
          <div
            className="absolute inset-0 flex items-center justify-center p-6 text-center transition-transform duration-500 group-hover:scale-105"
            style={{
              background: fallbackFor(product.category || product.name),
            }}
          >
            <span className="select-none text-2xl font-bold tracking-tight text-white/20 sm:text-3xl">
              {product.name}
            </span>
          </div>
        )}
      </div>

      {/* Dark Gradient */}
      <div
        className="pointer-events-none absolute inset-0 transition-opacity duration-300 group-hover:opacity-95"
        style={{
          background:
            "linear-gradient(to top, rgba(9,25,36,0.94) 0%, rgba(9,25,36,0.52) 46%, rgba(9,25,36,0.06) 78%)",
        }}
      />

      {/* Product Type */}
      <div className="absolute left-3.5 top-3.5">
        <span className="inline-block rounded-full border border-white/25 bg-slate-900/55 px-3 py-1 text-[11px] font-bold uppercase tracking-widest text-white backdrop-blur-sm">
          {product.type}
        </span>
      </div>

      {/* Product Information */}
      <div className="absolute bottom-0 left-0 right-0 p-4 transition-transform duration-300 group-hover:-translate-y-0.5">
        <h3 className="mb-1 text-base font-bold leading-snug text-white">
          {product.name}
        </h3>

        <p className="mb-3 line-clamp-1 text-[11px] font-medium uppercase tracking-wide text-emerald-200/90">
          {product.category}
        </p>

        <button
          type="button"
          onClick={() => onViewDetails(product)}
          className="cursor-pointer rounded-lg bg-white px-3.5 py-1.5 text-xs font-semibold text-slate-900 transition-all duration-200 hover:bg-emerald-500 hover:text-white active:scale-95"
          aria-label={`View details for ${product.name}`}
        >
          View Details
        </button>
      </div>
    </div>
  );
}

export default ProductCard;
