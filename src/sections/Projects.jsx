import { ArrowUpRight } from "lucide-react";
import { useTranslation } from "react-i18next";
import SectionHeading from "../components/SectionHeading";
import { PROJECTS } from "../content/projects";

export default function Projects() {
  const { t } = useTranslation();

  return (
    <section id="projects" aria-labelledby="projects-title" className="scroll-mt-16 py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading id="projects-title" title={t("projects.title")} subtitle={t("projects.subtitle")} />

        <ul className="mt-14 grid gap-x-10 gap-y-12 md:grid-cols-3">
          {PROJECTS.map(({ id, name, domain, logo }) => (
            <li key={id} className="flex flex-col items-start">
              <img
                src={logo}
                alt=""
                width="192"
                height="192"
                loading="lazy"
                decoding="async"
                className="h-20 w-20 rounded-[28%]"
              />
              <h3 className="mt-6 text-2xl font-bold text-white">{name}</h3>
              <p className="mt-4 border-l-2 border-cyan-300 pl-4">
                <span className="display block text-3xl text-white">{t(`projects.items.${id}.time`)}</span>{" "}
                <span className="mt-1.5 block text-sm leading-snug text-slate-300">
                  {t(`projects.items.${id}.scope`)}
                </span>
              </p>
              <p className="mt-5 leading-relaxed text-slate-300">{t(`projects.items.${id}.desc`)}</p>
              <a
                href={`https://${domain}`}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-auto inline-flex items-center gap-1.5 rounded-sm pt-5 font-semibold text-cyan-300 underline-offset-4 hover:underline"
              >
                {domain}
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                <span className="sr-only"> {t("newTab")}</span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
