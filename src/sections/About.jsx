import { useTranslation } from "react-i18next";
import BookShelf from "../components/BookShelf";
import SectionHeading from "../components/SectionHeading";
import { YEARS_OF_EXPERIENCE } from "../config/site";

export default function About() {
  const { t } = useTranslation();
  const certs = t("about.certs", { returnObjects: true });

  return (
    <section id="about" aria-labelledby="about-title" className="scroll-mt-16 bg-slate-900 py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-x-12 gap-y-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <SectionHeading
              id="about-title"
              title={t("about.title")}
              subtitle={t("about.body", { years: YEARS_OF_EXPERIENCE })}
            />
          </div>
          <div className="lg:col-span-5 lg:pt-3">
            <h3 className="font-bold text-white">{t("about.certsTitle")}</h3>
            <ul className="mt-4 divide-y divide-white/15 border-y border-white/15">
              {certs.map((cert) => (
                <li key={cert.name} className="py-4">
                  <p className="leading-snug text-slate-100">{cert.name}</p>
                  <p className="mt-1 text-sm text-slate-400">{cert.issuer}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <BookShelf />
      </div>
    </section>
  );
}
