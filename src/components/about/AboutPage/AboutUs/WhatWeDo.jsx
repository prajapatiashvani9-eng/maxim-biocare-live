import {
  Pill,
  Stethoscope,
  Truck,
  PackageCheck,
  ArrowUpRight,
} from "lucide-react";
import { Link } from "react-router-dom";
import Reveal from "../../../common/Reveal";
import { GradientText } from "../../../common/AnimatedText";
import { ScrollLine } from "../../../common/ScrollEffects";

const featuredBrands = [
  "CefMaxim",
  "Meromaxim",
  "Platehenz",
  "ManoMax",
  "Pymofy-1GM",
  "Poolvita D",
  "CoraMaxim",
  "Sipmin-9",
];

const WhatWeDo = () => {
  const services = [
    {
      icon: Pill,
      number: "01",
      title: "Pharmaceutical Products",
      description:
        "Trade and supply of quality formulations including tablets, capsules, syrups and injectables.",
    },
    {
      icon: Stethoscope,
      number: "02",
      title: "Healthcare Solutions",
      description:
        "Medicinal and allied healthcare products supporting doctors, hospitals and everyday wellness.",
    },
    {
      icon: Truck,
      number: "03",
      title: "Trade & Distribution",
      description:
        "Dependable pharmaceutical supply chain built on consistency and trusted partner relationships.",
    },
    {
      icon: PackageCheck,
      number: "04",
      title: "Curated Portfolio",
      description:
        "Focused therapeutic range spanning critical care, antibiotics, multivitamins and gastro care.",
    },
  ];

  return (
    <section className="bg-white px-4 py-14 sm:px-8 sm:py-24 lg:px-10 lg:py-28">
      <div className="mx-auto max-w-7xl">
        <Reveal>
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end md:gap-6">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-emerald-600 sm:text-sm">
                What We Do
              </p>

              <h2 className="mt-3 text-2xl font-semibold leading-tight tracking-tight text-slate-900 sm:mt-4 sm:text-4xl lg:text-5xl">
                Supporting Healthcare{" "}
                <GradientText>Through Reliable Supply.</GradientText>
              </h2>

              <ScrollLine className="mt-4" />
            </div>

            <p className="max-w-md text-sm leading-7 text-slate-600 sm:text-base">
              Focused on pharmaceutical trade, distribution and timely delivery
              with dependable long-term partner relationships.
            </p>
          </div>
        </Reveal>

        <div className="mt-8 grid grid-cols-1 gap-3.5 sm:mt-12 sm:grid-cols-2 sm:gap-5 lg:grid-cols-4">
          {services.map((service, index) => {
            const Icon = service.icon;

            return (
              <Reveal key={service.number} delay={index * 75} className="h-full">
                <Link
                  to="/products"
                  className="group relative flex h-full flex-col justify-between overflow-hidden rounded-2xl border border-slate-200/90 bg-white p-5 transition-all duration-300 active:scale-[0.99] hover:-translate-y-1.5 hover:border-emerald-300 hover:shadow-xl hover:shadow-emerald-950/5 sm:rounded-3xl sm:p-7"
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-600 transition-colors duration-300 group-hover:bg-emerald-600 group-hover:text-white sm:h-12 sm:w-12">
                        <Icon size={21} />
                      </div>

                      <span className="text-xs font-bold tracking-widest text-slate-300 transition-colors duration-300 group-hover:text-emerald-500">
                        {service.number}
                      </span>
                    </div>

                    <h3 className="mt-5 text-base font-bold leading-snug text-slate-900 transition-colors duration-300 group-hover:text-emerald-700 sm:mt-7 sm:text-xl">
                      {service.title}
                    </h3>

                    <p className="mt-2.5 text-sm leading-6 text-slate-600 sm:mt-3 sm:leading-7">
                      {service.description}
                    </p>
                  </div>

                  <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-3 sm:mt-6 sm:pt-4">
                    <span className="text-[11px] font-semibold text-slate-400 transition-colors group-hover:text-emerald-600">
                      Explore Range
                    </span>
                    <ArrowUpRight
                      size={18}
                      className="text-slate-300 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-emerald-600"
                    />
                  </div>
                </Link>
              </Reveal>
            );
          })}
        </div>

        <Reveal delay={120}>
          <div className="relative mt-6 overflow-hidden rounded-3xl bg-slate-950 p-5 text-white shadow-xl sm:mt-10 sm:p-8 lg:p-10">
            <div className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-emerald-500/15 blur-3xl" />

            <div className="relative flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
              <div className="max-w-2xl">
                <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-emerald-400 sm:text-xs">
                  Featured Formulations
                </p>

                <h3 className="mt-2 text-xl font-semibold sm:mt-3 sm:text-3xl">
                  Explore Our Pharmaceutical Portfolio
                </h3>

                <div className="mt-4 flex flex-wrap gap-2">
                  {featuredBrands.map((brand) => (
                    <Link
                      key={brand}
                      to="/products"
                      className="rounded-full border border-white/12 bg-white/[0.06] px-3 py-1 text-xs font-medium text-white/80 transition-all duration-200 hover:border-emerald-400/50 hover:bg-emerald-500/20 hover:text-emerald-200"
                    >
                      {brand}
                    </Link>
                  ))}
                </div>
              </div>

              <Link
                to="/products"
                className="btn-glass-emerald group inline-flex min-h-[48px] w-full shrink-0 items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-semibold transition-all duration-300 active:scale-95 hover:-translate-y-0.5 sm:w-auto"
              >
                View All 21+ Products
                <ArrowUpRight
                  size={17}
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

export default WhatWeDo;
