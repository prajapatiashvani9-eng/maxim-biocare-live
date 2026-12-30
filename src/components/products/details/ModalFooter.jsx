import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";

function ModalFooter({ onClose }) {
  return (
    <div className="border-t border-slate-100 bg-slate-50 px-5 py-4 sm:px-7">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="text-xs leading-5 text-slate-500">
          For prescribing details, trade enquiries, or product support, connect
          with our team.
        </p>

        <div className="flex items-center gap-2.5">
          <Link
            to="/contact"
            onClick={onClose}
            className="group inline-flex min-h-11 items-center gap-1.5 rounded-xl bg-emerald-600 px-5 py-2.5 text-sm font-semibold text-white transition-all duration-200 hover:bg-emerald-700"
          >
            Enquire Now
            <ArrowUpRight
              size={16}
              className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            />
          </Link>

          <button
            type="button"
            onClick={onClose}
            className="min-h-11 cursor-pointer rounded-xl bg-slate-900 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-slate-700"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}

export default ModalFooter;
