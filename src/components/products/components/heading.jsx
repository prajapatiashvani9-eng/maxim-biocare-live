import { Link } from "react-router-dom";
import { WordReveal, GradientText } from "../../common/AnimatedText";

function Heading() {
  return (
    <div className="mb-10 text-center">
      <nav
        aria-label="Breadcrumb"
        className="mb-4 inline-flex items-center gap-2 text-sm text-slate-500 animate-fadeUp"
      >
        <Link
          to="/"
          className="transition-colors duration-200 hover:text-emerald-600"
        >
          Home
        </Link>
        <span>/</span>
        <span className="font-medium text-emerald-600">Products</span>
      </nav>

      <p className="section-label animate-fadeUp delay-100">
        MAXIM BIOCARE PORTFOLIO
      </p>

      <h1 className="mt-3 text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl md:text-5xl">
        <WordReveal text="Our" baseDelay={80} stagger={80} />{" "}
        <GradientText>
          <WordReveal
            text="Healthcare Products"
            baseDelay={160}
            stagger={85}
            wordClassName="text-gradient-emerald"
          />
        </GradientText>
      </h1>

      <p className="mx-auto mt-3 max-w-2xl text-sm leading-relaxed text-slate-500 sm:text-base animate-fadeUp delay-300">
        Explore our range of quality pharmaceutical formulations across
        critical care, antibiotics, multivitamins, gastro and daily wellness.
      </p>
    </div>
  );
}

export default Heading;
