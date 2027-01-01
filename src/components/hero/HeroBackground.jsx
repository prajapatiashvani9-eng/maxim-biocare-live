import { siteImages } from "../../data/siteImages";

const HeroBackground = ({ imgRef }) => {
  return (
    <div className="absolute inset-0 overflow-hidden">
      <img
        ref={imgRef}
        src={siteImages.hero}
        alt="Pharmaceutical manufacturing"
        style={{ transform: "translate3d(0, 0, 0) scale(1.04)" }}
        className="h-full w-full object-cover object-center will-change-transform"
      />

      <div className="absolute inset-0 bg-gradient-to-b from-slate-950/35 via-slate-950/60 to-slate-950/95 lg:bg-gradient-to-tr lg:from-slate-950/95 lg:via-slate-950/65 lg:to-slate-950/25" />

      <div className="pointer-events-none absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-emerald-500/20 blur-3xl sm:h-96 sm:w-96" />
    </div>
  );
};

export default HeroBackground;
