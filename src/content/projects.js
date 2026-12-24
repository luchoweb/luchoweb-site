// Names and links are the same in every language. Build times and descriptions
// live in the translation files, under projects.family and projects.items.
const CONTA360_LOGO = "/projects/conta360.webp";

export const CONTA360_FAMILY = [
  { id: "platform", name: "Conta360", link: "conta360.co", logo: CONTA360_LOGO },
  { id: "pos", name: "Conta360 POS", link: "conta360.co/pos", logo: CONTA360_LOGO },
  { id: "renta", name: "Conta360 Renta", link: "conta360.co/renta", logo: CONTA360_LOGO },
];

export const PROJECTS = [
  { id: "tiendecita", name: "Mi Tiendecita", link: "tiendecita.co", logo: "/projects/mi-tiendecita.svg" },
  { id: "adminradio", name: "AdminRadio", link: "adminradio.com", logo: "/projects/adminradio.webp" },
];

// Published timelines used to estimate how long each project usually takes.
// The matching texts are in projects.method.items.<id>.
export const TIMELINE_SOURCES = [
  {
    id: "conta360",
    links: [
      { name: "RaftLabs", href: "https://www.raftlabs.com/blog/how-to-build-app-like-quickbooks" },
      { name: "ScienceSoft", href: "https://www.scnsoft.com/financial-management/accounting-software-development" },
    ],
  },
  {
    id: "tiendecita",
    links: [
      { name: "RaftLabs", href: "https://www.raftlabs.com/blog/how-to-build-app-like-shopify" },
      { name: "Pagepro", href: "https://pagepro.co/blog/multi-tenant-ecommerce-platform-in-three-months/" },
    ],
  },
  {
    id: "adminradio",
    links: [
      { name: "Linear Design", href: "https://lineardesign.com/blog/how-long-does-it-take-to-design-a-landing-page/" },
    ],
  },
];
