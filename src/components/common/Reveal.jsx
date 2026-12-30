import { useEffect, useRef, useState } from "react";

const DIRECTION_CLASSES = {
  up: "translate-y-10 opacity-0",
  down: "-translate-y-10 opacity-0",
  left: "translate-x-10 opacity-0",
  right: "-translate-x-10 opacity-0",
  zoom: "scale-95 opacity-0",
  none: "opacity-0",
};

const Reveal = ({
  children,
  className = "",
  delay = 0,
  direction = "up",
  duration = 700,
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
          observer.unobserve(element);
        }
      },
      {
        threshold: 0.1,
        rootMargin: "0px 0px -36px 0px",
      }
    );

    observer.observe(element);

    return () => observer.disconnect();
  }, []);

  const hiddenClass = DIRECTION_CLASSES[direction] || DIRECTION_CLASSES.up;

  return (
    <div
      ref={ref}
      style={{
        transitionDelay: `${delay}ms`,
        transitionDuration: `${duration}ms`,
      }}
      className={`transition-all ease-[cubic-bezier(0.22,1,0.36,1)] will-change-[transform,opacity] ${
        visible ? "translate-x-0 translate-y-0 scale-100 opacity-100" : hiddenClass
      } ${className}`}
    >
      {children}
    </div>
  );
};

export default Reveal;
