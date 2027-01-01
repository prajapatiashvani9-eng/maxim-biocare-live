import { useState } from "react";

const ProfileImage = ({
  src,
  name,
  initials,
  role = "Director | Maxim Biocare Pvt. Ltd.",
}) => {
  const [imageError, setImageError] = useState(false);

  return (
    <div className="group relative mx-auto aspect-[4/5] w-full max-w-[250px] overflow-hidden rounded-3xl border border-slate-200/80 bg-slate-950 shadow-2xl shadow-slate-950/15 sm:max-w-[330px] sm:rounded-[2rem] lg:max-w-[370px]">
      {!imageError ? (
        <img
          src={src}
          alt={name}
          onError={() => setImageError(true)}
          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
      ) : (
        <div className="relative flex h-full w-full flex-col items-center justify-center overflow-hidden bg-gradient-to-br from-slate-950 via-slate-900 to-emerald-950 p-6">
          <div className="pointer-events-none absolute -right-12 -top-12 h-44 w-44 rounded-full bg-emerald-500/20 blur-2xl" />
          <div className="pointer-events-none absolute -bottom-12 -left-12 h-40 w-40 rounded-full bg-teal-400/15 blur-2xl" />

          <div className="relative flex h-28 w-28 items-center justify-center rounded-full border border-emerald-400/35 bg-gradient-to-br from-emerald-500/20 to-teal-500/10 shadow-inner backdrop-blur-md sm:h-36 sm:w-36">
            <div className="flex h-22 w-22 items-center justify-center rounded-full border border-white/15 bg-slate-950/50 sm:h-28 sm:w-28">
              <span className="text-4xl font-bold tracking-wider text-white sm:text-5xl">
                {initials}
              </span>
            </div>
          </div>

          <span className="mt-4 text-[10px] font-semibold uppercase tracking-[0.26em] text-emerald-300/75">
            Maxim Biocare
          </span>
        </div>
      )}

      <div className="absolute bottom-3 left-3 right-3 rounded-2xl border border-white/25 bg-white/95 p-3 shadow-xl backdrop-blur-xl sm:bottom-4 sm:left-4 sm:right-4 sm:p-4">
        <p className="text-sm font-bold text-slate-900 sm:text-base">{name}</p>
        <p className="mt-0.5 text-[11px] font-medium text-emerald-700 sm:text-xs">
          {role}
        </p>
      </div>
    </div>
  );
};

export default ProfileImage;
