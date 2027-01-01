import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import { GradientText } from "../common/AnimatedText";
import { ScrollLine } from "../common/ScrollEffects";

const AboutContent = () => {
  return (
    <div>
      <p className="section-label">ABOUT MAXIM BIOCARE</p>

      <h2 className="section-title">
        Building a healthier future through{" "}
        <GradientText>purposeful innovation.</GradientText>
      </h2>

      <ScrollLine className="mt-4" />

      <p className="body-text">
        Maxim Biocare is a healthcare-focused organization committed to bringing
        quality pharmaceutical solutions to patients and healthcare
        professionals.
      </p>

      <p className="body-text">
        Our approach combines scientific thinking, quality standards and a
        strong understanding of evolving healthcare needs. Every initiative is
        guided by our commitment to create meaningful value for patients.
      </p>

      <div className="mt-7 flex flex-col gap-3 sm:mt-8 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4">
        <Link
          to="/about-us"
          className="group inline-flex min-h-[48px] w-full items-center justify-center gap-2.5 rounded-full bg-emerald-600 px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-emerald-600/20 transition-all duration-300 active:scale-[0.98] hover:-translate-y-0.5 hover:bg-emerald-700 hover:shadow-xl hover:shadow-emerald-600/30 focus:outline-none focus:ring-4 focus:ring-emerald-200 sm:w-auto"
        >
          Learn More
          <ArrowUpRight
            size={18}
            className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
          />
        </Link>

        <Link
          to="/about-me"
          className="group inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full border border-slate-200 bg-slate-50 px-6 py-3.5 text-sm font-semibold text-slate-800 transition-all duration-300 active:scale-[0.98] hover:-translate-y-0.5 hover:border-emerald-300 hover:bg-emerald-50 hover:text-emerald-700 sm:w-auto"
        >
          Meet Our Leadership
          <ArrowUpRight
            size={17}
            className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
          />
        </Link>
      </div>
    </div>
  );
};

export default AboutContent;
