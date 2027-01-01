import { useState } from "react";

const logoSrc = `${import.meta.env.BASE_URL}logo.png`;

function ModalHeader({ onClose }) {
  const [imageError, setImageError] = useState(false);

  return (
    <div className="sticky top-0 z-10 flex items-center justify-between gap-3 border-b border-slate-100 bg-white/95 px-4 py-3 backdrop-blur sm:px-7 sm:py-3.5">
      <div className="flex min-w-0 items-center gap-2.5 sm:gap-3">
        {!imageError && (
          <img
            src={logoSrc}
            alt="Maxim Biocare Logo"
            onError={() => setImageError(true)}
            className="h-9 w-auto shrink-0 object-contain drop-shadow-[0_2px_8px_rgba(16,185,129,0.22)] sm:h-11"
          />
        )}

        <span
          aria-hidden="true"
          className="h-6 w-[1.5px] shrink-0 rounded-full bg-gradient-to-b from-transparent via-emerald-500/50 to-transparent sm:h-7"
        />

        <h2
          id="product-modal-title"
          className="inline-flex items-baseline gap-1 whitespace-nowrap text-lg font-extrabold tracking-[-0.03em] sm:text-2xl"
        >
          <span className="text-slate-900">Maxim</span>
          <span className="text-gradient-emerald">Biocare</span>
          <span
            aria-hidden="true"
            className="mb-1 ml-0.5 h-1.5 w-1.5 rounded-full bg-emerald-500"
          />
        </h2>
      </div>

      <button
        type="button"
        onClick={onClose}
        aria-label="Close product details"
        className="flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-full bg-slate-100 text-2xl leading-none text-slate-600 transition hover:bg-slate-200 active:scale-95 sm:h-10 sm:w-10"
      >
        &times;
      </button>
    </div>
  );
}

export default ModalHeader;
