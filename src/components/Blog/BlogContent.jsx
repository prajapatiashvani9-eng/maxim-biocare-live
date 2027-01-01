import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import { GradientText } from "../common/AnimatedText";
import { ScrollLine } from "../common/ScrollEffects";

const BlogContent = () => {
  return (
    <div>
      <p className="text-xs font-semibold uppercase tracking-[0.18em] text-emerald-400 sm:text-sm sm:tracking-[0.2em]">
        HEALTHCARE BLOG
      </p>

      <h2 className="mt-4 text-3xl font-semibold leading-tight tracking-tight sm:mt-5 sm:text-4xl md:text-5xl">
        Knowledge for{" "}
        <GradientText variant="light">better healthcare.</GradientText>
      </h2>

      <ScrollLine dark className="mt-4" />

      <p className="mt-4 text-[15px] leading-relaxed text-white/70 sm:mt-6 sm:text-lg">
        Explore informative insights on healthcare awareness, medicine safety
        and wellness. Our goal is to make trusted healthcare information clearer
        and easier to understand.
      </p>

      <div className="mt-7 grid grid-cols-2 gap-3.5 sm:mt-10 sm:gap-5">
        <div className="rounded-2xl border border-white/10 bg-white/5 p-4 transition-all duration-300 hover:-translate-y-1 hover:border-emerald-400/40 hover:bg-white/10 sm:p-5">
          <div className="text-xl font-semibold text-white sm:text-2xl md:text-3xl">
            Health
          </div>

          <p className="mt-1.5 text-xs leading-relaxed text-white/60 sm:mt-2 sm:text-sm">
            Preventive healthcare, nutrition and everyday wellness.
          </p>
        </div>

        <div className="rounded-2xl border border-white/10 bg-white/5 p-4 transition-all duration-300 hover:-translate-y-1 hover:border-emerald-400/40 hover:bg-white/10 sm:p-5">
          <div className="text-xl font-semibold text-white sm:text-2xl md:text-3xl">
            Awareness
          </div>

          <p className="mt-1.5 text-xs leading-relaxed text-white/60 sm:mt-2 sm:text-sm">
            Medicine safety and responsible treatment care.
          </p>
        </div>
      </div>

      <Link
        to="/products"
        className="group mt-7 inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full border border-emerald-400/35 bg-emerald-500/15 px-6 py-3 text-sm font-semibold text-emerald-300 transition-all duration-300 active:scale-[0.98] hover:-translate-y-0.5 hover:bg-emerald-500 hover:text-white sm:mt-8 sm:w-auto"
      >
        Explore Our Products
        <ArrowUpRight
          size={17}
          className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
        />
      </Link>
    </div>
  );
};

export default BlogContent;
