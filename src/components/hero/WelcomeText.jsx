import {
  WordReveal,
  RotatingText,
  GradientText,
} from "../common/AnimatedText";

const focusPhrases = [
  "QUALITY • INNOVATION • CARE",
  "TRUSTED PHARMACEUTICAL SOLUTIONS",
  "PATIENT-CENTRED HEALTHCARE",
  "RELIABLE SUPPLY & EXCELLENCE",
];

const WelcomeText = () => {
  return (
    <div>
      {/* Welcome Badge */}
      <div className="mb-5 inline-flex max-w-full items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3.5 py-2 text-xs text-white backdrop-blur-md sm:mb-6 sm:px-4 sm:text-sm animate-fadeUp">
        <span className="h-2 w-2 shrink-0 animate-pulse rounded-full bg-emerald-400" />
        <span className="tracking-wide">
          Advancing Healthcare Through Innovation
        </span>
      </div>

      {/* Main Heading with Masked Word Reveal + Shimmer Accent */}
      <h1 className="text-4xl font-semibold leading-[1.08] tracking-tight text-white sm:text-5xl md:text-6xl lg:text-7xl">
        <WordReveal text="Better Healthcare." baseDelay={120} stagger={90} />
        <span className="mt-1 block">
          <GradientText variant="light">
            <WordReveal
              text="Better Life."
              baseDelay={320}
              stagger={100}
              wordClassName="text-gradient-emerald-light"
            />
          </GradientText>
        </span>
      </h1>

      {/* Dynamic Rotating Tagline */}
      <div className="mt-6 flex items-center gap-3 animate-fadeUp delay-300">
        <span className="h-1 w-12 shrink-0 rounded-full bg-gradient-to-r from-emerald-400 to-teal-300 sm:w-16" />

        <RotatingText
          words={focusPhrases}
          interval={3200}
          className="text-xs font-semibold tracking-[0.18em] text-emerald-200 sm:text-sm"
        />
      </div>

      {/* Description */}
      <p className="mt-5 max-w-2xl text-base leading-relaxed text-white/80 sm:mt-6 sm:text-lg lg:text-xl animate-fadeUp delay-400">
        Maxim Biocare is committed to delivering quality-driven pharmaceutical
        solutions that contribute to healthier lives and a better tomorrow.
      </p>
    </div>
  );
};

export default WelcomeText;
