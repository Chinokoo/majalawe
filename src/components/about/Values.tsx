import React from "react";
import { values } from "../../lib/constants";

const Values = () => {
  return (
    <div className="flex flex-col justify-center items-center p-5 md:p-10 lg:p-20 w-full">
      <h2 className="bg-gold-color mb-5 px-8 py-2 w-min font-bold text-white-color text-4xl sm:text-5xl md:text-6xl lg:text-7xl text-center uppercase">
        Values
      </h2>
      <div className="flex md:flex-row flex-col flex-wrap justify-center items-center gap-5 space-y-5 w-full">
        {values.map((value) => (
          <div
            className="flex flex-row md:flex-col gap-5 shadow-md px-2 md:px-4 py-4 md:py-8 border-2 rounded-sm max-w-sm"
            key={value.id}
          >
            <img
              src={value.image}
              alt={value.title}
              className="border-2 rounded-full size-20 object-scale-down"
            />

            <div>
              <h2 className="font-bold text-lg md:text-2xl text-left md:text-left lg:text3xl">
                {value.title}
              </h2>
              <p className="text-sm/loose lg:text-lg/loose text-left md:text-left">
                {value.description}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Values;
