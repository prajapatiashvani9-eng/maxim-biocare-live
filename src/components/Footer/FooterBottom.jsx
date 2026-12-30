const FooterBottom = () => {
  return (
    <div className="mt-14 flex flex-col justify-between gap-4 border-t border-white/10 pt-7 text-sm text-white/45 md:flex-row">
      <p>© {new Date().getFullYear()} Maxim Biocare Private Limited. All Rights Reserved.</p>

      <p className="tracking-wider text-emerald-400/75">
        Quality • Innovation • Care
      </p>
    </div>
  );
};

export default FooterBottom;
