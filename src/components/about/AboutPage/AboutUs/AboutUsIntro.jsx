import { useState } from "react";
import { ArrowUpRight, CheckCircle2 } from "lucide-react";
import { Link } from "react-router-dom";
import { siteImages } from "../../../../data/siteImages";
import Reveal from "../../../common/Reveal";
import { GradientText } from "../../../common/AnimatedText";
import { ScrollLine, ScrollParallax } from "../../../common/ScrollEffects";

const AboutUsIntro = () => {
  const [imgSrc, setImgSrc] = useState(siteImages.about);

  const highlights = [
    "Pharmaceutical product trade, distribution & supply",
    "Strict focus on formulation quality and reliability",
    "Patient-first & partner-centric healthcare approach",
  ];

  return (
    <section
      id="company-intro"
      className="scroll-mt-24 overflow-hidden bg-white px-4 py-14 sm:px-8 sm:py-24 lg:px-10 lg:py-28"
    >
      <div className="mx-auto grid max-w-7xl items-center gap-10 lg:grid-cols-12 lg:gap-16">
        <Reveal direction="right" className="lg:col-span-6">
          <div className="group relative mb-6 lg:mb-0">
            <ScrollParallax speed={14}>
              <div className="overflow-hidden rounded-3xl bg-slate-100 shadow-xl shadow-slate-900/10 sm:rounded-[2rem]">
                <img
                  src={imgSrc}
                  alt="Pharmaceutical and healthcare environment"
                  loading="lazy"
                  decoding="async"
                  onError={() => {
                    if (imgSrc !== siteImages.research) {
                      setImgSrc(siteImages.research);
                    }
                  }}
                  className="h-[250px] w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105 sm:h-[420px] lg:h-[500px]"
                />
              </div>
            </ScrollParallax>

            <ScrollParallax
              speed={-12}
              className="absolute -bottom-6 left-3 right-3 sm:left-auto sm:right-5 sm:max-w-[260px]"
            >
              <div className="rounded-2xl border border-slate-100 bg-white/95 p-4 shadow-xl backdrop-blur-md sm:p-5">
                <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-emerald-600 sm:text-xs">
                  Our Commitment
                </p>

                <p className="mt-1 text-sm font-semibold text-slate-900 sm:mt-1.5 sm:text-base">
                  Better Healthcare. Better Tomorrow.
                </p>
              </div>
            </ScrollParallax>
          </div>
        </Reveal>

        <Reveal direction="left" delay={120} className="lg:col-span-6">
          <div className="pt-2 lg:pt-0">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-emerald-600 sm:text-sm">
              Who We Are
            </p>

            <h2 className="mt-3 text-2xl font-semibold leading-tight tracking-tight text-slate-900 sm:mt-4 sm:text-4xl lg:text-5xl">
              Building Trust Through{" "}
              <GradientText>Healthcare Solutions.</GradientText>
            </h2>

            <ScrollLine className="mt-4" />

            <p className="mt-5 text-sm leading-7 text-slate-600 sm:text-base sm:leading-8">
              Maxim Biocare Private Limited is an Indian private limited company
              incorporated on February 28, 2024, and registered in Mumbai,
              Maharashtra.
            </p>

            <p className="mt-3.5 text-sm leading-7 text-slate-600 sm:mt-4 sm:text-base sm:leading-8">
              The company operates in the trade, distribution and supply of
              pharmaceutical, medicinal and allied healthcare products —
              emphasizing consistency, compliance, and long-term trust with
              clinicians and business partners.
            </p>

            <div className="mt-6 space-y-2.5 sm:mt-7 sm:space-y-3">
              {highlights.map((item) => (
                <div
                  key={item}
                  className="flex items-start gap-3 rounded-2xl border border-slate-100 bg-slate-50/75 px-3.5 py-2.5 sm:px-4 sm:py-3"
                >
                  <CheckCircle2
                    size={19}
                    className="mt-0.5 shrink-0 text-emerald-600"
                  />

                  <p className="text-xs font-medium leading-5 text-slate-700 sm:text-sm sm:leading-6">
                    {item}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-7 grid grid-cols-2 gap-2.5 sm:mt-8 sm:flex sm:flex-wrap sm:items-center sm:gap-4">
              <Link
                to="/products"
                className="group inline-flex min-h-[46px] items-center justify-center gap-1.5 rounded-full bg-emerald-600 px-5 py-3 text-xs font-semibold text-white shadow-md shadow-emerald-600/20 transition-all duration-300 active:scale-95 hover:-translate-y-0.5 hover:bg-slate-950 sm:px-6 sm:text-sm"
              >
                Explore Products
                <ArrowUpRight
                  size={16}
                  className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                />
              </Link>

              <Link
                to="/about-me"
                className="group inline-flex min-h-[46px] items-center justify-center gap-1.5 rounded-full border border-slate-200 bg-white px-5 py-3 text-xs font-semibold text-slate-800 transition-all duration-300 active:scale-95 hover:-translate-y-0.5 hover:border-emerald-300 hover:bg-emerald-50 hover:text-emerald-700 sm:px-6 sm:text-sm"
              >
                Leadership Team
                <ArrowUpRight
                  size={16}
                  className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                />
              </Link>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
};

export default AboutUsIntro;
