const Map = () => {
  return (
    <div className="flex md:flex-row flex-col justify-between bg-black-color w-full">
      {/* map details */}
      <div className="p-4 md:p-8 text-white-color">
        <h1 className="m-5 md:my-10 px-8 py-2 font-bold text-white-color sm:text-lg md:text-2xl text-3xl lg:text-3xl text-center uppercase">
          About Us
        </h1>
        <p className="px-2 w-full md:w-[573px] text-white-color sm:text-md/relaxed text-sm/relaxed lg:text-lg/relaxed">
          Majalawe Builders is a trusted name in residential construction and
          renovation, proudly serving Johannesburg and surrounding areas for
          over 8 years. With a strong foundation in craftsmanship and client
          satisfaction, we specialize in building and transforming homes that
          reflect quality, functionality, and timeless design. Whether you're
          dreaming of a brand-new build or revitalizing your existing space, our
          experienced team brings precision, passion, and professionalism to
          every project. At Majalawe Builders, we don&apos;t just construct
          houses we create homes where memories are made.
        </p>
      </div>
      {/* map image */}
      <div className="px-5 py-20 md:w-2xl">
        <img
          src="/about/map.webp"
          className="rounded-md object-cover"
          alt="map"
        />
      </div>
    </div>
  );
};

export default Map;
