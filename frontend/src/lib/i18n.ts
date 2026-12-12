// English lives at the site root, Hindi under /hi. Pages are shared components
// that take `lang`; short strings are written side by side with tr(en, hi).

import * as en from "./content";
import * as hi from "./content-hi";

export type Lang = "en" | "hi";

export function langFromPath(pathname: string): Lang {
  return pathname === "/hi" || pathname.startsWith("/hi/") ? "hi" : "en";
}

/** The same page without the /hi prefix. */
export function basePath(pathname: string) {
  if (pathname === "/hi") return "/";
  return pathname.startsWith("/hi/") ? pathname.slice(3) : pathname;
}

/** A site path in the given language. */
export function lp(lang: Lang, path: string) {
  if (lang === "en") return path;
  return path === "/" ? "/hi" : `/hi${path}`;
}

/** Pick the string for the language: tr(lang)("Hello", "नमस्ते"). */
export const tr = (lang: Lang) => (enText: string, hiText: string) => (lang === "hi" ? hiText : enText);

export function getContent(lang: Lang) {
  return lang === "hi" ? hi : en;
}

/** hreflang alternates for a page's metadata. */
export function alternates(lang: Lang, path: string) {
  return { canonical: lp(lang, path), languages: { "en-IN": path, "hi-IN": lp("hi", path) } };
}
