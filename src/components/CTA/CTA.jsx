import CTAContent from "./CTAContent";
import CTAButton from "./CTAButton";
import Reveal from "../common/Reveal";

const CTA = () => {
  return (
    <section id="contact" className="scroll-mt-20 px-6 py-24">
      <div className="mx-auto max-w-7xl">
        <Reveal direction="zoom">
          <div className="relative overflow-hidden rounded-[2.5rem] bg-gradient-to-br from-emerald-600 via-emerald-600 to-teal-700 px-8 py-16 shadow-2xl shadow-emerald-900/15 md:px-16">
            {/* Ambient Background Glows */}
            <div className="pointer-events-none absolute -right-20 -top-40 h-96 w-96 rounded-full bg-white/15 blur-3xl" />
            <div className="pointer-events-none absolute -bottom-36 -left-24 h-80 w-80 rounded-full bg-teal-300/15 blur-3xl" />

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
