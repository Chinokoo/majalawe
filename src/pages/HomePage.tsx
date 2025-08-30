import React from "react";
import Hero from "../components/home/Hero";
import Services from "../components/home/Services";
import Projects from "../components/home/Projects";
import Testimonials from "../components/home/Testimonials";
import CTA from "../components/CTA";

const HomePage = () => {
  return (
    <div className="w-full min-h-dvh">
      <Hero />
      <Services />
      <Projects />
      <Testimonials />
      <CTA />
    </div>
  );
};

export default HomePage;
