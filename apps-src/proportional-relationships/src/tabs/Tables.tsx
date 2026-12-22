import { Fragment, useEffect, useRef, useState } from "react";
import * as motion from "framer-motion/m";
import { Eraser, Plus, Trash2 } from "lucide-react";
import { div, fmt, isZero, kx, mul, num, parseRat, rat } from "../lib/rational.ts";
import { analyze, ratio, type Pair } from "../lib/table.ts";
import { fitBounds } from "../lib/plane.ts";
import { t } from "../lib/i18n.ts";
import { play } from "../lib/sound.ts";
import { useSteps } from "../lib/useSteps.ts";
import { Frac, Math_, T } from "../components/math.tsx";
import { Plane } from "../components/Plane.tsx";
import { Simplify } from "../components/Work.tsx";
import { Btn, Confetti, Note, NumInput, Panel, StepControls } from "../components/ui.tsx";

const DEMO: Pair[] = [[1, 3], [4, 12], [7, 21]].map(([x, y]) => ({ x: rat(x), y: rat(y) }));
const CAPTIONS = [
  "Is this table proportional? Find `y/x` in every row to find out.",
  "When `x` is 1, the bottom of the fraction is already 1. So `y/x` is 3.",
  "Divide the top and the bottom by 4. The answer is 3 again.",
  "Divide the top and the bottom by 7. Still 3.",
  "All three ratios are equal, so the relationship **is proportional** and `k = 3`.",
  "Put `k` into `y = kx`. The equation for this table is `y = 3x`.",
];

export function Tables() {
  return (
    <div className="grid gap-6">
      <Demo />
      <Builder />
    </div>
  );
}

const TH = "border-b-3 border-navy px-2 py-2 text-center font-math text-2xl font-semibold";
const BAR = "border-r-3";

function Demo() {
  const s = useSteps(5, (step) => (step === 2 || step === 3 ? 3800 : 3000));
  return (
    <Panel className="relative">
      <h2 className="text-2xl sm:text-3xl">{t("Example: Divide y by x in every row")}</h2>
      <div className="mt-4"><StepControls s={s} label={t("Tables")} /></div>
      <div className="mt-4 min-h-14"><Note tone={s.step >= 4 ? "good" : "info"} id={s.step}><T>{t(CAPTIONS[s.step])}</T></Note></div>
      <table className="mt-4 w-full border-collapse">
        <thead>
          <tr>
            <th scope="col" className={`${TH} ${BAR} w-1/4 text-vx md:w-[13%]`}>x</th>
            <th scope="col" className={`${TH} ${BAR} w-1/4 text-vy md:w-[13%]`}>y</th>
            <th scope="col" className={`${TH} md:w-[22%]`}><Math_>y/x</Math_></th>
            <td className="hidden md:table-cell" />
          </tr>
        </thead>
        <tbody>
          {DEMO.map((p, i) => {
            const open = s.step > i;
            const glow = s.step === i + 1 ? "bg-sun/45" : "";
            return (
              <Fragment key={i}>
                <tr className={`font-math text-2xl font-semibold transition-colors ${glow}`}>
                  <td className={`border-navy text-center text-vx ${BAR}`}>{fmt(p.x)}</td>
                  <td className={`border-navy text-center text-vy ${BAR}`}>{fmt(p.y)}</td>
                  <td className="h-20 text-center md:h-36">
                    {open ? (
                      <motion.span className="inline-flex items-center gap-2" initial={{ opacity: 0, x: -50 }} animate={{ opacity: 1, x: 0 }}>
                        <Frac top={<span className="text-vy">{fmt(p.y)}</span>} bottom={<span className="text-vx">{fmt(p.x)}</span>} /> =
                        <motion.span className={`rounded-lg px-2 text-vk transition-colors duration-500 ${s.step >= 4 ? "bg-vk-soft" : ""}`} initial={{ opacity: 0 }} animate={{ opacity: 1, scale: s.step === 4 ? [1, 1.35, 1] : 1 }} transition={{ opacity: { delay: i ? 2.6 : 1.8 }, scale: { delay: i * 0.2, duration: 0.6 } }}>{fmt(ratio(p)!)}</motion.span>
                      </motion.span>
                    ) : <span className="text-muted">?</span>}
                  </td>
                  <td className="hidden md:table-cell">
                    {open && <div className="flex items-center gap-4"><RowArrow /><Simplify {...p} /></div>}
                  </td>
                </tr>
                {open && (
                  <tr className={`transition-colors md:hidden ${glow}`}><td colSpan={3} className="px-3 pb-2"><Simplify {...p} /></td></tr>
                )}
              </Fragment>
            );
          })}
        </tbody>
      </table>
      <Confetti fire={s.step === 4 && "demo"} />
    </Panel>
  );
}

