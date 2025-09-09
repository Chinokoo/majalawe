import React from "react";

const BuildingImages = () => {
  return (
    <div className="mt-5">
      <h1 className="mb-10 font-bold text-black py-5 sm:text-lg md:text-2xl text-3xl lg:text-3xl uppercase text-center">
        Construction
      </h1>
      {/* four houses */}
      <div className="grid grid-cols-1 md:grid-cols-2 px-2 gap-2">
        <img src="/portifolio/concrete1.webp" alt="house 1" className="w-2xl" />
        <img src="/portifolio/houseport.webp" alt="house 1" className="w-2xl" />
        <img
          src="/portifolio/houseport2.webp"
          alt="house 2"
          className="w-2xl"
        />
        <img
          src="/home/home-project-1.webp"
          alt="house 2"
          className="rounded-md h-2xl"
        />
      </div>
      <img src="/portifolio/house3.webp" alt="house 2" className="py-5 px-2" />
    </div>
  );
};

export default BuildingImages;
