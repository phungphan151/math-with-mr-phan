import { useEffect, useRef, useState } from "react";
import { MotionConfig } from "framer-motion";
import { ArrowLeft, BookA, Equal, Link2, ListChecks, Table2, TrendingUp, Trophy, Volume2, VolumeX } from "lucide-react";
import { LANGS, setLang, t, useLang, type Lang } from "./lib/i18n.ts";
import { play, useMuted } from "./lib/sound.ts";
import { Equations } from "./tabs/Equations.tsx";
import { Tables } from "./tabs/Tables.tsx";
import { Graphs } from "./tabs/Graphs.tsx";
import { Characteristics } from "./tabs/Characteristics.tsx";
import { Connect } from "./tabs/Connect.tsx";
import { Practice } from "./tabs/Practice.tsx";
import { Vocabulary } from "./tabs/Vocabulary.tsx";
import { Btn } from "./components/ui.tsx";

const TABS = [
  { id: "equations", name: "Equations", icon: Equal, view: Equations },
  { id: "graphs", name: "Graphs", icon: TrendingUp, view: Graphs },
  { id: "tables", name: "Tables", icon: Table2, view: Tables },
  { id: "characteristics", name: "Characteristics", icon: ListChecks, view: Characteristics },
  { id: "connection", name: "See the Connection!", icon: Link2, view: Connect },
  { id: "practice", name: "Practice", icon: Trophy, view: Practice },
  { id: "vocabulary", name: "Vocabulary", icon: BookA, view: Vocabulary },
];
const VERSION = "6.0.2";
// Goes up by itself every January 1, and never shows less than 2026 if a device's clock is wrong.
const year = Math.max(2026, new Date().getFullYear());
const fromHash = () => Math.max(0, TABS.findIndex((t) => `#${t.id}` === location.hash));

export function App() {
  const [at, setAt] = useState(fromHash);
  const [muted, toggleMute] = useMuted();
  const lang = useLang();
  const bar = useRef<HTMLDivElement>(null);
  const View = TABS[at].view;

  useEffect(() => { document.documentElement.lang = lang; }, [lang]);
  useEffect(() => {
    const sync = () => setAt(fromHash());
    addEventListener("hashchange", sync);
    return () => removeEventListener("hashchange", sync);
  }, []);

  const go = (i: number, focus = false) => {
    play("tap");
    setAt(i);
    history.replaceState(null, "", `#${TABS[i].id}`);
    if (focus) bar.current?.querySelectorAll<HTMLElement>("[role=tab]")[i].focus();
  };
  const onKey = (e: React.KeyboardEvent) => {
    const n = TABS.length;
    const to = { ArrowRight: (at + 1) % n, ArrowLeft: (at + n - 1) % n, Home: 0, End: n - 1 }[e.key];
    if (to === undefined) return;
    e.preventDefault();
    go(to, true);
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="mx-auto w-full max-w-[1200px] px-4 pt-6 pb-14 sm:px-6">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <h1 className="text-[clamp(2rem,1.3rem+3vw,3.25rem)]">{t("Proportional Relationships")}</h1>
            <p className="mt-1.5 max-w-[60ch] text-lg text-muted">{t("Learn how one number, k, connects a graph, a table and an equation.")}</p>
          </div>
          {/* Same order as the other simulations: Back, sound, language */}
          <div className="flex flex-wrap items-center gap-3">
            <a className="site-back" href="../../simulations.html" aria-label={t("Back to all simulations")}>
              <ArrowLeft className="ico" strokeWidth={2.5} aria-hidden />
              {t("Back")}<span className="more">{t("to all simulations")}</span>
            </a>
            <Btn onClick={toggleMute} aria-pressed={!muted} aria-label={t("Sound")} title={t(muted ? "Turn sound on" : "Turn sound off")} className="sound-btn shrink-0 px-3">
              {muted ? <VolumeX size={22} strokeWidth={2.5} /> : <Volume2 size={22} strokeWidth={2.5} />}
            </Btn>
            <label>
              <select value={lang} aria-label={t("Language")} onChange={(e) => { setLang(e.target.value as Lang); play("tap"); }} className="h-12 rounded-2xl border-3 border-navy bg-white px-3 font-extrabold shadow-[3px_3px_0_#1e2140]">
                {LANGS.map((l) => <option key={l.code} value={l.code} lang={l.code}>{l.name}</option>)}
              </select>
            </label>
          </div>
        </div>

        <div ref={bar} role="tablist" aria-label={t("Lesson")} onKeyDown={onKey} className="mt-6 mb-7 flex flex-wrap gap-2 max-sm:grid max-sm:grid-cols-2">
          {TABS.map((tab, i) => (
            <button
              key={tab.id}
              id={`tab-${tab.id}`}
              role="tab"
              type="button"
              aria-selected={i === at}
              aria-controls="lesson"
              tabIndex={i === at ? 0 : -1}
              onClick={() => go(i)}
              className="flex min-h-12 items-center justify-center gap-2 rounded-2xl border-3 border-navy bg-white px-3 py-2 text-[0.95rem] leading-tight font-extrabold hover:bg-g-soft aria-selected:bg-g aria-selected:text-white sm:text-base"
            >
              <tab.icon size={20} strokeWidth={2.5} className="shrink-0" aria-hidden />
              {t(tab.name)}
            </button>
          ))}
        </div>

        <div id="lesson" role="tabpanel" aria-labelledby={`tab-${TABS[at].id}`} className="min-w-0">
          <View />
          {at < TABS.length - 1 && (
            <div className="mt-8 flex justify-end">
              <Btn kind="main" onClick={() => { go(at + 1, true); scrollTo({ top: 0 }); }}>{t("Next")}: {t(TABS[at + 1].name)}</Btn>
            </div>
          )}
        </div>
        <footer className="mt-10 text-center text-base text-muted">
          <span lang="en">Proportional Relationships · v{VERSION}<br />Copyright {year} Phung Phan. All rights reserved.</span>
        </footer>
      </div>
    </MotionConfig>
  );
}
