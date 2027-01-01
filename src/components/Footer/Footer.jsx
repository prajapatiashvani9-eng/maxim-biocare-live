import FooterBrand from "./FooterBrand";
import FooterCompany from "./FooterCompany";
import FooterContact from "./FooterContact";
import FooterBottom from "./FooterBottom";
import Reveal from "../common/Reveal";

const Footer = () => {
  return (
    <footer className="border-t border-white/10 bg-slate-950 text-white">
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-10 lg:px-10">
        <Reveal once>
          <div className="grid gap-6 md:grid-cols-12 md:gap-8">
            <FooterBrand />
            <FooterCompany />
            <FooterContact />
          </div>
        </Reveal>

        <FooterBottom />
      </div>
    </footer>
  );
};

export default Footer;
