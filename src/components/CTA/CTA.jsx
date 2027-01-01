import CTAContent from "./CTAContent";
import CTAButton from "./CTAButton";
import Reveal from "../common/Reveal";

const CTA = () => {
  return (
    <section
      id="contact"
      className="scroll-mt-16 px-4 py-14 sm:scroll-mt-20 sm:px-6 sm:py-24"
    >
      <div className="mx-auto max-w-7xl">
        <Reveal direction="zoom">
          <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-emerald-600 via-emerald-600 to-teal-700 px-6 py-10 shadow-2xl shadow-emerald-900/15 sm:rounded-[2.5rem] sm:px-10 sm:py-14 md:px-16 md:py-16">
            <div className="pointer-events-none absolute -right-20 -top-40 h-72 w-72 rounded-full bg-white/15 blur-3xl sm:h-96 sm:w-96" />
            <div className="pointer-events-none absolute -bottom-36 -left-24 h-64 w-64 rounded-full bg-teal-300/15 blur-3xl sm:h-80 sm:w-80" />

            <CTAContent />

            <div className="relative">
              <CTAButton />
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
};

export default CTA;
