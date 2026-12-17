import { useSyncExternalStore } from "react";
import { ROWS } from "../i18n/dict.ts";

export const LANGS = [
  { code: "en", name: "English" },
  { code: "vi", name: "Tiếng Việt" },
  { code: "es", name: "Español" },
  { code: "km", name: "ខ្មែរ" },
  { code: "hmn", name: "Hmoob" },
] as const;
export type Lang = (typeof LANGS)[number]["code"];

/** A sentence kept with its values, so it can be shown again in another language. */
export type Msg = string | { s: string; p: Params };
export type Params = Record<string, Msg | number>;
export const m = (s: string, p: Params = {}): Msg => ({ s, p });

const TABLE = new Map(ROWS.map((r) => [r[0], r]));
const KEY = "proportional-lang";
const known = (v: string | null): v is Lang => LANGS.some((l) => l.code === v);

let lang: Lang = "en";
try {
  const saved = localStorage.getItem(KEY);
  if (known(saved)) lang = saved;
} catch {
  /* storage can be blocked; start in English */
}
const listeners = new Set<() => void>();

/** Looks up an English sentence and fills in its {values}. Falls back to English. */
export function t(msg: Msg, params?: Params, to: Lang = lang): string {
  if (typeof msg !== "string") return t(msg.s, msg.p, to);
  const text = TABLE.get(msg)?.[LANGS.findIndex((l) => l.code === to)] ?? msg;
  return text.replace(/\{(\w+)\}/g, (all, name: string) => {
    const v = params?.[name];
    return v === undefined ? all : typeof v === "number" ? String(v) : t(v, undefined, to);
  });
}

export function setLang(next: Lang) {
  lang = next;
  document.documentElement.lang = next;
  try {
    localStorage.setItem(KEY, next);
  } catch {
    /* not saved, still works for this visit */
  }
  listeners.forEach((fn) => fn());
}

export const useLang = () =>
  useSyncExternalStore(
    (fn) => {
      listeners.add(fn);
      return () => listeners.delete(fn);
    },
    () => lang,
  );
