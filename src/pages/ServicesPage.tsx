import React from "react";
import CTA from "../components/CTA";
import ServiceHeader from "../components/services/ServiceHeader";
import BuildingServices from "../components/services/BuildingServices";
import ElectricalService from "../components/services/ElectricalService";
import PlumbingService from "../components/services/PlumbingService";

const ServicesPage = () => {
  return (
    <div>
      <ServiceHeader />
      <BuildingServices />
      <ElectricalService />
      <PlumbingService />
      <CTA />
    </div>
  );
};

export default ServicesPage;
