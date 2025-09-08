import React from "react";
import PortfolioHeader from "../components/portfolio/PortfolioHeader";
import BuildingImages from "../components/portfolio/BuildingImages";
import CTA from "../components/CTA";

const PortfolioPage = () => {
  return (
    <div>
      <PortfolioHeader />
      <BuildingImages />
      <CTA />
    </div>
  );
};

export default PortfolioPage;
