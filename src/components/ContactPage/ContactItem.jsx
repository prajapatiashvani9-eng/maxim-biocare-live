import { useState } from "react";
import { Copy, Check } from "lucide-react";

const ContactItem = ({ icon: Icon, title, value, href, copyable = false }) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = (event) => {
    event.preventDefault();
    navigator.clipboard?.writeText(value);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  return (
    <div className="group flex min-w-0 items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.04] p-3 transition-all duration-300 hover:border-emerald-400/35 hover:bg-white/[0.07] sm:items-start sm:gap-3.5 sm:p-4">
      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-emerald-500/15 text-emerald-400 transition-colors duration-300 group-hover:bg-emerald-500 group-hover:text-white sm:h-11 sm:w-11">
        <Icon size={17} />
      </div>

      <div className="min-w-0 flex-1">
        <p className="text-[10px] font-semibold uppercase tracking-wider text-emerald-300/80 sm:text-[11px]">
          {title}
        </p>

        {href ? (
          <a
            href={href}
            className="mt-0.5 block break-words text-[13.5px] font-medium leading-snug text-white transition-colors hover:text-emerald-300 sm:text-[15px]"
          >
            {value}
          </a>
        ) : (
          <p className="mt-0.5 break-words text-xs leading-relaxed text-white/80 sm:text-[15px]">
            {value}
          </p>
        )}
      </div>

      {copyable && (
        <button
          type="button"
          onClick={handleCopy}
          aria-label={`Copy ${title}`}
          title={copied ? "Copied!" : `Copy ${title}`}
          className="flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-lg border border-white/10 bg-white/5 text-white/65 transition-all duration-200 active:scale-90 hover:border-emerald-400/40 hover:bg-emerald-500/20 hover:text-emerald-300"
        >
          {copied ? (
            <Check size={14} className="text-emerald-400" />
          ) : (
            <Copy size={14} />
          )}
        </button>
      )}
    </div>
  );
};

export default ContactItem;
