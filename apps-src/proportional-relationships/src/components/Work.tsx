import { AnimatePresence } from "framer-motion";
import * as motion from "framer-motion/m";
import { approx, div, fmt, type Rat } from "../lib/rational.ts";
import { longDivision, simplify } from "../lib/work.ts";
import { useTimeline } from "../lib/useSteps.ts";
import { t } from "../lib/i18n.ts";

const X = "#1b5fd0";
const Y = "#0a7747";
const K = "#b84500";
const RED = "#b3261e";
const INK = "#1e2140";
const text = { fontFamily: "Fredoka, Nunito, sans-serif", fontWeight: 600 } as const;
const show = (delay: number) => ({ initial: { opacity: 0 }, animate: { opacity: 1 }, transition: { delay, duration: 0.35 } });

/** y/x = 21/7 = 3/1 = 3, with ÷7 arrows over the top and under the bottom. */
export function Simplify({ y, x, lead = true, wrong }: { y: Rat; x: Rat; lead?: boolean; wrong?: boolean }) {
  const { scale, Y: big, X: low, g } = simplify(y, x);
  const k = div(y, x);
  const s = (n: number) => String(n).replace("-", "−");
  const fracs: { top: string; bottom: string; op?: string }[] = [];
  if (lead) fracs.push({ top: "y", bottom: "x" });
  fracs.push({ top: fmt(y), bottom: fmt(x) });
  if (scale > 1) fracs.push({ top: s(big), bottom: s(low), op: `× ${scale}` });
  if (g > 1) fracs.push({ top: s(big / g), bottom: s(low / g), op: `÷ ${g}` });

  const wide = (f: { top: string; bottom: string }) => Math.max(f.top.length, f.bottom.length) * 15 + 14;
  let at = 4;
  const placed = fracs.map((f, i) => {
    const gap = i === 0 ? 0 : f.op ? 64 : 34;
    const w = wide(f);
    const left = at + gap;
    const prev = at;
    at = left + w;
    return { ...f, mid: left + w / 2, w, eq: (prev + left) / 2, delay: i * 0.7 + (f.op ? 0.3 : 0) };
  });
  const last = placed[placed.length - 1];
  const about = approx(k);
  const answer = about ?? fmt(k);
  const end = last.delay + 0.6;
  const total = at + 34 + answer.length * 16 + 22;
  const said = `${placed.map((f) => `${f.top}/${f.bottom}`).join(" = ")} ${about ? "≈" : "="} ${answer}`;

  return (
    <svg key={said} viewBox={`0 0 ${total} 142`} style={{ width: "100%", maxWidth: total }} role="img" aria-label={said} {...text} fontSize={27} textAnchor="middle">
      {placed.map((f, i) => {
        const from = placed[i - 1]?.mid;
        const sym = f.top === "y";
        return (
          <g key={i}>
            {i > 0 && <motion.text x={f.eq} y={80} fill={INK} {...show(f.delay)}>=</motion.text>}
            {f.op && (
              <g fill="none" stroke={K} strokeWidth={3} strokeLinecap="round" strokeLinejoin="round">
                {[1, -1].map((side) => {
                  const yy = (v: number) => (side === 1 ? v : 142 - v);
                  return (
                    <g key={side}>
                      <motion.path d={`M${from} ${yy(38)}Q${(from + f.mid) / 2} ${yy(10)} ${f.mid} ${yy(36)}`} initial={{ pathLength: 0, opacity: 0 }} animate={{ pathLength: 1, opacity: 1 }} transition={{ delay: f.delay, duration: 0.5 }} />
                      <motion.path d={`M${f.mid - 11} ${yy(32)}L${f.mid} ${yy(37)}L${f.mid - 1} ${yy(25)}`} {...show(f.delay + 0.4)} />
                      <motion.text x={(from + f.mid) / 2} y={side === 1 ? 17 : 138} fontSize={18} fill={K} stroke="none" {...show(f.delay + 0.2)}>{f.op}</motion.text>
                    </g>
                  );
                })}
              </g>
            )}
            <motion.g {...show(f.op ? f.delay + 0.5 : f.delay)}>
              <text x={f.mid} y={62} fill={Y} fontSize={sym ? 30 : 27}>{f.top}</text>
              <path d={`M${f.mid - f.w / 2} 71H${f.mid + f.w / 2}`} stroke={INK} strokeWidth={3} strokeLinecap="round" />
              <text x={f.mid} y={98} fill={X} fontSize={sym ? 30 : 27}>{f.bottom}</text>
            </motion.g>
          </g>
        );
      })}
      <motion.text x={at + 18} y={80} fill={INK} {...show(end)}>{about ? "≈" : "="}</motion.text>
      <motion.g initial={{ opacity: 0, scale: 0.3 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: end + 0.1, type: "spring", stiffness: 280, damping: 15 }} style={{ transformBox: "fill-box", transformOrigin: "center" }}>
        <rect x={at + 34} y={50} width={answer.length * 16 + 16} height={42} rx={11} fill={wrong ? "#ffe3df" : "#ffe5cc"} />
        <text x={at + 42 + answer.length * 8} y={81} fill={wrong ? RED : K}>{answer}</text>
      </motion.g>
    </svg>
  );
}

