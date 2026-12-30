import { GradientText } from "../common/AnimatedText";

const TherapeuticHeader = () => {
  return (
    <div className="mb-10 max-w-2xl sm:mb-14">
      <p className="section-label">OUR EXPERTISE</p>

      <h2 className="section-title">
        Therapeutic areas focused on{" "}
        <GradientText>real healthcare needs.</GradientText>
      </h2>

      <p className="body-text">
        Our portfolio is designed around important areas of healthcare, with an
        emphasis on quality, accessibility and patient needs.
      </p>
    </div>
  );
};

export default TherapeuticHeader;
