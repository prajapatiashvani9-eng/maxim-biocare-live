import { ArrowUpRight, Building2 } from "lucide-react";
import { Link } from "react-router-dom";
import Reveal from "../components/Reveal";

const LeadershipCTA = () => {
  return (
    <section className="relative overflow-hidden bg-slate-950 px-4 py-14 text-center text-white sm:px-8 sm:py-20 lg:py-24">
      <div className="pointer-events-none absolute left-1/2 top-0 h-56 w-56 -translate-x-1/2 rounded-full bg-emerald-500/15 blur-3xl" />

      <Reveal direction="zoom" className="relative mx-auto max-w-3xl">
        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-500/15 text-emerald-400 sm:h-14 sm:w-14">
          <Building2 size={24} />
        </div>

        <h2 className="mt-5 text-2xl font-semibold sm:mt-7 sm:text-4xl">
          Together, Moving Healthcare Forward.
        </h2>

        <p className="mt-3.5 text-sm leading-7 text-white/65 sm:mt-5 sm:text-base sm:leading-8">
          At Maxim Biocare, leadership is driven by experience, responsibility
          and a shared commitment to reliable healthcare solutions.
        </p>

        <div className="mt-7 grid grid-cols-2 gap-2.5 sm:mt-8 sm:inline-flex sm:gap-3.5">
          <Link
            to="/contact"
            className="btn-glass-emerald group inline-flex min-h-[46px] items-center justify-center gap-1.5 rounded-full px-5 py-3 text-xs font-semibold transition-all duration-300 active:scale-95 hover:-translate-y-0.5 sm:px-7 sm:text-sm"
          >
            Connect With Us
            <ArrowUpRight
              size={16}
              className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            />
          </Link>

          <Link
            to="/about-us"
            className="group inline-flex min-h-[46px] items-center justify-center gap-1.5 rounded-full border border-white/20 bg-white/[0.06] px-5 py-3 text-xs font-semibold text-white backdrop-blur-md transition-all duration-300 active:scale-95 hover:-translate-y-0.5 hover:border-emerald-400/50 hover:bg-white/15 sm:px-7 sm:text-sm"
          >
            About Company
            <ArrowUpRight
              size={16}
              className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            />
          </Link>
        </div>
      </Reveal>
    </section>
  );
};

export default LeadershipCTA;
