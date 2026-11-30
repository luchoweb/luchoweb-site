// Cookie / local-storage consent store.
//
// Strictly necessary storage (the language choice and this consent record)
// is always allowed. Every other category stays blocked until the visitor
// opts in. To add a third-party script later, load it only through consent:
//
//   <script type="text/plain" data-consent="analytics" data-src="https://..."></script>
//
// or, from code: onConsent("analytics", () => loadMyScript()).
// Inline/external scripts marked like that are activated only after the
// visitor accepts that category.

export const CONSENT_KEY = "lw-cookie-consent";
// Bump when the policy or categories change in a way that needs fresh consent.
export const CONSENT_VERSION = 1;
// Consent is asked again after 12 months.
export const CONSENT_MAX_AGE_MS = 365 * 24 * 60 * 60 * 1000;

export const CATEGORIES = ["necessary", "preferences", "analytics", "marketing"];
export const OPTIONAL = CATEGORIES.filter((c) => c !== "necessary");

const OPEN_EVENT = "lw:open-cookie-settings";
const CHANGE_EVENT = "lw:consent-change";

const safeGet = (key) => {
  try {
    return window.localStorage.getItem(key);
  } catch {
    return null;
  }
};

const safeSet = (key, value) => {
  try {
    window.localStorage.setItem(key, value);
  } catch {
    /* storage blocked: the choice lasts for this page view only */
  }
};

let memory = null;

// Global Privacy Control (CCPA/CPRA, and a clear objection under GDPR).
export const hasGPC = () =>
  typeof navigator !== "undefined" && navigator.globalPrivacyControl === true;

export function getConsent() {
  if (memory) return memory;
  const raw = safeGet(CONSENT_KEY);
  if (!raw) return null;
  try {
    const data = JSON.parse(raw);
    const expired = !data.date || Date.now() - new Date(data.date).getTime() > CONSENT_MAX_AGE_MS;
    if (data.version !== CONSENT_VERSION || expired) return null;
    memory = data;
    return data;
  } catch {
    return null;
  }
}

export function setConsent(choices) {
  const categories = { necessary: true };
  OPTIONAL.forEach((c) => {
    categories[c] = Boolean(choices[c]);
  });
  // With GPC on, never sell/share: keep marketing off whatever was clicked.
  if (hasGPC()) categories.marketing = false;

  const data = { version: CONSENT_VERSION, date: new Date().toISOString(), categories };
  memory = data;
  safeSet(CONSENT_KEY, JSON.stringify(data));
  activateScripts();
  window.dispatchEvent(new CustomEvent(CHANGE_EVENT, { detail: data }));
  return data;
}

export const acceptAll = () =>
  setConsent(Object.fromEntries(OPTIONAL.map((c) => [c, true])));

export const rejectAll = () =>
  setConsent(Object.fromEntries(OPTIONAL.map((c) => [c, false])));

export function hasConsent(category) {
  if (category === "necessary") return true;
  return Boolean(getConsent()?.categories?.[category]);
}

// Runs fn now if the category is allowed, or later when it gets allowed.
export function onConsent(category, fn) {
  if (hasConsent(category)) {
    fn();
    return () => {};
  }
  const handler = () => {
    if (hasConsent(category)) {
      window.removeEventListener(CHANGE_EVENT, handler);
      fn();
    }
  };
  window.addEventListener(CHANGE_EVENT, handler);
  return () => window.removeEventListener(CHANGE_EVENT, handler);
}

export function onConsentChange(fn) {
  const handler = (e) => fn(e.detail);
  window.addEventListener(CHANGE_EVENT, handler);
  return () => window.removeEventListener(CHANGE_EVENT, handler);
}

export function openCookieSettings() {
  window.dispatchEvent(new Event(OPEN_EVENT));
}

export function onOpenCookieSettings(fn) {
  window.addEventListener(OPEN_EVENT, fn);
  return () => window.removeEventListener(OPEN_EVENT, fn);
}

// Swap blocked <script type="text/plain" data-consent="..."> tags for live ones.
export function activateScripts() {
  if (typeof document === "undefined") return;
  document.querySelectorAll('script[type="text/plain"][data-consent]').forEach((el) => {
    if (!hasConsent(el.dataset.consent)) return;
    const s = document.createElement("script");
    [...el.attributes].forEach(({ name, value }) => {
      if (name !== "type" && name !== "data-src" && name !== "data-consent") s.setAttribute(name, value);
    });
    if (el.dataset.src) s.src = el.dataset.src;
    else s.text = el.text;
    el.replaceWith(s);
  });
}
