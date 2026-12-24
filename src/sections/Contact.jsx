import { Mail, PhoneCall } from "lucide-react";
import { useTranslation } from "react-i18next";
import ButtonLink from "../components/ButtonLink";
import SectionHeading from "../components/SectionHeading";
import { WhatsAppIcon } from "../components/icons";
import { EMAIL, mailtoUrl, PHONE_DISPLAY, PHONE_E164, whatsappUrl } from "../config/site";

export default function Contact() {
  const { t } = useTranslation();
  const points = t("contact.points", { returnObjects: true });

  const alternatives = [
    {
      key: "email",
      Icon: Mail,
      href: mailtoUrl(t("contact.email.subject"), t("contact.email.body")),
      value: EMAIL,
    },
    { key: "call", Icon: PhoneCall, href: `tel:+${PHONE_E164}`, value: PHONE_DISPLAY },
  ];

  return (
    <section id="contact" aria-labelledby="contact-title" className="scroll-mt-16 bg-slate-900 py-20 sm:py-28">
      <div className="mx-auto grid max-w-6xl gap-x-12 gap-y-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
        <div className="lg:col-span-7">
          <SectionHeading id="contact-title" title={t("contact.title")} subtitle={t("contact.subtitle")} />
          <ul className="mt-8 list-disc space-y-2 pl-5 leading-relaxed text-slate-300 marker:text-cyan-300">
            {points.map((point) => (
              <li key={point}>{point}</li>
            ))}
          </ul>
        </div>

        <div className="lg:col-span-5 lg:pt-3">
          <ButtonLink
            href={whatsappUrl(t("contact.whatsapp.prefilled"))}
            newTabLabel={t("newTab")}
            className="w-full py-4 text-lg"
          >
            <WhatsAppIcon className="h-6 w-6" />
            {t("cta.whatsapp")}
          </ButtonLink>
          <ul className="mt-6 divide-y divide-white/15 border-y border-white/15">
            {alternatives.map(({ key, Icon, href, value }) => (
              <li key={key}>
                <a href={href} className="group flex items-center gap-4 py-4">
                  <Icon className="h-5 w-5 shrink-0 text-cyan-300" aria-hidden="true" />
                  <span className="min-w-0">
                    <span className="block text-sm text-slate-400">{t(`contact.${key}.label`)}</span>
                    <span className="block break-words font-medium text-white underline-offset-4 group-hover:underline">
                      {value}
                    </span>
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
