import FooterBrand from "./FooterBrand";
import FooterCompany from "./FooterCompany";
import FooterContact from "./FooterContact";
import FooterBottom from "./FooterBottom";
import Reveal from "../common/Reveal";

const Footer = () => {
  return (
    <footer className="bg-slate-950 text-white">
      <div className="mx-auto max-w-7xl px-6 py-16 lg:px-10">
        <Reveal>
          <div className="grid gap-12 md:grid-cols-4">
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
