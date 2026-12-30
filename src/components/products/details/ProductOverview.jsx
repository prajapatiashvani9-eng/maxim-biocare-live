import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { fallbackFor } from "../utils/fallbackGradient";

function ProductOverview({ product, onClose }) {
  const [imageError, setImageError] = useState(false);

  useEffect(() => {
    setImageError(false);
  }, [product]);

  const description = product.description || product.shortDescription;
  const showImage = Boolean(product.image) && !imageError;

  return (
    <div className="grid grid-cols-1 gap-7 p-5 sm:p-7 md:grid-cols-[0.85fr_1.15fr] md:gap-9">
      {/* Product Image */}
      <div className="flex min-h-[240px] items-center justify-center overflow-hidden rounded-2xl bg-gradient-to-br from-slate-50 to-emerald-50 p-5 sm:min-h-[320px]">
        {showImage ? (
          <img
            src={product.image}
            alt={product.name}
            className="max-h-[320px] w-full rounded-xl object-contain"
            onError={() => setImageError(true)}
          />
        ) : (
          <div
            className="flex h-full min-h-[220px] w-full flex-col items-center justify-center rounded-xl p-6 text-center text-white"
            style={{
              background: fallbackFor(product.category || product.name),
            }}
          >
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-emerald-200">
              {product.type}
            </span>
            <p className="mt-2 text-2xl font-bold tracking-tight">
              {product.name}
            </p>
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

        <h3 className="mt-5 text-2xl font-bold text-slate-900 sm:text-3xl">
          {product.name}
        </h3>

        {description && (
          <p className="mt-4 text-sm leading-7 text-slate-600 sm:text-base">
            {description}
          </p>
        )}

        <div className="mt-6 h-1 w-16 rounded-full bg-emerald-500" />

        <p className="mt-4 text-sm leading-6 text-slate-500">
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
