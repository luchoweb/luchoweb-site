import { useTranslation } from "react-i18next";
import SectionHeading from "../components/SectionHeading";

export default function Services() {
  const { t } = useTranslation();
  const items = t("services.items", { returnObjects: true });

  return (
    <section id="services" aria-labelledby="services-title" className="scroll-mt-16 bg-paper py-20 text-slate-950 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading id="services-title" title={t("services.title")} subtitle={t("services.subtitle")} onLight />

        <ul className="mt-14 border-b border-slate-950/20">
          {items.map((item) => (
            <li
              key={item.title}
              className="grid gap-x-10 gap-y-5 border-t border-slate-950/20 py-8 md:grid-cols-[1fr_1.1fr_1.5fr] lg:py-10"
            >
              <h3 className="text-xl font-bold leading-snug sm:text-2xl">{item.title}</h3>
              <div>
                <p className="text-sm font-semibold text-slate-600">{t("services.before")}</p>
                <p className="mt-1.5 leading-relaxed text-slate-600">{item.before}</p>
              </div>
              <div>
                <p className="text-sm font-semibold text-cyan-800">{t("services.after")}</p>
                <p className="mt-1.5 text-lg font-medium leading-relaxed">{item.after}</p>
              </div>
            </li>
          ))}
        </ul>

        <p className="mt-10 max-w-2xl text-lg font-semibold leading-relaxed">{t("services.promise")}</p>
      </div>
    </section>
  );
}
