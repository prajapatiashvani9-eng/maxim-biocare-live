import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

const CTAButton = () => {
  return (
    <Link
      to="/contact"
      className="group mt-7 inline-flex min-h-[50px] w-full items-center justify-center gap-3 rounded-full bg-white px-7 py-3.5 text-sm font-semibold text-slate-900 shadow-lg transition-all duration-300 active:scale-[0.98] hover:-translate-y-0.5 hover:bg-slate-950 hover:text-white hover:shadow-xl sm:mt-8 sm:w-auto sm:py-4 sm:text-base"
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
