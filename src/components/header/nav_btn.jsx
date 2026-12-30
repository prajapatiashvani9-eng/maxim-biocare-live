import { useState, useEffect } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { Menu, X, ChevronDown, ArrowUpRight } from "lucide-react";
import { therapeuticAreas } from "../../data/siteData";

const NavBtn = ({ open, setOpen }) => {
  const [therapeuticOpen, setTherapeuticOpen] = useState(false);
  const [aboutOpen, setAboutOpen] = useState(false);

  const location = useLocation();
  const navigate = useNavigate();

  const isHomePage = location.pathname === "/";
  const isAboutPage =
    location.pathname === "/about-us" || location.pathname === "/about-me";
  const isContactPage = location.pathname === "/contact";
  const isProductsPage = location.pathname === "/products";

  const closeMenu = () => {
    setOpen(false);
    setTherapeuticOpen(false);
    setAboutOpen(false);
  };

  // Close mobile drawer whenever route changes
  useEffect(() => {
    setOpen(false);
    setTherapeuticOpen(false);
    setAboutOpen(false);
  }, [location.pathname, setOpen]);

  // Navigate smoothly to any section on the Home page
  const goToSection = (event, sectionId) => {
    event.preventDefault();
    closeMenu();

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

  // Return to top of Home page
  const handleHomeClick = () => {
    closeMenu();
    if (isHomePage) {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  return (
    <>
      {/* Desktop Navigation */}
      <nav
        aria-label="Primary navigation"
        className="hidden lg:flex items-center gap-5 xl:gap-7 2xl:gap-8"
      >
        {/* Home */}
        <Link
          to="/"
          onClick={handleHomeClick}
          className={`nav-link whitespace-nowrap ${
            isHomePage ? "nav-link-active" : ""
          }`}
        >
          Home
        </Link>

        {/* About Dropdown */}
        <div className="relative group">
          <Link
            to="/about-us"
            className={`nav-link gap-1 whitespace-nowrap ${
              isAboutPage ? "nav-link-active" : ""
            }`}
            aria-haspopup="true"
          >
            About
            <ChevronDown
              size={15}
              className="transition-transform duration-300 group-hover:rotate-180"
            />
          </Link>

          <div className="absolute top-full left-0 w-56 pt-3 opacity-0 invisible translate-y-2 group-hover:opacity-100 group-hover:visible group-hover:translate-y-0 transition-all duration-300 ease-out">
            <div className="rounded-2xl border border-slate-100 bg-white p-2.5 shadow-xl shadow-slate-900/10">
              <Link
                to="/about-us"
                className={`dropdown-link ${
                  location.pathname === "/about-us"
                    ? "bg-emerald-50 text-emerald-700"
                    : ""
                }`}
              >
                <span>About Us</span>
                <ArrowUpRight size={14} className="opacity-60" />
              </Link>

              <Link
                to="/about-me"
                className={`dropdown-link ${
                  location.pathname === "/about-me"
                    ? "bg-emerald-50 text-emerald-700"
                    : ""
                }`}
              >
                <span>Leadership (About Me)</span>
                <ArrowUpRight size={14} className="opacity-60" />
              </Link>

              <a
                href="#about"
                onClick={(event) => goToSection(event, "about")}
                className="dropdown-link"
              >
                <span>Company Overview</span>
              </a>
            </div>
          </div>
        </div>

        {/* Therapeutic Areas Dropdown */}
        <div className="relative group">
          <button
            type="button"
            onClick={(event) => goToSection(event, "therapeutic")}
            className="nav-link gap-1 whitespace-nowrap cursor-pointer"
            aria-haspopup="true"
          >
            Therapeutic Areas
            <ChevronDown
              size={15}
              className="transition-transform duration-300 group-hover:rotate-180"
            />
          </button>

          <div className="absolute top-full left-0 w-64 pt-3 opacity-0 invisible translate-y-2 group-hover:opacity-100 group-hover:visible group-hover:translate-y-0 transition-all duration-300 ease-out">
            <div className="rounded-2xl border border-slate-100 bg-white p-2.5 shadow-xl shadow-slate-900/10">
              {therapeuticAreas.map((area) => (
                <a
                  key={area.title}
                  href="#therapeutic"
                  onClick={(event) => goToSection(event, "therapeutic")}
                  className="dropdown-link"
                >
                  <span>{area.title}</span>
                  <span className="text-xs opacity-70">{area.icon}</span>
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Blog */}
        <a
          href="#blog"
          onClick={(event) => goToSection(event, "blog")}
          className="nav-link whitespace-nowrap"
        >
          Blog
        </a>

        {/* Contact Page */}
        <Link
          to="/contact"
          className={`nav-link whitespace-nowrap ${
            isContactPage ? "nav-link-active" : ""
          }`}
        >
          Contact
        </Link>
      </nav>

      {/* Mobile Menu Button */}
      <button
        type="button"
        onClick={() => setOpen(!open)}
        className="lg:hidden flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-slate-900 transition-colors duration-200 hover:bg-slate-100"
        aria-label={open ? "Close navigation menu" : "Open navigation menu"}
        aria-expanded={open}
        aria-controls="mobile-navigation"
      >
        {open ? <X size={24} /> : <Menu size={24} />}
      </button>

      {/* Mobile Navigation */}
      {open && (
        <nav
          id="mobile-navigation"
          aria-label="Mobile navigation"
          className="animate-slideDown absolute top-full left-0 right-0 max-h-[calc(100dvh-5rem)] overflow-y-auto border-t border-slate-100 bg-white/98 shadow-2xl backdrop-blur-xl lg:hidden"
        >
          <div className="space-y-1 px-5 py-5 sm:px-8">
            {/* Home */}
            <Link
              to="/"
              onClick={handleHomeClick}
              className={`mobile-link py-3 ${
                isHomePage ? "mobile-link-active text-emerald-600" : ""
              }`}
            >
              Home
            </Link>

            {/* About Accordion */}
            <div>
              <button
                type="button"
                onClick={() => setAboutOpen(!aboutOpen)}
                className={`flex w-full items-center justify-between py-3 text-left font-medium transition-colors ${
                  isAboutPage
                    ? "text-emerald-600"
                    : "text-slate-700 hover:text-emerald-600"
                }`}
                aria-expanded={aboutOpen}
              >
                About
                <ChevronDown
                  size={18}
                  className={`transition-transform duration-300 ${
                    aboutOpen ? "rotate-180" : ""
                  }`}
                />
              </button>

              {aboutOpen && (
                <div className="animate-slideDown space-y-1 pb-2 pl-4">
                  <Link
                    to="/about-us"
                    onClick={closeMenu}
                    className="block py-2 text-sm text-slate-600 transition-colors hover:text-emerald-600"
                  >
                    About Us
                  </Link>

                  <Link
                    to="/about-me"
                    onClick={closeMenu}
                    className="block py-2 text-sm text-slate-600 transition-colors hover:text-emerald-600"
                  >
                    Leadership (About Me)
                  </Link>

                  <a
                    href="#about"
                    onClick={(event) => goToSection(event, "about")}
                    className="block py-2 text-sm text-slate-600 transition-colors hover:text-emerald-600"
                  >
                    Company Overview
                  </a>
                </div>
              )}
            </div>

            {/* Therapeutic Areas Accordion */}
            <div>
              <button
                type="button"
                onClick={() => setTherapeuticOpen(!therapeuticOpen)}
                className="flex w-full items-center justify-between py-3 text-left font-medium text-slate-700 transition-colors hover:text-emerald-600"
                aria-expanded={therapeuticOpen}
              >
                Therapeutic Areas
                <ChevronDown
                  size={18}
                  className={`transition-transform duration-300 ${
                    therapeuticOpen ? "rotate-180" : ""
                  }`}
                />
              </button>

              {therapeuticOpen && (
                <div className="animate-slideDown space-y-1 pb-2 pl-4">
                  {therapeuticAreas.map((area) => (
                    <a
                      key={area.title}
                      href="#therapeutic"
                      onClick={(event) => goToSection(event, "therapeutic")}
                      className="block py-2 text-sm text-slate-600 transition-colors hover:text-emerald-600"
                    >
                      {area.title}
                    </a>
                  ))}
                </div>
              )}
            </div>

            {/* Blog */}
            <a
              href="#blog"
              onClick={(event) => goToSection(event, "blog")}
              className="mobile-link py-3"
            >
              Blog
            </a>

            {/* Contact */}
            <Link
              to="/contact"
              onClick={closeMenu}
              className={`mobile-link py-3 ${
                isContactPage ? "mobile-link-active text-emerald-600" : ""
              }`}
            >
              Contact
            </Link>

            {/* Mobile Action Buttons */}
            <div className="space-y-3 pt-4">
              <Link
                to="/products"
                onClick={closeMenu}
                className={`flex w-full items-center justify-center gap-2 rounded-full border px-5 py-3 text-sm font-semibold transition-all duration-300 ${
                  isProductsPage
                    ? "border-emerald-600 bg-emerald-600 text-white"
                    : "border-emerald-500 bg-white text-emerald-700 hover:bg-emerald-500 hover:text-white"
                }`}
              >
                Products
                <ArrowUpRight size={18} />
              </Link>

              <Link
                to="/contact"
                onClick={closeMenu}
                className="flex w-full items-center justify-center gap-2 rounded-full bg-slate-900 px-5 py-3 text-sm font-semibold text-white transition-colors duration-300 hover:bg-emerald-600"
              >
                Get in Touch
                <ArrowUpRight size={18} />
              </Link>
            </div>
          </div>
        </nav>
      )}
    </>
  );
};

export default NavBtn;
