import { Link } from "react-router-dom";
import { Mail, Phone, MapPin } from "lucide-react";

const FooterContact = () => {
  return (
    <div className="md:col-span-4">
      <h4 className="mb-2.5 text-xs font-semibold uppercase tracking-[0.16em] text-emerald-400 sm:mb-3">
        Contact
      </h4>

      <div className="flex flex-wrap gap-2 text-xs text-white/75 sm:text-sm">
        <a
          href="tel:+917498570893"
          className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/5 px-3 py-1.5 transition-colors duration-200 hover:border-emerald-400/40 hover:text-emerald-300"
        >
          <Phone size={13} className="shrink-0 text-emerald-400" />
          +91 7498570893
        </a>

        <a
          href="mailto:info@maximbiocare.com"
          className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/5 px-3 py-1.5 transition-colors duration-200 hover:border-emerald-400/40 hover:text-emerald-300"
        >
          <Mail size={13} className="shrink-0 text-emerald-400" />
          info@maximbiocare.com
        </a>
      </div>

      <Link
        to="/contact"
        className="mt-2.5 flex items-start gap-1.5 text-xs leading-relaxed text-white/55 transition-colors duration-200 hover:text-emerald-300 sm:text-sm"
      >
        <MapPin size={14} className="mt-0.5 shrink-0 text-emerald-400/80" />
        <span>Unit 06, Aanandi Apt, Katemanivali, Kalyan East – 421306</span>
      </Link>
    </div>
  );
};

export default FooterContact;
