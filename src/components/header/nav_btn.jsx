import { useState, useEffect } from "react";
import { createPortal } from "react-dom";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { Menu, X, ChevronDown, ArrowUpRight, Phone, Mail } from "lucide-react";
import { therapeuticAreas } from "../../data/siteData";
import { smoothScrollTo, smoothScrollToSection } from "../common/SmoothScroll";

const NavBtn = ({ open, setOpen }) => {
  const [therapeuticOpen, setTherapeuticOpen] = useState(false);
  const [aboutOpen, setAboutOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");

  const location = useLocation();
  const navigate = useNavigate();

  const isHomePage = location.pathname === "/";
  const isAboutPage =
    location.pathname === "/about-us" || location.pathname === "/about-me";
  const isContactPage = location.pathname === "/contact";
  const isProductsPage = location.pathname === "/products";

  const isHomeActive = isHomePage && activeSection === "home";
  const isTherapeuticActive = isHomePage && activeSection === "therapeutic";
  const isBlogActive = isHomePage && activeSection === "blog";
  const isAboutActive =
    isAboutPage || (isHomePage && activeSection === "about");

  const closeMenu = () => {
    setOpen(false);
    setTherapeuticOpen(false);
    setAboutOpen(false);
  };

  useEffect(() => {
    setOpen(false);
    setTherapeuticOpen(false);
    setAboutOpen(false);
    if (location.pathname === "/") {
      setActiveSection(location.state?.scrollTo || "home");
    } else {
      setActiveSection("");
    }
  }, [location.pathname, location.state, setOpen]);

  useEffect(() => {
    if (!open) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [open]);

  const goToSection = (event, sectionId) => {
    event.preventDefault();
    setActiveSection(sectionId);
    closeMenu();

    if (location.pathname !== "/") {
      navigate("/", { state: { scrollTo: sectionId } });
      return;
    }

    smoothScrollToSection(sectionId);
  };

  const handleHomeClick = () => {
    setActiveSection("home");
    closeMenu();
    if (isHomePage) {
      smoothScrollTo(0);
    }
  };

  const pillItemClass = (active, isDropdownTrigger = false) =>
    `nav-pill-glass inline-flex items-center gap-1 rounded-full px-3.5 py-1.5 text-sm font-medium whitespace-nowrap ${
      isDropdownTrigger ? "nav-pill-glass-trigger" : ""
    } ${active ? "nav-pill-glass-active font-semibold" : ""}`;

  const mobileItemClass = (active) =>
    `nav-pill-glass flex min-h-[44px] w-full items-center justify-between rounded-xl px-3.5 text-[15px] font-medium ${
      active ? "nav-pill-glass-active font-semibold" : ""
    }`;

  return (
    <>
      {/* Desktop Segmented Pill Navigation */}
      <nav
        aria-label="Primary navigation"
        className="hidden items-center gap-1 rounded-full border border-slate-200/70 bg-slate-100/75 p-1 lg:flex"
      >
        <Link
          to="/"
          onClick={handleHomeClick}
          className={pillItemClass(isHomeActive)}
        >
          Home
        </Link>

        {/* About Dropdown */}
        <div className="relative group">
          <Link
            to="/about-us"
            className={pillItemClass(isAboutActive, true)}
            aria-haspopup="true"
          >
            About
            <ChevronDown
              size={14}
              className="transition-transform duration-300 group-hover:rotate-180"
            />
          </Link>

          <div className="invisible absolute top-full left-0 w-56 translate-y-2 pt-3 opacity-0 transition-all duration-300 ease-out group-hover:visible group-hover:translate-y-0 group-hover:opacity-100">
            <div className="space-y-1 rounded-2xl border border-slate-200/80 bg-white p-2 shadow-xl shadow-slate-900/12">
              <Link
                to="/about-us"
                className={`dropdown-link ${
                  location.pathname === "/about-us"
                    ? "btn-glass-emerald !text-white"
                    : ""
                }`}
              >
                <span>About Us</span>
                <ArrowUpRight size={14} className="opacity-75" />
              </Link>

              <Link
                to="/about-me"
                className={`dropdown-link ${
                  location.pathname === "/about-me"
                    ? "btn-glass-emerald !text-white"
                    : ""
                }`}
              >
                <span>Leadership (About Me)</span>
                <ArrowUpRight size={14} className="opacity-75" />
              </Link>

              <a
                href="#about"
                onClick={(event) => goToSection(event, "about")}
                className={`dropdown-link ${
                  isHomePage && activeSection === "about"
                    ? "btn-glass-emerald !text-white"
                    : ""
                }`}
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
            className={`${pillItemClass(isTherapeuticActive, true)} cursor-pointer`}
            aria-haspopup="true"
          >
            Therapeutic Areas
            <ChevronDown
              size={14}
              className="transition-transform duration-300 group-hover:rotate-180"
            />
          </button>

          <div className="invisible absolute top-full left-0 w-64 translate-y-2 pt-3 opacity-0 transition-all duration-300 ease-out group-hover:visible group-hover:translate-y-0 group-hover:opacity-100">
            <div className="space-y-1 rounded-2xl border border-slate-200/80 bg-white p-2 shadow-xl shadow-slate-900/12">
              {therapeuticAreas.map((area) => (
                <a
                  key={area.title}
                  href="#therapeutic"
                  onClick={(event) => goToSection(event, "therapeutic")}
                  className="dropdown-link"
                >
                  <span>{area.title}</span>
                  <span className="text-xs opacity-80">{area.icon}</span>
                </a>
              ))}
            </div>
          </div>
        </div>

        <a
          href="#blog"
          onClick={(event) => goToSection(event, "blog")}
          className={pillItemClass(isBlogActive)}
        >
          Blog
        </a>

        <Link to="/contact" className={pillItemClass(isContactPage)}>
          Contact
        </Link>
      </nav>

      {/* Mobile Quick Products Pill + Menu Button */}
      <div className="flex shrink-0 items-center gap-2 lg:hidden">
        <Link
          to="/products"
          onClick={closeMenu}
          className={`inline-flex items-center gap-1 rounded-full px-3 py-1.5 text-xs font-semibold transition-all duration-200 active:scale-95 ${
            isProductsPage ? "btn-glass-emerald" : "btn-glass-emerald-soft"
          }`}
        >
          Products
          <ArrowUpRight size={13} />
        </Link>

        <button
          type="button"
          onClick={() => setOpen(!open)}
          className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl transition-all duration-200 active:scale-95 ${
            open ? "btn-glass-emerald" : "btn-glass-emerald-soft"
          }`}
          aria-label={open ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={open}
          aria-controls="mobile-navigation"
        >
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {/* Detached Floating Mobile Drawer via Portal */}
      {open &&
        createPortal(
          <>
            <div
              aria-hidden="true"
              onClick={closeMenu}
              className="animate-modalBackdrop fixed inset-0 z-40 bg-slate-950/45 backdrop-blur-[2px] lg:hidden"
            />

            <nav
              id="mobile-navigation"
              aria-label="Mobile navigation"
              className="animate-slideDown fixed top-[82px] left-3 right-3 z-50 max-h-[calc(100dvh-6rem)] overflow-y-auto rounded-2xl border border-slate-200/90 bg-white shadow-2xl shadow-slate-950/20 sm:top-[92px] sm:left-6 sm:right-6 lg:hidden"
            >
              <div className="space-y-1 px-3 py-3 sm:px-5">
                <Link
                  to="/"
                  onClick={handleHomeClick}
                  className={mobileItemClass(isHomeActive)}
                >
                  <span>Home</span>
                </Link>

                {/* About Accordion */}
                <div>
                  <button
                    type="button"
                    onClick={() => setAboutOpen(!aboutOpen)}
                    className={mobileItemClass(isAboutActive || aboutOpen)}
                    aria-expanded={aboutOpen}
                  >
                    <span>About</span>
                    <ChevronDown
                      size={18}
                      className={`transition-transform duration-300 ${
                        aboutOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>

                  {aboutOpen && (
                    <div className="animate-slideDown mt-1.5 space-y-1 rounded-xl bg-slate-50 p-1.5">
                      <Link
                        to="/about-us"
                        onClick={closeMenu}
                        className={`flex min-h-[40px] items-center justify-between rounded-lg px-3 text-sm font-medium transition-colors ${
                          location.pathname === "/about-us"
                            ? "btn-glass-emerald text-white"
                            : "text-slate-700 hover:bg-emerald-600 hover:text-white active:bg-emerald-700 active:text-white"
                        }`}
                      >
                        About Us
                        <ArrowUpRight size={15} />
                      </Link>

                      <Link
                        to="/about-me"
                        onClick={closeMenu}
                        className={`flex min-h-[40px] items-center justify-between rounded-lg px-3 text-sm font-medium transition-colors ${
                          location.pathname === "/about-me"
                            ? "btn-glass-emerald text-white"
                            : "text-slate-700 hover:bg-emerald-600 hover:text-white active:bg-emerald-700 active:text-white"
                        }`}
                      >
                        Leadership (About Me)
                        <ArrowUpRight size={15} />
                      </Link>

                      <a
                        href="#about"
                        onClick={(event) => goToSection(event, "about")}
                        className="flex min-h-[40px] items-center rounded-lg px-3 text-sm font-medium text-slate-700 transition-colors hover:bg-emerald-600 hover:text-white active:bg-emerald-700 active:text-white"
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
                    className={mobileItemClass(
                      isTherapeuticActive || therapeuticOpen
                    )}
                    aria-expanded={therapeuticOpen}
                  >
                    <span>Therapeutic Areas</span>
                    <ChevronDown
                      size={18}
                      className={`transition-transform duration-300 ${
                        therapeuticOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>

                  {therapeuticOpen && (
                    <div className="animate-slideDown mt-1.5 grid grid-cols-1 gap-1 rounded-xl bg-slate-50 p-1.5 sm:grid-cols-2">
                      {therapeuticAreas.map((area) => (
                        <a
                          key={area.title}
                          href="#therapeutic"
                          onClick={(event) => goToSection(event, "therapeutic")}
                          className="flex min-h-[38px] items-center justify-between rounded-lg px-3 text-sm font-medium text-slate-700 transition-colors hover:bg-emerald-600 hover:text-white active:bg-emerald-700 active:text-white"
                        >
                          <span>{area.title}</span>
                          <span className="text-xs opacity-80">{area.icon}</span>
                        </a>
                      ))}
                    </div>
                  )}
                </div>

                <a
                  href="#blog"
                  onClick={(event) => goToSection(event, "blog")}
                  className={mobileItemClass(isBlogActive)}
                >
                  <span>Blog</span>
                </a>

                <Link
                  to="/contact"
                  onClick={closeMenu}
                  className={mobileItemClass(isContactPage)}
                >
                  <span>Contact</span>
                </Link>
              </div>

              {/* Mobile Action Buttons + Direct Call/Email Bar */}
              <div className="space-y-3 border-t border-slate-100 bg-slate-50/80 px-4 py-3.5 sm:px-6">
                <div className="grid grid-cols-2 gap-2.5">
                  <Link
                    to="/products"
                    onClick={closeMenu}
                    className={`flex min-h-[44px] items-center justify-center gap-1.5 rounded-full px-4 text-sm font-semibold transition-all active:scale-95 ${
                      isProductsPage
                        ? "btn-glass-emerald"
                        : "btn-glass-emerald-soft"
                    }`}
                  >
                    Products
                    <ArrowUpRight size={15} />
                  </Link>

                  <Link
                    to="/contact"
                    onClick={closeMenu}
                    className="btn-glass-emerald flex min-h-[44px] items-center justify-center gap-1.5 rounded-full px-4 text-sm font-semibold transition-all active:scale-95"
                  >
                    Get in Touch
                    <ArrowUpRight size={15} />
                  </Link>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-2 pt-0.5 text-xs text-slate-500">
                  <a
                    href="tel:+917498570893"
                    className="inline-flex items-center gap-1.5 font-medium text-slate-600 hover:text-emerald-600"
                  >
                    <Phone size={13} className="text-emerald-600" />
                    +91 7498570893
                  </a>

                  <a
                    href="mailto:info@maximbiocare.com"
                    className="inline-flex items-center gap-1.5 font-medium text-slate-600 hover:text-emerald-600"
                  >
                    <Mail size={13} className="text-emerald-600" />
                    info@maximbiocare.com
                  </a>
                </div>
              </div>
            </nav>
          </>,
          document.body
        )}
    </>
  );
};

export default NavBtn;
