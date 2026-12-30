import { ArrowRight, Play } from "lucide-react";
import { Link } from "react-router-dom";

const HeroButtons = () => {
  const scrollToAbout = (event) => {
    event.preventDefault();
    const section = document.getElementById("about");
    if (section) {
      const headerOffset = 84;
      const top =
        section.getBoundingClientRect().top + window.scrollY - headerOffset;
      window.scrollTo({
        top: Math.max(0, top),
        behavior: "smooth",
      });
    }
  };

  return (
    <div className="mt-7 flex flex-wrap items-center gap-3 animate-fadeUp delay-500 sm:mt-8 sm:gap-4">
      {/* Explore Products */}
      <Link
        to="/products"
        className="group inline-flex items-center justify-center gap-2 rounded-full bg-emerald-500 px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-emerald-500/25 transition-all duration-300 hover:-translate-y-0.5 hover:bg-emerald-400 hover:shadow-xl hover:shadow-emerald-500/35 sm:gap-3 sm:px-7 sm:py-4 sm:text-base"
      >
        Explore Products
        <ArrowRight
          size={18}
          className="transition-transform duration-300 group-hover:translate-x-1"
        />
      </Link>

      {/* Discover Maxim - Scroll to About */}
      <a
        href="#about"
        onClick={scrollToAbout}
        className="group inline-flex items-center justify-center gap-2 rounded-full border border-white/25 bg-white/10 px-6 py-3.5 text-sm font-medium text-white backdrop-blur-md transition-all duration-300 hover:-translate-y-0.5 hover:border-emerald-300/60 hover:bg-white/20 sm:gap-3 sm:px-7 sm:py-4 sm:text-base"
      >
        <Play
          size={17}
          className="transition-transform duration-300 group-hover:scale-110"
        />
        Discover Maxim
      </a>
    </div>
  );
};

export default HeroButtons;
