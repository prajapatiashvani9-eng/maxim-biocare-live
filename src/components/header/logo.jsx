import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { smoothScrollTo } from "../common/SmoothScroll";

const logoSrc = `${import.meta.env.BASE_URL}logo.png`;

const Logo = ({ onNavigate }) => {
  const location = useLocation();
  const [imageError, setImageError] = useState(false);

  const handleClick = () => {
    onNavigate?.();
    if (location.pathname === "/") {
      smoothScrollTo(0);
    }
  };

  return (
    <Link
      to="/"
      onClick={handleClick}
      className="group flex min-w-0 shrink items-center gap-2 sm:gap-3"
      aria-label="Maxim Biocare Home"
    >
      {!imageError && (
        <img
          src={logoSrc}
          alt="Maxim Biocare Logo"
          onError={() => setImageError(true)}
          className="h-9 w-auto shrink-0 object-contain drop-shadow-[0_2px_8px_rgba(16,185,129,0.22)] transition-transform duration-300 group-hover:scale-105 sm:h-11 lg:h-12"
        />
      )}

      {/* Subtle Vertical Brand Divider */}
      <span
        aria-hidden="true"
        className="h-6 w-[1.5px] shrink-0 rounded-full bg-gradient-to-b from-transparent via-emerald-500/50 to-transparent sm:h-7"
      />

      {/* Designed Single-Line Wordmark */}
      <span className="relative inline-flex items-baseline gap-1 whitespace-nowrap pb-0.5 text-[18px] font-extrabold tracking-[-0.03em] sm:text-[22px] lg:text-2xl">
        <span className="text-slate-900 transition-colors duration-300 group-hover:text-slate-800">
          Maxim
        </span>
        <span className="text-gradient-emerald">Biocare</span>
        <span
          aria-hidden="true"
          className="mb-1 ml-0.5 h-1.5 w-1.5 rounded-full bg-emerald-500 transition-transform duration-300 group-hover:scale-125"
        />
        <span
          aria-hidden="true"
          className="absolute bottom-0 left-0 h-[2px] w-full origin-left scale-x-0 rounded-full bg-gradient-to-r from-emerald-500 via-teal-400 to-transparent transition-transform duration-300 group-hover:scale-x-100"
        />
      </span>
    </Link>
  );
};

export default Logo;
