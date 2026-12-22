import { useState } from "react";
import * as motion from "framer-motion/m";
import { Check, X } from "lucide-react";
import type { Bounds } from "../lib/plane.ts";
import { t } from "../lib/i18n.ts";
import { play } from "../lib/sound.ts";
import { Frac, Math_, T } from "../components/math.tsx";
import { Plane } from "../components/Plane.tsx";
import { Btn, Confetti, Note, Panel, TapHint } from "../components/ui.tsx";

const W: Bounds = { x0: 0, x1: 5, xs: 1, y0: 0, y1: 12, ys: 2 };
const MESSY = [1, 5, 3, 9, 6];

export function Characteristics() {
  return (
    <div className="grid gap-6">
      <Straight />
      <Origin />
      <Shift />
    </div>
  );
}

function Straight() {
  const [lined, setLined] = useState(false);
  const [used, setUsed] = useState(false);
  const flip = () => { play(lined ? "tap" : "win"); setLined(!lined); setUsed(true); };
  return (
    <Panel>
      <div className="grid items-center gap-6 md:grid-cols-2">
        <div className="grid gap-4">
          <h2 className="text-2xl sm:text-3xl">{t("1. The points form a straight line")}</h2>
          <p>{t("In a proportional relationship, every step across changes y by the same amount. That puts all the points on one line.")}</p>
          <Note tone={lined ? "good" : "bad"} id={String(lined)}>
            {t(lined ? "Each step of 1 across goes up by 2. The points line up." : "These points go up and down by different amounts. No straight line goes through all of them.")}
          </Note>
          <div><Btn kind="main" onClick={flip}>{t(lined ? "Scatter the points" : "Line up the points")}</Btn></div>
        </div>
        <button type="button" onClick={flip} aria-label={t(lined ? "Scatter the points" : "Line up the points")} className="relative rounded-2xl border-3 border-dashed border-g/50 p-2 transition-colors hover:border-g hover:bg-g-soft/50">
          <Plane w={W} dots={MESSY.map((y, x) => ({ x, y: lined ? 2 * x : y, id: x, tone: lined ? "g" : "no" }))} line={lined ? { k: 2 } : null} drawKey="straight" title={t("Graph of {eq}", { eq: lined ? "y = 2x" : "(0, 1), (1, 5), (2, 3), (3, 9), (4, 6)" })} />
          {!used && <span className="absolute inset-x-0 top-3 flex justify-center"><TapHint>{t("Tap the graph to line up the points")}</TapHint></span>}
        </button>
      </div>
    </Panel>
  );
}

