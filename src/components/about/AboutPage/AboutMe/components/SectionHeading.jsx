import { ScrollLine } from "../../../../common/ScrollEffects";

const SectionHeading = ({ label, title, description }) => {
  return (
    <div className="max-w-3xl">
      <p className="text-xs font-bold uppercase tracking-[0.18em] text-emerald-600 sm:text-sm sm:tracking-[0.2em]">
        {label}
      </p>

      <h2 className="mt-3 text-2xl font-semibold leading-tight tracking-tight text-slate-900 sm:mt-4 sm:text-4xl lg:text-[2.6rem]">
        {title}
      </h2>

      <ScrollLine className="mt-3.5" />

      {description && (
        <p className="mt-4 text-sm leading-7 text-slate-600 sm:text-base sm:leading-8">
          {description}
        </p>
      )}
    </div>
  );
};

export default SectionHeading;
