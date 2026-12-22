import { useRef, useState } from "react";
import * as motion from "framer-motion/m";
import { ArrowRight, ArrowUp } from "lucide-react";
import { fmt, kx, mul, num, rat, type Rat } from "../lib/rational.ts";
import type { Bounds } from "../lib/plane.ts";
import { t } from "../lib/i18n.ts";
import { play } from "../lib/sound.ts";
import { useSteps } from "../lib/useSteps.ts";
import { Frac, Math_, T } from "../components/math.tsx";
import { Plane, type Dot } from "../components/Plane.tsx";
import { Substitute } from "../components/Work.tsx";
import { K_MAX, KControl, Note, Panel, StepControls } from "../components/ui.tsx";

const CAPTIONS = [
  "We will graph `y = 3x` one point at a time. Press Start.",
  "This is the coordinate plane. `x` goes across and `y` goes up. They meet at the **origin**, (0, 0).",
  "", "", "", "", "",
  "Draw a line. It passes through every point.",
  "**A proportional relationship always graphs as a straight line that passes through the origin (0, 0).**",
  "When `x = 1`, `y = 3`. Therefore, the **unit rate** is 3. The point (1, k) always shows you `k`.",
];
const DEMO: Bounds = { x0: 0, x1: 5, xs: 1, y0: 0, y1: 15, ys: 3 };
const XS = [0, 1, 2, 3, 4];

export function Graphs() {
  return (
    <div className="grid gap-6">
      <Demo />
      <Lab />
    </div>
  );
}

function Demo() {
  const s = useSteps(9, () => 3400);
  const shown = Math.max(0, Math.min(5, s.step - 1));
  const unit = s.step === 9;
  const at = s.step - 2;
  const plotting = at >= 0 && at <= 4;
  const dots: Dot[] = XS.slice(0, shown).map((x) => ({ x, y: 3 * x, label: `(${x}, ${3 * x})`, tone: unit && x === 1 ? "k" : "g" }));
  return (
    <Panel>
      <h2 className="text-2xl sm:text-3xl"><T>{t("Example: Graph `y = 3x` step by step")}</T></h2>
      <div className="mt-4 grid items-start gap-6 lg:grid-cols-[1.2fr_1fr]">
        <div className={`transition-opacity duration-500 ${s.step === 0 ? "opacity-35" : ""}`}>
          <Plane w={DEMO} dots={dots} line={s.step >= 7 ? { k: 3 } : null} drawKey="demo" glowOrigin={s.step === 2 || s.step === 8} unitRate={unit ? "3" : undefined} title={t("Graph of {eq}", { eq: "y = 3x" })} />
        </div>
        <div className="grid min-w-0 gap-4">
          <StepControls s={s} label={t("Graphs")} />
          <div className="min-h-24"><Note id={s.step} tone={s.step >= 8 ? "good" : "info"}><T>{plotting ? t("When `x = {x}`, `y = 3 · {x} = {y}`. Plot ({x}, {y}).", { x: at, y: 3 * at }) : t(CAPTIONS[s.step])}</T></Note></div>
          <PairTable k={rat(3)} upTo={shown} mark={plotting ? at : unit ? 1 : -1} />
          {unit && (
            <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.8 }} className="flex flex-wrap items-center gap-2 text-xl">
              <span className="rounded-xl bg-vx-soft px-3 py-1.5 font-math font-semibold">(1, <span className="text-vk">3</span>)</span>
              <ArrowRight aria-hidden strokeWidth={3} />
              <span className="rounded-xl bg-vk-soft px-3 py-1.5"><Math_>k = 3</Math_></span>
              <ArrowRight aria-hidden strokeWidth={3} />
              <span className="rounded-xl bg-g-soft px-3 py-1.5"><Math_>y = 3x</Math_></span>
            </motion.div>
          )}
        </div>
      </div>
    </Panel>
  );
}

