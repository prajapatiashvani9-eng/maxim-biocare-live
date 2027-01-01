import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";

const GetInTouch = () => {
  return (
    <Link
      to="/contact"
      className="btn-glass-emerald group inline-flex items-center justify-center gap-1.5 rounded-full px-5 py-2 text-sm font-semibold transition-all duration-300 hover:-translate-y-0.5 active:scale-95"
    >
      Get in Touch
      <ArrowUpRight
        size={16}
        className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
      />
    </Link>
  );
};

export default GetInTouch;
