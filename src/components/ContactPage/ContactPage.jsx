import { Mail, Phone, MapPin, ArrowUpRight } from "lucide-react";
import ContactHero from "./ContactHero";
import ContactInfo from "./ContactInfo";
import ContactForm from "./ContactForm";
import ContactMap from "./ContactMap";
import Reveal from "../common/Reveal";
import { smoothScrollToSection } from "../common/SmoothScroll";

const quickCards = [
  {
    icon: Phone,
    label: "Call Us",
    value: "+91 7498570893",
    subtext: "Direct business line",
    href: "tel:+917498570893",
  },
  {
    icon: Mail,
    label: "Email Us",
    value: "info@maximbiocare.com",
    subtext: "Enquiries & trade desk",
    href: "mailto:info@maximbiocare.com",
  },
  {
    icon: MapPin,
    label: "Office Location",
    value: "Kalyan East, MH 421306",
    subtext: "View on Google Maps",
    scrollTo: "contact-map",
  },
];

const ContactPage = () => {
  return (
    <main className="min-h-screen bg-slate-50">
      <ContactHero />

      {/* Desktop/Tablet Overlapping Quick-Connect Strip */}
      <section className="relative z-10 -mt-12 hidden px-8 sm:block lg:px-10">
        <div className="mx-auto grid max-w-7xl grid-cols-3 gap-5">
          {quickCards.map((card, index) => {
            const Icon = card.icon;
            const cardInner = (
              <div className="group flex h-full items-center gap-3.5 rounded-2xl border border-slate-200/90 bg-white p-5 shadow-lg shadow-slate-900/5 transition-all duration-300 hover:-translate-y-1 hover:border-emerald-300 hover:shadow-xl hover:shadow-emerald-950/10">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-600 transition-colors duration-300 group-hover:bg-emerald-600 group-hover:text-white">
                  <Icon size={21} />
                </div>

                <div className="min-w-0 flex-1">
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                    {card.label}
                  </p>
                  <p className="mt-0.5 truncate text-base font-bold text-slate-900 transition-colors group-hover:text-emerald-700">
                    {card.value}
                  </p>
                  <p className="text-xs text-slate-500">{card.subtext}</p>
                </div>

                <ArrowUpRight
                  size={17}
                  className="shrink-0 text-slate-300 transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-emerald-600"
                />
              </div>
            );

            return (
              <Reveal key={card.label} delay={index * 70}>
                {card.scrollTo ? (
                  <button
                    type="button"
                    onClick={() => smoothScrollToSection(card.scrollTo)}
                    className="block w-full cursor-pointer text-left"
                  >
                    {cardInner}
                  </button>
                ) : (
                  <a href={card.href} className="block w-full">
                    {cardInner}
                  </a>
                )}
              </Reveal>
            );
          })}
        </div>
      </section>

      {/* Main Content: Form FIRST on Mobile (app-sheet overlap), Split Grid on Desktop */}
      <section className="relative z-10 -mt-5 overflow-hidden px-3.5 pb-8 sm:mt-0 sm:px-8 sm:py-14 lg:px-10 lg:py-18">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-stretch gap-5 lg:grid-cols-12 lg:gap-8">
          <Reveal
            direction="up"
            className="order-1 h-full lg:order-2 lg:col-span-7"
          >
            <ContactForm />
          </Reveal>

          <Reveal
            direction="up"
            delay={90}
            className="order-2 h-full lg:order-1 lg:col-span-5"
          >
            <ContactInfo />
          </Reveal>
        </div>
      </section>

      <Reveal delay={70}>
        <ContactMap />
      </Reveal>
    </main>
  );
};

export default ContactPage;