/** Leads the eye from a table row to its working. */
const RowArrow = () => (
  <svg viewBox="0 0 90 24" className="w-[90px] shrink-0" fill="none" stroke="#b84500" strokeWidth={4} strokeLinecap="round" strokeLinejoin="round" aria-hidden>
    <motion.path d="M3 12H84" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 0.4 }} />
    <motion.path d="M74 3L85 12L74 21" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.35 }} />
  </svg>
);

type Row = { id: number; x: string; y: string };
let nextId = 0;
const blank = (): Row => ({ id: nextId++, x: "", y: "" });

function Builder() {
  const [list, setList] = useState<Row[]>(() => [blank(), blank(), blank()]);
  const parsed = list.map((r) => ({ x: parseRat(r.x), y: parseRat(r.y) }));
  const full = parsed.map((p, row) => ({ ...p, row })).filter((p): p is Pair & { row: number } => !!p.x && !!p.y);
  const v = analyze(full);
  const name = (i: number) => full[i].row + 1;
  const pts = full.map((p) => ({ x: num(p.x), y: num(p.y), id: p.row }));
  const usable = full.filter((p) => !isZero(p.x));
  const won = v.kind === "proportional" ? `${fmt(v.k)}/${full.length}` : false;

  const before = useRef(won);
  useEffect(() => {
    if (won && won !== before.current) play("win");
    before.current = won;
  }, [won]);

  const edit = (id: number, part: Partial<Row>) => setList(list.map((r) => (r.id === id ? { ...r, ...part } : r)));

  let verdict;
  if (v.kind === "proportional") {
    verdict = (
      <Note tone="good" title={t("Proportional")} id={String(won)}>
        <T>{t("Every row gives `k = {k}`, so the equation is `y = {kx}`.", { k: fmt(v.k), kx: kx(v.k) })}</T>
      </Note>
    );
  } else if (v.kind === "different") {
    const a = full[v.first];
    const b = full[v.other];
    const ka = ratio(a)!;
    verdict = (
      <Note tone="bad" title={t("Not proportional")} id={`d${v.first}${v.other}${fmt(ka)}`}>
        <T>{t("Row {a} gives `{ka}`, but row {b} gives `{kb}`. No single `k` works for the whole table. To match row {a}, `x = {x}` would need `y = {y}`.", { a: name(v.first), b: name(v.other), ka: fmt(ka), kb: fmt(ratio(b)!), x: fmt(b.x), y: fmt(mul(ka, b.x)) })}</T>
      </Note>
    );
  } else if (v.kind === "misses-origin") {
    verdict = (
      <Note tone="bad" title={t("Not proportional")} id="origin">
        <T>{t("In row {a}, `x` is 0 but `y` is {y}. Any `k` times 0 is 0, so `y` would have to be 0.", { a: name(v.row), y: fmt(full[v.row].y) })}</T>
      </Note>
    );
  } else if (v.kind === "zero") {
    verdict = <Note id="zero"><T>{t("Every `y` is 0, so `k` would be 0. A constant of proportionality can't be 0. Try some other values.")}</T></Note>;
  } else {
    verdict = <Note id="more">{t("Fill in at least two rows with different x values to compare their ratios.")}</Note>;
  }
  const main = usable.length ? div(usable[0].y, usable[0].x) : null;

  return (
    <Panel className="relative">
      <h2 className="text-2xl sm:text-3xl">{t("Build your own table")}</h2>
      <p className="mt-2">{t("Type your own numbers. The ratios, the answer and the graph update as you type.")}</p>
      <div className="mt-5 grid items-start gap-6 lg:grid-cols-[1.1fr_1fr]">
        <div className="min-w-0">
          <table className="w-full border-collapse">
            <thead>
              <tr>
                <th scope="col" className={`${TH} ${BAR} text-vx`}>x</th>
                <th scope="col" className={`${TH} ${BAR} text-vy`}>y</th>
                <th scope="col" className={`${TH} w-[34%]`}><Math_>y/x</Math_></th>
                <td className="w-11" />
              </tr>
            </thead>
            <tbody>
              {list.map((r, i) => {
                const { x, y } = parsed[i];
                const q = x && y ? ratio({ x, y }) : null;
                const odd = q && main && (q.n !== main.n || q.d !== main.d);
                return (
                  <motion.tr key={r.id} initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                    <td className={`border-navy px-2 py-1.5 text-center ${BAR}`}><NumInput tone="x" className="!w-full max-w-24" label={t("{v} in row {n}", { v: "x", n: i + 1 })} value={r.x} invalid={!x && r.x !== ""} onChange={(next) => edit(r.id, { x: next })} /></td>
                    <td className={`border-navy px-2 py-1.5 text-center ${BAR}`}><NumInput tone="y" className="!w-full max-w-24" label={t("{v} in row {n}", { v: "y", n: i + 1 })} value={r.y} invalid={!y && r.y !== ""} onChange={(next) => edit(r.id, { y: next })} /></td>
                    <td className="h-16 text-center font-math text-xl font-semibold whitespace-nowrap">
                      {q && x && y ? <><Frac className="text-[0.85em]" top={<span className="text-vy">{fmt(y)}</span>} bottom={<span className="text-vx">{fmt(x)}</span>} /> = <span className={odd ? "text-no" : "text-vk"}>{fmt(q)}</span></>
                        : x && y && isZero(x) ? <span className="font-body text-sm leading-tight whitespace-normal text-muted">{t("can't divide by 0")}</span> : <span className="text-muted">?</span>}
                    </td>
                    <td>
                      <button type="button" aria-label={t("Remove row {n}", { n: i + 1 })} disabled={list.length <= 2} onClick={() => { play("tap"); setList(list.filter((o) => o.id !== r.id)); }} className="grid size-11 place-items-center rounded-xl hover:bg-no-soft disabled:opacity-30"><Trash2 size={20} /></button>
                    </td>
                  </motion.tr>
                );
              })}
            </tbody>
          </table>
          <div className="mt-4 flex flex-wrap gap-3">
            <Btn disabled={list.length >= 7} onClick={() => { play("tap"); setList([...list, blank()]); }}><Plus size={20} strokeWidth={3} /> {t("Add a row")}</Btn>
            <Btn onClick={() => { play("tap"); setList([blank(), blank(), blank()]); }}><Eraser size={20} strokeWidth={2.5} /> {t("Clear table")}</Btn>
          </div>
        </div>
        <div className="grid min-w-0 gap-4">
          {verdict}
          <Plane w={fitBounds(pts)} dots={pts} line={v.kind === "proportional" ? { k: num(v.k) } : null} drawKey={won || "none"} title={t("Graph of the points in your table")} />
          {full.length > 0 && <p className="text-center">{t(v.kind === "proportional" ? "Equal ratios put every point on one line through (0, 0)." : "These are the points from your table. A line appears when all the ratios match.")}</p>}
        </div>
      </div>
      {usable.length > 0 && (
        <div className="mt-6">
          <h3 className="text-xl">{t("Simplify each ratio")}</h3>
          <div className="mt-2 grid gap-x-8 gap-y-6 md:grid-cols-2">
            {usable.map((p) => {
              const q = div(p.y, p.x);
              return <Simplify key={p.row} y={p.y} x={p.x} wrong={!!main && (q.n !== main.n || q.d !== main.d)} />;
            })}
          </div>
        </div>
      )}
      <Confetti fire={won} />
    </Panel>
  );
}
