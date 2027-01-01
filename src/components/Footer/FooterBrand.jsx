import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { smoothScrollTo } from "../common/SmoothScroll";

const logoSrc = `${import.meta.env.BASE_URL}logo.png`;

const FooterBrand = () => {
  const location = useLocation();
  const [imageError, setImageError] = useState(false);

  const handleClick = () => {
    if (location.pathname === "/") {
      smoothScrollTo(0);
    }
  };

  return (
    <div className="md:col-span-4">
      <Link
        to="/"
        onClick={handleClick}
        className="group inline-flex items-center gap-2.5 transition-opacity duration-300 hover:opacity-95"
      >
        {!imageError && (
          <img
            src={logoSrc}
            alt="Maxim Biocare Logo"
            onError={() => setImageError(true)}
            className="h-8 w-auto object-contain drop-shadow-[0_2px_8px_rgba(52,211,153,0.28)] transition-transform duration-300 group-hover:scale-105 sm:h-9"
          />
        )}

        <span
          aria-hidden="true"
          className="h-6 w-[1.5px] rounded-full bg-gradient-to-b from-transparent via-emerald-400/50 to-transparent"
        />

        <span className="inline-flex items-baseline gap-1 text-xl font-extrabold tracking-[-0.03em] sm:text-2xl">
          <span className="text-white">Maxim</span>
          <span className="text-gradient-emerald-light">Biocare</span>
          <span
            aria-hidden="true"
            className="mb-1 ml-0.5 h-1.5 w-1.5 rounded-full bg-emerald-400"
          />
        </span>
      </Link>

      <p className="mt-3 max-w-sm text-xs leading-relaxed text-white/55 sm:text-sm">
        Advancing healthcare through quality, innovation and patient-focused
        pharmaceutical solutions.
      </p>
    </div>
  );
};

export default FooterBrand;
