import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";

import Logo from "./logo";
import NavBtn from "./nav_btn";
import GetInTouch from "./getInTouch";

const Header = () => {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  const isProductsActive = location.pathname === "/products";

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className="pointer-events-none fixed top-0 left-0 right-0 z-50 px-3 pt-2.5 sm:px-6 sm:pt-3.5 lg:px-8">
      {/* Detached Floating Executive Bar */}
      <div
        className={`pointer-events-auto relative mx-auto flex h-16 max-w-7xl items-center justify-between gap-2 rounded-2xl border px-3 transition-all duration-500 sm:h-[72px] sm:gap-3 sm:px-5 lg:h-[76px] lg:rounded-full lg:px-6 ${
          scrolled
            ? "border-emerald-500/25 bg-white/95 shadow-[0_16px_40px_-10px_rgba(15,23,42,0.18)] ring-1 ring-slate-900/5 backdrop-blur-xl"
            : "border-slate-200/90 bg-white/92 shadow-[0_10px_30px_-8px_rgba(15,23,42,0.12)] ring-1 ring-white/80 backdrop-blur-xl"
        }`}
      >
        {/* Logo */}
        <Logo onNavigate={() => setOpen(false)} />

        {/* Navigation */}
        <NavBtn open={open} setOpen={setOpen} />

        {/* Desktop Action Buttons */}
        <div className="hidden shrink-0 items-center gap-2.5 lg:flex">
          <Link
            to="/products"
            className={`group inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-sm font-semibold transition-all duration-300 hover:-translate-y-0.5 ${
              isProductsActive ? "btn-glass-emerald" : "btn-glass-emerald-soft"
            }`}
          >
            Products
            <ArrowUpRight
              size={16}
              className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            />
          </Link>

          <GetInTouch />
        </div>
      </div>
    </header>
  );
};

export default Header;
