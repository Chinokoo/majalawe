import React from "react";

const CTA = () => {
  return (
    <div className="flex md:flex-row flex-col bg-light-gold-color p-5 w-full text-white-color">
      <div className="">
        <h2 className="mt-10 px-8 py-2 font-bold text-white-color sm:text-3xl text-4xl md:text-4xl lg:text-5xl">
          Let's Build Your Dream House Together
        </h2>
        <p className="mb-5 px-8 py-2">
          with over 8 years of experience, Majalawe Builders is commited to
          delivering expectional services. Our coal values of integrity, Quality
          and customer satisfaction drives every project we understake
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
          <a href="https://wa.me/+27787006169">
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
      <div className="flex-auto md:w-3/6 h-lg size-fit">
        <img
          src="/home/cta-image.webp"
          className="shadow-md md:mt-10 md:mr-10 rounded-md object-cover"
          alt="call to action"
        />
      </div>
    </div>
  );
};

export default CTA;
