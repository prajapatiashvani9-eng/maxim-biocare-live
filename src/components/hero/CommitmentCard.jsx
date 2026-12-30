import { ShieldCheck, Lightbulb, HeartHandshake } from "lucide-react";

const commitments = [
  {
    title: "Quality",
    subtitle: "High pharmaceutical standards",
    icon: ShieldCheck,
  },
  {
    title: "Innovation",
    subtitle: "Forward-thinking formulations",
    icon: Lightbulb,
  },
  {
    title: "Care",
    subtitle: "Patient-first commitment",
    icon: HeartHandshake,
  },
];

const CommitmentCard = () => {
  return (
    <div className="animate-fadeUp delay-500 absolute bottom-8 right-6 z-10 hidden w-72 rounded-3xl border border-white/60 bg-white/95 p-6 shadow-2xl backdrop-blur-xl transition-transform duration-500 hover:-translate-y-1 md:block lg:right-10 lg:w-80 lg:p-7">
      <p className="text-xs font-semibold uppercase tracking-[0.2em] text-emerald-700">
        What Guides Us
      </p>

      <h2 className="mt-2.5 text-xl font-semibold text-slate-900">
        Our Commitment
      </h2>

      <div className="mt-5 space-y-3.5">
        {commitments.map((item) => {
          const Icon = item.icon;

          return (
            <div
              key={item.title}
              className="group flex items-center gap-3.5 rounded-2xl p-1.5 transition-colors duration-300 hover:bg-emerald-50/70"
            >
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-600 transition-colors duration-300 group-hover:bg-emerald-600 group-hover:text-white">
                <Icon size={21} />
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
