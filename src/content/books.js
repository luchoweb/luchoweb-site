const BOOKS = [
  {
    id: "git",
    title: "¿Git murió en tiempos de la IA?",
    cover: "/books/git-murio-en-tiempos-de-la-ia.webp",
    href: "https://a.co/d/0hXLmswt",
  },
  {
    id: "flecha",
    title: "No es la flecha, es el indio",
    cover: "/books/no-es-la-flecha-es-el-indio.webp",
    href: "https://a.co/d/047tqKgA",
  },
  {
    id: "rata",
    title: "La carrera de la rata en tiempos de IA",
    cover: "/books/la-carrera-de-la-rata-en-tiempos-de-ia.webp",
    href: "https://a.co/d/0f6MmRDU",
  },
  {
    id: "factura",
    title: "IA que factura",
    cover: "/books/ia-que-factura.webp",
    href: "https://a.co/d/00NcNk6a",
  },
  {
    id: "talento",
    title: "Potencia tu talento con IA",
    cover: "/books/potencia-tu-talento-con-ia.webp",
    href: "https://a.co/d/0eTHMyhb",
  },
  {
    id: "programador",
    title: "Entiende a tu amigo programador",
    cover: "/books/entiende-a-tu-amigo-programador.webp",
    href: "https://a.co/d/08X476mk",
    // Published in both languages: the edition follows the site language.
    en: {
      title: "Understanding your programmer",
      cover: "/books/understanding-your-programmer.webp",
      href: "https://www.amazon.com/-/en/dp/B0HSS5Y3D8/ref=luchoweb",
    },
  },
];

export const getBooks = (lang) => BOOKS.map(({ en, ...book }) => (lang === "en" ? { ...book, ...en } : book));
