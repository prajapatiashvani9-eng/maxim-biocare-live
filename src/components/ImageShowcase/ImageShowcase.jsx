import ShowcaseContent from "./ShowcaseContent";
import ShowcaseImages from "./ShowcaseImages";
import Reveal from "../common/Reveal";

const ImageShowcase = () => {
  return (
    <section className="overflow-hidden bg-white py-24">
      <Reveal>
        <ShowcaseContent />
      </Reveal>

      <Reveal delay={120}>
        <ShowcaseImages />
      </Reveal>
    </section>
  );
};

export default ImageShowcase;
