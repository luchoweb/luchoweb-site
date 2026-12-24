import { useTranslation } from "react-i18next";
import BuildTime from "../components/BuildTime";
import ProjectCard from "../components/ProjectCard";
import SectionHeading from "../components/SectionHeading";
import SpeedMethod from "../components/SpeedMethod";
import { CONTA360_FAMILY, PROJECTS } from "../content/projects";

export default function Projects() {
  const { t } = useTranslation();

  return (
    <section id="projects" aria-labelledby="projects-title" className="scroll-mt-16 py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading id="projects-title" title={t("projects.title")} subtitle={t("projects.subtitle")} />

        <div className="mt-14 grid gap-x-12 gap-y-10 border-t border-white/15 pt-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <h3 className="display text-balance text-2xl text-white sm:text-3xl">{t("projects.family.title")}</h3>
            <p className="mb-6 mt-4 max-w-prose leading-relaxed text-slate-300">{t("projects.family.desc")}</p>
            <BuildTime
              time={t("projects.family.time")}
              scope={t("projects.family.scope")}
              typical={t("projects.family.typical")}
            />
          </div>
          <ul className="space-y-8 lg:col-span-7">
            {CONTA360_FAMILY.map((project) => (
              <li key={project.id}>
                <ProjectCard project={project} as="h4" description={t(`projects.family.items.${project.id}`)} />
              </li>
            ))}
          </ul>
        </div>

        <ul className="mt-12 grid gap-x-12 gap-y-12 border-t border-white/15 pt-10 md:grid-cols-2">
          {PROJECTS.map((project) => (
            <li key={project.id}>
              <ProjectCard project={project} description={t(`projects.items.${project.id}.desc`)}>
                <BuildTime
                  time={t(`projects.items.${project.id}.time`)}
                  scope={t(`projects.items.${project.id}.scope`)}
                  typical={t(`projects.items.${project.id}.typical`)}
                />
              </ProjectCard>
            </li>
          ))}
        </ul>

        <SpeedMethod />
      </div>
    </section>
  );
}
