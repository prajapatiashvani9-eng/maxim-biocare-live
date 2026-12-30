import { Link } from "react-router-dom";
import { WordReveal, GradientText } from "../../../../common/AnimatedText";

const LeadershipHero = () => {
  return (
    <section className="relative overflow-hidden bg-slate-950 px-5 pb-20 pt-16 text-white sm:px-8 sm:pb-24 lg:px-10">
      <div className="pointer-events-none absolute -right-32 -top-20 h-80 w-80 rounded-full bg-emerald-500/10 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-40 -left-20 h-80 w-80 rounded-full bg-emerald-500/10 blur-3xl" />

      <div className="relative mx-auto max-w-7xl">
        <nav
          aria-label="Breadcrumb"
          className="flex items-center gap-2 text-sm text-white/55 animate-fadeUp"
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

        <p className="mt-10 text-xs font-bold uppercase tracking-[0.25em] text-emerald-400 sm:text-sm animate-fadeUp delay-100">
          The People Behind Maxim Biocare
        </p>

        <h1 className="mt-5 max-w-4xl text-4xl font-semibold leading-tight tracking-tight sm:text-5xl md:text-6xl lg:text-7xl">
          <WordReveal text="Leadership Built on" baseDelay={120} stagger={80} />
          <span className="mt-1 block">
            <GradientText variant="light">
              <WordReveal
                text="Experience & Vision."
                baseDelay={320}
                stagger={85}
                wordClassName="text-gradient-emerald-light"
              />
            </GradientText>
          </span>
        </h1>

        <p className="mt-7 max-w-2xl text-base leading-8 text-white/70 sm:text-lg animate-fadeUp delay-300">
          Meet the leadership behind Maxim Biocare, bringing together
          professional experience, strategic direction and a shared commitment
          to healthcare excellence.
        </p>
      </div>
    </section>
  );
};

export default LeadershipHero;
