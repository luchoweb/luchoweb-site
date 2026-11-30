import { useEffect } from "react";
import { useTranslation } from "react-i18next";
import { ArrowLeft } from "lucide-react";
import { CONTACT_EMAIL, POLICY, STORAGE, UPDATED } from "../content/cookiePolicy";
import { openCookieSettings } from "../consent/consent";

function withEmail(text) {
  const [before, after] = text.split("{{email}}");
  if (after === undefined) return text;
  return (
    <>
      {before}
      <a href={`mailto:${CONTACT_EMAIL}`} className="text-cyan-300 underline underline-offset-2 hover:text-cyan-200">
        {CONTACT_EMAIL}
      </a>
      {after}
    </>
  );
}

export default function CookiePolicy() {
  const { i18n } = useTranslation();
  const lng = (i18n.resolvedLanguage || "es").startsWith("en") ? "en" : "es";
  const p = POLICY[lng];
  const date = new Date(`${UPDATED}T12:00:00`).toLocaleDateString(lng === "en" ? "en-US" : "es-CO", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  useEffect(() => {
    document.title = `${p.title} | Lucho Web`;
  }, [p.title]);

  return (
    <article className="mx-auto max-w-3xl px-4 pb-20 pt-28 sm:px-6 lg:px-8">
      <a href="/" className="inline-flex items-center gap-2 text-sm text-slate-400 hover:text-white">
        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
        {p.back}
      </a>
      <h1 className="mt-6 text-3xl font-semibold tracking-tight text-white sm:text-4xl">{p.title}</h1>
      <p className="mt-2 text-sm text-slate-400">
        {p.updatedLabel}: <time dateTime={UPDATED}>{date}</time>
      </p>
      <p className="mt-6 leading-relaxed text-slate-300">{p.intro}</p>

      <div className="mt-8 rounded-2xl border border-cyan-300/20 bg-cyan-300/5 p-5">
        <h2 className="text-base font-semibold text-white">{p.summaryTitle}</h2>
        <ul className="mt-3 list-disc space-y-1.5 pl-5 text-sm leading-relaxed text-slate-300">
          {p.summary.map((s) => (
            <li key={s}>{s}</li>
          ))}
        </ul>
        <button
          type="button"
          onClick={openCookieSettings}
          className="mt-4 inline-flex items-center justify-center rounded-lg bg-cyan-300 px-4 py-2 text-sm font-semibold text-slate-950 hover:bg-cyan-200"
        >
          {p.manage}
        </button>
      </div>

      <h2 className="mt-10 text-xl font-semibold text-white">{p.tableTitle}</h2>
      <div className="mt-4 overflow-x-auto rounded-xl border border-white/10">
        <table className="w-full min-w-[560px] text-left text-sm">
          <thead className="bg-white/5 text-slate-200">
            <tr>
              {p.tableHeaders.map((h) => (
                <th key={h} scope="col" className="px-4 py-3 font-semibold">
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-white/10 text-slate-300">
            {STORAGE.map((row) => (
              <tr key={row.name}>
                <td className="px-4 py-3 font-mono text-xs text-slate-100">{row.name}</td>
                <td className="px-4 py-3">{row.type[lng]}</td>
                <td className="px-4 py-3">{p.categoryNames[row.category]}</td>
                <td className="px-4 py-3">{row.purpose[lng]}</td>
                <td className="px-4 py-3">{row.duration[lng]}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {p.sections.map((s) => (
        <section key={s.title} className="mt-10">
          <h2 className="text-xl font-semibold text-white">{s.title}</h2>
          {s.list && (
            <ul className="mt-3 list-disc space-y-2 pl-5 leading-relaxed text-slate-300">
              {s.list.map((item) => (
                <li key={item}>{withEmail(item)}</li>
              ))}
            </ul>
          )}
          {s.body?.map((para) => (
            <p key={para} className="mt-3 leading-relaxed text-slate-300">
              {withEmail(para)}
            </p>
          ))}
        </section>
      ))}
    </article>
  );
}
