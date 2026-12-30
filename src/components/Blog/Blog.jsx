import BlogContent from "./BlogContent";
import BlogImage from "./BlogImage";
import Reveal from "../common/Reveal";

const Blog = () => {
  return (
    <section
      id="blog"
      className="scroll-mt-20 overflow-hidden bg-slate-950 py-24 text-white lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="grid items-center gap-16 lg:grid-cols-2">
          {/* Blog Content */}
          <Reveal direction="right">
            <BlogContent />
          </Reveal>

          {/* Blog Image */}
          <Reveal direction="left" delay={140}>
            <BlogImage />
          </Reveal>
        </div>
      </div>
    </section>
  );
};

export default Blog;
