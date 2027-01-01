import { GradientText } from "../common/AnimatedText";
import { ScrollLine } from "../common/ScrollEffects";

const ShowcaseContent = () => {
  return (
    <div className="mx-auto mb-8 max-w-7xl px-4 sm:mb-12 sm:px-8 lg:px-10">
      <p className="section-label">MAXIM BIOCARE</p>

      <h2 className="section-title">
        Healthcare built around <GradientText>people.</GradientText>
      </h2>

      <ScrollLine className="mt-4" />

      <p className="body-text max-w-2xl">
        Discover our commitment to pharmaceutical research, scientific
        innovation and better healthcare solutions.
      </p>
    </div>
  );
};

export default ShowcaseContent;
