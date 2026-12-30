import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import { GradientText } from "../common/AnimatedText";

const AboutContent = () => {
  return (
    <div>
      {/* Section Label */}
      <p className="section-label">ABOUT MAXIM BIOCARE</p>

      {/* Heading */}
      <h2 className="section-title">
        Building a healthier future through{" "}
        <GradientText>purposeful innovation.</GradientText>
      </h2>

      {/* Description */}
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

      {/* Action Buttons */}
      <div className="mt-8 flex flex-wrap items-center gap-4">
        <Link
          to="/about-us"
          className="group inline-flex items-center gap-2.5 rounded-full bg-emerald-600 px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-emerald-600/20 transition-all duration-300 hover:-translate-y-0.5 hover:bg-emerald-700 hover:shadow-xl hover:shadow-emerald-600/30 focus:outline-none focus:ring-4 focus:ring-emerald-200"
        >
          Learn More
          <ArrowUpRight
            size={18}
            className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
          />
        </Link>

        <Link
          to="/about-me"
          className="group inline-flex items-center gap-2 rounded-full border border-slate-200 bg-slate-50 px-6 py-3.5 text-sm font-semibold text-slate-800 transition-all duration-300 hover:-translate-y-0.5 hover:border-emerald-300 hover:bg-emerald-50 hover:text-emerald-700"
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
