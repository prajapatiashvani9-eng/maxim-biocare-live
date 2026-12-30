import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";

const TherapeuticCard = ({ area, index }) => {
  return (
    <Link
      to="/products"
      className="group flex h-full flex-col justify-between rounded-3xl border border-slate-200/80 bg-white p-6 transition-all duration-500 hover:-translate-y-2 hover:border-emerald-200 hover:shadow-2xl hover:shadow-emerald-900/10 sm:p-7"
    >
      <div>
        {/* Icon */}
        <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-emerald-50 text-2xl transition-all duration-300 group-hover:scale-105 group-hover:bg-emerald-500 group-hover:text-white">
          {area.icon}
        </div>

        {/* Title */}
        <h3 className="mt-6 text-lg font-semibold text-slate-900 transition-colors duration-300 group-hover:text-emerald-700 sm:mt-7 sm:text-xl">
          {area.title}
        </h3>

        {/* Description */}
        <p className="mt-3 leading-relaxed text-slate-500">
          {area.description}
        </p>
      </div>

      {/* Bottom Row */}
      <div className="mt-7 flex items-center justify-between border-t border-slate-100 pt-4">
        <span className="text-xs font-semibold tracking-wider text-slate-400 transition-colors duration-300 group-hover:text-emerald-600">
          {String(index + 1).padStart(2, "0")} • VIEW PORTFOLIO
        </span>

        <ArrowUpRight
          size={20}
          className="text-slate-400 transition-all duration-300 group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:text-emerald-600"
        />
      </div>
    </Link>
  );
};

export default TherapeuticCard;
