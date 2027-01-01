import { Link, useLocation, useNavigate } from "react-router-dom";
import { smoothScrollTo, smoothScrollToSection } from "../common/SmoothScroll";

const FooterCompany = () => {
  const location = useLocation();
  const navigate = useNavigate();

  const goToSection = (event, sectionId) => {
    event.preventDefault();

    if (location.pathname !== "/") {
      navigate("/", { state: { scrollTo: sectionId } });
      return;
    }

    smoothScrollToSection(sectionId);
  };

  const handleHomeClick = () => {
    if (location.pathname === "/") {
      smoothScrollTo(0);
    }
  };

  return (
    <div className="md:col-span-4">
      <h4 className="mb-2.5 text-xs font-semibold uppercase tracking-[0.16em] text-emerald-400 sm:mb-3">
        Quick Links
      </h4>

      <div className="flex flex-wrap gap-x-4 gap-y-2 text-xs text-white/65 sm:text-sm md:grid md:grid-cols-2 md:gap-x-4 md:gap-y-2">
        <Link to="/" onClick={handleHomeClick} className="footer-link">
          Home
        </Link>

        <Link to="/about-us" className="footer-link">
          About Us
        </Link>

        <Link to="/about-me" className="footer-link">
          Leadership
        </Link>

        <a
          href="#therapeutic"
          onClick={(event) => goToSection(event, "therapeutic")}
          className="footer-link"
        >
          Therapeutic Areas
        </a>

        <a
          href="#blog"
          onClick={(event) => goToSection(event, "blog")}
          className="footer-link"
        >
          Blog
        </a>

        <Link to="/products" className="footer-link">
          Products
        </Link>

        <Link to="/contact" className="footer-link">
          Contact
        </Link>
      </div>
    </div>
  );
};

export default FooterCompany;
