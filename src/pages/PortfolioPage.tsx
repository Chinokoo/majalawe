import React from "react";
import PortfolioHeader from "../components/portfolio/PortfolioHeader";
import BuildingImages from "../components/portfolio/BuildingImages";
import CTA from "../components/CTA";
import PlumbingAndReno from "../components/portfolio/PlumbingAndReno";

const PortfolioPage = () => {
  return (
    <div>
      <PortfolioHeader />
      <BuildingImages />
      <PlumbingAndReno />
      <CTA />
    </div>
  );
};

export default PortfolioPage;
