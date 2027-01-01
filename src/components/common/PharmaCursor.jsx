import { useEffect, useRef, useState } from "react";

const PHARMA_ICONS = [
  {
    name: "Medicine",
    svg: (
      <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none">
        <g transform="rotate(-38 12 12)">
          <rect
            x="7"
            y="2.5"
            width="10"
            height="19"
            rx="5"
            fill="#ffffff"
            stroke="#059669"
            strokeWidth="1.6"
          />
          <path
            d="M7 12V7.5C7 4.74 9.24 2.5 12 2.5C14.76 2.5 17 4.74 17 7.5V12H7Z"
            fill="#10b981"
          />
          <line
            x1="10"
            y1="5.5"
            x2="10"
            y2="9.5"
            stroke="#a7f3d0"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
        </g>
      </svg>
    ),
  },
  {
    name: "Syrup",
    svg: (
      <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none">
        <rect x="9" y="2.5" width="6" height="3" rx="1" fill="#047857" />
        <path
          d="M9.5 5.5H14.5V7.8C16.5 8.5 17.5 10 17.5 12V19C17.5 20.4 16.4 21.5 15 21.5H9C7.6 21.5 6.5 20.4 6.5 19V12C6.5 10 7.5 8.5 9.5 7.8V5.5Z"
          fill="#ffffff"
          stroke="#059669"
          strokeWidth="1.6"
        />
        <path
          d="M7.3 13.5H16.7V19C16.7 19.9 15.9 20.7 15 20.7H9C8.1 20.7 7.3 19.9 7.3 19V13.5Z"
          fill="#10b981"
        />
        <path
          d="M12 15.2V18.8M10.2 17H13.8"
          stroke="#ffffff"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
      </svg>
    ),
  },
  {
    name: "Injection",
    svg: (
      <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none">
        <g transform="rotate(45 12 12)">
          <line
            x1="12"
            y1="1.5"
            x2="12"
            y2="5.5"
            stroke="#0f172a"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
          <rect
            x="9"
            y="5.5"
            width="6"
            height="11.5"
            rx="1.2"
            fill="#ffffff"
            stroke="#059669"
            strokeWidth="1.5"
          />
          <rect x="9.7" y="10.5" width="4.6" height="5.8" fill="#10b981" />
          <line
            x1="7.5"
            y1="17"
            x2="16.5"
            y2="17"
            stroke="#047857"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
          <line
            x1="12"
            y1="17"
            x2="12"
            y2="21"
            stroke="#047857"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
          <line
            x1="9.5"
            y1="21"
            x2="14.5"
            y2="21"
            stroke="#047857"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
          <line
            x1="9.5"
            y1="8.5"
            x2="11.2"
            y2="8.5"
            stroke="#059669"
            strokeWidth="1.2"
            strokeLinecap="round"
          />
        </g>
      </svg>
    ),
  },
  {
    name: "Tablet",
    svg: (
      <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none">
        <circle
          cx="12"
          cy="12"
          r="8.5"
          fill="#ecfdf5"
          stroke="#059669"
          strokeWidth="1.8"
        />
        <line
          x1="6.5"
          y1="17.5"
          x2="17.5"
          y2="6.5"
          stroke="#059669"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
        <circle cx="9.2" cy="9.2" r="1.4" fill="#10b981" />
      </svg>
    ),
  },
  {
    name: "Care",
    svg: (
      <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none">
        <path
          d="M9.5 3.5H14.5V9.5H20.5V14.5H14.5V20.5H9.5V14.5H3.5V9.5H9.5V3.5Z"
          fill="#10b981"
          stroke="#047857"
          strokeWidth="1.5"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
];

const PharmaCursor = () => {
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [iconIndex, setIconIndex] = useState(0);
  const [hovering, setHovering] = useState(false);
  const [pressed, setPressed] = useState(false);

  const cursorRef = useRef(null);
  const visibleRef = useRef(false);

  // Enable only on fine-pointer mouse devices (disabled on phones/tablets)
  useEffect(() => {
    const finePointer = window.matchMedia?.(
      "(hover: hover) and (pointer: fine)"
    );
    const reducedMotion = window.matchMedia?.(
      "(prefers-reduced-motion: reduce)"
    );

    const evaluate = () => {
      setEnabled(Boolean(finePointer?.matches) && !reducedMotion?.matches);
    };

    evaluate();
    finePointer?.addEventListener?.("change", evaluate);
    return () => finePointer?.removeEventListener?.("change", evaluate);
  }, []);

  // Toggle native cursor hiding when custom pharma cursor is active
  useEffect(() => {
    if (!enabled) return;
    document.documentElement.classList.add("pharma-cursor-active");
    return () => {
      document.documentElement.classList.remove("pharma-cursor-active");
    };
  }, [enabled]);

  // Exact 1:1 mouse point placement + switch icon on every click
  useEffect(() => {
    if (!enabled) return;

    const handleMouseMove = (event) => {
      if (cursorRef.current) {
        cursorRef.current.style.transform = `translate3d(${event.clientX}px, ${event.clientY}px, 0)`;
      }

      if (!visibleRef.current) {
        visibleRef.current = true;
        setVisible(true);
      }

      const target = event.target;
      const isInteractive = Boolean(
        target?.closest?.(
          'a, button, input, select, textarea, [role="button"], [role="dialog"] button'
        )
      );
      setHovering(isInteractive);
    };

    const handleMouseLeave = () => {
      visibleRef.current = false;
      setVisible(false);
    };

    const handleMouseDown = () => {
      setPressed(true);
      setIconIndex((prev) => (prev + 1) % PHARMA_ICONS.length);
    };
    const handleMouseUp = () => setPressed(false);

    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    document.addEventListener("mouseleave", handleMouseLeave);
    window.addEventListener("mousedown", handleMouseDown, { passive: true });
    window.addEventListener("mouseup", handleMouseUp, { passive: true });

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("mouseleave", handleMouseLeave);
      window.removeEventListener("mousedown", handleMouseDown);
      window.removeEventListener("mouseup", handleMouseUp);
    };
  }, [enabled]);

  if (!enabled) return null;

  const current = PHARMA_ICONS[iconIndex];

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none fixed inset-0 z-[200] transition-opacity duration-200 ${
        visible ? "opacity-100" : "opacity-0"
      }`}
    >
      {/* Centered directly on exact mouse (clientX, clientY) point */}
      <div
        ref={cursorRef}
        className="fixed top-0 left-0 will-change-transform"
        style={{ transform: "translate3d(-100px, -100px, 0)" }}
      >
        <div
          className={`flex h-9 w-9 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border bg-white/90 shadow-[0_6px_18px_-3px_rgba(5,150,105,0.45)] backdrop-blur-md transition-transform duration-150 ${
            pressed
              ? "scale-85 border-emerald-600 bg-emerald-100/95"
              : hovering
              ? "scale-115 border-emerald-500 bg-emerald-50/95 ring-4 ring-emerald-400/25"
              : "scale-100 border-emerald-300/80"
          }`}
        >
          <span key={current.name} className="animate-cursorSwap inline-flex">
            {current.svg}
          </span>
        </div>
      </div>
    </div>
  );
};

export default PharmaCursor;
