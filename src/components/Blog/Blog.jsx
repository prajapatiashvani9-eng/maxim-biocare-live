import BlogContent from "./BlogContent";
import BlogImage from "./BlogImage";
import Reveal from "../common/Reveal";

const Blog = () => {
  return (
    <section
      id="blog"
      className="scroll-mt-16 overflow-hidden bg-slate-950 py-16 text-white sm:scroll-mt-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-8 lg:px-10">
        <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
          <Reveal direction="right">
            <BlogContent />
          </Reveal>

          <Reveal direction="left" delay={140}>
            <BlogImage />
          </Reveal>
        </div>
      </div>
    </section>
  );
};

export default Blog;
