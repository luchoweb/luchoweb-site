import { BookOpen, Github, Linkedin } from "lucide-react";
import { useTranslation } from "react-i18next";
import { AMAZON_AUTHOR_URL, GITHUB_URL, LINKEDIN_URL, TIKTOK_URL } from "../config/site";
import { openCookieSettings } from "../consent/consent";
import { POLICY_PATH } from "./CookieConsent";
import { TikTokIcon } from "./icons";
import Logo from "./Logo";

const SOCIALS = [
  { key: "linkedin", href: LINKEDIN_URL, Icon: Linkedin },
  { key: "github", href: GITHUB_URL, Icon: Github },
  { key: "tiktok", href: TIKTOK_URL, Icon: TikTokIcon },
  { key: "amazon", href: AMAZON_AUTHOR_URL, Icon: BookOpen },
];

const legalLink = "py-2 text-slate-400 underline-offset-2 hover:text-white hover:underline";

export default function Footer() {
  const { t } = useTranslation();

  return (
    <footer className="border-t border-white/15">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 py-10 md:flex-row md:items-center">
          <div>
            <Logo />
            <p className="mt-3 max-w-md text-sm leading-relaxed text-slate-400">{t("footer.tagline")}</p>
          </div>
          <ul className="flex items-center gap-2">
            {SOCIALS.map(({ key, href, Icon }) => (
              <li key={key}>
                <a
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${t(`social.${key}`)} ${t("newTab")}`}
                  className="inline-flex h-11 w-11 items-center justify-center rounded-md text-slate-300 transition-colors hover:bg-white/10 hover:text-white"
                >
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="flex flex-col gap-3 pb-8 text-sm sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-5">
            <a href={POLICY_PATH} className={legalLink}>
              {t("footer.cookiePolicy")}
            </a>
            <button type="button" onClick={openCookieSettings} className={legalLink}>
              {t("footer.cookieSettings")}
            </button>
          </div>
          <p className="text-slate-400">
            &copy; {new Date().getFullYear()} Lucho Web. {t("footer.rights")}
          </p>
        </div>
      </div>
    </footer>
  );
}