const PACE = 1.1; // seconds for each digit of the answer
export const longDivisionTime = (y: Rat, x: Rat) => {
  const { Y: a, X: b } = simplify(y, x);
  return (longDivision(Math.abs(a), b).steps + 1) * PACE * 1000;
};

/** Long division written out one digit at a time. */
export function LongDivision({ y, x }: { y: Rat; x: Rat }) {
  const { Y: a, X: b } = simplify(y, x);
  const d = longDivision(Math.abs(a), b);
  const cw = 25;
  const rh = 31;
  const x0 = String(b).length * 17 + 24;
  const colX = (c: number) => x0 + 16 + c * cw + (c >= d.point ? 9 : 0);
  const W = colX(d.digits.length - 1) + 22;
  const H = 76 + d.rows.length * rh;
  const when = (step: number) => step * PACE - 0.5;
  const dot = colX(d.point - 1) + 17;
  return (
    <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
      <svg key={`${a}/${b}`} viewBox={`0 0 ${W} ${H}`} style={{ width: W, maxWidth: "100%" }} role="img" aria-label={t("Long division: {a} divided by {b}", { a: Math.abs(a), b })} {...text} fontSize={25} textAnchor="middle">
        <text x={x0 - 12} y={64} textAnchor="end" fill={X}>{b}</text>
        <path d={`M${x0 - 4} 74Q${x0 + 5} 57 ${x0 - 4} 38H${W - 4}`} fill="none" stroke={INK} strokeWidth={3} strokeLinecap="round" />
        {d.digits.map((c, i) => <motion.text key={i} x={colX(i)} y={64} fill={i < d.point ? Y : "#4d5070"} {...show(i < d.point ? 0 : when(d.quotient.find((q) => q.col === i)?.step ?? 0) - 0.5)}>{c}</motion.text>)}
        {d.digits.length > d.point && [64, 29].map((yy) => <motion.circle key={yy} cx={dot} cy={yy - 2} r={2.8} fill={INK} {...show(when(d.quotient.find((q) => q.col === d.point)?.step ?? 1) - 0.5)} />)}
        {d.quotient.map((q) => (
          <motion.text key={q.col} x={colX(q.col)} fill={K} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 29 }} transition={{ delay: when(q.step) }}>{q.digit}</motion.text>
        ))}
        {d.rows.map((r, i) => {
          const yy = 95 + i * rh;
          const start = colX(r.col - r.text.length + 1);
          return (
            <motion.g key={i} {...show(when(r.step) + 0.3)}>
              {[...r.text].map((c, j) => <text key={j} x={colX(r.col - r.text.length + 1 + j)} y={yy} fill={r.kind === "product" ? "#4d5070" : INK}>{c}</text>)}
              {r.kind === "product" && <><text x={start - 20} y={yy - 1} fill="#4d5070">−</text><path d={`M${start - 14} ${yy + 6}H${colX(r.col) + 10}`} stroke={INK} strokeWidth={2.5} strokeLinecap="round" /></>}
            </motion.g>
          );
        })}
      </svg>
      <div className="max-w-64 min-w-44 flex-1 text-base">
        {d.endless && <p>{t("A remainder is always left, so the decimal never ends here. Keep the fraction.")}</p>}
        {a < 0 && <p>{t("Divide without the negative sign, then put it back.")}</p>}
      </div>
    </div>
  );
}

/** A value that drops in from above whenever it changes. */
export function Swap({ children, tone }: { children: string; tone: string }) {
  return (
    <span className={`relative inline-block ${tone}`}>
      <AnimatePresence mode="popLayout" initial={false}>
        <motion.span key={children} className="inline-block" initial={{ y: "-0.8em", opacity: 0, scale: 1.4 }} animate={{ y: 0, opacity: 1, scale: 1 }} exit={{ y: "0.7em", opacity: 0, scale: 0.6 }} transition={{ type: "spring", stiffness: 210, damping: 17 }}>
          {children}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}

/** y = 3 · x, then x turns into its number, then y turns into the answer. */
export function Substitute({ k, x, y }: { k: string; x: string; y: string }) {
  const stage = useTimeline(`${k}|${x}`, [900, 1900]);
  return (
    <span className="font-math font-semibold whitespace-nowrap" aria-label={`${y} = ${k} · ${x}`}>
      <span aria-hidden>
        <Swap tone="text-vy">{stage >= 2 ? y : "y"}</Swap> = <Swap tone="text-vk">{k}</Swap> · <Swap tone="text-vx">{stage >= 1 ? x : "x"}</Swap>
      </span>
    </span>
  );
}
