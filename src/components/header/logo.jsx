import { Link, useLocation } from "react-router-dom";
import logo from "../../assets/logo.jpg";

const Logo = ({ onNavigate }) => {
  const location = useLocation();

  const handleClick = () => {
    onNavigate?.();
    if (location.pathname === "/") {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  return (
    <Link
      to="/"
      onClick={handleClick}
      className="group flex items-center gap-2.5 shrink-0"
      aria-label="Maxim Biocare Home"
    >
      <img
        src={logo}
        alt="Maxim Biocare Logo"
        className="h-10 w-10 sm:h-14 sm:w-14 object-contain transition-transform duration-300 group-hover:scale-105"
      />

      <span className="text-lg sm:text-xl lg:text-2xl font-bold tracking-tight text-slate-900 whitespace-nowrap transition-colors duration-300">
        MAXIM
        <span className="text-emerald-600 transition-colors duration-300 group-hover:text-emerald-500">
          BIOCARE
        </span>
      </span>
    </Link>
  );
};

export default Logo;
