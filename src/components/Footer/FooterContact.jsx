import { Link } from "react-router-dom";

const FooterContact = () => {
  return (
    <div>
      <h4 className="mb-5 font-semibold tracking-wide text-white">Contact</h4>

      <div className="space-y-3 text-white/55">
        <Link
          to="/contact"
          className="block leading-relaxed transition-colors duration-300 hover:text-emerald-400"
        >
          Unit No. 06, Aanandi Apartment, Katemanivali, Kalyan East, Pin Code
          421306
        </Link>

        <a
          href="mailto:info@maximbiocare.com"
          className="footer-link"
        >
          info@maximbiocare.com
        </a>

        <a
          href="tel:+917498570893"
          className="footer-link"
        >
          +91 7498570893
        </a>
      </div>
    </div>
  );
};

export default FooterContact;
