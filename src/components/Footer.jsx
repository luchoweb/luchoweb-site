import { BookOpen, Github, Linkedin } from "lucide-react";
import { AMAZON_AUTHOR_URL } from "../sections/Books";
import { useTranslation } from "react-i18next";
import { POLICY_PATH } from "./CookieConsent";
import { openCookieSettings } from "../consent/consent";

const Social = {
  Linkedin: (props) => (
    <Linkedin {...props} />
  ),
  GitHub: (props) => (
    <Github {...props} />
  ),
  TikTok: (props) => (
    <svg viewBox="0 0 24 24" aria-hidden="true" fill="none" {...props}>
      <path
        d="M14 4c.2 2.4 1.7 3.9 4 4v2.2a7 7 0 01-4-1.2v5.2a4 4 0 11-3.5-3.9V8.2a6 6 0 00-1-.1 6 6 0 106 6V4h-1.5z"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  ),
};

export default function Footer() {
  const { t } = useTranslation();
  const year = new Date().getFullYear();

  return (
    <footer className="relative bg-transparent border-t border-white/10">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center justify-between gap-6 py-10 md:flex-row">
          {/* Brand + tagline */}
          <div className="text-center md:text-left">
            <div className="inline-flex items-center gap-2">
              <span className="font-mono text-sm tracking-tight text-slate-200">
                {t("logo")}
              </span>
            </div>
            <p className="mt-3 text-sm text-slate-400 max-w-md">
              {t("footer.tagline")}
            </p>
          </div>

          {/* Socials */}
          <div className="flex items-center gap-3">
            <a
              href="https://www.linkedin.com/in/luchowebdev"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-white/5 ring-1 ring-inset ring-white/15 text-slate-300 hover:bg-white/10"
              aria-label={t("social.linkedin")}
            >
              {Social.Linkedin({ className: "h-5 w-5", "aria-hidden": true })}
            </a>
            <a
              href="https://github.com/luchoweb"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-white/5 ring-1 ring-inset ring-white/15 text-slate-300 hover:bg-white/10"
              aria-label={t("social.github")}
            >
              {Social.GitHub({ className: "h-5 w-5", "aria-hidden": true })}
            </a>
            <a
              href="https://www.tiktok.com/@luchoweb.dev"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-white/5 ring-1 ring-inset ring-white/15 text-slate-300 hover:bg-white/10"
              aria-label={t("social.tiktok")}
            >
              {Social.TikTok({ className: "h-5 w-5" })}
            </a>
            <a
              href={AMAZON_AUTHOR_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-white/5 ring-1 ring-inset ring-white/15 text-slate-300 hover:bg-white/10"
              aria-label={t("social.amazon")}
              title={t("social.amazon")}
            >
              <BookOpen className="h-5 w-5" aria-hidden="true" />
            </a>
          </div>
        </div>

        <div className="flex flex-col items-center gap-3 py-4 sm:flex-row sm:justify-between">
          <nav aria-label={t("footer.cookiePolicy")} className="flex items-center gap-4 text-xs">
            <a href={POLICY_PATH} className="text-slate-400 underline-offset-2 hover:text-white hover:underline">
              {t("footer.cookiePolicy")}
            </a>
            <button
              type="button"
              onClick={openCookieSettings}
              className="text-slate-400 underline-offset-2 hover:text-white hover:underline"
            >
              {t("footer.cookieSettings")}
            </button>
          </nav>
          <p className="text-center text-xs text-slate-400">
            &copy; {year} Lucho Web · {t("footer.rights")}
          </p>
        </div>
      </div>
    </footer>
  );
}
