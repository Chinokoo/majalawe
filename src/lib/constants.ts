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

interface Value {
  id: number;
  title: string;
  description: string;
  image: string;
}

const values: Value[] = [
  {
    id: 1,
    title: "Trasparency",
    description:
      "No hidden Costs, No vague answers Just Clear honest updates start to finish.",
    image: "/about/transparency.png",
  },
  {
    id: 2,
    title: "Precision",
    description:
      "From Foundation to Roofing, Every Step is Excecuted with Care and Accuracy.",
    image: "/about/precision.png",
  },
  {
    id: 3,
    title: "Eco-friendly",
    description:
      "No wasteful methods. Just sustainable building that protects our environment brick by brick.",
    image: "/about/eco_friendly.png",
  },
  {
    id: 4,
    title: "On Time, Every Time",
    description:
      "When we commit to a timeline, we make sure we stick to it, no matter what.",
    image: "/about/time.png",
  },
  {
    id: 5,
    title: "Smart Building",
    description:
      "No cut corners. No overpriced plans. Just high-quality work that fits your budget.",
    image: "/about/smart-house.png",
  },
];

export { servicesHome, testimonials, values };
