import { ArrowUpRight } from "lucide-react";
import { useTranslation } from "react-i18next";

/** How long a project took to build, and what that time covers. */
export function BuildTime({ time, scope }) {
  return (
    <p className="border-l-2 border-cyan-300 pl-4">
      <span className="display block text-3xl text-white">{time}</span>{" "}
      <span className="mt-1.5 block text-sm leading-snug text-slate-300">{scope}</span>
    </p>
  );
}

/** Logo beside the project's name, with its description, link and optional build time. */
export default function ProjectCard({ project, description, as: Heading = "h3", children }) {
  const { t } = useTranslation();
  const { name, link, logo } = project;

  return (
    <div className="grid grid-cols-[auto_1fr] gap-x-5">
      <img
        src={logo}
        alt=""
        width="192"
        height="192"
        loading="lazy"
        decoding="async"
        className="h-14 w-14 rounded-[28%] sm:h-16 sm:w-16"
      />
      <div className="min-w-0">
        <Heading className="text-xl font-bold leading-snug text-white sm:text-2xl">{name}</Heading>
        {children && <div className="mb-5 mt-4">{children}</div>}
        <p className="mt-2 max-w-prose leading-relaxed text-slate-300">{description}</p>
        <a
          href={`https://${link}`}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-1.5 inline-flex min-h-11 items-center gap-1.5 rounded-sm font-semibold text-cyan-300 underline-offset-4 hover:underline"
        >
          {link}
          <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          <span className="sr-only"> {t("newTab")}</span>
        </a>
      </div>
    </div>
  );
}
