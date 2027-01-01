import { useEffect, useRef } from "react";
import { ChevronDown } from "lucide-react";
import HeroBackground from "./HeroBackground";
import WelcomeText from "./WelcomeText";
import HeroButtons from "./HeroButtons";
import CommitmentCard from "./CommitmentCard";
import { smoothScrollToSection } from "../common/SmoothScroll";

const Hero = () => {
  const bgImgRef = useRef(null);
  const contentRef = useRef(null);

  useEffect(() => {
    if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    let rafId = null;

    const update = () => {
      const y = Math.min(window.scrollY, 720);

      if (bgImgRef.current) {
        const parallaxY = Math.min(y * 0.28, 140);
        const scale = 1.04 + Math.min(y * 0.00024, 0.12);
        bgImgRef.current.style.transform = `translate3d(0, ${parallaxY.toFixed(1)}px, 0) scale(${scale.toFixed(4)})`;
      }

      if (contentRef.current) {
        const lift = Math.min(y * 0.14, 56);
        const opacity = Math.max(0.25, 1 - y / 560);
        contentRef.current.style.transform = `translate3d(0, -${lift.toFixed(1)}px, 0)`;
        contentRef.current.style.opacity = opacity.toFixed(3);
      }

      rafId = null;
    };

    const onScroll = () => {
      if (rafId === null) {
        rafId = window.requestAnimationFrame(update);
      }
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (rafId !== null) window.cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <section
      id="home"
      className="relative isolate flex min-h-[100svh] flex-col justify-end overflow-hidden bg-slate-950"
    >
      <HeroBackground imgRef={bgImgRef} />

      <div
        ref={contentRef}
        className="relative z-10 mx-auto flex w-full max-w-7xl flex-col justify-end px-4 pb-6 pt-32 will-change-transform sm:px-8 sm:pb-10 sm:pt-36 lg:px-10 lg:pb-14 lg:pt-40"
      >
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="w-full max-w-2xl">
            <WelcomeText />
            <HeroButtons />
          </div>

          <CommitmentCard />
        </div>

        <CommitmentCard mobile />

        <button
          type="button"
          onClick={() => smoothScrollToSection("about")}
          aria-label="Scroll down to About section"
          className="group mx-auto mt-5 inline-flex cursor-pointer items-center gap-2 text-[11px] font-medium uppercase tracking-[0.2em] text-white/55 transition-colors duration-300 hover:text-emerald-300 sm:mt-7"
        >
          <span className="flex h-6 w-4 items-start justify-center rounded-full border border-white/30 p-1">
            <span className="h-1.5 w-1 rounded-full bg-emerald-400 animate-scrollDot" />
          </span>
          <span>Scroll</span>
          <ChevronDown
            size={14}
            className="transition-transform duration-300 group-hover:translate-y-0.5"
          />
        </button>
      </div>
    </section>
  );
};

export default Hero;
