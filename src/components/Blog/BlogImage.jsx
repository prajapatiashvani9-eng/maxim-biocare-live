import { ScrollParallax } from "../common/ScrollEffects";

const BlogImage = () => {
  return (
    <div className="group relative mb-8 lg:mb-0">
      <ScrollParallax speed={16}>
        <div className="overflow-hidden rounded-3xl border border-white/10 sm:rounded-[2rem]">
          <img
            src="https://images.pexels.com/photos/3683074/pexels-photo-3683074.jpeg?auto=compress&cs=tinysrgb&w=900"
            alt="Healthcare awareness"
            loading="lazy"
            decoding="async"
            className="h-[260px] w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105 sm:h-[360px] md:h-[500px]"
          />
        </div>
      </ScrollParallax>

      <ScrollParallax
        speed={-14}
        className="absolute -bottom-7 left-3 right-3 sm:left-4 sm:right-auto sm:max-w-xs md:-left-5"
      >
        <div className="rounded-2xl bg-white p-4 text-slate-900 shadow-2xl sm:rounded-3xl sm:p-6">
          <p className="text-[11px] font-semibold uppercase tracking-widest text-emerald-600 sm:text-xs">
            Featured Insight
          </p>

          <p className="mt-1.5 text-sm font-semibold text-slate-900 sm:mt-2 sm:text-base">
            Making Healthcare Easier to Understand
          </p>
        </div>
      </ScrollParallax>
    </div>
  );
};

export default BlogImage;
