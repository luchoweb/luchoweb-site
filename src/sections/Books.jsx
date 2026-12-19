import { ArrowUpRight } from "lucide-react";
import { useTranslation } from "react-i18next";
import SectionHeading from "../components/SectionHeading";

export const AMAZON_AUTHOR_URL = "https://www.amazon.com/stores/author/B0DFHNHDLQ/allbooks";

// Order matches books.items in the translation files.
const BOOKS = [
  { cover: "/books/git-murio-en-tiempos-de-la-ia.webp", href: "https://a.co/d/0hXLmswt", lang: "ES", glow: "bg-orange-500/25", isNew: true },
  { cover: "/books/no-es-la-flecha-es-el-indio.webp", href: "https://a.co/d/047tqKgA", lang: "ES", glow: "bg-cyan-400/25", isNew: true },
  { cover: "/books/la-carrera-de-la-rata-en-tiempos-de-ia.webp", href: "https://a.co/d/0f6MmRDU", lang: "ES", glow: "bg-amber-400/25", isNew: true },
  { cover: "/books/ia-que-factura.webp", href: "https://a.co/d/00NcNk6a", lang: "ES", glow: "bg-violet-500/25" },
  { cover: "/books/potencia-tu-talento-con-ia.webp", href: "https://a.co/d/0eTHMyhb", lang: "ES", glow: "bg-amber-500/20" },
  {
    // Edition shown follows the site language.
    cover: { en: "/books/understanding-your-programmer.webp", es: "/books/entiende-a-tu-amigo-programador.webp" },
    href: { en: "https://www.amazon.com/-/en/dp/B0HSS5Y3D8/ref=luchoweb", es: "https://a.co/d/08X476mk" },
    lang: { en: "EN", es: "ES" },
    glow: "bg-orange-400/25",
  },
];

export default function Books() {
  const { t, i18n } = useTranslation();
  const uiLang = i18n.resolvedLanguage?.startsWith("en") ? "en" : "es";
  const items = t("books.items", { returnObjects: true });

  return (
    <section id="books" aria-labelledby="books-title" className="scroll-mt-20 py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            id="books-title"
            eyebrow={t("books.eyebrow")}
            title={t("books.title")}
            subtitle={t("books.subtitle")}
          />
          <a
            href={AMAZON_AUTHOR_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="mb-12 hidden shrink-0 items-center gap-2 rounded-xl border border-white/15 px-5 py-3 text-sm font-semibold text-slate-100 transition hover:bg-white/10 lg:inline-flex"
          >
            {t("books.cta")}
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            <span className="sr-only"> {t("contact.newTab")}</span>
          </a>
        </div>

        <ul className="grid grid-cols-2 gap-x-4 gap-y-10 sm:gap-x-6 lg:grid-cols-3 lg:gap-x-8 lg:gap-y-14">
          {items.map((item, i) => {
            const book = BOOKS[i];
            const pick = (v) => (typeof v === "string" ? v : v[uiLang]);
            const href = pick(book.href);
            return (
              <li key={item.title}>
                <a
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex h-full flex-col"
                >
                  <div className="relative rounded-2xl border border-white/10 bg-gradient-to-b from-slate-900/80 to-slate-950/60 px-6 pb-6 pt-8 transition group-hover:border-white/20 sm:px-10 sm:pt-10">
                    <div
                      className={`pointer-events-none absolute inset-x-8 top-10 bottom-6 rounded-full blur-3xl transition-opacity duration-500 opacity-60 group-hover:opacity-100 ${book.glow}`}
                      aria-hidden="true"
                    />
                    <span className="absolute left-3 top-3 z-10 rounded-md border border-white/15 bg-slate-950/60 px-1.5 py-0.5 text-[10px] font-semibold tracking-wider text-slate-300">
                      <span className="sr-only">{t("books.language")}: </span>
                      {pick(book.lang)}
                    </span>
                    {book.isNew && (
                      <span className="absolute right-3 top-3 z-10 rounded-full bg-cyan-300 px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-wider text-slate-950">
                        {t("books.new")}
                      </span>
                    )}
                    <div className="relative mx-auto max-w-[220px] transition duration-300 group-hover:-translate-y-1.5 motion-reduce:group-hover:translate-y-0">
                      <img
                        src={pick(book.cover)}
                        alt=""
                        width="600"
                        height="960"
                        loading="lazy"
                        decoding="async"
                        className="aspect-[5/8] w-full rounded-r-md rounded-l-sm object-cover shadow-2xl shadow-black/60 ring-1 ring-white/10"
                      />
                      {/* spine highlight */}
                      <span
                        className="pointer-events-none absolute inset-y-0 left-0 w-3 rounded-l-sm bg-gradient-to-r from-black/40 via-white/10 to-transparent"
                        aria-hidden="true"
                      />
                    </div>
                  </div>

                  <div className="flex flex-1 flex-col px-1 pt-5">
                    <p className="truncate text-[11px] font-medium uppercase tracking-[0.14em] text-cyan-300 sm:text-xs">
                      {item.tag}
                    </p>
                    <h3 className="mt-2 text-base font-semibold leading-snug text-white sm:text-lg">{item.title}</h3>
                    <p className="mt-2 hidden text-sm leading-relaxed text-slate-400 sm:block">{item.desc}</p>
                    <span className="mt-auto inline-flex items-center gap-1.5 pt-4 text-sm font-medium text-slate-300 transition group-hover:text-white">
                      {t("books.byline")}
                      <ArrowUpRight
                        className="h-4 w-4 text-slate-400 transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-cyan-300"
                        aria-hidden="true"
                      />
                    </span>
                  </div>
                  <span className="sr-only"> {t("contact.newTab")}</span>
                </a>
              </li>
            );
          })}
        </ul>

        <a
          href={AMAZON_AUTHOR_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-12 inline-flex items-center gap-2 rounded-xl border border-white/15 px-5 py-3 text-sm font-semibold text-slate-100 transition hover:bg-white/10 lg:hidden"
        >
          {t("books.cta")}
          <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          <span className="sr-only"> {t("contact.newTab")}</span>
        </a>
      </div>
    </section>
  );
}
