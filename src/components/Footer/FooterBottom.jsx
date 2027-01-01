const FooterBottom = () => {
  return (
    <div className="mt-6 flex flex-col items-start justify-between gap-1.5 border-t border-white/10 pt-4 text-[11px] text-white/45 sm:mt-8 sm:flex-row sm:items-center sm:pt-5 sm:text-xs">
      <p>
        © {new Date().getFullYear()} Maxim Biocare Pvt. Ltd. All Rights
        Reserved.
      </p>

      <p className="tracking-wider text-emerald-400/75">
        Quality • Innovation • Care
      </p>
    </div>
  );
};

export default FooterBottom;
