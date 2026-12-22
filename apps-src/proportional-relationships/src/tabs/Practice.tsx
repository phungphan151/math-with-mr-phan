import { useEffect, useRef, useState } from "react";
import * as motion from "framer-motion/m";
import { Check, ChevronRight, RotateCcw, Star, X } from "lucide-react";
import { LEVELS, makeLevel, type Question, type Visual } from "../lib/questions.ts";
import type { Bounds } from "../lib/plane.ts";
import { t } from "../lib/i18n.ts";
import { play } from "../lib/sound.ts";
import { T } from "../components/math.tsx";
import { Plane } from "../components/Plane.tsx";
import { Btn, Confetti, Note, Panel } from "../components/ui.tsx";

const KEY = "proportional-best";
const CHEERS = ["Correct!", "You got it!", "Great thinking!", "Exactly right!", "Nice work!"];
const loadBest = (): number[] => {
  try {
    const v = JSON.parse(localStorage.getItem(KEY) ?? "[]");
    return LEVELS.map((_, i) => (Number.isInteger(v[i]) ? v[i] : 0));
  } catch {
    return LEVELS.map(() => 0);
  }
};

export function Practice() {
  const [level, setLevel] = useState<number | null>(null);
  const [best, setBest] = useState(loadBest);
  const [round, setRound] = useState(0);

  const finish = (score: number) => {
    const next = best.map((b, i) => (i === level ? Math.max(b, score) : b));
    setBest(next);
    try { localStorage.setItem(KEY, JSON.stringify(next)); } catch { /* not saved */ }
  };
  const start = (i: number | null) => { play("tap"); setLevel(i); setRound(round + 1); };

  if (level !== null) return <Round key={round} level={level} onFinish={finish} onStart={start} />;
  return (
    <div>
      <h2 className="text-3xl sm:text-4xl">{t("Practice")}</h2>
      <p className="mt-2 text-lg">{t("Each level has 5 questions, and the numbers change every time. You get an explanation after every answer.")}</p>
      <ol className="mt-6 grid gap-5 md:grid-cols-3">
        {LEVELS.map((l, i) => (
          <li key={l.name}>
            <Panel className="flex h-full flex-col items-start gap-3">
              <h3 className="text-2xl">{t("Level {n}", { n: i + 1 })}: {t(l.name)}</h3>
              <p>{t(l.about)}</p>
              <p className="mt-auto flex items-center gap-1" role="img" aria-label={t("Best score: {a} out of {b}", { a: best[i], b: 5 })}>
                {[0, 1, 2, 3, 4].map((s) => <Star key={s} size={24} strokeWidth={2.5} fill={s < best[i] ? "#ffc93c" : "white"} />)}
              </p>
              <Btn kind="main" onClick={() => start(i)}>{t("Start level {n}", { n: i + 1 })}</Btn>
            </Panel>
          </li>
        ))}
      </ol>
    </div>
  );
}

