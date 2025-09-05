import React from "react";
import { servicesHome } from "../../lib/constants";
import { Link } from "react-router-dom";

const Services = () => {
  return (
    <div className="flex flex-col justify-center items-center my-5 w-full h-min">
      {/* title */}
      <h2 className="bg-gold-color mb-5 px-8 py-2 font-bold text-white-color text-4xl sm:text-5xl md:text-6xl lg:text-7xl text-center uppercase">
        Services
      </h2>
      <div className="gap-5 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 mb-5">
        {servicesHome.map((service) => (
          <div
            key={service.id}
            className="gap-5 bg-black-color shadow-lg my-3 pb-10 rounded-tr-2xl rounded-bl-2xl w-xs text-white-color"
          >
            {/* image, title, description */}
            <div className="flex flex-col items-center mb-5">
              <div className="bg-white-color m-5 p-5 rounded-full w-max">
                <img
                  src={service.image}
                  alt={service.title}
                  className="size-10"
                />
              </div>
              <h1 className="mb-5 font-bold text-3xl text-center">
                {service.title}
              </h1>
              <p className="mb-5 px-5 font-normal text-xs md:text-sm text-center">
                {service.description}
              </p>
            </div>
            {/* button */}
            <Link
              to="/services"
              className="items-start bg-white-color mx-5 my-10 px-4 py-2 font-bold text-black-color text-lg"
            >
              More
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Services;
