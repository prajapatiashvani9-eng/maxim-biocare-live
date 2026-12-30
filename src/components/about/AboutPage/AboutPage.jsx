import { useLocation } from "react-router-dom";

import AboutTabs from "./AboutTabs";
import AboutUs from "./AboutUs/AboutUs";
import AboutMe from "./AboutMe/AboutMe";

const AboutPage = () => {
  const location = useLocation();
  const isAboutMe = location.pathname === "/about-me";

  return (
    <>
      <AboutTabs />

      <div key={location.pathname} className="animate-pageEnter">
        {isAboutMe ? <AboutMe /> : <AboutUs />}
      </div>
    </>
  );
};

export default AboutPage;
