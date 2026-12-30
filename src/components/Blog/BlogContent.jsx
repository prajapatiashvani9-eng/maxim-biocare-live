import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import { GradientText } from "../common/AnimatedText";

const BlogContent = () => {
  return (
    <div>
      <p className="text-sm font-semibold uppercase tracking-[0.2em] text-emerald-400">
        HEALTHCARE BLOG
      </p>

      <h2 className="mt-5 text-4xl font-semibold leading-tight tracking-tight md:text-5xl">
        Knowledge for{" "}
        <GradientText variant="light">better healthcare.</GradientText>
      </h2>

      <p className="mt-6 text-lg leading-relaxed text-white/65">
        Explore informative insights on healthcare awareness, medicine safety
        and wellness. Our goal is to make trusted healthcare information clearer
        and easier to understand.
      </p>

      <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div className="rounded-2xl border border-white/10 bg-white/5 p-5 transition-all duration-300 hover:-translate-y-1 hover:border-emerald-400/40 hover:bg-white/10">
          <div className="text-2xl font-semibold text-white md:text-3xl">
            Health
          </div>

          <p className="mt-2 text-sm leading-relaxed text-white/55">
            Learn about preventive healthcare, nutrition and everyday wellness.
          </p>
        </div>

        <div className="rounded-2xl border border-white/10 bg-white/5 p-5 transition-all duration-300 hover:-translate-y-1 hover:border-emerald-400/40 hover:bg-white/10">
          <div className="text-2xl font-semibold text-white md:text-3xl">
            Awareness
          </div>

          <p className="mt-2 text-sm leading-relaxed text-white/55">
            Stay informed about medicine safety and responsible treatment care.
          </p>
        </div>
      </div>

      <Link
        to="/products"
        className="group mt-8 inline-flex items-center gap-2 rounded-full border border-emerald-400/35 bg-emerald-500/15 px-6 py-3 text-sm font-semibold text-emerald-300 transition-all duration-300 hover:-translate-y-0.5 hover:bg-emerald-500 hover:text-white"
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
