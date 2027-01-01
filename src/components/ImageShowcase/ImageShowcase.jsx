import ShowcaseContent from "./ShowcaseContent";
import ShowcaseImages from "./ShowcaseImages";
import Reveal from "../common/Reveal";

const ImageShowcase = () => {
  return (
    <section
      className="overflow-hidden bg-white py-14 sm:py-24"
      style={{ contain: "layout paint" }}
    >
      <Reveal once>
        <ShowcaseContent />
      </Reveal>

      <ShowcaseImages />
    </section>
  );
};

export default ImageShowcase;
