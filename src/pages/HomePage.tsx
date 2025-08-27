import React from "react";
import Hero from "../components/home/Hero";
import Services from "../components/home/Services";
import Projects from "../components/home/Projects";

const HomePage = () => {
  return (
    <div className="w-full min-h-dvh">
      <Hero />
      <Services />
      <Projects />
    </div>
  );
};

export default HomePage;
