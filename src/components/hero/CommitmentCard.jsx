import { ShieldCheck, Lightbulb, HeartHandshake } from "lucide-react";

const commitments = [
  {
    title: "Quality",
    subtitle: "High pharma standards",
    icon: ShieldCheck,
  },
  {
    title: "Innovation",
    subtitle: "Modern formulations",
    icon: Lightbulb,
  },
  {
    title: "Care",
    subtitle: "Patient-first focus",
    icon: HeartHandshake,
  },
];

const CommitmentCard = ({ mobile = false }) => {
  if (mobile) {
    return (
      <div className="animate-fadeUp delay-500 mt-5 grid grid-cols-3 gap-2 lg:hidden">
        {commitments.map((item) => {
          const Icon = item.icon;

          return (
            <div
              key={item.title}
              className="rounded-2xl border border-white/15 bg-white/[0.08] px-2.5 py-2.5 text-center backdrop-blur-md"
            >
              <div className="mx-auto flex h-8 w-8 items-center justify-center rounded-xl bg-emerald-500/20 text-emerald-300">
                <Icon size={16} />
              </div>

              <p className="mt-1.5 text-xs font-semibold text-white">
                {item.title}
              </p>

              <p className="mt-0.5 text-[10px] leading-tight text-white/60">
                {item.subtitle}
              </p>
            </div>
          );
        })}
      </div>
    );
  }

  return (
    <div className="animate-fadeUp delay-500 hidden w-80 shrink-0 rounded-3xl border border-white/60 bg-white/95 p-6 shadow-2xl backdrop-blur-xl transition-transform duration-500 hover:-translate-y-1 lg:block">
      <p className="text-xs font-semibold uppercase tracking-[0.2em] text-emerald-700">
        What Guides Us
      </p>

      <h2 className="mt-2 text-xl font-semibold text-slate-900">
        Our Commitment
      </h2>

      <div className="mt-4 space-y-3">
        {commitments.map((item) => {
          const Icon = item.icon;

          return (
            <div
              key={item.title}
              className="group flex items-center gap-3.5 rounded-2xl p-1.5 transition-colors duration-300 hover:bg-emerald-50/70"
            >
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-600 transition-colors duration-300 group-hover:bg-emerald-600 group-hover:text-white">
                <Icon size={20} />
              </div>

              <div>
                <span className="block text-sm font-semibold text-slate-800">
                  {item.title}
                </span>
                <span className="block text-xs text-slate-500">
                  {item.subtitle}
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default CommitmentCard;
