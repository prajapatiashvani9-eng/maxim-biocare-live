import { Link } from "react-router-dom";
import { ArrowDown } from "lucide-react";
import { WordReveal, GradientText } from "../../../../common/AnimatedText";
import { smoothScrollToSection } from "../../../../common/SmoothScroll";

const directors = [
  {
    id: "director-sandeep",
    initials: "SK",
    name: "Sandeep Kumar Singh",
    role: "Director • 18+ Yrs Pharma & Clinical",
  },
  {
    id: "director-usha",
    initials: "US",
    name: "Usha Singh",
    role: "Director • Strategy & Operations",
  },
];

const LeadershipHero = () => {
  return (
    <section className="relative isolate overflow-hidden bg-slate-950 px-4 pb-14 pt-6 text-white sm:px-8 sm:pb-20 sm:pt-8 lg:px-10 lg:pb-24 lg:pt-10">
      <div className="pointer-events-none absolute -right-28 -top-12 -z-10 h-72 w-72 rounded-full bg-emerald-500/15 blur-3xl sm:h-96 sm:w-96" />
      <div className="pointer-events-none absolute -bottom-28 -left-20 -z-10 h-64 w-64 rounded-full bg-teal-400/15 blur-3xl sm:h-80 sm:w-80" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 opacity-[0.06]"
        style={{
          backgroundImage:
            "radial-gradient(circle at 1px 1px, rgba(255,255,255,0.65) 1px, transparent 0)",
          backgroundSize: "26px 26px",
        }}
      />

      <div className="relative mx-auto max-w-7xl">
        <nav
          aria-label="Breadcrumb"
          className="mb-5 flex items-center gap-2 text-xs text-white/55 sm:mb-7 sm:text-sm animate-fadeUp"
        >
          <Link
            to="/"
            className="transition-colors duration-200 hover:text-emerald-400"
          >
            Home
          </Link>
          <span>/</span>
          <Link
            to="/about-us"
            className="transition-colors duration-200 hover:text-emerald-400"
          >
            About
          </Link>
          <span>/</span>
          <span className="font-medium text-emerald-400">About Me</span>
        </nav>

        <div className="grid items-end gap-8 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2 rounded-full border border-emerald-400/25 bg-emerald-500/10 px-3.5 py-1.5 backdrop-blur-sm animate-fadeUp delay-100">
              <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-400" />
              <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-emerald-300 sm:text-xs">
                The People Behind Maxim Biocare
              </span>
            </div>

            <h1 className="mt-4 text-[1.9rem] font-semibold leading-[1.12] tracking-tight sm:mt-6 sm:text-5xl lg:text-6xl">
              <WordReveal
                text="Leadership Built on"
                baseDelay={80}
                stagger={75}
              />
              <span className="mt-1 block">
                <GradientText variant="light">
                  <WordReveal
                    text="Experience & Vision."
                    baseDelay={280}
                    stagger={80}
                    wordClassName="text-gradient-emerald-light"
                  />
                </GradientText>
              </span>
            </h1>

            <p className="mt-4 max-w-2xl text-sm leading-relaxed text-white/70 sm:mt-6 sm:text-lg sm:leading-8 animate-fadeUp delay-300">
              Meet the directors guiding Maxim Biocare with clinical insight,
              deep pharmaceutical experience, and a shared dedication to patient
              well-being.
            </p>
          </div>

          <div className="space-y-2.5 lg:col-span-5 animate-fadeUp delay-400">
            <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-white/45 sm:text-xs">
              Board of Directors
            </p>

            <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-1">
              {directors.map((director) => (
                <button
                  key={director.id}
                  type="button"
                  onClick={() => smoothScrollToSection(director.id, 84)}
                  className="group flex w-full cursor-pointer items-center gap-3.5 rounded-2xl border border-white/12 bg-white/[0.06] p-3.5 text-left backdrop-blur-md transition-all duration-300 active:scale-[0.98] hover:border-emerald-400/45 hover:bg-white/[0.11]"
                >
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-emerald-500/30 to-teal-600/30 text-sm font-bold text-emerald-300 ring-1 ring-emerald-400/30 transition-colors group-hover:bg-emerald-500 group-hover:text-white">
                    {director.initials}
                  </span>

                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-semibold text-white">
                      {director.name}
                    </p>
                    <p className="truncate text-xs text-white/55">
                      {director.role}
                    </p>
                  </div>

                  <ArrowDown
                    size={16}
                    className="shrink-0 text-white/40 transition-all duration-300 group-hover:translate-y-0.5 group-hover:text-emerald-400"
                  />
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default LeadershipHero;
