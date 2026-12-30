import { images } from "./showcaseData";

const ShowcaseImages = () => {
  return (
    <div className="relative">
      {/* Smooth edge fade masks */}
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-14 bg-gradient-to-r from-white to-transparent sm:w-24" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-14 bg-gradient-to-l from-white to-transparent sm:w-24" />

      <div className="flex w-max gap-5 animate-marquee py-2">
        {[...images, ...images].map((image, index) => (
          <div
            key={index}
            className="h-[240px] w-[280px] shrink-0 overflow-hidden rounded-[2rem] shadow-md shadow-slate-900/5 transition-shadow duration-500 hover:shadow-xl md:h-[300px] md:w-[360px]"
          >
            <img
              src={image}
              alt={`Maxim Biocare healthcare ${(index % images.length) + 1}`}
              loading="lazy"
              className="h-full w-full object-cover transition-transform duration-700 ease-out hover:scale-110"
            />
          </div>
        ))}
      </div>
    </div>
  );
};

export default ShowcaseImages;