function Round({ level, onFinish, onStart }: { level: number; onFinish: (n: number) => void; onStart: (level: number | null) => void }) {
  const [qs] = useState(() => makeLevel(level));
  const [at, setAt] = useState(0);
  const [picked, setPicked] = useState<number | null>(null);
  const [results, setResults] = useState<boolean[]>([]);
  const head = useRef<HTMLHeadingElement>(null);
  const score = results.filter(Boolean).length;
  const over = at >= qs.length;

  useEffect(() => { head.current?.focus({ preventScroll: true }); }, [at]);

  const answer = (i: number) => {
    if (picked !== null) return;
    const right = qs[at].options[i].correct;
    play(right ? "win" : "oops");
    setPicked(i);
    setResults([...results, right]);
  };
  const next = () => {
    play("tap");
    if (at === qs.length - 1) onFinish(score);
    setAt(at + 1);
    setPicked(null);
    head.current?.scrollIntoView({ block: "center" });
  };

  return (
    <Panel className="relative mx-auto max-w-4xl">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="font-head text-lg font-semibold">{t("Level {n}", { n: level + 1 })}: {t(LEVELS[level].name)}</p>
        <div className="flex gap-2" role="img" aria-label={t("Question {a} of {b}", { a: Math.min(at + 1, 5), b: 5 })}>
          {qs.map((_, i) => (
            <span key={i} className={`grid size-8 place-items-center rounded-full border-3 border-navy text-sm ${results[i] === undefined ? (i === at ? "bg-sun" : "bg-white") : results[i] ? "bg-vy text-white" : "bg-no text-white"}`}>
              {results[i] === undefined ? i + 1 : results[i] ? <Check size={16} strokeWidth={4} /> : <X size={16} strokeWidth={4} />}
            </span>
          ))}
        </div>
        <p className="font-head text-lg font-semibold">{t("Score: {n}", { n: score })}</p>
      </div>
      <hr className="my-4 border-t-2 border-rule" />

      {over ? (
        <div className="relative grid justify-items-center gap-5 py-4 text-center">
          <Confetti fire={score >= 4 && "end"} />
          <h2 ref={head} tabIndex={-1} className="text-4xl outline-none">{t("You got {a} out of {b}", { a: score, b: qs.length })}</h2>
          <div className="flex gap-1" aria-hidden>
            {qs.map((_, i) => (
              <motion.span key={i} initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ delay: i * 0.12, type: "spring", stiffness: 300, damping: 14 }}><Star size={44} fill={i < score ? "#ffc93c" : "white"} /></motion.span>
            ))}
          </div>
          <p className="max-w-[50ch] text-lg">
            {t(score === 5 ? "Every answer was right. You really understand this." : score >= 3 ? "Good work. Read the explanations for the ones you missed, then try again with new numbers." : "This is how you learn it. Go back through the lesson tabs, then try again with new numbers.")}
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            <Btn onClick={() => onStart(level)}><RotateCcw size={19} strokeWidth={3} /> {t("Try again")}</Btn>
            {level < 2 && <Btn kind="main" onClick={() => onStart(level + 1)}>{t("Go to level {n}", { n: level + 2 })}</Btn>}
            <Btn onClick={() => onStart(null)}>{t("All levels")}</Btn>
          </div>
        </div>
      ) : (
        <Ask key={at} q={qs[at]} n={at} picked={picked} onPick={answer} head={head} cheer={CHEERS[(at + score) % CHEERS.length]}>
          <Btn kind="main" onClick={next}>{t(at === qs.length - 1 ? "See your score" : "Next question")} <ChevronRight size={21} strokeWidth={3} /></Btn>
        </Ask>
      )}
    </Panel>
  );
}

