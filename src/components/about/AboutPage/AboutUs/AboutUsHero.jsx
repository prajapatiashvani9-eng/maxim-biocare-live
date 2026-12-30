import { ArrowDown, ArrowUpRight, ShieldCheck } from "lucide-react";
import { Link } from "react-router-dom";
import { WordReveal, GradientText } from "../../../common/AnimatedText";

const AboutUsHero = () => {
  const scrollToCompany = () => {
    const element = document.getElementById("company-intro");
    if (element) {
      const top = element.getBoundingClientRect().top + window.scrollY - 84;
      window.scrollTo({ top: Math.max(0, top), behavior: "smooth" });
    }
  };

  return (
    <section className="relative isolate overflow-hidden bg-slate-950 px-5 pb-20 pt-16 text-white sm:px-8 sm:pb-24 sm:pt-20 lg:px-10 lg:pb-28 lg:pt-24">
      {/* Background decoration */}
      <div className="pointer-events-none absolute -right-32 -top-20 -z-10 h-80 w-80 rounded-full bg-emerald-500/10 blur-3xl sm:h-96 sm:w-96" />
      <div className="pointer-events-none absolute -bottom-32 -left-20 -z-10 h-72 w-72 rounded-full bg-emerald-400/10 blur-3xl" />

      <div className="mx-auto max-w-7xl">
        {/* Breadcrumb */}
        <nav
          aria-label="Breadcrumb"
          className="mb-8 flex items-center gap-2 text-sm text-white/55 animate-fadeUp"
        >
          <Link
            to="/"
            className="transition-colors duration-200 hover:text-emerald-400"
          >
            Home
          </Link>
          <span>/</span>
          <span className="font-medium text-emerald-400">About Us</span>
        </nav>

        {/* Label */}
        <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 backdrop-blur-sm animate-fadeUp delay-100">
          <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-400" />
          <span className="text-xs font-semibold uppercase tracking-[0.18em] text-emerald-300 sm:text-sm">
            About Maxim Biocare
          </span>
        </div>

        {/* Heading */}
        <h1 className="mt-7 max-w-5xl text-4xl font-semibold leading-tight tracking-tight sm:text-5xl md:text-6xl lg:text-7xl">
          <WordReveal text="Advancing Healthcare" baseDelay={100} stagger={80} />
          <br />
          <WordReveal text="Through" baseDelay={260} stagger={80} />{" "}
          <GradientText variant="light">
            <WordReveal
              text="Quality & Care."
              baseDelay={340}
              stagger={80}
              wordClassName="text-gradient-emerald-light"
            />
          </GradientText>
        </h1>

        {/* Description */}
        <p className="mt-6 max-w-2xl text-base leading-relaxed text-white/70 sm:text-lg sm:leading-8 animate-fadeUp delay-300">
          Discover Maxim Biocare Private Limited, an Indian pharmaceutical
          enterprise focused on the trade, distribution and supply of
          pharmaceutical and healthcare products.
        </p>

        {/* Buttons */}
        <div className="mt-9 flex flex-wrap items-center gap-4 animate-fadeUp delay-400">
          <button
            type="button"
            onClick={scrollToCompany}
            className="group inline-flex min-h-12 cursor-pointer items-center justify-center gap-3 rounded-full bg-emerald-500 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-emerald-500/20 transition-all duration-300 hover:-translate-y-0.5 hover:bg-emerald-400 sm:px-7 sm:text-base"
          >
            Discover Our Company
            <ArrowDown
              size={18}
              className="transition-transform duration-300 group-hover:translate-y-1"
            />
          </button>

          <Link
            to="/contact"
            className="group inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-white/15 px-6 py-3 text-sm font-medium text-white transition-all duration-300 hover:-translate-y-0.5 hover:border-emerald-400 hover:text-emerald-400 sm:px-7 sm:text-base"
          >
            Get In Touch
            <ArrowUpRight
              size={18}
              className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            />
          </Link>
        </div>

        {/* Company highlights */}
        <div className="mt-16 grid max-w-3xl grid-cols-1 gap-4 border-t border-white/10 pt-8 sm:grid-cols-3 sm:gap-6 animate-fadeUp delay-500">
          <div className="flex items-start gap-3">
            <ShieldCheck size={22} className="mt-1 shrink-0 text-emerald-400" />

            <div>
              <p className="font-semibold text-white">Quality Focus</p>
              <p className="mt-1 text-sm text-white/55">
                A commitment to quality-driven healthcare.
              </p>
            </div>
          </div>

          <div>
            <p className="text-2xl font-semibold text-emerald-400">2024</p>
            <p className="mt-1 text-sm text-white/55">Year of Incorporation</p>
          </div>

          <div>
            <p className="text-2xl font-semibold text-emerald-400">Mumbai</p>
            <p className="mt-1 text-sm text-white/55">Maharashtra, India</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutUsHero;
