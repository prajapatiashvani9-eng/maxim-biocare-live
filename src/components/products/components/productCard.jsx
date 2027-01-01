import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { fallbackFor } from "../utils/fallbackGradient";

const brandLogoSrc = `${import.meta.env.BASE_URL}logo.png`;

function ProductCard({ product, onViewDetails, index = 0 }) {
  const [imageError, setImageError] = useState(false);
  const [logoError, setLogoError] = useState(false);
  const showImage = Boolean(product.image) && !imageError;

  return (
    <article
      style={{ animationDelay: `${Math.min(index * 40, 320)}ms` }}
      onClick={() => onViewDetails(product)}
      className="group flex h-full cursor-pointer flex-col overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-emerald-300 hover:shadow-xl hover:shadow-emerald-950/10 animate-fadeUp"
    >
      {/* Clean Auto-Fit Image Showcase */}
      <div className="relative flex h-44 w-full items-center justify-center overflow-hidden bg-gradient-to-b from-slate-50 via-white to-slate-100/70 p-3 sm:h-52 sm:p-4">
        {/* Product Type Badge */}
        <span className="absolute left-2.5 top-2.5 z-10 rounded-full border border-emerald-200/80 bg-white/95 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-emerald-700 shadow-xs backdrop-blur-sm sm:left-3 sm:top-3 sm:text-[11px]">
          {product.type}
        </span>

        {/* Brand Logo (Top Right, no round border) */}
        {!logoError && (
          <img
            src={brandLogoSrc}
            alt=""
            aria-hidden="true"
            onError={() => setLogoError(true)}
            className="pointer-events-none absolute right-2.5 top-2.5 z-10 h-7 w-auto object-contain drop-shadow-xs sm:right-3 sm:top-3 sm:h-9"
          />
        )}

        {showImage ? (
          <img
            src={product.image}
            alt={product.name}
            loading="lazy"
            decoding="async"
            onError={() => setImageError(true)}
            className="h-auto max-h-full w-auto max-w-full rounded-lg object-contain drop-shadow-sm transition-transform duration-500 ease-out group-hover:scale-105"
          />
        ) : (
          <div
            className="flex h-full w-full flex-col items-center justify-center rounded-xl p-4 text-center text-white transition-transform duration-500 group-hover:scale-[1.03]"
            style={{
              background: fallbackFor(product.category || product.name),
            }}
          >
            <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-emerald-200/90">
              Maxim Biocare
            </span>
            <span className="mt-1.5 text-base font-bold leading-snug tracking-tight sm:text-lg">
              {product.name}
            </span>
          </div>
        )}
      </div>

      {/* Clean White Details Area */}
      <div className="flex flex-1 flex-col justify-between border-t border-slate-100 p-3 sm:p-4">
        <div>
          <p className="line-clamp-1 text-[10px] font-semibold uppercase tracking-wide text-emerald-600 sm:text-[11px]">
            {product.category}
          </p>

          <h3 className="mt-1 line-clamp-1 text-sm font-bold text-slate-900 transition-colors duration-200 group-hover:text-emerald-700 sm:text-base">
            {product.name}
          </h3>

          {product.shortDescription && (
            <p className="mt-1 hidden line-clamp-2 text-xs leading-relaxed text-slate-500 sm:block">
              {product.shortDescription}
            </p>
          )}
        </div>

        <button
          type="button"
          onClick={(event) => {
            event.stopPropagation();
            onViewDetails(product);
          }}
          className="mt-3 inline-flex w-full cursor-pointer items-center justify-center gap-1.5 rounded-xl bg-slate-900 px-3 py-2 text-xs font-semibold text-white transition-all duration-200 active:scale-95 group-hover:bg-emerald-600 sm:mt-4 sm:py-2.5"
          aria-label={`View details for ${product.name}`}
        >
          <span>View Details</span>
          <ArrowUpRight
            size={14}
            className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
          />
        </button>
      </div>
    </article>
  );
}

export default ProductCard;
