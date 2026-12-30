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

const WhatWeDo = () => {
  const services = [
    {
      icon: Pill,
      number: "01",
      title: "Pharmaceutical Products",
      description:
        "Trade and supply of quality pharmaceutical formulations, including tablets, capsules, syrups and injectables.",
    },
    {
      icon: Stethoscope,
      number: "02",
      title: "Healthcare Products",
      description:
        "A dedicated focus on medicinal and allied healthcare products supporting patients and clinicians.",
    },
    {
      icon: Truck,
      number: "03",
      title: "Trade & Distribution",
      description:
        "Dependable pharmaceutical distribution built on timely supply and trusted partner relationships.",
    },
    {
      icon: PackageCheck,
      number: "04",
      title: "Product Portfolio",
      description:
        "A focused range of formulations spanning critical care, antibiotics, multivitamins, gastro and wellness.",
    },
  ];

  return (
    <section className="bg-white px-5 py-20 sm:px-8 sm:py-24 lg:px-10 lg:py-28">
      <div className="mx-auto max-w-7xl">
        {/* Heading */}
        <Reveal>
          <div className="flex flex-col justify-between gap-5 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-emerald-600 sm:text-sm">
                What We Do
              </p>

              <h2 className="mt-4 text-3xl font-semibold leading-tight tracking-tight text-slate-900 sm:text-4xl lg:text-5xl">
                Supporting Healthcare{" "}
                <GradientText>Through Reliable Supply.</GradientText>
              </h2>
            </div>

            <p className="max-w-md text-sm leading-7 text-slate-600 sm:text-base">
              Our business focuses on pharmaceutical trade, distribution and
              supply, with an emphasis on consistency and dependable business
              relationships.
            </p>
          </div>
        </Reveal>

        {/* Cards */}
        <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((service, index) => {
            const Icon = service.icon;

            return (
              <Reveal key={service.number} delay={index * 90} className="h-full">
                <Link
                  to="/products"
                  className="group relative flex h-full flex-col justify-between overflow-hidden rounded-3xl border border-slate-200 bg-white p-6 transition-all duration-300 hover:-translate-y-2 hover:border-emerald-300 hover:shadow-2xl hover:shadow-emerald-950/5 sm:p-7"
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-semibold text-slate-300 transition-colors duration-300 group-hover:text-emerald-500">
                        {service.number}
                      </span>

                      <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-50 transition-colors duration-300 group-hover:bg-emerald-500">
                        <Icon
                          size={23}
                          className="text-emerald-600 transition-colors duration-300 group-hover:text-white"
                        />
                      </div>
                    </div>

                    <h3 className="mt-8 text-xl font-semibold leading-snug text-slate-900 transition-colors duration-300 group-hover:text-emerald-700">
                      {service.title}
                    </h3>

                    <p className="mt-4 text-sm leading-7 text-slate-600">
                      {service.description}
                    </p>
                  </div>

                  <div className="mt-7 flex justify-end">
                    <ArrowUpRight
                      size={20}
                      className="text-slate-300 transition-all duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-emerald-600"
                    />
                  </div>
                </Link>
              </Reveal>
            );
          })}
        </div>

        {/* Product Portfolio Banner */}
        <Reveal delay={160}>
          <div className="mt-8 flex flex-col items-start justify-between gap-6 rounded-3xl bg-slate-950 p-6 text-white sm:p-8 lg:flex-row lg:items-center lg:p-10">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-emerald-400">
                Product Portfolio
              </p>

              <h3 className="mt-3 text-2xl font-semibold sm:text-3xl">
                Pharmaceutical Formulations
              </h3>

              <p className="mt-4 max-w-3xl text-sm leading-7 text-white/65 sm:text-base">
                Our product portfolio spans trusted formulations including
                CefMaxim, Meromaxim, Platehenz, ManoMax, Pymofy-1GM, Poolvita D,
                CoraMaxim and Sipmin-9 across critical care, antibiotics,
                nutraceuticals and digestive health.
              </p>
            </div>

            <Link
              to="/products"
              className="group inline-flex shrink-0 items-center gap-2 rounded-full bg-emerald-500 px-6 py-3.5 text-sm font-semibold text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-emerald-400"
            >
              Explore Products
              <ArrowUpRight
                size={18}
                className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
};

export default WhatWeDo;
