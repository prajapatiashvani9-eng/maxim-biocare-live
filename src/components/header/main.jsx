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
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 z-50 w-full border-b transition-all duration-300 ${
        scrolled
          ? "border-slate-200/80 bg-white/95 shadow-lg shadow-slate-900/5 backdrop-blur-xl"
          : "border-slate-200/60 bg-white/90 backdrop-blur-md"
      }`}
    >
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between gap-4 px-5 sm:px-8 lg:px-10">
        {/* Logo */}
        <Logo onNavigate={() => setOpen(false)} />

        {/* Navigation */}
        <NavBtn open={open} setOpen={setOpen} />

        {/* Desktop Action Buttons */}
        <div className="hidden shrink-0 items-center gap-3 lg:flex">
          <Link
            to="/products"
            className={`group inline-flex items-center gap-2 rounded-full border px-5 py-2.5 text-sm font-semibold transition-all duration-300 ${
              isProductsActive
                ? "border-emerald-600 bg-emerald-600 text-white shadow-md shadow-emerald-600/20"
                : "border-emerald-500 bg-white text-emerald-700 hover:-translate-y-0.5 hover:bg-emerald-500 hover:text-white hover:shadow-md hover:shadow-emerald-500/20"
            }`}
          >
            Products
            <ArrowUpRight
              size={17}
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
