import {
  ArrowDown,
  ArrowUpRight,
  ShieldCheck,
  Building2,
  MapPin,
  CalendarDays,
} from "lucide-react";
import { Link } from "react-router-dom";
import { WordReveal, GradientText } from "../../../common/AnimatedText";
import { smoothScrollToSection } from "../../../common/SmoothScroll";

const AboutUsHero = () => {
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

      <div className="mx-auto max-w-7xl">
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
          <span className="font-medium text-emerald-400">About Us</span>
        </nav>

        <div className="grid items-end gap-8 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2 rounded-full border border-emerald-400/25 bg-emerald-500/10 px-3.5 py-1.5 backdrop-blur-sm animate-fadeUp delay-100">
              <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-400" />
              <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-emerald-300 sm:text-xs">
                Maxim Biocare Private Limited
              </span>
            </div>

            <h1 className="mt-4 text-[1.9rem] font-semibold leading-[1.12] tracking-tight sm:mt-6 sm:text-5xl lg:text-6xl">
              <WordReveal
                text="Advancing Healthcare"
                baseDelay={80}
                stagger={75}
              />
              <br />
              <WordReveal text="Through" baseDelay={230} stagger={75} />{" "}
              <GradientText variant="light">
                <WordReveal
                  text="Quality & Care."
                  baseDelay={310}
                  stagger={80}
                  wordClassName="text-gradient-emerald-light"
                />
              </GradientText>
            </h1>

            <p className="mt-4 max-w-2xl text-sm leading-relaxed text-white/70 sm:mt-6 sm:text-lg sm:leading-8 animate-fadeUp delay-300">
              An Indian pharmaceutical enterprise dedicated to the trade,
              distribution and reliable supply of quality medicinal and
              healthcare formulations.
            </p>

            <div className="mt-6 grid grid-cols-2 gap-2.5 sm:mt-8 sm:flex sm:flex-wrap sm:items-center sm:gap-4 animate-fadeUp delay-400">
              <button
                type="button"
                onClick={() => smoothScrollToSection("company-intro")}
                className="btn-glass-emerald group inline-flex min-h-[46px] cursor-pointer items-center justify-center gap-1.5 rounded-full px-4 py-3 text-xs font-semibold transition-all duration-300 active:scale-95 hover:-translate-y-0.5 sm:min-h-[50px] sm:gap-2.5 sm:px-7 sm:text-base"
              >
                <span>Our Story</span>
                <ArrowDown
                  size={16}
                  className="transition-transform duration-300 group-hover:translate-y-0.5"
                />
              </button>

              <Link
                to="/contact"
                className="group inline-flex min-h-[46px] items-center justify-center gap-1.5 rounded-full border border-white/20 bg-white/[0.07] px-4 py-3 text-xs font-semibold text-white backdrop-blur-md transition-all duration-300 active:scale-95 hover:-translate-y-0.5 hover:border-emerald-400/60 hover:bg-white/15 sm:min-h-[50px] sm:gap-2 sm:px-7 sm:text-base"
              >
                <span>Get In Touch</span>
                <ArrowUpRight
                  size={16}
                  className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5 animate-fadeUp delay-400">
            <div className="grid grid-cols-3 gap-2 sm:hidden">
              <div className="rounded-2xl border border-white/12 bg-white/[0.06] p-3 text-center backdrop-blur-md">
                <CalendarDays size={16} className="mx-auto text-emerald-400" />
                <p className="mt-1.5 text-base font-bold text-white">2024</p>
                <p className="text-[10px] text-white/55">Incorporated</p>
              </div>

              <div className="rounded-2xl border border-white/12 bg-white/[0.06] p-3 text-center backdrop-blur-md">
                <MapPin size={16} className="mx-auto text-emerald-400" />
                <p className="mt-1.5 text-base font-bold text-white">Mumbai</p>
                <p className="text-[10px] text-white/55">Maharashtra</p>
              </div>

              <div className="rounded-2xl border border-white/12 bg-white/[0.06] p-3 text-center backdrop-blur-md">
                <ShieldCheck size={16} className="mx-auto text-emerald-400" />
                <p className="mt-1.5 text-base font-bold text-white">21+</p>
                <p className="text-[10px] text-white/55">Products</p>
              </div>
            </div>

            <div className="hidden rounded-3xl border border-white/12 bg-white/[0.05] p-6 backdrop-blur-xl sm:block lg:p-7">
              <div className="flex items-center justify-between border-b border-white/10 pb-4">
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-emerald-400">
                    Corporate Profile
                  </p>
                  <p className="mt-1 text-base font-semibold text-white">
                    Maxim Biocare Pvt. Ltd.
                  </p>
                </div>
                <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-emerald-500/15 text-emerald-400">
                  <Building2 size={20} />
                </span>
              </div>

              <div className="mt-5 grid grid-cols-3 gap-4">
                <div>
                  <p className="text-2xl font-bold text-emerald-400">2024</p>
                  <p className="mt-1 text-xs text-white/60">Incorporated</p>
                </div>

                <div>
                  <p className="text-2xl font-bold text-white">Mumbai</p>
                  <p className="mt-1 text-xs text-white/60">Headquarters</p>
                </div>

                <div>
                  <p className="text-2xl font-bold text-emerald-400">21+</p>
                  <p className="mt-1 text-xs text-white/60">Formulations</p>
                </div>
              </div>

              <div className="mt-5 flex items-center gap-2.5 rounded-2xl border border-emerald-400/20 bg-emerald-500/10 px-4 py-3 text-xs text-emerald-200">
                <ShieldCheck size={16} className="shrink-0 text-emerald-400" />
                <span>
                  Registered Private Limited Pharma Enterprise • MCA India
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutUsHero;
