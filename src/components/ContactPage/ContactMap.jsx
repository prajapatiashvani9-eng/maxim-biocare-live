import { MapPin, ExternalLink } from "lucide-react";
import { ScrollLine } from "../common/ScrollEffects";

const ContactMap = () => {
  const mapUrl =
    "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d235.45546118352647!2d73.14414147503462!3d19.226303350695808!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be79436279d8975%3A0x39caf2c554266e5c!2sHanuman%20Nagar%20-%20Jaibhai%20Marathi%20School%20Rd!5e0!3m2!1sen!2sin!4v1792982346408!5m2!1sen!2sin";

  const directionsUrl =
    "https://www.google.com/maps/place/Hanuman+Nagar+-+Jaibhai+Marathi+School+Rd/@19.22634,73.144227,20z/data=!4m6!3m5!1s0x3be79436279d8975:0x39caf2c554266e5c!8m2!3d19.2263404!4d73.1442271!16s%2Fg%2F1ptwj2g76?hl=en&entry=ttu&g_ep=EgoyMDI2MTAyMC4wIKXMDSoASAFQAw%3D%3D";

  return (
    <section
      id="contact-map"
      className="scroll-mt-24 px-3.5 pb-12 sm:px-8 sm:pb-20 lg:px-10"
    >
      <div className="mx-auto max-w-7xl">
        <div className="mb-4 flex flex-col justify-between gap-2 sm:mb-8 sm:flex-row sm:items-end sm:gap-4">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-emerald-600 sm:text-sm sm:tracking-[0.2em]">
              Our Location
            </p>

            <h2 className="mt-1.5 text-xl font-bold leading-tight text-slate-900 sm:mt-3 sm:text-3xl lg:text-4xl">
              Find Us on the Map
            </h2>

            <ScrollLine className="mt-2.5 sm:mt-3.5" />
          </div>

          <p className="max-w-md text-xs leading-relaxed text-slate-500 sm:text-sm">
            Katemanivali, Kalyan East, Maharashtra 421306
          </p>
        </div>

        <div className="overflow-hidden rounded-3xl border border-slate-200/90 bg-white shadow-lg shadow-slate-900/5 transition-shadow duration-300 hover:shadow-xl sm:rounded-[2rem]">
          <div className="group relative h-[240px] w-full overflow-hidden sm:h-[380px] lg:h-[440px]">
            <iframe
              title="Maxim Biocare Office Location"
              src={mapUrl}
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="strict-origin-when-cross-origin"
              className="absolute inset-0 h-full w-full grayscale-0 md:grayscale md:transition-[filter] md:duration-700 md:ease-in-out md:group-hover:grayscale-0"
            />
          </div>

          <div className="flex flex-col gap-3 border-t border-slate-100 bg-white px-4 py-3.5 sm:flex-row sm:items-center sm:justify-between sm:px-7 sm:py-5">
            <div className="flex items-center gap-3">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-emerald-50 sm:h-11 sm:w-11">
                <MapPin size={18} className="text-emerald-600" />
              </div>

              <div className="min-w-0">
                <h3 className="text-sm font-bold text-slate-900 sm:text-base">
                  Maxim Biocare Pvt. Ltd.
                </h3>

                <p className="mt-0.5 text-xs leading-snug text-slate-500 sm:text-sm">
                  Unit No. 06, Aanandi Apt, Katemanivali, Kalyan East – 421306
                </p>
              </div>
            </div>

            <a
              href={directionsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] w-full shrink-0 items-center justify-center gap-2 rounded-full bg-emerald-600 px-5 py-2.5 text-xs font-semibold text-white shadow-sm transition-all duration-300 active:scale-[0.98] hover:-translate-y-0.5 hover:bg-slate-950 sm:w-auto sm:text-sm"
            >
              Get Directions
              <ExternalLink size={14} />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactMap;
