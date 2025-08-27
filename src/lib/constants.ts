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
  //   {
  //     id: 4,
  //     title: "Renovations",
  //     image: "/home/architect.png",
  //     description:
  //       "We handle everything from foundation repairs and structural renovations to interior and exterior upgrades.",
  //   },
];

export { servicesHome };
