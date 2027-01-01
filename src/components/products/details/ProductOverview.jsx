import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { fallbackFor } from "../utils/fallbackGradient";

function ProductOverview({ product, onClose }) {
  const galleryImages =
    product.gallery && product.gallery.length > 0
      ? product.gallery
      : product.image
      ? [product.image]
      : [];

  const [activeIndex, setActiveIndex] = useState(0);
  const [imageError, setImageError] = useState(false);

  useEffect(() => {
    setActiveIndex(0);
    setImageError(false);
  }, [product]);

  const activeImage = galleryImages[activeIndex] || product.image;
  const description = product.description || product.shortDescription;
  const showImage = Boolean(activeImage) && !imageError;

  return (
    <div className="grid grid-cols-1 gap-5 p-4 sm:gap-7 sm:p-7 md:grid-cols-[0.9fr_1.1fr] md:gap-9">
      {/* Auto-fit Studio Image Container + Optional Gallery Thumbnails */}
      <div className="flex flex-col gap-3">
        <div className="flex min-h-[210px] items-center justify-center overflow-hidden rounded-2xl border border-slate-100 bg-gradient-to-br from-slate-50 via-white to-emerald-50/50 p-4 sm:min-h-[300px] sm:p-6">
          {showImage ? (
            <img
              src={activeImage}
              alt={product.name}
              className="h-auto max-h-[260px] w-auto max-w-full rounded-xl object-contain shadow-md transition-opacity duration-300 sm:max-h-[340px]"
              onError={() => setImageError(true)}
            />
          ) : (
            <div
              className="flex h-full min-h-[190px] w-full flex-col items-center justify-center rounded-xl p-5 text-center text-white sm:min-h-[240px]"
              style={{
                background: fallbackFor(product.category || product.name),
              }}
            >
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-emerald-200">
                {product.type}
              </span>
              <p className="mt-2 text-xl font-bold tracking-tight sm:text-2xl">
                {product.name}
              </p>
            </div>
          )}
        </div>

        {/* Clickable Thumbnail Switcher when product has multiple pack images */}
        {galleryImages.length > 1 && (
          <div className="flex items-center justify-center gap-2.5">
            {galleryImages.map((src, idx) => (
              <button
                key={src}
                type="button"
                onClick={() => {
                  setActiveIndex(idx);
                  setImageError(false);
                }}
                className={`h-14 w-14 cursor-pointer overflow-hidden rounded-xl border-2 bg-white p-1 transition-all duration-200 ${
                  idx === activeIndex
                    ? "border-emerald-600 shadow-sm ring-2 ring-emerald-500/20"
                    : "border-slate-200 opacity-70 hover:opacity-100"
                }`}
                aria-label={`View image ${idx + 1} of ${product.name}`}
              >
                <img
                  src={src}
                  alt=""
                  className="h-full w-full object-contain"
                />
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Product Details */}
      <div className="flex flex-col justify-center">
        <div className="flex flex-wrap gap-2">
          {product.type && (
            <span className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-bold uppercase text-emerald-700">
              {product.type}
            </span>
          )}

          {product.category && (
            <span className="rounded-full bg-slate-100 px-3 py-1 text-xs text-slate-600">
              {product.category}
            </span>
          )}
        </div>

        <h3 className="mt-4 text-xl font-bold text-slate-900 sm:mt-5 sm:text-3xl">
          {product.name}
        </h3>

        {description && (
          <p className="mt-3 text-sm leading-7 text-slate-600 sm:mt-4 sm:text-base">
            {description}
          </p>
        )}

        <div className="mt-5 h-1 w-14 rounded-full bg-emerald-500 sm:mt-6 sm:w-16" />

        <p className="mt-3.5 text-sm leading-6 text-slate-500 sm:mt-4">
          Need more details or distribution info?{" "}
          <Link
            to="/contact"
            onClick={onClose}
            className="font-semibold text-emerald-600 underline-offset-4 transition-colors hover:text-emerald-700 hover:underline"
          >
            Contact Maxim Biocare
          </Link>
          .
        </p>
      </div>
    </div>
  );
}

export default ProductOverview;
