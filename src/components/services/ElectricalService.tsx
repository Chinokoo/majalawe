import React from "react";

const ElectricalService = () => {
  return (
    <div className="p-6 bg-gold-color text-white-color">
      {/* heading */}
      <h1 className="mb-10 font-bold text-white-color sm:text-lg md:text-2xl text-3xl lg:text-3xl uppercase text-center">
        Electrical Services
      </h1>

      {/* electric service 1 */}
      <div className="flex justify-center items-center">
        <div className="flex md:flex-row flex-col justify-center items-start gap-6 mb-12">
          <img
            src="/services/electric1.webp"
            alt="Modern house"
            className="shadow-lg rounded-1g w-full md:w-sm object-cover"
          />
          <div className="">
            <h2 className="mb-2 font-bold text-xl">Electrical Wiring </h2>
            <p className="w-full md:w-md lg:w-lg leading-7 text-md">
              Full-house and commercial wiring installations that meet national
              safety standards. Whether you're building from the ground up or
              upgrading an existing system, we design and install wiring layouts
              that support modern appliances, smart technologies, and future
              energy needs.
            </p>
          </div>
        </div>
      </div>

      {/* electric service 2 */}

      <div className="flex justify-center items-center">
        <div className="flex md:flex-row flex-col-reverse flex-justify-center items-start gap-6 mb-12">
          <div className="">
            <h2 className="mb-2 font-bold text-xl">
              Electrical Fault Finding & Repairs
            </h2>
            <p className="w-full md:w-md lg:w-lg leading-7 text-md">
              Quick diagnostics and reliable fixes for tripping circuits, power
              outages, and faulty connections. We offer fast, accurate
              diagnostics and reliable repairs for tripping circuits, power
              outages, flickering lights, and faulty connections.
            </p>
          </div>
          <img
            src="/services/electric2.webp"
            alt="Modern house"
            className="rounded-1g w-full md:w-sm object-cover"
          />
        </div>
      </div>

      {/* electric service 3 */}
      <div className="flex justify-center items-center">
        <div className="flex md:flex-row flex-col justify-center items-start gap-6 mb-12">
          <img
            src="/services/electric3.webp"
            alt="Modern house"
            className="rounded-1g w-full md:w-sm object-cover"
          />
          <div className="">
            <h2 className="mb-2 font-bold text-xl">
              Solar Panel Intergrations & backup power solutions
            </h2>
            <p className="lg:w-lg md:w-md w-full   text-md leading-7">
              setting up solar panels and installation of inverters, generators,
              and battery systems to ensure your home or business stays powered
              during load shedding or unexpected outages. Our solutions are
              tailored to your energy needs, offering reliable backup and peace
              of mind when the grid goes down.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ElectricalService;
