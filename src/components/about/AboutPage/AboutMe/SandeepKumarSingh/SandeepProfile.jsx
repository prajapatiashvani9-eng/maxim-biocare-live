import {
  Award,
  BriefcaseBusiness,
  HeartPulse,
  Building2,
  Stethoscope,
  GraduationCap,
  CalendarDays,
} from "lucide-react";

import Reveal from "../components/Reveal";
import ProfileImage from "../components/ProfileImage";
import SectionHeading from "../components/SectionHeading";
import ExperienceTimeline from "../components/ExperienceTimeline";
import { GradientText } from "../../../../common/AnimatedText";
import { ScrollLine } from "../../../../common/ScrollEffects";

const SandeepProfile = () => {
  const experiences = [
    {
      period: "June 2024 – Present",
      title: "Director",
      company: "Maxim Biocare Pvt. Ltd.",
      description:
        "Leading strategic operations, commercial correspondence and market expansion initiatives.",
    },
    {
      period: "April 2017 – December 2023",
      title: "Director",
      company: "Velnex Life Sciences",
      description:
        "Guided company operations, strategic direction and core administrative workflows.",
    },
    {
      period: "18 Years of Experience",
      title: "Pharmaceutical Industry",
      company:
        "Intas Pharmaceuticals, Larenon, IPCA Laboratories & Mexatô Pharmaceuticals",
      description:
        "Extensive leadership across pharmaceutical management, marketing and commercial operations.",
    },
    {
      period: "2008",
      title: "Physiotherapist",
      company: "Parel Orthopaedic Hospital, Mumbai",
    },
    {
      period: "2007 – 2008",
      title: "Assistant Physiotherapist",
      company: "Mangal Anand Hospital, Chembur",
    },
  ];

  const clinicalAttachments = [
    "Tejas Clinic, Chembur – Current Clinical Attachment",
    "Surana Sethia Hospital, Chembur",
    "Savla Hospital, Chembur",
    "Glazy Multi-Specialty Hospital, Chembur",
    "Sattvik Hospital, Chembur",
  ];

  return (
    <section
      id="director-sandeep"
      className="scroll-mt-24 bg-white px-4 py-14 sm:px-8 sm:py-24 lg:px-10 lg:py-28"
    >
      <div className="mx-auto max-w-7xl">
        <div className="grid items-center gap-8 sm:gap-12 lg:grid-cols-12 lg:gap-16">
          <Reveal direction="right" className="lg:col-span-5">
            <ProfileImage
              src="/images/sandeep-kumar-singh.jpg"
              name="Sandeep Kumar Singh"
              initials="SK"
            />
          </Reveal>

          <Reveal direction="left" delay={120} className="lg:col-span-7">
            <div className="inline-flex items-center gap-2 rounded-full bg-emerald-50 px-3.5 py-1.5 text-xs font-semibold text-emerald-700 sm:px-4 sm:py-2 sm:text-sm">
              <Award size={15} />
              Leadership &amp; Clinical Insight
            </div>

            <h2 className="mt-4 text-3xl font-semibold leading-tight tracking-tight text-slate-900 sm:mt-5 sm:text-5xl lg:text-6xl">
              Sandeep Kumar{" "}
              <GradientText className="block sm:inline">Singh</GradientText>
            </h2>

            <p className="mt-3 text-sm font-semibold text-slate-600 sm:mt-4 sm:text-lg">
              Director • Healthcare &amp; Pharmaceutical Professional
            </p>

            <ScrollLine className="mt-3.5" />

            <p className="mt-4 text-sm leading-7 text-slate-600 sm:mt-5 sm:text-base sm:leading-8">
              Sandeep Kumar Singh combines hands-on clinical expertise as a
              Physiotherapist with nearly two decades of corporate leadership in
              the Indian pharmaceutical sector.
            </p>

            <p className="mt-3 text-sm leading-7 text-slate-600 sm:mt-4 sm:text-base sm:leading-8">
              Bringing deep experience across operational excellence, strategic
              management and patient-centric care, he currently leads strategic
              growth as Director at Maxim Biocare Pvt. Ltd.
            </p>

            <div className="mt-6 grid grid-cols-3 gap-2.5 sm:mt-8 sm:gap-4">
              <div className="rounded-2xl border border-slate-100 bg-slate-50/90 p-3.5 transition-all duration-300 hover:border-emerald-200 hover:bg-emerald-50/40 sm:p-5">
                <BriefcaseBusiness className="text-emerald-600" size={20} />
                <p className="mt-2 text-lg font-bold text-slate-900 sm:mt-3 sm:text-2xl">
                  18+
                </p>
                <p className="mt-0.5 text-[11px] leading-4 text-slate-500 sm:text-xs">
                  Years Pharma
                </p>
              </div>

              <div className="rounded-2xl border border-slate-100 bg-slate-50/90 p-3.5 transition-all duration-300 hover:border-emerald-200 hover:bg-emerald-50/40 sm:p-5">
                <HeartPulse className="text-emerald-600" size={20} />
                <p className="mt-2 text-lg font-bold text-slate-900 sm:mt-3 sm:text-2xl">
                  BPT
                </p>
                <p className="mt-0.5 text-[11px] leading-4 text-slate-500 sm:text-xs">
                  Physiotherapy
                </p>
              </div>

              <div className="rounded-2xl border border-slate-100 bg-slate-50/90 p-3.5 transition-all duration-300 hover:border-emerald-200 hover:bg-emerald-50/40 sm:p-5">
                <Building2 className="text-emerald-600" size={20} />
                <p className="mt-2 text-lg font-bold text-slate-900 sm:mt-3 sm:text-2xl">
                  Director
                </p>
                <p className="mt-0.5 text-[11px] leading-4 text-slate-500 sm:text-xs">
                  Maxim Biocare
                </p>
              </div>
            </div>
          </Reveal>
        </div>

        <div className="mt-14 grid gap-10 sm:mt-24 lg:grid-cols-12 lg:gap-14">
          <Reveal className="lg:col-span-7">
            <SectionHeading
              label="Professional Journey"
              title="Pharmaceutical Leadership & Experience"
              description="Spanning pharmaceutical operations, commercial growth, and clinical physiotherapy."
            />

            <ExperienceTimeline items={experiences} />
          </Reveal>

          <Reveal delay={120} className="lg:col-span-5">
            <div className="relative overflow-hidden rounded-3xl bg-slate-950 p-6 text-white shadow-xl sm:rounded-[2rem] sm:p-9">
              <div className="pointer-events-none absolute -right-14 -top-14 h-48 w-48 rounded-full bg-emerald-500/15 blur-3xl" />

              <div className="relative">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-500/15 text-emerald-400 sm:h-14 sm:w-14">
                  <Stethoscope size={24} />
                </div>

                <p className="mt-5 text-[11px] font-bold uppercase tracking-[0.2em] text-emerald-400 sm:mt-7 sm:text-xs">
                  Clinical Background
                </p>

                <h3 className="mt-2.5 text-xl font-semibold sm:mt-3 sm:text-3xl">
                  Physiotherapy &amp; Patient Care
                </h3>

                <p className="mt-3 text-sm leading-7 text-white/65">
                  Clinical hospital attachments that deepen understanding of
                  real-world patient recovery and treatment standards.
                </p>

                <div className="mt-6 space-y-2.5 sm:mt-7">
                  {clinicalAttachments.map((item, index) => (
                    <div
                      key={item}
                      className="flex items-start gap-3 rounded-2xl border border-white/10 bg-white/[0.04] px-3.5 py-3"
                    >
                      <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-emerald-500/20 text-xs font-bold text-emerald-300">
                        {index + 1}
                      </span>

                      <p className="text-xs leading-5 text-white/85 sm:text-sm sm:leading-6">
                        {item}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </Reveal>
        </div>

        <Reveal className="mt-10 sm:mt-16">
          <div className="overflow-hidden rounded-3xl border border-slate-200/90 bg-gradient-to-br from-slate-50 to-emerald-50/40 sm:rounded-[2rem]">
            <div className="flex flex-col items-start gap-5 p-6 sm:flex-row sm:items-center sm:gap-7 sm:p-9 lg:p-11">
              <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-emerald-600 text-white shadow-lg shadow-emerald-600/20 sm:h-16 sm:w-16">
                <GraduationCap size={28} />
              </div>

              <div>
                <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-emerald-600 sm:text-xs">
                  Education &amp; Credentials
                </p>

                <h3 className="mt-1.5 text-lg font-bold text-slate-900 sm:mt-2 sm:text-2xl lg:text-3xl">
                  Bachelor of Physiotherapy (BPT)
                </h3>

                <p className="mt-2 text-sm leading-6 text-slate-600 sm:text-base sm:leading-7">
                  Sam Higginbottom University of Agriculture, Technology and
                  Sciences (formerly Allahabad Agricultural Institute – Deemed
                  University).
                </p>

                <p className="mt-3 inline-flex items-center gap-1.5 rounded-full bg-emerald-100/80 px-3 py-1 text-xs font-semibold text-emerald-800">
                  <CalendarDays size={14} />
                  Completed in 2007
                </p>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
};

export default SandeepProfile;
