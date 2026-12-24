import { useTranslation } from "react-i18next";
import SectionHeading from "../components/SectionHeading";

export default function Process() {
  const { t } = useTranslation();
  const steps = t("process.steps", { returnObjects: true });
  const safeguards = t("process.safeguards", { returnObjects: true });

  return (
    <section id="process" aria-labelledby="process-title" className="scroll-mt-16 bg-slate-900 py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading id="process-title" title={t("process.title")} subtitle={t("process.subtitle")} />

        <ol className="mt-14 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((step, i) => (
            <li key={step.title} className="border-t-2 border-cyan-300 pt-5">
              <p className="text-sm font-medium text-cyan-300">{step.time}</p>
              <h3 className="mt-2 text-xl font-bold text-white">
                {i + 1}. {step.title}
              </h3>
              <p className="mt-2 leading-relaxed text-slate-300">{step.desc}</p>
            </li>
          ))}
        </ol>

        <div className="mt-20 grid gap-x-12 gap-y-8 lg:grid-cols-12">
          <h3 className="display text-balance text-2xl text-white sm:text-3xl lg:col-span-4">
            {t("process.safeguardsTitle")}
          </h3>
          <dl className="grid gap-x-10 gap-y-8 sm:grid-cols-2 lg:col-span-8">
            {safeguards.map((item) => (
              <div key={item.title}>
                <dt className="font-bold text-white">{item.title}</dt>
                <dd className="mt-1.5 leading-relaxed text-slate-300">{item.desc}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
