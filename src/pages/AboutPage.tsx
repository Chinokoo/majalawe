import React from "react";
import Map from "../components/about/Map";
import CTA from "../components/CTA";
import Mission from "../components/about/Mission";
import Values from "../components/about/Values";

const AboutPage = () => {
  return (
    <div>
      <Map />
      <Mission />
      <Values />
      <CTA />
    </div>
  );
};

export default AboutPage;
