import React from "react";

const ServiceHeader = () => {
  return (
    <div className="flex md:flex-row flex-col bg-[#5B4807] p-10 text-white-color">
      <h1 className="px-8 py-2 font-bold text-white-color sm:text-lg md:text-2xl text-3xl lg:text-3xl uppercase">
        Comprehensive Building solutions tailored for you
      </h1>
      <p className="px-8 py-5 lg:w-7xl sm:text-md/relaxed lg:text-md/relaxed text-sm/relaxed text-justify">
        At Majalawe Builders, we specialize in delivering top-notch residential
        construction services. Our team is dedicated to transforming your vision
        into reality, ensuring quality craftsmanship and attention to detail.
        Whether you're building from the ground up or renovating an existing
        space, we have the expertise to exceed your expectations
      </p>
    </div>
  );
};

export default ServiceHeader;
