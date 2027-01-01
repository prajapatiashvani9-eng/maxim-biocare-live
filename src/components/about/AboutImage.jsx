import { siteImages } from "../../data/siteImages";
import { ScrollParallax } from "../common/ScrollEffects";

const AboutImage = () => {
  return (
    <div className="group relative mb-6 sm:mb-8 lg:mb-0">
      <ScrollParallax speed={16}>
        <div className="overflow-hidden rounded-3xl shadow-lg shadow-slate-900/5 sm:rounded-[2rem]">
          <img
            src={siteImages.about}
            alt="Maxim Biocare laboratory"
            loading="lazy"
            decoding="async"
            className="h-[260px] w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105 sm:h-[420px] lg:h-[550px]"
          />
        </div>
      </ScrollParallax>

      <ScrollParallax
        speed={-14}
        className="absolute -bottom-6 right-3 max-w-[220px] sm:-bottom-8 sm:right-4 sm:max-w-xs lg:right-8"
      >
        <div className="rounded-2xl border border-slate-100 bg-white/95 p-4 shadow-xl backdrop-blur-md sm:rounded-3xl sm:p-7">
          <div className="text-2xl font-bold text-emerald-600 sm:text-4xl">
            01
          </div>

          <p className="mt-1.5 text-xs font-medium leading-relaxed text-slate-700 sm:mt-2 sm:text-base">
            Patient-focused pharmaceutical innovation.
          </p>
        </div>
      </ScrollParallax>
    </div>
  );
};

export default AboutImage;
