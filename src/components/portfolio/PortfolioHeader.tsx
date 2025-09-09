import React from "react";

const PortfolioHeader = () => {
  return (
    <div className="bg-black-color text-white-color pt-10 flex flex-col justify-center items-center">
      <h2 className="px-8  font-bold text-white-color pb-5  sm:text-3xl md:text-4xl text-2xl lg:text-5xl text-center uppercase">
        Our Exceptional work
      </h2>
      <p className="px-8 pb-5 lg:w-3xl sm:text-md/relaxed lg:text-md/relaxed text-sm/relaxed text-center">
        Explore our diverse range of our completed projects, transforming your
        dream home into a stunning reality with our expert craftmanship and
        expert design
      </p>
      {/* contact */}
      <div className="flex items-center gap-5 mb-5 px-8 pr-2">
        <a href="mailto:georgechinoko@gmail.com">
          <img
            src="/navbar/email.webp"
            alt="email"
            className="size-7 md:size-8 lg:size-9 hover:scale-110"
          />
        </a>
        <a href="https://wa.me//+27787006169">
          <img
            src="/navbar/whatsapp.webp"
            alt="email"
            className="size-7 md:size-8 lg:size-9 hover:scale-110"
          />
        </a>
        <a href="tel:+27787006169">
          <img
            src="/navbar/phone.webp"
            alt="email"
            className="size-7 md:size-8 lg:size-9 hover:scale-110"
          />
        </a>
      </div>
    </div>
  );
};

export default PortfolioHeader;
