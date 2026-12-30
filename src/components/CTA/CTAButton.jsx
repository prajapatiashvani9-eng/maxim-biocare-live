import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

const CTAButton = () => {
  return (
    <Link
      to="/contact"
      className="group mt-8 inline-flex items-center gap-3 rounded-full bg-white px-7 py-4 font-semibold text-slate-900 shadow-lg transition-all duration-300 hover:-translate-y-0.5 hover:bg-slate-950 hover:text-white hover:shadow-xl"
    >
      Contact Us
      <ArrowRight
        size={18}
        className="transition-transform duration-300 group-hover:translate-x-1"
      />
    </Link>
  );
};

export default CTAButton;
