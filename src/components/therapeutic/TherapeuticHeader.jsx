import { GradientText } from "../common/AnimatedText";
import { ScrollLine } from "../common/ScrollEffects";

const TherapeuticHeader = () => {
  return (
    <div className="mb-9 max-w-2xl sm:mb-14">
      <p className="section-label">OUR EXPERTISE</p>

      <h2 className="section-title">
        Therapeutic areas focused on{" "}
        <GradientText>real healthcare needs.</GradientText>
      </h2>

      <ScrollLine className="mt-4" />

      <p className="body-text">
        Our portfolio is designed around important areas of healthcare, with an
        emphasis on quality, accessibility and patient needs.
      </p>
    </div>
  );
};

export default TherapeuticHeader;
