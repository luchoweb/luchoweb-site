import { ChevronDown } from "lucide-react";
import { useTranslation } from "react-i18next";
import { TIMELINE_SOURCES } from "../content/projects";

/** Expandable note with the sources behind the speed estimate. */
export default function SpeedMethod() {
  const { t } = useTranslation();

  return (
    <details className="group mt-12 border-t border-white/15 pt-4">
      <summary className="inline-flex min-h-11 cursor-pointer list-none items-center gap-2 rounded-sm font-semibold text-slate-100 underline-offset-4 hover:underline [&::-webkit-details-marker]:hidden">
        {t("projects.method.title")}
        <ChevronDown className="h-4 w-4 transition-transform group-open:rotate-180" aria-hidden="true" />
      </summary>
      <div className="max-w-prose pb-2 leading-relaxed text-slate-300">
        <p className="mt-3">{t("projects.method.intro")}</p>
        <ul className="mt-4 list-disc space-y-3 pl-5 marker:text-cyan-300">
          {TIMELINE_SOURCES.map(({ id, links }) => (
            <li key={id}>
              {t(`projects.method.items.${id}`)}{" "}
              {links.map(({ name, href }, i) => (
                <span key={href}>
                  {i > 0 && ", "}
                  <a
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-cyan-300 underline underline-offset-2 hover:text-cyan-200"
                  >
                    {name}
                    <span className="sr-only"> {t("newTab")}</span>
                  </a>
                </span>
              ))}
              .
            </li>
          ))}
        </ul>
        <p className="mt-4">{t("projects.method.note")}</p>
      </div>
    </details>
  );
}
