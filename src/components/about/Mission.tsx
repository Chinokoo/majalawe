import React from "react";

const Mission = () => {
  return (
    <div className="flex md:flex-row flex-col-reverse justify-between items-center bg-light-gold-color p-8 w-full">
      <div className="px-5 py-2">
        <img
          src="/about/mission.webp"
          alt="mission"
          className="rounded-lg object-cover"
        />
      </div>
      <div>
        <h2 className="m-5 md:my-10 px-8 py-2 font-bold text-white-color sm:text-lg md:text-2xl text-3xl lg:text-3xl text-center uppercase">
          Our Mission
        </h2>
        <p className="px-2 w-full md:w-[573px] text-white-color sm:text-md/relaxed text-sm/relaxed lg:text-lg/relaxed">
          To build and renovate homes with quality, integrity, and precise care
          creating lasting spaces that reflect our client&apos;s vision and
          enhance everyday living.
        </p>
      </div>
    </div>
  );
};

export default Mission;
