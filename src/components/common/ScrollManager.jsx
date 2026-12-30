import { useEffect } from "react";
import { useLocation } from "react-router-dom";

/**
 * Handles smooth scrolling on every route change:
 * - If navigation state specifies `{ scrollTo: "sectionId" }`, scrolls smoothly to that element.
 * - Otherwise resets scroll position to top cleanly.
 */
export const ScrollManager = () => {
  const { pathname, state } = useLocation();

  useEffect(() => {
    const targetId = state?.scrollTo;

    if (targetId) {
      let attempts = 0;

      const tryScroll = () => {
        const element = document.getElementById(targetId);

        if (element) {
          const headerOffset = 84;
          const top =
            element.getBoundingClientRect().top + window.scrollY - headerOffset;

          window.scrollTo({
            top: Math.max(0, top),
            behavior: "smooth",
          });
          return;
        }

        if (attempts < 10) {
          attempts += 1;
          window.requestAnimationFrame(tryScroll);
        }
      };

      const timer = setTimeout(tryScroll, 60);
      return () => clearTimeout(timer);
    }

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  }, [pathname, state]);

  return null;
};

/**
 * Smooth entrance transition whenever the active page changes.
 */
export const PageTransition = ({ children }) => {
  const { pathname } = useLocation();

  return (
    <div key={pathname} className="animate-pageEnter">
      {children}
    </div>
  );
};
