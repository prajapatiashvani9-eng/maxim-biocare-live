import { Link, useLocation } from "react-router-dom";

const FooterBrand = () => {
  const location = useLocation();

  const handleClick = () => {
    if (location.pathname === "/") {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  return (
    <div className="md:col-span-2">
      <Link
        to="/"
        onClick={handleClick}
        className="inline-block text-3xl font-bold tracking-tight transition-opacity duration-300 hover:opacity-90"
      >
        MAXIM<span className="text-emerald-400">BIOCARE</span>
      </Link>

      <p className="mt-5 max-w-md leading-relaxed text-white/55">
        Advancing healthcare through quality, innovation and patient-focused
        pharmaceutical solutions.
      </p>
    </div>
  );
};

export default FooterBrand;
