const BlogImage = () => {
  return (
    <div className="group relative">
      <div className="overflow-hidden rounded-[2rem] border border-white/10">
        <img
          src="https://images.pexels.com/photos/3683074/pexels-photo-3683074.jpeg"
          alt="Healthcare awareness"
          loading="lazy"
          className="h-[350px] w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105 md:h-[500px]"
        />
      </div>

      <div className="animate-floatSlow absolute -bottom-7 left-4 rounded-3xl bg-white p-6 text-slate-900 shadow-2xl md:-left-5">
        <p className="text-xs font-semibold uppercase tracking-widest text-emerald-600">
          Featured Insight
        </p>

        <p className="mt-2 font-semibold text-slate-900">
          Making Healthcare Easier to Understand
        </p>
      </div>
    </div>
  );
};

export default BlogImage;
