import React from "react";

const PlumbingService = () => {
  return (
    <div className="p-6">
      {/* heading */}
      <h1 className="mb-10 font-bold text-black sm:text-lg md:text-2xl text-3xl lg:text-3xl uppercase text-center">
        Plumbing Services
      </h1>

      {/* building service 1 */}
      <div className="flex justify-center items-center">
        <div className="flex md:flex-row flex-col justify-center items-start gap-6 mb-12">
          <img
            src="/services/p1.webp"
            alt="Modern house"
            className="shadow-lg rounded-1g w-full md:w-sm object-cover"
          />
          <div className="">
            <h2 className="mb-2 font-bold text-xl">Plumbing Installations</h2>
            <p className="w-full md:w-md lg:w-lg text-black-color text-md leading-7">
              installing complete piping systems for new builds and renovations,
              ensuring efficient water flow, durable materials, and neat
              workmanship
            </p>
          </div>
        </div>
      </div>

      {/* building 2 */}

      <div className="flex justify-center items-center">
        <div className="flex md:flex-row flex-col-reverse flex-justify-center items-start gap-6 mb-12">
          <div className="">
            <h2 className="mb-2 font-bold text-xl">
              Geyser Installation & Repairs
            </h2>
            <p className="w-full md:w-md lg:w-lg text-black-color text-md leading-7">
              installing and repairing electric and solar geysers with
              precision. We ensure safe setup, optimal performance, and fast
              fault resolution keeping your hot water reliable year-round.
            </p>
          </div>
          <img
            src="/services/p2.webp"
            alt="Modern house"
            className="rounded-1g w-full md:w-sm object-cover"
          />
        </div>
      </div>

      {/* building service 3 */}
      <div className="flex justify-center items-center">
        <div className="flex md:flex-row flex-col justify-center items-start gap-6 mb-12">
          <img
            src="/services/p3.webp"
            alt="Modern house"
            className="rounded-1g w-full md:w-sm object-cover"
          />
          <div className="">
            <h2 className="mb-2 font-bold text-xl">
              Emergency Plumbing Repairs
            </h2>
            <p className="lg:w-lg md:w-md w-full text-black-color text-md leading-7">
              we offer rapid-response plumbing repairs for burst pipes, leaks,
              and blockages. Our team is available when you need us most
              restoring safety, flow, and peace of mind fast
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PlumbingService;
