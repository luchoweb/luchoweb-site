import { ArrowUpRight } from "lucide-react";
import { useTranslation } from "react-i18next";
import { AMAZON_AUTHOR_URL } from "../config/site";
import { getBooks } from "../content/books";
import ButtonLink from "./ButtonLink";

export default function BookShelf() {
  const { t, i18n } = useTranslation();
  const books = getBooks(i18n.resolvedLanguage);

  return (
    <div id="books" className="mt-20 scroll-mt-24">
      <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
        <div className="max-w-xl">
          <h3 className="display text-2xl text-white sm:text-3xl">{t("books.title")}</h3>
          <p className="mt-3 leading-relaxed text-slate-300">{t("books.subtitle")}</p>
        </div>
        <ButtonLink href={AMAZON_AUTHOR_URL} variant="secondary" newTabLabel={t("newTab")} className="shrink-0">
          {t("books.cta")}
          <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
        </ButtonLink>
      </div>

      <ul className="mt-10 grid grid-cols-2 gap-x-5 gap-y-8 sm:grid-cols-3 lg:grid-cols-6">
        {books.map((book) => (
          <li key={book.id}>
            <a href={book.href} target="_blank" rel="noopener noreferrer" className="group block rounded-sm">
              <img
                src={book.cover}
                alt=""
                width="600"
                height="960"
                loading="lazy"
                decoding="async"
                className="aspect-[5/8] w-full rounded-sm object-cover"
              />
              <span className="mt-3 block text-sm font-medium leading-snug text-slate-200 underline-offset-4 group-hover:text-white group-hover:underline">
                {book.title}
              </span>
              <span className="sr-only"> {t("newTab")}</span>
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
