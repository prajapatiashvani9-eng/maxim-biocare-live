import {
  WordReveal,
  RotatingText,
  GradientText,
} from "../common/AnimatedText";

const focusPhrases = [
  "QUALITY • INNOVATION • CARE",
  "TRUSTED PHARMA SOLUTIONS",
  "PATIENT-CENTRED HEALTHCARE",
  "RELIABLE SUPPLY & EXCELLENCE",
];

const WelcomeText = () => {
  return (
    <div>
      <div className="mb-3.5 inline-flex max-w-full items-center gap-2 rounded-full border border-white/20 bg-slate-950/45 px-3 py-1.5 text-[11px] font-medium text-white backdrop-blur-md sm:mb-5 sm:px-4 sm:py-2 sm:text-sm animate-fadeUp">
        <span className="h-2 w-2 shrink-0 animate-pulse rounded-full bg-emerald-400" />
        <span className="truncate tracking-wide">
          Advancing Healthcare Through Innovation
        </span>
      </div>

      <h1 className="text-[2.1rem] font-semibold leading-[1.08] tracking-tight text-white sm:text-5xl md:text-6xl lg:text-[4.2rem]">
        <WordReveal text="Better Healthcare." baseDelay={100} stagger={80} />
        <span className="mt-1 block">
          <GradientText variant="light">
            <WordReveal
              text="Better Life."
              baseDelay={280}
              stagger={90}
              wordClassName="text-gradient-emerald-light"
            />
          </GradientText>
        </span>
      </h1>

      <div className="mt-4 flex min-h-[22px] items-center gap-2.5 sm:mt-5 sm:gap-3 animate-fadeUp delay-300">
        <span className="h-1 w-8 shrink-0 rounded-full bg-gradient-to-r from-emerald-400 to-teal-300 sm:w-14" />

        <RotatingText
          words={focusPhrases}
          interval={3200}
          className="text-[11px] font-semibold tracking-[0.12em] text-emerald-200 sm:text-sm sm:tracking-[0.18em]"
        />
      </div>

      <p className="mt-3.5 max-w-xl text-sm leading-relaxed text-white/80 sm:mt-5 sm:text-base lg:text-lg animate-fadeUp delay-400">
        Maxim Biocare is committed to delivering quality-driven pharmaceutical
        solutions that contribute to healthier lives and a better tomorrow.
      </p>
    </div>
  );
};

export default WelcomeText;
