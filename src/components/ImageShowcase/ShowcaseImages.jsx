import { useEffect, useRef, useState } from "react";
import { images } from "./showcaseData";

const ShowcaseImages = () => {
  const containerRef = useRef(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { rootMargin: "200px 0px" }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={containerRef} className="relative overflow-hidden">
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-8 bg-gradient-to-r from-white to-transparent sm:w-20" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-8 bg-gradient-to-l from-white to-transparent sm:w-20" />

      <div
        style={{ animationPlayState: inView ? "running" : "paused" }}
        className="flex w-max gap-3.5 py-2 animate-marquee will-change-transform sm:gap-5"
      >
        {[...images, ...images].map((image, index) => (
          <div
            key={index}
            className="h-[175px] w-[225px] shrink-0 overflow-hidden rounded-2xl bg-slate-100 shadow-md shadow-slate-900/5 sm:h-[230px] sm:w-[290px] sm:rounded-[2rem] md:h-[300px] md:w-[360px]"
          >
            <img
              src={image}
              alt={`Maxim Biocare healthcare ${(index % images.length) + 1}`}
              width={360}
              height={300}
              loading="lazy"
              decoding="async"
              className="h-full w-full object-cover transition-transform duration-700 ease-out hover:scale-105"
            />
          </div>
        ))}
      </div>
    </div>
  );
};

export default ShowcaseImages;