function Origin() {
  const [pick, setPick] = useState<"A" | "B" | null>(null);
  const graphs = [{ id: "A" as const, k: 2, b: 0 }, { id: "B" as const, k: 2, b: 3 }];
  return (
    <Panel className="relative">
      <h2 className="text-2xl sm:text-3xl">{t("2. The line passes through the origin (0, 0)")}</h2>
      <p className="mt-2 text-lg">{t("Which graph represents a proportional relationship?")}</p>
      <div className="mt-3 flex min-h-12 items-center">
        {pick === null ? <TapHint>{t("Tap a graph to answer")}</TapHint> : <p className="text-muted">{t("Tap the other graph to compare.")}</p>}
      </div>
      <div className="mt-2 grid gap-5 sm:grid-cols-2">
        {graphs.map((g) => {
          const right = g.b === 0;
          const on = pick === g.id;
          return (
            <motion.button
              key={g.id}
              type="button"
              aria-pressed={on}
              whileHover={{ y: -4 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => { setPick(g.id); play(right ? "win" : "oops"); }}
              className={`rounded-2xl border-3 p-3 text-center transition-colors ${on ? (right ? "border-vy bg-vy-soft" : "border-no bg-no-soft") : "border-navy bg-white shadow-hard hover:bg-g-soft"}`}
            >
              <span className="flex items-center justify-between font-head text-xl font-semibold">{t("Graph {id}", { id: g.id })}{on && (right ? <Check strokeWidth={4} className="text-vy" aria-hidden /> : <X strokeWidth={4} className="text-no" aria-hidden />)}</span>
              <span className="mt-2 block rounded-xl bg-white">
                <Plane w={W} line={g} dots={[0, 1, 2, 3, 4].map((x) => ({ x, y: g.k * x + g.b }))} glowOrigin={pick !== null} title={t("Graph of {eq}", { eq: g.b ? "y = 2x + 3" : "y = 2x" })} />
              </span>
              <span className={`mt-3 inline-block rounded-xl border-3 border-navy px-5 py-2 font-extrabold ${on ? (right ? "bg-vy text-white" : "bg-no text-white") : "bg-g text-white"}`}>
                {t(on ? (right ? "Correct!" : "Not quite") : "Choose Graph {id}", { id: g.id })}
              </span>
            </motion.button>
          );
        })}
      </div>
      <Confetti fire={pick === "A" && "A"} />
      {pick && (
        <div className="mt-5">
          {pick === "A" ? (
            <Note tone="good" id="A" title={t("Yes, Graph A")}>{t("Its points form a straight line, and the line goes through (0, 0). It has both characteristics.")}</Note>
          ) : (
            <Note tone="bad" id="B" title={t("Not Graph B")}>{t("Graph B is straight, but look at the yellow ring. When x is 0, y is 3, so the line misses the origin. Try the other graph.")}</Note>
          )}
        </div>
      )}
    </Panel>
  );
}

function Shift() {
  const [b, setB] = useState(3);
  const [used, setUsed] = useState(false);
  return (
    <Panel>
      <div className="grid items-center gap-6 md:grid-cols-2">
        <div className="grid gap-4">
          <h2 className="text-2xl sm:text-3xl">{t("A straight line alone is not enough")}</h2>
          <p>{t("Slide the line up and down. It stays straight the whole time, but the ratios only match when it goes through the origin.")}</p>
          <div className="rounded-2xl border-3 border-dashed border-g/50 p-4">
            {!used && <div className="mb-3"><TapHint>{t("Drag the slider to 0")}</TapHint></div>}
            <label className="block font-bold">
              {t("Where the line starts on the y-axis: {b}", { b })}
              <input type="range" min={0} max={4} value={b} onChange={(e) => { setUsed(true); setB(Number(e.target.value)); play(e.target.value === "0" ? "win" : "plot"); }} className="mt-1 block h-10 w-full !accent-g" />
            </label>
          </div>
          <table className="w-full border-collapse text-center font-math text-xl font-semibold">
            <thead><tr>{[["x", "text-vx border-r-3"], ["y", "text-vy border-r-3"], ["y/x", ""]].map(([h, c]) => <th key={h} scope="col" className={`w-1/3 border-b-3 border-navy py-1 ${c}`}><Math_>{h}</Math_></th>)}</tr></thead>
            <tbody>
              {[1, 2, 4].map((x) => (
                <tr key={x}>
                  <td className="border-r-3 border-navy text-vx">{x}</td>
                  <td className="border-r-3 border-navy text-vy">{2 * x + b}</td>
                  <td className="py-1"><Frac className="text-[0.8em]" top={2 * x + b} bottom={x} /> = <span className={b === 0 ? "text-vk" : "text-no"}>{(2 * x + b) / x}</span></td>
                </tr>
              ))}
            </tbody>
          </table>
          <Note tone={b === 0 ? "good" : "bad"} id={String(b === 0)} title={t(b === 0 ? "Proportional" : "Straight, but not proportional")}>
            <T>{t(b === 0 ? "The line goes through (0, 0) and every ratio is 2, so `y = 2x`." : "The line misses (0, 0), so the ratios are all different.")}</T>
          </Note>
        </div>
        <Plane w={W} line={{ k: 2, b }} glowOrigin dots={[0, 1, 2, 4].map((x) => ({ x, y: 2 * x + b, id: x, tone: b === 0 ? "g" : "no" }))} title={t("Graph of {eq}", { eq: b ? `y = 2x + ${b}` : "y = 2x" })} />
      </div>
    </Panel>
  );
}
