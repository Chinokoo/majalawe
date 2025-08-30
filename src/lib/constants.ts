interface Service {
  id: number;
  title: string;
  image: string;
  description: string;
}

const servicesHome: Service[] = [
  {
    id: 1,
    title: "Construction",
    image: "/home/home.png",
    description:
      "From design to complete construction of new houses and seamless extensions, we have got you covered.",
  },
  {
    id: 2,
    title: "Electrical",
    image: "/home/electrical.png",
    description:
      " Safe, compliant electrical work including full-house wiring, lighting systems, power outlets, and appliance connections.",
  },
  {
    id: 3,
    title: "Plumbing",
    image: "/home/plumbing.png",
    description:
      "We handle everything from leak detection and pipe repairs to bathroom renovations and water-saving upgrades.",
  },
];

interface Testimonial {
  id: number;
  name: string;
  image: string;
  work: string;
  description: string;
}

const testimonials: Testimonial[] = [
  {
    id: 1,
    name: "Andries James",
    image: "/home/person-1.webp",
    work: "Enterpreneur",
    description:
      "Working with Majalawe Builders was a seamless experience from start to finish.",
  },
  {
    id: 2,
    name: "Janet Mendez",
    image: "/home/person-2.webp",
    work: "Director at MBiz",
    description:
      "Their team demonstrated exceptional craftsmanship, attention to detail.",
    // , and a genuine commitment to delivering quality
  },
];
export { servicesHome, testimonials };
