import React from "react";
import { Link } from "react-router-dom";

const Projects = () => {
  return (
    <div className="flex flex-col justify-center items-center bg-black-color mb-5 py-5 w-full h-min">
      <h2 className="bg-gold-color my-5 md:my-10 px-8 py-2 w-min font-bold text-white-color text-4xl sm:text-5xl md:text-6xl lg:text-7xl text-center uppercase">
        Projects
      </h2>
      {/* images */}
      <div className="flex md:flex-row flex-col justify-center items-center">
        {/* first image */}
        <Link to="/portifolio">
          <img
            src="/home/home-project-1.webp"
            alt="project 1"
            className="w-xl"
          />
        </Link>
        {/* second and third image */}
        <div className="flex flex-col gap-1.5">
          <Link to="/portifolio">
            <img
              src="/home/home-project-2.webp"
              className="w-sm"
              alt="Project 2"
            />
          </Link>
          <Link to="/portifolio">
            <img
              src="/home/home-project-3.webp"
              className="w-sm"
              alt="Project 3"
            />
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Projects;
