// Tiny i18n for BryancitoHack Restore: English source strings are the keys,
// Spanish lives in es.ts. Reading `i18n.lang` inside t() makes every
// translated string in the UI re-render when the language changes.
import { ES } from "./es";

export type Lang = "es" | "en";

function initialLang(): Lang {
  try {
    const saved = localStorage.getItem("lang");
    if (saved === "es" || saved === "en") return saved;
  } catch {
    // storage unavailable: fall through to the system language
  }
  return (navigator.language || "").toLowerCase().startsWith("es") ? "es" : "en";
}

export const i18n = $state<{ lang: Lang }>({ lang: initialLang() });

export function setLang(lang: Lang) {
  i18n.lang = lang;
  try {
    localStorage.setItem("lang", lang);
  } catch {
    // ignore: the choice just won't persist
  }
  document.documentElement.lang = lang;
}

/** Translate an English UI string. `{0}`, `{1}`… are filled from `args`. */
export function t(s: string | null | undefined, ...args: unknown[]): string {
  if (s == null) return "";
  let out = s;
  if (i18n.lang === "es") {
    const hit = ES[s];
    if (hit !== undefined) out = hit;
  }
  return args.length ? out.replace(/\{(\d+)\}/g, (m, i) => (Number(i) < args.length ? String(args[Number(i)]) : m)) : out;
}
