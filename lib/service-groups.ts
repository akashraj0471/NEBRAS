// Small on purpose: the header sends this to the browser, so it doesn't import the full service text.
export type ServiceLink = { slug: string; short: string; blurb: string };

export const serviceGroups: { heading: string; items: ServiceLink[] }[] = [
  {
    heading: "Power, water and air",
    items: [
      { slug: "air-conditioning", short: "Air conditioning", blurb: "Cooling, ventilation and filters" },
      { slug: "electrical", short: "Electrical", blurb: "Lights, switches and sockets" },
      { slug: "plumbing", short: "Plumbing", blurb: "Leaks, pipes, drains and bathrooms" },
      { slug: "electromechanical", short: "Pumps and motors", blurb: "Electromechanical equipment and control panels" },
    ],
  },
  {
    heading: "Walls and floors",
    items: [
      { slug: "painting", short: "Painting", blurb: "Interior and exterior painting" },
      { slug: "plastering", short: "Plaster", blurb: "Cracks, levelling and re-plastering" },
      { slug: "tiling", short: "Tiling", blurb: "Floor and wall tiles, and grouting" },
      { slug: "wallpaper", short: "Wallpaper", blurb: "Installation, repair and removal" },
    ],
  },
  {
    heading: "Wood and decoration",
    items: [
      { slug: "carpentry-flooring", short: "Carpentry", blurb: "Doors, cabinets and wood floors" },
      { slug: "engraving-ornamentation", short: "Engraving", blurb: "Decorative panels, patterns and restoration" },
    ],
  },
];
