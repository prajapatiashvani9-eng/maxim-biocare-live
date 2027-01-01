import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";

function ModalFooter({ onClose }) {
  return (
    <div className="sticky bottom-0 border-t border-slate-100 bg-slate-50/95 px-4 py-3.5 backdrop-blur sm:static sm:px-7 sm:py-4">
      <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
        <p className="hidden text-xs leading-5 text-slate-500 sm:block">
          For prescribing details, trade enquiries, or product support, connect
          with our team.
        </p>

        <div className="grid w-full grid-cols-2 gap-2.5 sm:flex sm:w-auto sm:items-center">
          <Link
            to="/contact"
            onClick={onClose}
            className="group inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl bg-emerald-600 px-4 py-2.5 text-sm font-semibold text-white transition-all duration-200 active:scale-95 hover:bg-emerald-700 sm:px-5"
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
            className="min-h-[44px] cursor-pointer rounded-xl bg-slate-900 px-4 py-2.5 text-sm font-semibold text-white transition active:scale-95 hover:bg-slate-700 sm:px-5"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}

export default ModalFooter;
