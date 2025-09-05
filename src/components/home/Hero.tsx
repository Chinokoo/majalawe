import React from "react";
import { Link } from "react-router-dom";

const Hero = () => {
  return (
    <div className="bg-[url('/home/home-hero.webp')] bg-cover w-full min-h-screen overflow-hidden">
      <div className="flex flex-col justify-center items-center gap-5 bg-gradient-to-tr from-gray-600/70 to-gray-600/30 w-full min-h-screen">
        <h1 className="font-bold text-white-color text-4xl sm:text-6xl md:text-7xl lg:text-8xl text-center">
          Building Your House with Precise Care
        </h1>
        <p className="px-2 md:w-3/4 font-bold text-white-color text-lg sm:text-xl lg:text-2xl text-center">
          Let's turn your dream home into reality with our expert craftmanship
          and attention to details here in Gauteng
        </p>
        <div className="flex gap-5">
          <Link
            to="/services"
            className="bg-white-color px-4 py-2 font-bold text-gold-color text-lg"
          >
            Services
          </Link>
          <Link
            to="/portfolio"
            className="bg-white-color px-4 py-2 font-bold text-gold-color text-lg"
          >
            Portfolio
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Hero;