/** x and y side by side, with the unit rate y/x worked out under each column. */
function PairTable({ k, upTo = 5, mark = -1, onPick }: { k: Rat; upTo?: number; mark?: number; onPick?: (x: number) => void }) {
  const box = useRef<HTMLDivElement>(null);
  const onKey = (e: React.KeyboardEvent) => {
    const to = { ArrowRight: Math.min(4, mark + 1), ArrowLeft: Math.max(0, mark - 1), Home: 0, End: 4 }[e.key];
    if (!onPick || to === undefined) return;
    e.preventDefault();
    if (to !== mark) onPick(to);
    box.current?.querySelectorAll("button")[to].focus();
  };
  return (
    <div>
      <div ref={box} className="relative" onKeyDown={onKey}>
        {mark >= 0 && <div aria-hidden className="absolute inset-y-0 rounded-lg bg-sun/45 transition-[left] duration-300" style={{ left: `calc(3rem + ${mark} * (100% - 3rem) / 5)`, width: "calc((100% - 3rem) / 5)" }} />}
        <table className="relative w-full table-fixed border-collapse text-center font-math text-lg font-semibold sm:text-xl">
          <tbody>
            {(["x", "y"] as const).map((v) => (
              <tr key={v} className="border-b-3 border-navy last:border-b-0">
                <th scope="row" className={`w-12 border-r-3 border-navy py-1.5 ${v === "x" ? "text-vx" : "text-vy"}`}>{v}</th>
                {XS.map((x) => {
                  const text = x >= upTo ? "" : v === "x" ? String(x) : fmt(mul(k, rat(x)));
                  return (
                    <td key={x} onClick={onPick && (() => onPick(x))} className={`border-r-2 border-navy/40 last:border-r-0 ${v === "x" ? "text-vx" : "text-vy"} ${onPick ? "cursor-pointer" : ""}`}>
                      {onPick && v === "x" ? <button type="button" className="min-h-11 w-full" aria-pressed={mark === x} tabIndex={mark === x ? 0 : -1} aria-label={`x = ${x}`}>{text}</button> : <span className="block min-h-9 py-1.5">{text}</span>}
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="mt-2 grid h-24 grid-cols-[3rem_repeat(5,minmax(0,1fr))] text-center font-math font-semibold">
        <span className={`self-center text-xl ${upTo > 1 ? "" : "invisible"}`}><Math_>y/x</Math_></span>
        {XS.map((x) => (
          <div key={x} onClick={onPick && (() => onPick(x))} className={onPick ? "cursor-pointer" : ""}>
            {x > 0 && x < upTo && (
              <motion.span className="flex flex-col items-center text-base leading-tight" initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: onPick ? x * 0.08 : 0.7, type: "spring", stiffness: 170, damping: 15 }}>
                <motion.span animate={mark === x ? { y: [0, -4, 0] } : { y: 0 }} transition={mark === x ? { duration: 1, repeat: Infinity } : { duration: 0.2 }}><ArrowUp size={17} strokeWidth={3.5} className="text-vk" aria-hidden /></motion.span>
                <Frac top={<span className="text-vy">{fmt(mul(k, rat(x)))}</span>} bottom={<span className="text-vx">{x}</span>} />
                <span className="mt-0.5">= <span className="text-vk">{fmt(k)}</span></span>
              </motion.span>
            )}
          </div>
        ))}
      </div>
      {upTo > 1 && <p className="mt-2 text-base"><T>{t("`y/x` is the **unit rate**. It is the same in every column. (For `x = 0` there is none, because you can't divide by 0.)")}</T></p>}
    </div>
  );
}

/** The window only changes at 5 and 10, so in between the slope really looks steeper. */
const top = (k: number) => (k > 10 ? 80 : k > 5 ? 40 : 20);

export function LinePlane({ k, setK, mark }: { k: Rat; setK: (k: Rat) => void; mark: number }) {
  const kn = num(k);
  const [held, setHeld] = useState<number | null>(null);
  const y1 = held ?? top(kn);
  return (
    <Plane
      w={{ x0: 0, x1: 5, xs: 1, y0: 0, y1, ys: y1 === 20 ? 4 : y1 / 4 }}
      line={{ k: kn }}
      dots={XS.map((x) => ({ x, y: kn * x, tone: x === mark ? "k" : "g", label: `(${x}, ${fmt(mul(k, rat(x)))})` }))}
      glowOrigin={mark === 0}
      guide={mark ? { x: mark, y: kn * mark } : null}
      onHold={(on) => setHeld(on ? top(kn) : null)}
      onDrag={(x, y) => {
        const next = rat(Math.max(1, Math.min(K_MAX * 2, (y1 / 4) * 2, Math.round((y / x) * 2))), 2);
        if (num(next) !== kn) { play("plot"); setK(next); }
      }}
      title={t("Graph of {eq}", { eq: `y = ${kx(k)}` })}
    />
  );
}

export const ScaleNote = ({ k }: { k: Rat }) => (num(k) > 5 ? <p className="text-base text-muted">{t("The y-axis now goes up to {n} so the points fit.", { n: top(num(k)) })}</p> : null);

function Lab() {
  const [k, setK] = useState(rat(3));
  const [x, setX] = useState(0);
  const kn = num(k);
  return (
    <Panel>
      <h2 className="text-2xl sm:text-3xl">{t("Change k and watch the slope")}</h2>
      <p className="mt-2 max-w-[65ch]">{t("Type a value for k, use the slider, or drag a point up and down.")}</p>
      <div className="mt-4"><KControl k={k} onChange={setK} /></div>
      <div className="mt-5 grid items-start gap-6 lg:grid-cols-[1.2fr_1fr]">
        <div><LinePlane k={k} setK={setK} mark={x} /><ScaleNote k={k} /></div>
        <div className="grid min-w-0 content-start gap-4">
          <div className="rounded-2xl bg-g-soft py-4 text-center">
            <p className="text-3xl"><Math_>{`y = ${kx(k)}`}</Math_></p>
            <p className="mt-2 text-[clamp(2rem,8vw,3rem)] leading-tight"><Substitute k={fmt(k)} x={String(x)} y={fmt(mul(k, rat(x)))} /></p>
          </div>
          <p>{t("Select a column, or use the left and right arrow keys, to put that x into the equation.")}</p>
          <PairTable k={k} mark={x} onPick={(v) => { if (v !== x) { play("plot"); setX(v); } }} />
          <Note id={kn > 3 ? "steep" : kn < 3 ? "flat" : "start"}>
            <T>{t(kn > 3 ? "A larger `k` makes a steeper line, because `y` grows faster." : kn < 3 ? "A smaller `k` makes a flatter line, because `y` grows more slowly." : "Each time `x` goes up by 1, `y` goes up by `k`. Now make `k` larger or smaller.")}</T>
          </Note>
        </div>
      </div>
    </Panel>
  );
}
