import { ArrowRight, Play } from "lucide-react";
import { Link } from "react-router-dom";
import { smoothScrollToSection } from "../common/SmoothScroll";

const HeroButtons = () => {
  const scrollToAbout = (event) => {
    event.preventDefault();
    smoothScrollToSection("about");
  };

  return (
    <div className="mt-5 grid grid-cols-2 gap-2.5 animate-fadeUp delay-500 sm:mt-7 sm:flex sm:flex-wrap sm:items-center sm:gap-4">
      <Link
        to="/products"
        className="group inline-flex min-h-[46px] items-center justify-center gap-1.5 rounded-full bg-emerald-500 px-4 py-3 text-xs font-semibold text-white shadow-lg shadow-emerald-500/25 transition-all duration-300 active:scale-[0.97] hover:-translate-y-0.5 hover:bg-emerald-400 hover:shadow-xl hover:shadow-emerald-500/35 sm:min-h-[52px] sm:gap-2.5 sm:px-7 sm:py-3.5 sm:text-base"
      >
        <span>Explore Products</span>
        <ArrowRight
          size={16}
          className="shrink-0 transition-transform duration-300 group-hover:translate-x-1"
        />
      </Link>

      <a
        href="#about"
        onClick={scrollToAbout}
        className="group inline-flex min-h-[46px] items-center justify-center gap-1.5 rounded-full border border-white/25 bg-white/10 px-4 py-3 text-xs font-medium text-white backdrop-blur-md transition-all duration-300 active:scale-[0.97] hover:-translate-y-0.5 hover:border-emerald-300/60 hover:bg-white/20 sm:min-h-[52px] sm:gap-2.5 sm:px-7 sm:py-3.5 sm:text-base"
      >
        <Play
          size={15}
          className="shrink-0 transition-transform duration-300 group-hover:scale-110"
        />
        <span>Discover Maxim</span>
      </a>
    </div>
  );
};

export default HeroButtons;
