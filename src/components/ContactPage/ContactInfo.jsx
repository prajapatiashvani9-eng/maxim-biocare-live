import {
  MapPin,
  Mail,
  Phone,
  Clock,
  ShieldCheck,
  ArrowUpRight,
} from "lucide-react";
import { Link } from "react-router-dom";
import ContactItem from "./ContactItem";

const ContactInfo = () => {
  return (
    <div className="relative flex h-full flex-col justify-between overflow-hidden rounded-3xl bg-slate-950 p-5 text-white shadow-xl shadow-slate-950/15 sm:rounded-[2rem] sm:p-8">
      <div className="pointer-events-none absolute -right-16 -top-16 h-44 w-44 rounded-full bg-emerald-500/15 blur-3xl sm:h-52 sm:w-52" />
      <div className="pointer-events-none absolute -bottom-20 -left-16 h-40 w-40 rounded-full bg-teal-500/10 blur-3xl sm:h-48 sm:w-48" />

      <div className="relative">
        <div className="inline-flex items-center gap-2 rounded-full border border-emerald-400/25 bg-emerald-500/10 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-emerald-300 sm:text-[11px]">
          <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400" />
          Direct Contact Desk
        </div>

        <h2 className="mt-3 text-xl font-semibold leading-tight sm:mt-4 sm:text-3xl">
          Reach Maxim Biocare directly.
        </h2>

        <p className="mt-2 text-xs leading-relaxed text-white/60 sm:mt-3 sm:text-[15px]">
          Tap any option below to call, email, or copy our official contact
          details.
        </p>

        <div className="mt-4 space-y-2.5 sm:mt-7 sm:space-y-3">
          <ContactItem
            icon={Phone}
            title="Call Us"
            value="+91 7498570893"
            href="tel:+917498570893"
            copyable
          />

          <ContactItem
            icon={Mail}
            title="Email Us"
            value="info@maximbiocare.com"
            href="mailto:info@maximbiocare.com"
            copyable
          />

          <ContactItem
            icon={MapPin}
            title="Office Address"
            value="Unit No. 06, Aanandi Apartment, Katemanivali, Kalyan East – 421306"
          />

          <ContactItem
            icon={Clock}
            title="Working Hours"
            value="Mon – Sat, 9:30 AM – 6:30 PM IST"
          />
        </div>
      </div>

      <div className="relative mt-5 flex items-center justify-between gap-3 border-t border-white/10 pt-4 sm:mt-7 sm:pt-5">
        <div className="flex items-center gap-1.5 text-xs text-white/70">
          <ShieldCheck size={15} className="text-emerald-400" />
          <span>Trusted Pharma Partner</span>
        </div>

        <Link
          to="/products"
          className="group inline-flex items-center gap-1 rounded-full bg-white/10 px-3 py-1.5 text-xs font-semibold text-emerald-300 transition-colors hover:bg-emerald-600 hover:text-white"
        >
          Products
          <ArrowUpRight
            size={13}
            className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
          />
        </Link>
      </div>
    </div>
  );
};

export default ContactInfo;
