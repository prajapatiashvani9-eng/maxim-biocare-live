import { Link, useLocation, useNavigate } from "react-router-dom";

const FooterCompany = () => {
  const location = useLocation();
  const navigate = useNavigate();

  const goToSection = (event, sectionId) => {
    event.preventDefault();

    if (location.pathname !== "/") {
      navigate("/", { state: { scrollTo: sectionId } });
      return;
    }

    const section = document.getElementById(sectionId);
    if (section) {
      const headerOffset = 84;
      const top =
        section.getBoundingClientRect().top + window.scrollY - headerOffset;
      window.scrollTo({
        top: Math.max(0, top),
        behavior: "smooth",
      });
    }
  };

  const handleHomeClick = () => {
    if (location.pathname === "/") {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  return (
    <div>
      <h4 className="mb-5 font-semibold tracking-wide text-white">Company</h4>

      <div className="flex flex-col space-y-3 text-white/55">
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
          Contact Us
        </Link>
      </div>
    </div>
  );
};

export default FooterCompany;
