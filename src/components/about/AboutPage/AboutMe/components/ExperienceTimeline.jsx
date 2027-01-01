import Reveal from "./Reveal";

const ExperienceTimeline = ({ items }) => {
  return (
    <div className="relative mt-7 space-y-6 border-l-2 border-emerald-100 pl-6 sm:mt-9 sm:space-y-8 sm:pl-7">
      {items.map((item, index) => (
        <Reveal key={item.title + item.period} delay={index * 90}>
          <div className="relative">
            <span className="absolute -left-[31px] top-1 flex h-4 w-4 items-center justify-center rounded-full border-4 border-white bg-emerald-500 shadow-md sm:-left-[35px]" />

            <p className="text-[11px] font-bold uppercase tracking-wider text-emerald-600 sm:text-xs">
              {item.period}
            </p>

            <h4 className="mt-1.5 text-base font-semibold text-slate-900 sm:mt-2 sm:text-lg">
              {item.title}
            </h4>

            <p className="mt-1 text-xs font-medium leading-5 text-slate-500 sm:text-sm">
              {item.company}
            </p>

            {item.description && (
              <p className="mt-2 text-sm leading-6 text-slate-600 sm:mt-3 sm:leading-7">
                {item.description}
              </p>
            )}
          </div>
        </Reveal>
      ))}
    </div>
  );
};

export default ExperienceTimeline;
