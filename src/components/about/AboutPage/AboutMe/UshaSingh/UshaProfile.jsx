import { Award, Target, Users, TrendingUp, ShieldCheck } from "lucide-react";

import Reveal from "../components/Reveal";
import ProfileImage from "../components/ProfileImage";
import SectionHeading from "../components/SectionHeading";
import { GradientText } from "../../../../common/AnimatedText";
import { ScrollLine } from "../../../../common/ScrollEffects";

const UshaProfile = () => {
  const responsibilities = [
    {
      number: "01",
      icon: Target,
      title: "Strategic Direction",
      description:
        "Guiding the company's core operations and long-term strategic vision.",
    },
    {
      number: "02",
      icon: Users,
      title: "Team Building",
      description:
        "Fostering a collaborative, accountable and high-performing organization.",
    },
    {
      number: "03",
      icon: TrendingUp,
      title: "Operational Efficiency",
      description:
        "Driving streamlined processes and sustainable commercial growth.",
    },
    {
      number: "04",
      icon: ShieldCheck,
      title: "Healthcare Standards",
      description:
        "Upholding high pharmaceutical benchmarks and dependable delivery.",
    },
  ];

  return (
    <section
      id="director-usha"
      className="scroll-mt-24 bg-slate-50 px-4 py-14 sm:px-8 sm:py-24 lg:px-10 lg:py-28"
    >
      <div className="mx-auto max-w-7xl">
        <div className="grid items-center gap-8 sm:gap-12 lg:grid-cols-12 lg:gap-16">
          <Reveal
            direction="right"
            className="order-2 lg:order-1 lg:col-span-7"
          >
            <div className="inline-flex items-center gap-2 rounded-full bg-emerald-100/80 px-3.5 py-1.5 text-xs font-semibold text-emerald-800 sm:px-4 sm:py-2 sm:text-sm">
              <Award size={15} />
              Leadership &amp; Vision
            </div>

            <h2 className="mt-4 text-3xl font-semibold leading-tight tracking-tight text-slate-900 sm:mt-5 sm:text-5xl lg:text-6xl">
              Usha <GradientText>Singh</GradientText>
            </h2>

            <p className="mt-3 text-sm font-semibold text-slate-600 sm:mt-4 sm:text-lg">
              Director • Maxim Biocare Pvt. Ltd.
            </p>

            <ScrollLine className="mt-3.5" />

            <p className="mt-4 text-sm leading-7 text-slate-600 sm:mt-5 sm:text-base sm:leading-8">
              Usha Singh serves as the Director of Maxim Biocare Pvt. Ltd. She
              is a visionary leader central to the organization’s foundational
              strength and steady expansion.
            </p>

            <p className="mt-3 text-sm leading-7 text-slate-600 sm:mt-4 sm:text-base sm:leading-8">
              With a steadfast commitment to healthcare excellence, she guides
              core operations and strategic priorities — emphasizing operational
              efficiency, collaborative leadership, and uncompromising
              pharmaceutical standards.
            </p>

            <p className="mt-3 text-sm leading-7 text-slate-600 sm:mt-4 sm:text-base sm:leading-8">
              Under her stewardship, Maxim Biocare continues to expand its
              footprint and deliver trusted healthcare solutions across
              communities.
            </p>
          </Reveal>

          <Reveal
            direction="left"
            delay={120}
            className="order-1 lg:order-2 lg:col-span-5"
          >
            <ProfileImage
              src="/images/usha-singh.jpg"
              name="Usha Singh"
              initials="US"
            />
          </Reveal>
        </div>

        <div className="mt-14 sm:mt-24">
          <Reveal>
            <SectionHeading
              label="Leadership Approach"
              title="Building a Stronger Healthcare Future"
              description="Centred on operational excellence, people, and dependable healthcare quality."
            />
          </Reveal>

          <div className="mt-8 grid grid-cols-1 gap-3.5 sm:mt-12 sm:grid-cols-2 sm:gap-5 lg:grid-cols-4">
            {responsibilities.map((item, index) => {
              const Icon = item.icon;

              return (
                <Reveal key={item.title} delay={index * 75} className="h-full">
                  <article className="group h-full rounded-2xl border border-slate-200/90 bg-white p-5 transition-all duration-300 hover:-translate-y-1.5 hover:border-emerald-300 hover:shadow-xl sm:rounded-3xl sm:p-7">
                    <div className="flex items-center justify-between">
                      <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-600 transition-colors duration-300 group-hover:bg-emerald-600 group-hover:text-white sm:h-12 sm:w-12">
                        <Icon size={21} />
                      </div>
                      <span className="text-xs font-bold tracking-widest text-slate-300 group-hover:text-emerald-500">
                        {item.number}
                      </span>
                    </div>

                    <h3 className="mt-5 text-base font-bold text-slate-900 sm:mt-6 sm:text-xl">
                      {item.title}
                    </h3>

                    <p className="mt-2 text-sm leading-6 text-slate-600 sm:mt-3 sm:leading-7">
                      {item.description}
                    </p>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default UshaProfile;
