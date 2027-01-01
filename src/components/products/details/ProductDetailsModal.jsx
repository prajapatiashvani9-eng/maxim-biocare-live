import { useEffect } from "react";
import { createPortal } from "react-dom";

import ModalHeader from "./ModalHeader";
import ProductOverview from "./ProductOverview";
import ProductComposition from "./ProductComposition";
import ProductInformation from "./ProductInformation";
import ProductFeatures from "./ProductFeatures";
import ProductIndications from "./ProductIndications";
import ProductBrochure from "./ProductBrochure";
import ModalFooter from "./ModalFooter";

function ProductDetailsModal({ product, onClose }) {
  useEffect(() => {
    if (!product) return;

    const handleEscape = (event) => {
      if (event.key === "Escape") {
        onClose();
      }
    };

    const previousOverflow = document.body.style.overflow;

    document.addEventListener("keydown", handleEscape);
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", handleEscape);
      document.body.style.overflow = previousOverflow;
    };
  }, [product, onClose]);

  if (!product) return null;

  return createPortal(
    <div
      className="animate-modalBackdrop fixed inset-0 z-[100] flex items-end justify-center bg-slate-950/70 p-0 backdrop-blur-sm sm:items-center sm:p-6"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="product-modal-title"
        className="animate-modalIn relative max-h-[92dvh] w-full max-w-4xl overflow-y-auto rounded-t-3xl bg-white shadow-2xl sm:max-h-[90vh] sm:rounded-3xl"
      >
        <div className="flex justify-center pt-2.5 sm:hidden">
          <span className="h-1.5 w-12 rounded-full bg-slate-200" />
        </div>

        <ModalHeader onClose={onClose} />

        <ProductOverview product={product} onClose={onClose} />

        <ProductComposition composition={product.composition} />

        <ProductInformation product={product} />

        <ProductFeatures features={product.keyFeatures} />

        <ProductIndications indications={product.indications} />

        <ProductBrochure brochure={product.brochure} />

        <ModalFooter onClose={onClose} />
      </div>
    </div>,
    document.body
  );
}

export default ProductDetailsModal;
