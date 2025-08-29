import { testimonials } from "../../lib/constants";

const Testimonials = () => {
  return (
    <div className="w-full h-dvh">
      <h2 className="bg-gold-color my-5 md:my-10 px-8 py-2 font-bold text-white-color text-3xl sm:text-4xl md:text-5xl lg:text-6xl text-center">
        What People are Saying about Us
      </h2>
      {/* testimonials */}
      <div>
        {testimonials.map((testimonial) => (
          <div key={testimonial.name} className="flex flex-col">
            <div className="flex justify-center items-center gap-5">
              <img
                src={testimonial.image}
                alt={testimonial.name}
                className="rounded-full w-20 h-21 object-center"
              />
              <div>
                <h2 className="font-bold text-gold-color text-lg md:text-2xl">
                  {testimonial.name}
                </h2>
                <h2 className="text-black-color text-lg">{testimonial.work}</h2>
              </div>
            </div>
            <p className="text-sm text-center">{testimonial.description}</p>
            <div className="flex gap-2">
              <img src="/home/Star.webp" alt="star" className="size-5" />
              <img src="/home/Star.webp" alt="star" className="size-5" />
              <img src="/home/Star.webp" alt="star" className="size-5" />
              <img src="/home/Star.webp" alt="star" className="size-5" />
              <img src="/home/Star.webp" alt="star" className="size-5" />
            </div>
          </div>
        ))}
      </div>
      <div className="hidden md:flex lg:flex-row md:flex-col justify-center items-center gap-5 space-y-10 m-20">
        {testimonials.map((testimonial) => (
          <div key={testimonial.name} className="flex">
            {/* card */}
            <div className="flex flex-col justify-center items-center gap-5 space-y-5 bg-white-color shadow-2xl p-5 pr-15 rounded-tr-2xl rounded-bl-2xl w-sm">
              <h2 className="font-bold text-gold-color text-lg md:text-2xl">
                {testimonial.name}
              </h2>
              <h2 className="text-black-color text-lg">{testimonial.work}</h2>
              <div className="flex gap-2">
                <img
                  src="/home/Star.webp"
                  alt="star"
                  className="size-3 md:size-5"
                />
                <img src="/home/Star.webp" alt="star" className="size-5" />
                <img src="/home/Star.webp" alt="star" className="size-5" />
                <img src="/home/Star.webp" alt="star" className="size-5" />
                <img src="/home/Star.webp" alt="star" className="size-5" />
              </div>
              <p className="text-lg text-center">{testimonial.description}</p>
            </div>
            <div className="top-10 right-12 relative h-min">
              {/* image */}
              <img
                src={testimonial.image}
                alt={testimonial.name}
                className="shadow-md rounded-md"
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Testimonials;
