import { useEffect, useRef, useState } from "react";

const HIDDEN_STATES = {
  up: "translate-y-10 opacity-0",
  down: "-translate-y-10 opacity-0",
  left: "translate-x-8 opacity-0",
  right: "-translate-x-8 opacity-0",
  zoom: "scale-[0.94] translate-y-5 opacity-0",
  "clip-up": "translate-y-8 scale-[0.98] opacity-0",
  none: "opacity-0",
};

const Reveal = ({
  children,
  className = "",
  delay = 0,
  direction = "up",
  duration = 700,
  once = false,
}) => {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) {
      setVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          if (once) observer.unobserve(element);
        } else if (
          !once &&
          entry.boundingClientRect.top > window.innerHeight * 0.9
        ) {
          setVisible(false);
        }
      },
      {
        threshold: 0.1,
        rootMargin: "0px 0px -36px 0px",
      }
    );

    observer.observe(element);

    return () => observer.disconnect();
  }, [once]);

  const hiddenClass = HIDDEN_STATES[direction] || HIDDEN_STATES.up;

  return (
    <div
      ref={ref}
      style={{
        transitionDelay: visible ? `${delay}ms` : "0ms",
        transitionDuration: `${visible ? duration : 250}ms`,
      }}
      className={`transition-[transform,opacity] ease-[cubic-bezier(0.16,1,0.3,1)] will-change-[transform,opacity] ${
        visible
          ? "translate-x-0 translate-y-0 scale-100 opacity-100"
          : hiddenClass
      } ${className}`}
    >
      {children}
    </div>
  );
};

export default Reveal;
