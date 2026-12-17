/** Finds every English sentence the app can show, by reading the source. Used by the tests. */
import { readdirSync, readFileSync } from "node:fs";
import { LEVELS } from "../lib/questions.ts";

const IGNORE = /^(use |tap$)/;
export function usedStrings(root: string): string[] {
  const out = new Set<string>();
  for (const dir of ["", "tabs/", "components/", "lib/"]) {
    for (const f of readdirSync(`${root}/${dir}`).filter((n) => /\.tsx?$/.test(n) && !n.includes("test"))) {
      const src = readFileSync(`${root}/${dir}${f}`, "utf8").replace(/^import .*$/gm, "").replace(/className=("[^"]*"|\{`[^`]*`\})/g, "");
      // A translatable sentence is a double-quoted string that starts with a capital, a digit, `, *, { or $ and has a letter word.
      for (const [, s] of src.matchAll(/"((?:[^"\\\n]|\\.)*)"/g)) {
        if (/[A-Za-z]{2}/.test(s) && (/^[A-Z{`*]/.test(s) || /^\d+\. |^\d+ [a-z]|^x can't|^k can't|^can't/.test(s)) && !IGNORE.test(s)) out.add(s);
      }
    }
  }
  for (const l of LEVELS) { out.add(l.name); out.add(l.about); }
  return [...out];
}
