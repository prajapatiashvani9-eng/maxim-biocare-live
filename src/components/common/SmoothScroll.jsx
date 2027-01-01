import { useEffect } from "react";

const controller = {
  targetY: 0,
  currentY: 0,
  isAnimating: false,
  rafId: null,
  lastTime: 0,
  tween: null,
};

function getMaxScroll() {
  return Math.max(
    0,
    document.documentElement.scrollHeight - window.innerHeight
  );
}

function clamp(val, min, max) {
  return Math.min(max, Math.max(min, val));
}

function easeOutQuart(t) {
  return 1 - Math.pow(1 - t, 4);
}

function isInsideScrollableOverlay(target) {
  let node = target;
  while (node && node !== document.body && node !== document.documentElement) {
    if (node.nodeType === 1) {
      const style = window.getComputedStyle(node);
      const overflowY = style.overflowY;
      const canScroll =
        (overflowY === "auto" || overflowY === "scroll") &&
        node.scrollHeight > node.clientHeight + 2;
      if (canScroll) return true;
    }
    node = node.parentElement;
  }
  return false;
}

function startLoop() {
  if (controller.isAnimating) return;
  controller.isAnimating = true;
  controller.lastTime = performance.now();

  const tick = (now) => {
    const dt = Math.min((now - controller.lastTime) / 1000, 0.05);
    controller.lastTime = now;

    if (controller.tween) {
      const { startY, endY, startTime, duration } = controller.tween;
      const elapsed = now - startTime;
      const t = Math.min(1, elapsed / duration);
      const nextY = startY + (endY - startY) * easeOutQuart(t);

      controller.currentY = nextY;
      controller.targetY = nextY;
      window.scrollTo(0, nextY);

      if (t >= 1) {
        controller.tween = null;
        controller.isAnimating = false;
        controller.rafId = null;
        return;
      }

      controller.rafId = window.requestAnimationFrame(tick);
      return;
    }

    const maxScroll = getMaxScroll();
    controller.targetY = clamp(controller.targetY, 0, maxScroll);

    const damping = 8.2;
    const factor = 1 - Math.exp(-damping * dt);
    const diff = controller.targetY - controller.currentY;

    if (Math.abs(diff) < 0.35) {
      controller.currentY = controller.targetY;
      window.scrollTo(0, controller.currentY);
      controller.isAnimating = false;
      controller.rafId = null;
      return;
    }

    controller.currentY += diff * factor;
    window.scrollTo(0, controller.currentY);
    controller.rafId = window.requestAnimationFrame(tick);
  };

  controller.rafId = window.requestAnimationFrame(tick);
}

export function smoothScrollTo(y, { duration = 850, instant = false } = {}) {
  const maxScroll = getMaxScroll();
  const endY = clamp(y, 0, maxScroll);

  if (
    instant ||
    window.matchMedia?.("(prefers-reduced-motion: reduce)").matches
  ) {
    controller.tween = null;
    controller.currentY = endY;
    controller.targetY = endY;
    window.scrollTo(0, endY);
    return;
  }

  const startY = window.scrollY;
  const distance = Math.abs(endY - startY);
  if (distance < 2) return;

  const adaptiveDuration = Math.min(
    Math.max(480, duration * (distance / 900)),
    1050
  );

  controller.currentY = startY;
  controller.targetY = endY;
  controller.tween = {
    startY,
    endY,
    startTime: performance.now(),
    duration: adaptiveDuration,
  };

  startLoop();
}

export function smoothScrollToSection(sectionId, customOffset) {
  const element = document.getElementById(sectionId);
  if (!element) return false;

  const offset =
    typeof customOffset === "number"
      ? customOffset
      : window.innerWidth < 640
      ? 68
      : 84;

  const targetTop =
    element.getBoundingClientRect().top + window.scrollY - offset;
  smoothScrollTo(targetTop);
  return true;
}

export const SmoothScroll = () => {
  useEffect(() => {
    const prefersReduced = window.matchMedia?.(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) return;

    controller.currentY = window.scrollY;
    controller.targetY = window.scrollY;

    const handleWheel = (event) => {
      if (event.ctrlKey || document.body.style.overflow === "hidden") return;
      if (isInsideScrollableOverlay(event.target)) return;

      event.preventDefault();
      controller.tween = null;

      let delta = event.deltaY;
      if (event.deltaMode === 1) delta *= 36;
      else if (event.deltaMode === 2) delta *= window.innerHeight * 0.85;

      if (!controller.isAnimating) {
        controller.currentY = window.scrollY;
        controller.targetY = window.scrollY;
      }

      const maxScroll = getMaxScroll();
      controller.targetY = clamp(
        controller.targetY + delta * 1.05,
        0,
        maxScroll
      );
      startLoop();
    };

    const handleNativeScroll = () => {
      if (!controller.isAnimating) {
        controller.currentY = window.scrollY;
        controller.targetY = window.scrollY;
      }
    };

    const cancelOnUserTouch = () => {
      if (controller.tween || controller.isAnimating) {
        controller.tween = null;
        if (controller.rafId !== null) {
          window.cancelAnimationFrame(controller.rafId);
          controller.rafId = null;
        }
        controller.isAnimating = false;
        controller.currentY = window.scrollY;
        controller.targetY = window.scrollY;
      }
    };

    const handleKeyDown = (event) => {
      const keys = [
        "ArrowUp",
        "ArrowDown",
        "PageUp",
        "PageDown",
        "Home",
        "End",
        " ",
      ];
      if (keys.includes(event.key)) {
        cancelOnUserTouch();
      }
    };

    window.addEventListener("wheel", handleWheel, { passive: false });
    window.addEventListener("scroll", handleNativeScroll, { passive: true });
    window.addEventListener("touchstart", cancelOnUserTouch, { passive: true });
    window.addEventListener("mousedown", cancelOnUserTouch, { passive: true });
    window.addEventListener("keydown", handleKeyDown, { passive: true });

    return () => {
      window.removeEventListener("wheel", handleWheel);
      window.removeEventListener("scroll", handleNativeScroll);
      window.removeEventListener("touchstart", cancelOnUserTouch);
      window.removeEventListener("mousedown", cancelOnUserTouch);
      window.removeEventListener("keydown", handleKeyDown);
      if (controller.rafId !== null) {
        window.cancelAnimationFrame(controller.rafId);
        controller.rafId = null;
      }
      controller.isAnimating = false;
      controller.tween = null;
    };
  }, []);

  return null;
};
