import { ArrowDown } from "lucide-react";
import { Link } from "react-router-dom";
import { WordReveal, GradientText } from "../common/AnimatedText";

const ContactHero = () => {
  const scrollToForm = () => {
    const element = document.getElementById("contact-form");
    if (element) {
      const top = element.getBoundingClientRect().top + window.scrollY - 96;
      window.scrollTo({ top: Math.max(0, top), behavior: "smooth" });
    }
  };

  return (
    <section className="relative overflow-hidden bg-slate-950 px-5 pb-16 pt-28 text-white sm:px-8 sm:pb-20 sm:pt-32 lg:px-10 lg:pb-24 lg:pt-36">
      {/* Background Decoration */}
      <div className="pointer-events-none absolute -right-24 -top-24 h-64 w-64 rounded-full bg-emerald-500/10 blur-3xl sm:h-80 sm:w-80 lg:h-96 lg:w-96" />
      <div className="pointer-events-none absolute -bottom-24 -left-24 h-64 w-64 rounded-full bg-teal-500/10 blur-3xl" />

      <div className="relative mx-auto max-w-7xl">
        {/* Breadcrumb */}
        <nav
          aria-label="Breadcrumb"
          className="mb-7 flex items-center gap-2 text-sm text-white/55 animate-fadeUp"
        >
          <Link
            to="/"
            className="transition-colors duration-200 hover:text-emerald-400"
          >
            Home
          </Link>
          <span>/</span>
          <span className="font-medium text-emerald-400">Contact</span>
        </nav>

        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-emerald-400 sm:text-sm animate-fadeUp delay-100">
          Contact Maxim Biocare
        </p>

        <h1 className="mt-5 max-w-4xl text-3xl font-semibold leading-tight tracking-tight sm:text-4xl md:text-5xl lg:text-6xl">
          <WordReveal
            text="Let's start a conversation about"
            baseDelay={120}
            stagger={75}
          />{" "}
          <GradientText variant="light">
            <WordReveal
              text="better healthcare."
              baseDelay={420}
              stagger={85}
              wordClassName="text-gradient-emerald-light"
            />
          </GradientText>
        </h1>

        <p className="mt-5 max-w-2xl text-base leading-relaxed text-white/70 sm:mt-6 sm:text-lg animate-fadeUp delay-300">
          Have a business enquiry or want to learn more about Maxim Biocare?
          Connect with our team or send us a message.
        </p>

        <button
          type="button"
          onClick={scrollToForm}
          className="group mt-7 inline-flex min-h-12 cursor-pointer items-center justify-center gap-3 rounded-full bg-emerald-500 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-emerald-500/20 transition-all duration-300 hover:-translate-y-0.5 hover:bg-emerald-400 sm:mt-8 sm:px-7 sm:text-base animate-fadeUp delay-400"
        >
          Send an Enquiry
          <ArrowDown
            size={18}
            className="transition-transform duration-300 group-hover:translate-y-1"
          />
        </button>
      </div>
    </section>
  );
};

export default ContactHero;
