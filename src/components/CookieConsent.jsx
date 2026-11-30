import { useEffect, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { Cookie, X } from "lucide-react";
import {
  OPTIONAL,
  acceptAll,
  activateScripts,
  getConsent,
  hasGPC,
  onOpenCookieSettings,
  rejectAll,
  setConsent,
} from "../consent/consent";

export const POLICY_PATH = "/politica-de-cookies/";

const btnBase =
  "inline-flex items-center justify-center rounded-lg px-4 py-2 text-sm font-semibold transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300";
const btnPrimary = `${btnBase} bg-cyan-300 text-slate-950 hover:bg-cyan-200`;
const btnSecondary = `${btnBase} border border-white/15 bg-white/5 text-slate-100 hover:bg-white/10`;

function Toggle({ id, checked, disabled, onChange, label }) {
  return (
    <button
      id={id}
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={label}
      disabled={disabled}
      onClick={() => onChange(!checked)}
      className={[
        "relative inline-flex h-6 w-11 shrink-0 items-center rounded-full transition",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300",
        checked ? "bg-cyan-300" : "bg-white/20",
        disabled ? "cursor-not-allowed opacity-60" : "cursor-pointer",
      ].join(" ")}
    >
      <span
        aria-hidden="true"
        className={[
          "inline-block h-5 w-5 rounded-full bg-slate-950 shadow transition-transform",
          checked ? "translate-x-5" : "translate-x-0.5",
        ].join(" ")}
      />
    </button>
  );
}

export default function CookieConsent() {
  const { t } = useTranslation();
  const [showBanner, setShowBanner] = useState(false);
  const [showSettings, setShowSettings] = useState(false);
  const [choices, setChoices] = useState(() =>
    Object.fromEntries(OPTIONAL.map((c) => [c, false]))
  );
  const dialogRef = useRef(null);
  const returnFocusRef = useRef(null);

  useEffect(() => {
    const saved = getConsent();
    if (saved) activateScripts();
    else setShowBanner(true);
    return onOpenCookieSettings(() => openSettings());
  }, []);

  const openSettings = () => {
    const saved = getConsent();
    setChoices(Object.fromEntries(OPTIONAL.map((c) => [c, Boolean(saved?.categories?.[c])])));
    returnFocusRef.current = document.activeElement;
    setShowSettings(true);
  };

  const closeSettings = () => {
    setShowSettings(false);
    returnFocusRef.current?.focus?.();
  };

  const finish = (fn) => {
    fn();
    setShowBanner(false);
    if (showSettings) closeSettings();
  };

  // Modal behaviour for the settings dialog: focus trap, Escape, scroll lock.
  useEffect(() => {
    if (!showSettings) return;
    document.documentElement.style.overflow = "hidden";
    const dialog = dialogRef.current;
    dialog?.querySelector("button")?.focus();
    const onKey = (e) => {
      if (e.key === "Escape") return closeSettings();
      if (e.key !== "Tab") return;
      const items = [...dialog.querySelectorAll("a[href], button:not([disabled])")];
      if (!items.length) return;
      const first = items[0];
      const last = items[items.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.documentElement.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [showSettings]);

  const gpc = hasGPC();

  return (
    <>
      {showBanner && !showSettings && (
        <section
          role="region"
          aria-label={t("cookies.banner.label")}
          className="fixed inset-x-0 bottom-0 z-[60] p-4 sm:p-6"
        >
          <div className="mx-auto max-w-3xl rounded-2xl border border-white/10 bg-slate-950/95 p-5 shadow-2xl ring-1 ring-inset ring-white/5 backdrop-blur-xl sm:p-6">
            <div className="flex items-start gap-3">
              <Cookie className="mt-0.5 h-5 w-5 shrink-0 text-cyan-300" aria-hidden="true" />
              <div className="min-w-0">
                <h2 className="text-base font-semibold text-white">{t("cookies.banner.title")}</h2>
                <p className="mt-2 text-sm leading-relaxed text-slate-300">
                  {t("cookies.banner.text")}{" "}
                  <a href={POLICY_PATH} className="font-medium text-cyan-300 underline underline-offset-2 hover:text-cyan-200">
                    {t("cookies.policyLink")}
                  </a>
                  .
                </p>
                {gpc && <p className="mt-2 text-xs text-slate-400">{t("cookies.gpc")}</p>}
              </div>
            </div>
            <div className="mt-5 flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
              <button type="button" onClick={openSettings} className={btnSecondary}>
                {t("cookies.actions.settings")}
              </button>
              <button type="button" onClick={() => finish(rejectAll)} className={btnSecondary}>
                {t("cookies.actions.reject")}
              </button>
              <button type="button" onClick={() => finish(acceptAll)} className={btnPrimary}>
                {t("cookies.actions.accept")}
              </button>
            </div>
          </div>
        </section>
      )}

      {showSettings && (
        <div className="fixed inset-0 z-[70] flex items-end justify-center p-4 sm:items-center">
          <div className="absolute inset-0 bg-slate-950/75 backdrop-blur-sm" onClick={closeSettings} />
          <div
            ref={dialogRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="cookie-settings-title"
            className="relative max-h-[90dvh] w-full max-w-lg overflow-y-auto rounded-2xl border border-white/10 bg-slate-950 p-5 shadow-2xl sm:p-6"
          >
            <div className="flex items-start justify-between gap-4">
              <h2 id="cookie-settings-title" className="text-lg font-semibold text-white">
                {t("cookies.settings.title")}
              </h2>
              <button
                type="button"
                onClick={closeSettings}
                className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-md border border-white/15 text-slate-300 hover:bg-white/10"
              >
                <span className="sr-only">{t("cookies.actions.close")}</span>
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
            <p className="mt-2 text-sm leading-relaxed text-slate-300">
              {t("cookies.settings.intro")}{" "}
              <a href={POLICY_PATH} className="font-medium text-cyan-300 underline underline-offset-2 hover:text-cyan-200">
                {t("cookies.policyLink")}
              </a>
              .
            </p>

            <ul className="mt-5 space-y-3">
              {["necessary", ...OPTIONAL].map((cat) => {
                const necessary = cat === "necessary";
                const lockedByGpc = cat === "marketing" && gpc;
                return (
                  <li key={cat} className="rounded-xl border border-white/10 bg-white/[0.03] p-4">
                    <div className="flex items-center justify-between gap-4">
                      <label htmlFor={`cookie-${cat}`} className="text-sm font-semibold text-white">
                        {t(`cookies.categories.${cat}.name`)}
                      </label>
                      {necessary ? (
                        <span className="text-xs font-medium text-cyan-300">{t("cookies.alwaysOn")}</span>
                      ) : (
                        <Toggle
                          id={`cookie-${cat}`}
                          label={t(`cookies.categories.${cat}.name`)}
                          checked={lockedByGpc ? false : choices[cat]}
                          disabled={lockedByGpc}
                          onChange={(v) => setChoices((c) => ({ ...c, [cat]: v }))}
                        />
                      )}
                    </div>
                    <p className="mt-2 text-xs leading-relaxed text-slate-400">
                      {t(`cookies.categories.${cat}.description`)}
                    </p>
                  </li>
                );
              })}
            </ul>

            <div className="mt-6 flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
              <button type="button" onClick={() => finish(rejectAll)} className={btnSecondary}>
                {t("cookies.actions.reject")}
              </button>
              <button type="button" onClick={() => finish(() => setConsent(choices))} className={btnSecondary}>
                {t("cookies.actions.save")}
              </button>
              <button type="button" onClick={() => finish(acceptAll)} className={btnPrimary}>
                {t("cookies.actions.accept")}
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