function Ask({ q, n, picked, onPick, head, cheer, children }: { q: Question; n: number; picked: number | null; onPick: (i: number) => void; head: React.RefObject<HTMLHeadingElement | null>; cheer: string; children: React.ReactNode }) {
  const done = picked !== null;
  const right = done && q.options[picked].correct;
  const graphs = q.options.some((o) => o.graph);
  return (
    <div className="relative">
      <h2 ref={head} tabIndex={-1} className="text-2xl leading-snug outline-none"><span className="sr-only">{t("Question {a} of {b}", { a: n + 1, b: 5 })}. </span><T>{t(q.prompt)}</T></h2>
      {q.visuals.length > 0 && <div className="mt-4 flex flex-wrap items-center gap-5">{q.visuals.map((v, i) => <Show key={i} v={v} />)}</div>}
      <div className={`mt-5 grid gap-3 ${graphs ? "grid-cols-2 lg:grid-cols-4" : "sm:grid-cols-2"}`}>
        {q.options.map((o, i) => {
          const look = !done ? "border-navy bg-white hover:bg-g-soft" : o.correct ? "border-vy bg-vy-soft" : i === picked ? "border-no bg-no-soft" : "border-rule bg-white text-muted";
          return (
            <button key={i} type="button" aria-disabled={done} onClick={() => onPick(i)} className={`flex min-h-14 items-center gap-3 rounded-2xl border-3 p-3 text-left text-lg font-bold transition-colors ${graphs ? "flex-col" : ""} ${look}`}>
              <span className="grid size-8 shrink-0 place-items-center rounded-full border-2 border-current font-head">
                {done && o.correct ? <Check size={18} strokeWidth={4} aria-label={t("Correct answer")} /> : done && i === picked ? <X size={18} strokeWidth={4} aria-label={t("Your answer")} /> : "ABCD"[i]}
              </span>
              {o.text ? <span><T>{t(o.text)}</T></span> : o.graph && <span className="block w-full rounded-lg bg-white"><MiniGraph {...o.graph} name={t("Graph {id}", { id: "ABCD"[i] })} /></span>}
            </button>
          );
        })}
      </div>
      <Confetti fire={right && n + 1} />
      {done && (
        <div className="mt-5 grid gap-4">
          <Note tone={right ? "good" : "bad"} title={t(right ? cheer : "Not quite")}>
            {!right && <p><T>{t(q.options[picked].why ?? "")}</T></p>}
            <ol className="mt-1 grid list-decimal gap-1 pl-6">
              {q.steps.map((s, i) => (
                <motion.li key={i} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.25 + i * 0.35 }}><T>{t(s)}</T></motion.li>
              ))}
            </ol>
          </Note>
          <div>{children}</div>
        </div>
      )}
    </div>
  );
}

function Show({ v }: { v: Visual }) {
  if (v.type === "quote") {
    return <blockquote className="max-w-md rounded-2xl bg-g-soft px-5 py-3 text-lg"><strong className="font-head font-semibold">{t(v.who)}</strong><br /><T>{t(v.text)}</T></blockquote>;
  }
  if (v.type === "graph") {
    const top = v.k * 4 + (v.b ?? 0);
    const ys = top > 12 ? 4 : 2;
    const w = { x0: 0, x1: 5, xs: 1, y0: 0, y1: Math.ceil((top + 1) / ys) * ys, ys };
    if (!v.b) { w.ys = v.k; w.y1 = v.k * 5; }
    return <div className="w-full max-w-sm"><Plane w={w} line={v} dots={[0, 1, 2, 3, 4].map((x) => ({ x, y: v.k * x + (v.b ?? 0) }))} title={t("Graph of {eq}", { eq: `(0, ${v.b ?? 0}), (1, ${v.k + (v.b ?? 0)}), (2, ${v.k * 2 + (v.b ?? 0)})` })} /></div>;
  }
  return (
    <table className="text-center font-math text-xl font-semibold">
      <tbody>
        {[0, 1].map((c) => (
          <tr key={c} className={c ? "text-vy" : "border-b-3 border-navy text-vx"}>
            <th scope="row" className="border-r-3 border-navy px-4 py-2">{"xy"[c]}</th>
            {v.rows.map((r, i) => <td key={i} className={`min-w-14 border-r-2 border-navy/40 px-3 py-2 last:border-r-0 ${r[c] === "?" ? "rounded-lg bg-sun/60 text-navy" : ""}`}>{r[c]}</td>)}
          </tr>
        ))}
      </tbody>
    </table>
  );
}

const MINI: Bounds = { x0: 0, x1: 5, xs: 1, y0: 0, y1: 10, ys: 2 };
function MiniGraph({ k, b = 0, bend, name }: { k: number; b?: number; bend?: boolean; name: string }) {
  const f = (x: number) => (bend ? x * x * 0.5 : k * x + b);
  return <Plane small w={MINI} line={bend ? null : { k, b }} dots={[0, 1, 2, 3, 4].map((x) => ({ x, y: f(x) }))} title={`${name}: ${[0, 1, 2, 3, 4].map((x) => `(${x}, ${f(x)})`).join(", ")}`} />;
}
