import { useState } from "react";
import {
  Building2,
  CalendarDays,
  FileText,
  Wallet,
  MapPin,
  Users,
  Copy,
  Check,
} from "lucide-react";
import Reveal from "../../../common/Reveal";
import { ScrollLine } from "../../../common/ScrollEffects";

const CompanyDetails = () => {
  const [copiedCin, setCopiedCin] = useState(false);

  const statistics = [
    { icon: CalendarDays, label: "Incorporation", value: "28 Feb 2024" },
    { icon: Building2, label: "Company Type", value: "Private Limited" },
    { icon: Wallet, label: "Authorized Capital", value: "₹15 Lakh" },
    { icon: Wallet, label: "Paid-Up Capital", value: "₹2 Lakh" },
  ];

  const details = [
    {
      label: "Company Name",
      value: "Maxim Biocare Private Limited",
      icon: Building2,
    },
    {
      label: "Corporate ID (CIN)",
      value: "U47721MH2024PTC420236",
      icon: FileText,
      copyable: true,
    },
    {
      label: "Registered Office",
      value:
        "C/O Sandeep K.S., Indira Nagar, Mahul Road, Mumbai, Maharashtra 400074, India",
      icon: MapPin,
    },
    {
      label: "Board of Directors",
      value: "Sandeepkumar Singh Keshavprasad & Usha Singh",
      icon: Users,
    },
  ];

  const handleCopyCin = (value) => {
    navigator.clipboard?.writeText(value);
    setCopiedCin(true);
    setTimeout(() => setCopiedCin(false), 1800);
  };

  return (
    <section className="bg-slate-50 px-4 py-14 sm:px-8 sm:py-24 lg:px-10 lg:py-28">
      <div className="mx-auto max-w-7xl">
        <Reveal>
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-emerald-600 sm:text-sm">
              Corporate Information
            </p>

            <h2 className="mt-3 text-2xl font-semibold tracking-tight text-slate-900 sm:mt-4 sm:text-4xl lg:text-5xl">
              Company at a Glance
            </h2>

            <ScrollLine className="mx-auto mt-3.5" />

            <p className="mt-3.5 text-sm leading-7 text-slate-600 sm:mt-4 sm:text-base">
              Official corporate structure and incorporation overview of Maxim
              Biocare Private Limited.
            </p>
          </div>
        </Reveal>

        <div className="mt-8 grid grid-cols-2 gap-3 sm:mt-12 sm:gap-5 lg:grid-cols-4">
          {statistics.map((item, index) => {
            const Icon = item.icon;

            return (
              <Reveal key={item.label} delay={index * 70}>
                <div className="group relative h-full overflow-hidden rounded-2xl border border-slate-200/90 bg-white p-4 shadow-xs transition-all duration-300 hover:-translate-y-1.5 hover:border-emerald-300 hover:shadow-xl hover:shadow-emerald-950/5 sm:rounded-3xl sm:p-6">
                  <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-emerald-400 to-teal-500 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600 transition-colors duration-300 group-hover:bg-emerald-600 group-hover:text-white sm:h-12 sm:w-12 sm:rounded-2xl">
                    <Icon size={20} />
                  </div>

                  <p className="mt-3.5 text-[11px] font-medium text-slate-500 sm:mt-5 sm:text-sm">
                    {item.label}
                  </p>

                  <p className="mt-0.5 text-base font-bold text-slate-900 sm:mt-1.5 sm:text-xl">
                    {item.value}
                  </p>
                </div>
              </Reveal>
            );
          })}
        </div>

        <Reveal delay={120}>
          <div className="mt-6 overflow-hidden rounded-3xl border border-slate-200/90 bg-white shadow-sm sm:mt-8">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 px-5 py-4 sm:px-8 sm:py-6">
              <div>
                <h3 className="text-base font-bold text-slate-900 sm:text-2xl">
                  Registered Company Details
                </h3>

                <p className="mt-0.5 text-xs text-slate-500 sm:mt-1 sm:text-sm">
                  Ministry of Corporate Affairs (MCA), Government of India
                </p>
              </div>

              <span className="rounded-full bg-emerald-50 px-3 py-1 text-[11px] font-semibold text-emerald-700">
                Active • Pvt. Ltd.
              </span>
            </div>

            <div className="divide-y divide-slate-100">
              {details.map((item) => {
                const Icon = item.icon;

                return (
                  <div
                    key={item.label}
                    className="grid grid-cols-1 gap-1.5 px-5 py-3.5 transition-colors duration-200 hover:bg-slate-50/80 sm:grid-cols-[240px_1fr] sm:items-center sm:gap-6 sm:px-8 sm:py-5"
                  >
                    <div className="flex items-center gap-2.5">
                      <Icon size={16} className="shrink-0 text-emerald-600" />
                      <span className="text-xs font-semibold uppercase tracking-wide text-slate-400 sm:text-xs sm:normal-case sm:tracking-normal sm:text-slate-500">
                        {item.label}
                      </span>
                    </div>

                    <div className="flex items-center justify-between gap-2">
                      <p
                        className={`text-sm font-semibold leading-6 text-slate-900 sm:text-base ${
                          item.copyable
                            ? "font-mono text-xs tracking-wide break-all sm:text-sm"
                            : "break-words"
                        }`}
                      >
                        {item.value}
                      </p>

                      {item.copyable && (
                        <button
                          type="button"
                          onClick={() => handleCopyCin(item.value)}
                          className="inline-flex shrink-0 cursor-pointer items-center gap-1 rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1 text-[11px] font-semibold text-slate-600 transition-colors hover:border-emerald-300 hover:bg-emerald-50 hover:text-emerald-700"
                        >
                          {copiedCin ? (
                            <>
                              <Check size={13} className="text-emerald-600" />
                              Copied
                            </>
                          ) : (
                            <>
                              <Copy size={13} />
                              Copy
                            </>
                          )}
                        </button>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
};

export default CompanyDetails;
