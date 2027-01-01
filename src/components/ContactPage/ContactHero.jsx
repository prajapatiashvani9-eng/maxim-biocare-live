import { Phone, Mail, MapPin, Sparkles, ArrowDown } from "lucide-react";
import { Link } from "react-router-dom";
import { WordReveal, GradientText } from "../common/AnimatedText";
import { smoothScrollToSection } from "../common/SmoothScroll";

const ContactHero = () => {
  const scrollToForm = () => {
    smoothScrollToSection("contact-form", window.innerWidth < 640 ? 84 : 104);
  };

  return (
    <section className="relative overflow-hidden bg-slate-950 px-4 pb-12 pt-24 text-white sm:px-8 sm:pb-24 sm:pt-32 lg:px-10 lg:pb-28 lg:pt-36">
      <div className="pointer-events-none absolute -right-24 -top-20 h-60 w-60 rounded-full bg-emerald-500/15 blur-3xl sm:h-96 sm:w-96" />
      <div className="pointer-events-none absolute -bottom-24 -left-20 h-56 w-56 rounded-full bg-teal-400/15 blur-3xl sm:h-80 sm:w-80" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.06]"
        style={{
          backgroundImage:
            "radial-gradient(circle at 1px 1px, rgba(255,255,255,0.65) 1px, transparent 0)",
          backgroundSize: "26px 26px",
        }}
      />

      <div className="relative mx-auto max-w-7xl">
        <nav
          aria-label="Breadcrumb"
          className="mb-4 flex items-center gap-2 text-xs text-white/55 sm:mb-7 sm:text-sm animate-fadeUp"
        >
          <Link
            to="/"
            className="transition-colors duration-200 hover:text-emerald-400"
          >
            Home
          </Link>
          <span>/</span>
          <span className="font-medium text-emerald-400">Get in Touch</span>
        </nav>

        <div className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/25 bg-emerald-500/10 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-emerald-300 backdrop-blur-sm sm:gap-2 sm:px-4 sm:py-1.5 sm:text-xs animate-fadeUp delay-100">
          <Sparkles size={12} className="text-emerald-400" />
          <span>Maxim Biocare Support</span>
        </div>

        <h1 className="mt-3.5 max-w-4xl text-[1.75rem] font-semibold leading-[1.14] tracking-tight sm:mt-6 sm:text-5xl lg:text-6xl">
          <WordReveal
            text="Let's start a conversation about"
            baseDelay={80}
            stagger={65}
          />{" "}
          <GradientText variant="light">
            <WordReveal
              text="better healthcare."
              baseDelay={340}
              stagger={80}
              wordClassName="text-gradient-emerald-light"
            />
          </GradientText>
        </h1>

        <p className="mt-3 max-w-2xl text-[13.5px] leading-relaxed text-white/70 sm:mt-5 sm:text-lg animate-fadeUp delay-300">
          Product queries, trade &amp; distribution enquiries, or healthcare
          partnerships — reach our team directly.
        </p>

        {/* Mobile 3-Tap Quick Action Dock */}
        <div className="mt-5 grid grid-cols-3 gap-2 sm:hidden animate-fadeUp delay-400">
          <a
            href="tel:+917498570893"
            className="flex flex-col items-center justify-center gap-1.5 rounded-2xl border border-white/12 bg-white/[0.07] px-2 py-3 text-center backdrop-blur-md transition-all active:scale-95 active:bg-emerald-600/30"
          >
            <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-emerald-500/20 text-emerald-300">
              <Phone size={15} />
            </span>
            <span className="text-[11px] font-semibold text-white">Call</span>
          </a>

          <a
            href="mailto:info@maximbiocare.com"
            className="flex flex-col items-center justify-center gap-1.5 rounded-2xl border border-white/12 bg-white/[0.07] px-2 py-3 text-center backdrop-blur-md transition-all active:scale-95 active:bg-emerald-600/30"
          >
            <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-emerald-500/20 text-emerald-300">
              <Mail size={15} />
            </span>
            <span className="text-[11px] font-semibold text-white">Email</span>
          </a>

          <button
            type="button"
            onClick={() => smoothScrollToSection("contact-map", 84)}
            className="flex cursor-pointer flex-col items-center justify-center gap-1.5 rounded-2xl border border-white/12 bg-white/[0.07] px-2 py-3 text-center backdrop-blur-md transition-all active:scale-95 active:bg-emerald-600/30"
          >
            <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-emerald-500/20 text-emerald-300">
              <MapPin size={15} />
            </span>
            <span className="text-[11px] font-semibold text-white">Map</span>
          </button>
        </div>

        {/* Desktop & Tablet Action Buttons */}
        <div className="mt-8 hidden flex-wrap items-center gap-4 sm:flex animate-fadeUp delay-400">
          <button
            type="button"
            onClick={scrollToForm}
            className="btn-glass-emerald group inline-flex min-h-[48px] cursor-pointer items-center justify-center gap-2 rounded-full px-7 py-3 text-base font-semibold transition-all duration-300 hover:-translate-y-0.5"
          >
            <span>Send Enquiry</span>
            <ArrowDown
              size={17}
              className="transition-transform duration-300 group-hover:translate-y-0.5"
            />
          </button>

          <a
            href="tel:+917498570893"
            className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full border border-white/20 bg-white/10 px-7 py-3 text-base font-semibold text-white backdrop-blur-md transition-all duration-300 hover:-translate-y-0.5 hover:border-emerald-400/60 hover:bg-white/15"
          >
            <Phone size={16} className="text-emerald-400" />
            <span>+91 7498570893</span>
          </a>
        </div>
      </div>
    </section>
  );
};

export default ContactHero;
