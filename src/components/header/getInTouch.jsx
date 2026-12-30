import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";

const GetInTouch = () => {
  return (
    <Link
      to="/contact"
      className="group inline-flex items-center justify-center gap-2 rounded-full bg-emerald-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:bg-slate-950 hover:shadow-lg sm:px-6"
    >
      Get in Touch
      <ArrowUpRight
        size={17}
        className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
      />
    </Link>
  );
};

export default GetInTouch;
