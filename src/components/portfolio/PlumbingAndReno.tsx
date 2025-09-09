import React from "react";

const PlumbingAndReno = () => {
  return (
    <div className="bg-black-color">
      <h1 className="mb-10 font-bold text-white-color py-5 sm:text-lg md:text-2xl text-3xl lg:text-3xl uppercase text-center">
        Plumbing and Renovations
      </h1>
      <div className="flex flex-col px-2 gap-10 py-3 md:py-5 md:flex-row  justify-center flex-wrap ">
        <img
          src="/portifolio/sink1.webp"
          alt="sink1"
          className="w-full lg:w-sm md:w-xs"
        />
        <img
          src="/portifolio/sink2.webp"
          alt="sink1"
          className="lg:w-sm w-full md:w-xs"
        />
        <img
          src="/portifolio/sink3.webp"
          alt="sink1"
          className="w-full lg:w-sm md:w-xs"
        />
      </div>
      <div className="flex flex-col  px-2 gap-10 py-3 md:py-5 md:flex-row  justify-center ">
        <img
          src="/portifolio/window1.webp"
          alt="renovation"
          className="md:w-1/2 w-full"
        />
        <img
          src="/portifolio/Home-renovations.webp"
          alt="renovation"
          className="md:w-1/2 w-full"
        />
      </div>
    </div>
  );
};

export default PlumbingAndReno;
