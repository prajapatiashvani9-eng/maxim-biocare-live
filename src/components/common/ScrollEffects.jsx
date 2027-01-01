import { useEffect, useRef, useState } from "react";
import { ArrowUp } from "lucide-react";
import { smoothScrollTo } from "./SmoothScroll";

export const ScrollProgressBar = () => {
  const barRef = useRef(null);

  useEffect(() => {
    let rafId = null;

    const updateProgress = () => {
      const bar = barRef.current;
      if (bar) {
        const scrollTop = window.scrollY;
        const docHeight =
          document.documentElement.scrollHeight - window.innerHeight;
        const ratio =
          docHeight > 0 ? Math.min(1, Math.max(0, scrollTop / docHeight)) : 0;
        bar.style.transform = `scaleX(${ratio.toFixed(4)})`;
      }
      rafId = null;
    };

    const onScroll = () => {
      if (rafId === null) {
        rafId = window.requestAnimationFrame(updateProgress);
      }
    };

    updateProgress();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (rafId !== null) window.cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed top-0 left-0 right-0 z-[60] h-[3px] bg-transparent"
    >
      <div
        ref={barRef}
        style={{ transform: "scaleX(0)" }}
        className="h-full w-full origin-left bg-gradient-to-r from-emerald-400 via-teal-400 to-emerald-600 shadow-[0_0_10px_rgba(16,185,129,0.65)] will-change-transform"
      />
    </div>
  );
};

export const ScrollToTopButton = () => {
  const [visible, setVisible] = useState(false);
  const circleRef = useRef(null);
  const visibleRef = useRef(false);

  const radius = 20;
  const circumference = 2 * Math.PI * radius;

  useEffect(() => {
    let rafId = null;

    const update = () => {
      const scrollTop = window.scrollY;
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      const pct =
        docHeight > 0 ? Math.min(1, Math.max(0, scrollTop / docHeight)) : 0;

      if (circleRef.current) {
        circleRef.current.style.strokeDashoffset = (
          circumference *
          (1 - pct)
        ).toFixed(2);
      }

      const nextVisible = scrollTop > 320;
      if (nextVisible !== visibleRef.current) {
        visibleRef.current = nextVisible;
        setVisible(nextVisible);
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
  }, [circumference]);

  return (
    <button
      type="button"
      onClick={() => smoothScrollTo(0)}
      aria-label="Scroll to top"
      className={`fixed bottom-5 right-4 z-40 flex h-12 w-12 cursor-pointer items-center justify-center rounded-full bg-slate-950/90 text-white shadow-xl shadow-slate-950/25 backdrop-blur-md transition-all duration-300 active:scale-90 hover:bg-emerald-600 sm:bottom-7 sm:right-6 ${
        visible
          ? "translate-y-0 scale-100 opacity-100"
          : "pointer-events-none translate-y-4 scale-90 opacity-0"
      }`}
    >
      <svg
        className="pointer-events-none absolute inset-0 h-full w-full -rotate-90"
        viewBox="0 0 48 48"
      >
        <circle
          cx="24"
          cy="24"
          r={radius}
          fill="none"
          stroke="rgba(255,255,255,0.16)"
          strokeWidth="2.5"
        />
        <circle
          ref={circleRef}
          cx="24"
          cy="24"
          r={radius}
          fill="none"
          stroke="#34d399"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={circumference}
        />
      </svg>

      <ArrowUp size={18} className="relative z-10" />
    </button>
  );
};

export const ScrollParallax = ({ children, speed = 20, className = "" }) => {
  const ref = useRef(null);

  useEffect(() => {
    if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    let rafId = null;

    const update = () => {
      const el = ref.current;
      if (el) {
        const rect = el.getBoundingClientRect();
        const vh = window.innerHeight || 1;
        if (rect.bottom > -120 && rect.top < vh + 120) {
          const centerProgress =
            (rect.top + rect.height / 2 - vh / 2) / (vh / 2);
          const clamped = Math.max(-1.15, Math.min(1.15, centerProgress));
          el.style.transform = `translate3d(0, ${(clamped * speed).toFixed(1)}px, 0)`;
        }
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
    window.addEventListener("resize", onScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (rafId !== null) window.cancelAnimationFrame(rafId);
    };
  }, [speed]);

  return (
    <div ref={ref} className={`will-change-transform ${className}`}>
      {children}
    </div>
  );
};

export const ScrollLine = ({ className = "", dark = false }) => {
  const ref = useRef(null);
  const [active, setActive] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setActive(true);
        } else if (entry.boundingClientRect.top > window.innerHeight * 0.9) {
          setActive(false);
        }
      },
      { threshold: 0.2 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={`h-[3px] w-14 overflow-hidden rounded-full ${
        dark ? "bg-white/15" : "bg-emerald-100"
      } ${className}`}
    >
      <div
        className={`h-full w-full origin-left rounded-full bg-gradient-to-r from-emerald-500 to-teal-400 transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] ${
          active ? "scale-x-100" : "scale-x-0"
        }`}
      />
    </div>
  );
};
