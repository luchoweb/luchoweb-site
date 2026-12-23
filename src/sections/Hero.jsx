import { useTranslation } from "react-i18next";
import ButtonLink from "../components/ButtonLink";
import { WhatsAppIcon } from "../components/icons";
import { whatsappUrl, YEARS_OF_EXPERIENCE } from "../config/site";

export default function Hero() {
  const { t } = useTranslation();
  const facts = t("hero.facts", { returnObjects: true, years: YEARS_OF_EXPERIENCE });

  return (
    <section id="home" aria-labelledby="hero-title">
      <div className="mx-auto grid max-w-6xl gap-x-12 px-4 pt-28 sm:px-6 lg:grid-cols-12 lg:px-8 lg:pt-32">
        <div className="pb-12 lg:col-span-7 lg:self-center lg:pb-20">
          <h1 id="hero-title" className="display text-balance text-[2.6rem] text-white sm:text-6xl">
            {t("hero.title")}
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-slate-300">{t("hero.subtitle")}</p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <ButtonLink href={whatsappUrl(t("contact.whatsapp.prefilled"))} newTabLabel={t("newTab")}>
              <WhatsAppIcon className="h-5 w-5" />
              {t("cta.whatsapp")}
            </ButtonLink>
            <ButtonLink href="#services" variant="secondary">
              {t("hero.secondaryCta")}
            </ButtonLink>
          </div>

          <ul className="mt-10 grid gap-x-6 gap-y-3 text-sm leading-snug text-slate-300 sm:grid-cols-3">
            {facts.map((fact) => (
              <li key={fact} className="border-l-2 border-cyan-300 pl-3">
                {fact}
              </li>
            ))}
          </ul>
        </div>

        {/* The portrait stands on the edge of the light section below */}
        <div className="lg:col-span-5 lg:self-end">
          <img
            src="/me-site.webp"
            alt={t("hero.imageAlt")}
            width="845"
            height="1050"
            decoding="async"
            // React 18 only forwards the lowercase attribute
            fetchpriority="high"
            className="mx-auto aspect-square w-full max-w-md rounded-t-2xl object-cover object-[50%_30%] lg:aspect-[4/5] lg:max-w-none"
          />
        </div>
      </div>
    </section>
  );
}
