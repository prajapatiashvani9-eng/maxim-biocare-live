import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { smoothScrollTo, smoothScrollToSection } from "./SmoothScroll";

export const ScrollManager = () => {
  const { pathname, state } = useLocation();

  useEffect(() => {
    const targetId = state?.scrollTo;

    if (targetId) {
      let attempts = 0;

      const tryScroll = () => {
        if (smoothScrollToSection(targetId)) return;

        if (attempts < 10) {
          attempts += 1;
          window.requestAnimationFrame(tryScroll);
        }
      };

      const timer = setTimeout(tryScroll, 70);
      return () => clearTimeout(timer);
    }

    smoothScrollTo(0, { instant: true });
  }, [pathname, state]);

  return null;
};

export const PageTransition = ({ children }) => {
  const { pathname } = useLocation();

  return (
    <div key={pathname} className="animate-pageEnter">
      {children}
    </div>
  );
};
