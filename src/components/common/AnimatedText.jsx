import { useEffect, useState } from "react";

/**
 * Staggered word-by-word masked reveal for hero & section headlines.
 */
export const WordReveal = ({
  text,
  className = "",
  wordClassName = "",
  baseDelay = 0,
  stagger = 75,
}) => {
  const words = text.trim().split(/\s+/);

  return (
    <span className={className}>
      {words.map((word, index) => (
        <span
          key={`${word}-${index}`}
          className="inline-block overflow-hidden align-bottom pb-[0.08em] -mb-[0.08em]"
        >
          <span
            style={{ animationDelay: `${baseDelay + index * stagger}ms` }}
            className={`inline-block animate-textReveal ${wordClassName}`}
          >
            {word}
            {index < words.length - 1 ? "\u00A0" : ""}
          </span>
        </span>
      ))}
    </span>
  );
};

/**
 * Smooth rotating highlight text for hero badges / sub-taglines.
 */
export const RotatingText = ({
  words = [],
  interval = 3200,
  className = "",
}) => {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (words.length <= 1) return;

    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % words.length);
    }, interval);

    return () => clearInterval(timer);
  }, [words.length, interval]);

  if (!words.length) return null;

  return (
    <span className="inline-flex overflow-hidden align-middle">
      <span key={index} className={`inline-block animate-rotatingText ${className}`}>
        {words[index]}
      </span>
    </span>
  );
};

/**
 * Subtle animated emerald gradient highlight for key headline words.
 */
export const GradientText = ({
  children,
  variant = "dark",
  className = "",
}) => {
  const gradientClass =
    variant === "light"
      ? "text-gradient-emerald-light"
      : "text-gradient-emerald";

  return <span className={`${gradientClass} ${className}`}>{children}</span>;
};
