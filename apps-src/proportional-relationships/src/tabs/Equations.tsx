import { useEffect, useState, type ReactNode } from "react";
import { useReducedMotion } from "framer-motion";
import * as motion from "framer-motion/m";
import { Pause, Play, RotateCcw } from "lucide-react";
import { approx, div, fmt, isZero, kx, mul, parseRat, type Rat } from "../lib/rational.ts";
import { multiplyLines, simplify } from "../lib/work.ts";
import { t } from "../lib/i18n.ts";
import { play } from "../lib/sound.ts";
import { useSteps, useTimeline } from "../lib/useSteps.ts";
import { Frac, Math_, T } from "../components/math.tsx";
import { LongDivision, longDivisionTime, Simplify, Swap } from "../components/Work.tsx";
import { Btn, Confetti, Note, NumInput, Panel, StepControls } from "../components/ui.tsx";

const STORIES = [
  { x: "4", y: "12", name: "4 tickets cost $12", unit: "Here `k` means {k} dollars for each ticket." },
  { x: "3", y: "24", name: "24 miles in 3 hours", unit: "Here `k` means {k} miles in each hour." },
  { x: "6", y: "15", name: "15 cups of flour for 6 cakes", unit: "Here `k` means {k} cups for each cake." },
  { x: "8", y: "2", name: "8 laps is 2 miles", unit: "Here `k` means {k} miles for each lap." },
];

export function Equations() {
  return (
    <div className="grid gap-6">
      <Formula />
      <FindK />
      <UseIt />
    </div>
  );
}

const PARTS = [
  { v: "y", name: "Output value", about: "The number you get, like the total cost.", ink: "text-vy", soft: "bg-vy-soft", edge: "border-vy" },
  { v: "k", name: "Constant of proportionality", about: "The one number that always multiplies x. It never changes.", ink: "text-vk", soft: "bg-vk-soft", edge: "border-vk" },
  { v: "x", name: "Input value", about: "The number you start with, like how many tickets you buy.", ink: "text-vx", soft: "bg-vx-soft", edge: "border-vx" },
];

