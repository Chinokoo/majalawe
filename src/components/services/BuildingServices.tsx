import React from "react";

const BuildingServices = () => {
  return (
    <div className="p-6">
      {/* heading */}
      <h1 className="mb-10 font-bold text-black sm:text-lg md:text-2xl text-3xl lg:text-3xl uppercase text-center">
        Building Services
      </h1>

      {/* building service 1 */}
      <div className="flex justify-center items-center">
        <div className="flex md:flex-row flex-col justify-center items-start gap-6 mb-12">
          <img
            src="/services/building1.webp"
            alt="Modern house"
            className="shadow-lg rounded-1g w-full md:w-sm object-cover"
          />
          <div className="">
            <h2 className="mb-2 font-bold text-xl">Additional Services</h2>
            <p className="w-full md:w-md lg:w-lg text-black-color text-md leading-7">
              From start to finish, we're here to support your building journey.
              We prepare your site, manage your project with care, clean up when
              the work is done, and offer reliable maintenance to keep your home
              in great shape.
            </p>
          </div>
        </div>
      </div>

      {/* building 2 */}

      <div className="flex justify-center items-center">
        <div className="flex md:flex-row flex-col-reverse flex-justify-center items-start gap-6 mb-12">
          <div className="">
            <h2 className="mb-2 font-bold text-xl">Renovations & Upgrade</h2>
            <p className="w-full md:w-md lg:w-lg text-black-color text-md leading-7">
              We help you upgrade your home with smart, stylish renovations.
              Whether it&apos;s adding space, modernizing your kitchen or
              bathroom, fixing your roof, or installing new windows and doors we
              make sure every change fits your lifestyle and adds lasting value.
            </p>
          </div>
          <img
            src="/services/building2.webp"
            alt="Modern house"
            className="rounded-1g w-full md:w-sm object-cover"
          />
        </div>
      </div>

      {/* building service 3 */}
      <div className="flex justify-center items-center">
        <div className="flex md:flex-row flex-col justify-center items-start gap-6 mb-12">
          <img
            src="/services/building3.webp"
            alt="Modern house"
            className="rounded-1g w-full md:w-sm object-cover"
          />
          <div className="">
            <h2 className="mb-2 font-bold text-xl">Additional Services</h2>
            <p className="lg:w-lg md:w-md w-full text-black-color text-md leading-7">
              From start to finish, we're here to support your building journey.
              We prepare your site, manage your project with care, clean up when
              the work is done, and offer reliable maintenance to keep your home
              in great shape.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BuildingServices;
