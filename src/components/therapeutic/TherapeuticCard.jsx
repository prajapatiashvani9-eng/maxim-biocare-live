import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";

const TherapeuticCard = ({ area, index }) => {
  return (
    <Link
      to="/products"
      className="group flex h-full flex-col justify-between rounded-2xl border border-slate-200/80 bg-white p-5 transition-all duration-500 active:scale-[0.99] hover:-translate-y-2 hover:border-emerald-200 hover:shadow-2xl hover:shadow-emerald-900/10 sm:rounded-3xl sm:p-7"
    >
      <div>
        <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-50 text-xl transition-all duration-300 group-hover:scale-105 group-hover:bg-emerald-500 group-hover:text-white sm:h-14 sm:w-14 sm:text-2xl">
          {area.icon}
        </div>

        <h3 className="mt-5 text-lg font-semibold text-slate-900 transition-colors duration-300 group-hover:text-emerald-700 sm:mt-7 sm:text-xl">
          {area.title}
        </h3>

        <p className="mt-2.5 text-sm leading-relaxed text-slate-500 sm:mt-3 sm:text-base">
          {area.description}
        </p>
      </div>

      <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-3.5 sm:mt-7 sm:pt-4">
        <span className="text-[11px] font-semibold tracking-wider text-slate-400 transition-colors duration-300 group-hover:text-emerald-600 sm:text-xs">
          {String(index + 1).padStart(2, "0")} • VIEW PORTFOLIO
        </span>

        <ArrowUpRight
          size={19}
          className="text-slate-400 transition-all duration-300 group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:text-emerald-600"
        />
      </div>
    </Link>
  );
};

export default TherapeuticCard;
