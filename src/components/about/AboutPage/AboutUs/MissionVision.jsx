import {
  Target,
  Eye,
  Lightbulb,
  HeartHandshake,
  ShieldCheck,
  ArrowUpRight,
} from "lucide-react";
import { Link } from "react-router-dom";
import Reveal from "../../../common/Reveal";
import { GradientText } from "../../../common/AnimatedText";
import { ScrollLine } from "../../../common/ScrollEffects";

const MissionVision = () => {
  const pillars = [
    {
      number: "01",
      icon: Lightbulb,
      title: "Innovation & Quality",
      description:
        "Continuously refining our portfolio and operations with strict focus on pharmaceutical quality standards.",
    },
    {
      number: "02",
      icon: HeartHandshake,
      title: "Accessibility",
      description:
        "Making essential medicines and healthcare solutions consistently reachable through dependable partners.",
    },
    {
      number: "03",
      icon: ShieldCheck,
      title: "Integrity",
      description:
        "Building enduring partnerships through transparency, ethical practices and reliable commitments.",
    },
  ];

  return (
    <section className="bg-slate-50 px-4 py-14 sm:px-8 sm:py-24 lg:px-10 lg:py-28">
      <div className="mx-auto max-w-7xl">
        <Reveal>
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-emerald-600 sm:text-sm">
              Our Purpose
            </p>

            <h2 className="mt-3 text-2xl font-semibold tracking-tight text-slate-900 sm:mt-4 sm:text-4xl lg:text-5xl">
              Guided by Purpose. <GradientText>Driven by Care.</GradientText>
            </h2>

            <ScrollLine className="mx-auto mt-3.5" />

            <p className="mt-3.5 text-sm leading-7 text-slate-600 sm:mt-4 sm:text-base">
              The mission, vision and principles that shape every decision at
              Maxim Biocare.
            </p>
          </div>
        </Reveal>

        <div className="mt-8 grid grid-cols-1 gap-4 sm:mt-12 sm:gap-6 lg:grid-cols-2">
          <Reveal direction="right" className="h-full">
            <article className="h-full rounded-3xl border border-slate-200/90 bg-white p-6 shadow-sm transition-all duration-300 hover:shadow-xl sm:p-9 lg:p-10">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-600 sm:h-14 sm:w-14">
                <Target size={25} />
              </div>

              <p className="mt-5 text-[11px] font-bold uppercase tracking-[0.2em] text-emerald-600 sm:mt-7 sm:text-xs">
                Our Mission
              </p>

              <h3 className="mt-2 text-xl font-semibold text-slate-900 sm:mt-3 sm:text-3xl">
                Making Healthcare More Accessible
              </h3>

              <p className="mt-3 text-sm leading-7 text-slate-600 sm:mt-4 sm:text-base sm:leading-8">
                To deliver accessible, reliable and high-standard pharmaceutical
                and medical products to our partners and customers, building
                trust through compliance, consistency and dedication.
              </p>
            </article>
          </Reveal>

          <Reveal direction="left" delay={110} className="h-full">
            <article className="relative h-full overflow-hidden rounded-3xl bg-slate-950 p-6 text-white shadow-xl transition-all duration-300 hover:shadow-2xl sm:p-9 lg:p-10">
              <div className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-emerald-500/15 blur-3xl" />

              <div className="relative">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-500/15 text-emerald-400 sm:h-14 sm:w-14">
                  <Eye size={25} />
                </div>

                <p className="mt-5 text-[11px] font-bold uppercase tracking-[0.2em] text-emerald-400 sm:mt-7 sm:text-xs">
                  Our Vision
                </p>

                <h3 className="mt-2 text-xl font-semibold sm:mt-3 sm:text-3xl">
                  A Healthier Future for All
                </h3>

                <p className="mt-3 text-sm leading-7 text-white/70 sm:mt-4 sm:text-base sm:leading-8">
                  To become a globally recognized benchmark in healthcare by
                  consistently delivering innovative, high-quality and
                  affordable pharmaceutical solutions that enrich lives and
                  build a healthier future for all.
                </p>
              </div>
            </article>
          </Reveal>
        </div>

        <div className="mt-12 sm:mt-20">
          <Reveal>
            <div className="mx-auto max-w-2xl text-center">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-emerald-600">
                What Guides Us
              </p>

              <h3 className="mt-2.5 text-2xl font-semibold tracking-tight text-slate-900 sm:mt-3 sm:text-4xl">
                Our Core Pillars
              </h3>
            </div>
          </Reveal>

          <div className="mt-7 grid grid-cols-1 gap-3.5 sm:mt-10 sm:gap-5 md:grid-cols-3">
            {pillars.map((pillar, index) => {
              const Icon = pillar.icon;

              return (
                <Reveal key={pillar.title} delay={index * 80} className="h-full">
                  <article className="group h-full rounded-2xl border border-slate-200/90 bg-white p-5 transition-all duration-300 hover:-translate-y-1.5 hover:border-emerald-300 hover:shadow-xl sm:rounded-3xl sm:p-8">
                    <div className="flex items-center justify-between">
                      <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-600 transition-colors duration-300 group-hover:bg-emerald-600 group-hover:text-white sm:h-12 sm:w-12">
                        <Icon size={21} />
                      </div>
                      <span className="text-xs font-bold tracking-widest text-slate-300 group-hover:text-emerald-500">
                        {pillar.number}
                      </span>
                    </div>

                    <h4 className="mt-5 text-lg font-bold text-slate-900 sm:mt-6 sm:text-xl">
                      {pillar.title}
                    </h4>

                    <p className="mt-2 text-sm leading-7 text-slate-600 sm:mt-3">
                      {pillar.description}
                    </p>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>

        <Reveal direction="zoom" delay={90}>
          <div className="relative mt-12 overflow-hidden rounded-3xl bg-gradient-to-br from-emerald-600 via-emerald-600 to-teal-700 px-5 py-9 text-center shadow-xl shadow-emerald-900/15 sm:mt-16 sm:px-10 sm:py-12">
            <div className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-white/15 blur-3xl" />

            <div className="relative">
              <h3 className="text-xl font-semibold text-white sm:text-3xl">
                Let's Build a Healthier Future Together
              </h3>

              <p className="mx-auto mt-3 max-w-2xl text-sm leading-relaxed text-white/90 sm:mt-4 sm:text-base">
                Connect with our team to explore partnerships, distribution, or
                learn more about our leadership.
              </p>

              <div className="mt-6 grid grid-cols-2 gap-2.5 sm:mt-7 sm:inline-flex sm:gap-3.5">
                <Link
                  to="/contact"
                  className="group inline-flex min-h-[46px] items-center justify-center gap-1.5 rounded-full bg-white px-5 py-3 text-xs font-semibold text-slate-900 shadow-md transition-all duration-300 active:scale-95 hover:-translate-y-0.5 hover:bg-slate-950 hover:text-white sm:px-7 sm:text-sm"
                >
                  Contact Us
                  <ArrowUpRight
                    size={16}
                    className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  />
                </Link>

                <Link
                  to="/about-me"
                  className="group inline-flex min-h-[46px] items-center justify-center gap-1.5 rounded-full border border-white/35 bg-white/10 px-5 py-3 text-xs font-semibold text-white backdrop-blur-md transition-all duration-300 active:scale-95 hover:-translate-y-0.5 hover:bg-white/20 sm:px-7 sm:text-sm"
                >
                  Meet Leadership
                  <ArrowUpRight
                    size={16}
                    className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  />
                </Link>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
};

export default MissionVision;
