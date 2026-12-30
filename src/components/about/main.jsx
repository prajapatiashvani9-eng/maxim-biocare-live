import AboutImage from "./AboutImage";
import AboutContent from "./AboutContent";
import Reveal from "../common/Reveal";

const About = () => {
  return (
    <section
      id="about"
      className="scroll-mt-20 overflow-hidden bg-white py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="grid items-center gap-16 lg:grid-cols-2 lg:gap-16">
          {/* Left Side: Image */}
          <Reveal direction="right">
            <AboutImage />
          </Reveal>

          {/* Right Side: Content */}
          <Reveal direction="left" delay={140}>
            <AboutContent />
          </Reveal>
        </div>
      </div>
    </section>
  );
};

export default About;