/** y, then k, then x: each grows while its meaning lights up. */
function Formula() {
  const calm = useReducedMotion();
  const [on, setOn] = useState(0);
  const [going, setGoing] = useState(!calm);
  useEffect(() => {
    if (!going) return;
    const timer = setTimeout(() => setOn((on + 1) % 3), 3000);
    return () => clearTimeout(timer);
  }, [on, going]);
  const choose = (i: number) => { play("tap"); setOn(i); setGoing(false); };
  const letter = (i: number) => (
    <motion.button type="button" aria-label={`${PARTS[i].v}: ${t(PARTS[i].name)}`} aria-pressed={on === i} onClick={() => choose(i)} className={`inline-block rounded-2xl px-[0.03em] ${PARTS[i].ink}`} animate={{ scale: on === i ? 1.15 : 1, opacity: on === i ? 1 : 0.55 }} transition={{ type: "spring", stiffness: 220, damping: 16 }}>
      {PARTS[i].v}
    </motion.button>
  );
  return (
    <div className="grid items-center gap-6 lg:grid-cols-[auto_1fr]">
      <div className="text-center">
        <p className="px-4 font-math text-[clamp(5rem,16vw,9rem)] leading-none font-semibold">{letter(0)} = {letter(1)}{letter(2)}</p>
        <button type="button" onClick={() => { play("tap"); setGoing(!going); }} className="mt-5 inline-flex min-h-11 items-center gap-2 rounded-full px-4 font-bold text-muted hover:bg-g-soft">
          {going ? <Pause size={17} strokeWidth={3} /> : <Play size={17} strokeWidth={3} />} {t(going ? "Pause" : "Play")}
        </button>
      </div>
      <dl className="grid gap-2">
        {PARTS.map((p, i) => (
          <div key={p.v} onClick={() => choose(i)} className={`flex cursor-pointer items-center gap-4 rounded-2xl border-3 p-2.5 transition-colors duration-500 ${on === i ? `${p.soft} ${p.edge}` : "border-transparent"}`}>
            <dt className={`grid size-14 shrink-0 place-items-center rounded-2xl font-math text-3xl font-semibold ${p.ink} ${on === i ? "bg-white" : p.soft}`}>{p.v}</dt>
            <dd><strong className="font-head text-xl font-semibold">{t(p.name)}</strong><br />{t(p.about)}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}

function FindK() {
  const [x, setX] = useState("4");
  const [y, setY] = useState("12");
  const rx = parseRat(x);
  const ry = parseRat(y);
  const k = rx && ry && !isZero(rx) ? div(ry, rx) : null;
  const ok = k !== null && !isZero(k);
  const parts = ok && rx && ry ? simplify(ry, rx) : null;
  const s = useSteps(6, (step) => (step === 3 ? 4200 : step === 4 && ok && rx && ry ? longDivisionTime(ry, rx) + 1600 : 2600));
  const story = STORIES.find((o) => o.x === x && o.y === y);

  const set = (nx: string, ny: string) => {
    setX(nx);
    setY(ny);
    s.reset();
  };

  let problem = "";
  if (!rx || !ry) problem = "Type a number in both boxes. Decimals and fractions like 3/4 work too.";
  else if (isZero(rx)) problem = "x can't be 0 here. To find k you divide by x, and nothing can be divided by 0.";
  else if (isZero(ry)) problem = "If y is 0 while x is not, k would be 0. A constant of proportionality can't be 0, so try another y.";

  return (
    <Panel>
      <h2 className="text-2xl sm:text-3xl">{t("Examples: Find k from one pair of numbers")}</h2>
      <p className="mt-2 max-w-[65ch]"><T>{t("Since `y = kx`, dividing `y` by `x` tells you `k`. Pick a story or type your own numbers.")}</T></p>
      <div className="mt-4 flex flex-wrap gap-2">
        {STORIES.map((o) => (
          <button key={o.name} type="button" aria-pressed={o === story} onClick={() => { play("tap"); set(o.x, o.y); }} className="min-h-11 rounded-full border-2 border-navy bg-white px-4 font-bold hover:bg-g-soft aria-pressed:bg-g aria-pressed:text-white">
            {t(o.name)}
          </button>
        ))}
      </div>

      <div className="mt-5 grid gap-6 lg:grid-cols-[190px_1fr]">
        <div className="flex flex-wrap content-start gap-4 lg:flex-col">
          <label className="flex items-center gap-2 font-math text-3xl font-semibold"><span className="w-5 text-vx">x</span> = <NumInput tone="x" label={t("Value of {v}", { v: "x" })} value={x} invalid={!rx || isZero(rx)} onChange={(v) => set(v, y)} /></label>
          <label className="flex items-center gap-2 font-math text-3xl font-semibold"><span className="w-5 text-vy">y</span> = <NumInput tone="y" label={t("Value of {v}", { v: "y" })} value={y} invalid={!ry || isZero(ry)} onChange={(v) => set(x, v)} /></label>
        </div>

        {ok && rx && ry && k && parts ? (
          <div className="relative min-w-0">
            <StepControls s={s} label={t("Equations")} />
            <ol className="mt-4 grid content-start gap-3">
              <Line n={1} at={s.step} text={t("Start with the formula.")}>
                <span className="text-vk">k</span> = <Frac top={<span className="text-vy">y</span>} bottom={<span className="text-vx">x</span>} />
              </Line>
              <Line n={2} at={s.step} text={t("Put your numbers in place of y and x.")}>
                <span className="text-vk">k</span> = <Frac top={<Drop tone="text-vy">{fmt(ry)}</Drop>} bottom={<Drop tone="text-vx" late>{fmt(rx)}</Drop>} />
              </Line>
              <Line n={3} at={s.step} title={t("Way 1: Simplify the fraction")} text={
                parts.g > 1 ? t("Divide the top and the bottom by the same number, {g}.", { g: parts.g })
                  : parts.scale > 1 ? t("Multiply the top and the bottom by {g} to get whole numbers.", { g: parts.scale })
                    : t("This fraction is already in simplest form.")
              }>
                <Simplify y={ry} x={rx} lead={false} />
              </Line>
              <Line n={4} at={s.step} title={t("Way 2: Long division")} text={t("Divide {a} by {b}. Bring down one digit at a time.", { a: String(Math.abs(parts.Y)), b: parts.X })}>
                <LongDivision y={ry} x={rx} />
              </Line>
              <Line n={5} at={s.step} text={t("Both ways give the same k.")}>
                <span className="text-vk">k</span> = <Pop>{fmt(k)}</Pop>
                {approx(k) && <span className="ml-2 text-base text-muted">≈ {approx(k)}</span>}
              </Line>
              <Line n={6} at={s.step} text={`${t("Write the equation. Put `k` in front of `x`.")} ${story ? t(story.unit, { k: fmt(k) }) : ""}`}>
                <span className="text-4xl"><Math_>{`y = ${kx(k)}`}</Math_></span>
              </Line>
            </ol>
            <Confetti fire={s.step === 6 && `${x}/${y}`} />
          </div>
        ) : (
          <Note tone="bad" id={problem}>{problem && t(problem)}</Note>
        )}
      </div>
    </Panel>
  );
}

function Line({ n, at, title, text, children }: { n: number; at: number; title?: string; text: string; children: ReactNode }) {
  if (at < n) return null;
  return (
    <motion.li initial={{ opacity: 0, x: -16 }} animate={{ opacity: 1, x: 0 }} className={`rounded-xl px-4 py-3 transition-colors duration-300 ${at === n ? "bg-g-soft" : "bg-transparent"} ${title ? "" : "flex flex-wrap items-center gap-x-5 gap-y-2"}`}>
      {title ? (
        <>
          <p><strong className="font-head text-xl font-semibold">{title}</strong><br /><T>{text}</T></p>
          <div className="mt-2">{children}</div>
        </>
      ) : (
        <>
          <span className="min-w-40 font-math text-3xl font-semibold">{children}</span>
          <span className="min-w-48 flex-1"><T>{text}</T></span>
        </>
      )}
    </motion.li>
  );
}

const Drop = ({ children, tone, late }: { children: ReactNode; tone: string; late?: boolean }) => (
  <motion.span className={`inline-block ${tone}`} initial={{ x: -150, y: late ? -60 : 0, scale: 1.4, opacity: 0 }} animate={{ x: 0, y: 0, scale: 1, opacity: 1 }} transition={{ type: "spring", stiffness: 90, damping: 15, delay: late ? 0.6 : 0.15 }}>
    {children}
  </motion.span>
);
const Pop = ({ children }: { children: ReactNode }) => (
  <motion.span className="inline-block rounded-xl bg-vk-soft px-3 text-vk" initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: "spring", stiffness: 260, damping: 14, delay: 0.3 }}>
    {children}
  </motion.span>
);

function UseIt() {
  const [k, setK] = useState("");
  const [x, setX] = useState("");
  const [again, setAgain] = useState(0);
  const rk = parseRat(k);
  const rx = parseRat(x);
  const badK = k !== "" && (!rk || isZero(rk));
  const badX = x !== "" && !rx;
  const a = rk && !badK ? rk : null;
  return (
    <Panel>
      <h2 className="text-2xl sm:text-3xl">{t("Now use your equation")}</h2>
      <p className="mt-2 max-w-[65ch]"><T>{t("Type a value for `k` and a value for `x`. Watch them move into `y = kx`, then follow the multiplication to find `y`.")}</T></p>
      <div className="mt-5 grid gap-6 lg:grid-cols-[190px_1fr]">
        <div className="flex flex-wrap content-start gap-4 lg:flex-col">
          <label className="flex items-center gap-2 font-math text-3xl font-semibold"><span className="w-5 text-vk">k</span> = <NumInput tone="k" label={t("Value of {v}", { v: "k" })} value={k} invalid={badK} onChange={setK} /></label>
          <label className="flex items-center gap-2 font-math text-3xl font-semibold"><span className="w-5 text-vx">x</span> = <NumInput tone="x" label={t("Value of {v}", { v: "x" })} value={x} invalid={badX} onChange={setX} /></label>
          {a && rx && <Btn onClick={() => { play("tap"); setAgain(again + 1); }}><RotateCcw size={18} strokeWidth={3} /> {t("Watch again")}</Btn>}
        </div>
        <div className="min-w-0 rounded-2xl bg-g-soft px-4 py-6 text-center">
          {a && rx ? <Multiply key={again} k={a} x={rx} /> : (
            <>
              <p className="font-math text-6xl font-semibold sm:text-7xl"><span className="text-vy">y</span> = <Swap tone="text-vk">{a ? fmt(a) : "k"}</Swap>{a ? " · " : ""}<Swap tone="text-vx">{rx ? fmt(rx) : "x"}</Swap></p>
              <p className="mt-4">
                {badK && rk ? t("k can't be 0. Try another number.") : badK || badX ? t("Type a number. Decimals and fractions like 3/4 work too.") : <T>{t(a ? "Now type a value for `x`." : rx ? "Now type a value for `k`." : "Type both numbers to begin.")}</T>}
              </p>
            </>
          )}
        </div>
      </div>
    </Panel>
  );
}

function Multiply({ k, x }: { k: Rat; x: Rat }) {
  const lines = multiplyLines(k, x);
  const last = 2300 + lines.length * 1300;
  // The first wait also gives the student time to finish typing.
  const stage = useTimeline(`${fmt(k)}|${fmt(x)}`, [700, 1400, ...lines.map((_, i) => 2300 + i * 1300), last]);
  const y = mul(k, x);
  const done = stage >= lines.length + 3;
  const inK = stage >= 1;
  const par = (s: string) => (s.startsWith("−") ? `(${s})` : s);
  useEffect(() => { if (done) play("win"); else if (stage > 0) play("step"); }, [stage, done]);
  return (
    <div>
      <p className="font-math text-5xl font-semibold sm:text-7xl">
        <span className="text-vy">y</span> = <Swap tone="text-vk">{inK ? fmt(k) : "k"}</Swap>{inK ? " · " : ""}<Swap tone="text-vx">{stage >= 2 ? par(fmt(x)) : "x"}</Swap>
      </p>
      <div className="mt-4 grid justify-items-center gap-2 font-math text-2xl font-semibold">
        {lines.slice(0, Math.max(0, stage - 2)).map((l, i) => (
          <motion.p key={i} initial={{ opacity: 0, y: -14 }} animate={{ opacity: 1, y: 0 }} className="max-w-full">
            <span className="text-vy">y</span> = {typeof l === "string" ? l : <Frac top={l.top} bottom={l.bottom} />}
          </motion.p>
        ))}
        {done && (
          <motion.p initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: "spring", stiffness: 240, damping: 14 }} className="mt-1 rounded-2xl border-3 border-vy bg-vy-soft px-6 py-2 text-5xl text-vy">
            y = {fmt(y)}{approx(y) && <span className="text-2xl"> ≈ {approx(y)}</span>}
          </motion.p>
        )}
      </div>
      {done && <p className="mt-3"><T>{t(isZero(x) ? "Any number times 0 is 0. Every proportional relationship starts at (0, 0)." : "When `x` is {x}, `y` is {y}.", { x: fmt(x), y: fmt(y) })}</T></p>}
    </div>
  );
}
