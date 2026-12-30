import ContactHero from "./ContactHero";
import ContactInfo from "./ContactInfo";
import ContactForm from "./ContactForm";
import ContactMap from "./ContactMap";
import Reveal from "../common/Reveal";

const ContactPage = () => {
  return (
    <main className="min-h-screen bg-slate-50">
      <ContactHero />

      {/* Contact Info & Enquiry Form */}
      <section className="overflow-hidden px-5 py-12 sm:px-8 sm:py-16 lg:px-10 lg:py-20">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-stretch gap-6 md:gap-8 lg:grid-cols-2 lg:gap-10">
          <Reveal direction="right" className="h-full">
            <ContactInfo />
          </Reveal>

          <Reveal direction="left" delay={120} className="h-full">
            <ContactForm />
          </Reveal>
        </div>
      </section>

      {/* Google Map */}
      <Reveal delay={100}>
        <ContactMap />
      </Reveal>
    </main>
  );
};

export default ContactPage;
