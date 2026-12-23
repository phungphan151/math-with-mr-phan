import { useEffect, useState, type ReactNode } from "react";
import { AnimatePresence, useReducedMotion } from "framer-motion";
import * as motion from "framer-motion/m";
import { ChevronDown, ChevronLeft, ChevronRight, ChevronUp, Pause, Play, Pointer, RotateCcw } from "lucide-react";
import { fmt, num, parseRat, rat, type Rat } from "../lib/rational.ts";
import { play } from "../lib/sound.ts";
import type { Steps } from "../lib/useSteps.ts";
import { t } from "../lib/i18n.ts";

export function Panel({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <section className={`min-w-0 rounded-[18px] border-3 border-navy bg-white p-4 shadow-hard sm:p-6 ${className}`}>{children}</section>;
}

const BTN = {
  main: "bg-g text-white hover:bg-g-dark",
  plain: "bg-white text-navy hover:bg-g-soft",
};
export function Btn({ kind = "plain", className = "", ...p }: { kind?: keyof typeof BTN } & React.ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button
      type="button"
      className={`inline-flex min-h-12 items-center justify-center gap-2 rounded-2xl border-3 border-navy px-4 py-2 leading-tight font-extrabold shadow-[3px_3px_0_#1e2140] transition-[translate,box-shadow,background-color] duration-100 active:translate-[2px] active:shadow-press disabled:opacity-45 disabled:shadow-none ${BTN[kind]} ${className}`}
      {...p}
    />
  );
}

export function StepControls({ s, label }: { s: Steps; label: string }) {
  const done = s.step >= s.last;
  return (
    <div role="group" aria-label={label} className="flex flex-wrap items-center gap-2.5">
      <Btn onClick={s.back} disabled={s.step === 0} aria-label={t("Previous step")} className="px-3">
        <ChevronLeft size={22} strokeWidth={3} />
      </Btn>
      <Btn kind="main" onClick={done ? s.toggle : s.next} className="min-w-36">
        {done ? <><RotateCcw size={19} strokeWidth={3} /> {t("Watch again")}</> : <>{t(s.step === 0 ? "Start" : "Next step")} <ChevronRight size={21} strokeWidth={3} /></>}
      </Btn>
      {!done && (
        <Btn onClick={s.toggle}>
          {s.playing ? <><Pause size={18} strokeWidth={3} /> {t("Pause")}</> : <><Play size={18} strokeWidth={3} /> {t("Play all")}</>}
        </Btn>
      )}
    </div>
  );
}

const PIECES = Array.from({ length: 22 }, (_, i) => {
  const a = (i / 22) * Math.PI * 2;
  const r = 90 + ((i * 37) % 70);
  return { x: Math.cos(a) * r * 1.5, y: Math.sin(a) * r, turn: (i % 2 ? 1 : -1) * 220, c: ["#ffc93c", "#1b5fd0", "#2bb673", "#ff8a3d", "#5b47e0"][i % 5] };
});
/** One burst each time `fire` changes to a new truthy value. */
export function Confetti({ fire }: { fire: string | number | false }) {
  const calm = useReducedMotion();
  if (!fire || calm) return null;
  return (
    <div key={fire} aria-hidden className="pointer-events-none absolute top-1/2 left-1/2 z-20">
      {PIECES.map((p, i) => (
        <motion.span
          key={i}
          className="absolute block h-3 w-2 rounded-[2px]"
          style={{ background: p.c }}
          initial={{ x: 0, y: 0, opacity: 1, scale: 0.4 }}
          animate={{ x: p.x, y: [0, p.y, p.y + 60], opacity: [1, 1, 0], rotate: p.turn, scale: 1 }}
          transition={{ duration: 1.2, ease: "easeOut" }}
        />
      ))}
    </div>
  );
}

const NOTE = { good: "bg-vy-soft border-vy", bad: "bg-no-soft border-no", info: "bg-g-soft border-g" };
export function Note({ tone = "info", title, children, id }: { tone?: keyof typeof NOTE; title?: string; children: ReactNode; id?: string | number }) {
  return (
    <div aria-live="polite">
      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key={id ?? tone}
          initial={{ opacity: 0, scale: 0.97 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.16 }}
          className={`rounded-xl border-l-[6px] px-4 py-3 ${NOTE[tone]}`}
        >
          {title && <p className="font-head text-lg font-semibold">{title}</p>}
          {children}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

const FIELD = { x: "border-vx text-vx bg-vx-soft/50", y: "border-vy text-vy bg-vy-soft/50", k: "border-vk text-vk bg-vk-soft/50" };
export function NumInput({ tone, value, onChange, label, invalid, className = "" }: { tone: keyof typeof FIELD; value: string; onChange: (v: string) => void; label: string; invalid?: boolean; className?: string }) {
  return (
    <input
      aria-label={label}
      aria-invalid={invalid || undefined}
      type="text"
      autoComplete="off"
      maxLength={9}
      value={value}
      onChange={(e) => onChange(e.target.value)}
      onFocus={(e) => e.target.select()}
      className={`h-12 w-24 rounded-xl border-3 text-center font-math text-xl font-semibold ${invalid ? "border-no bg-no-soft text-no" : FIELD[tone]} ${className}`}
    />
  );
}

export const K_MAX = 20;
/** Slider, buttons and a box for k. Accepts 0 < k ≤ 20; the slider moves by halves. */
export function KControl({ k, onChange }: { k: Rat; onChange: (k: Rat) => void }) {
  const [text, setText] = useState(fmt(k));
  useEffect(() => {
    setText((old) => {
      const typed = parseRat(old);
      return typed && typed.n === k.n && typed.d === k.d ? old : fmt(k);
    });
  }, [k]);
  const typed = parseRat(text);
  const ok = typed !== null && typed.n > 0 && num(typed) <= K_MAX;
  const nudge = (by: number) => {
    const v = Math.max(0.5, Math.min(K_MAX, Math.round((num(k) + by) * 2) / 2));
    play("tap");
    onChange(rat(v * 2, 2));
  };
  return (
    <div>
      <div className="flex flex-wrap items-center gap-x-4 gap-y-3">
        <div className="flex items-center gap-2 rounded-2xl border-3 border-vk bg-vk-soft px-3 py-2">
          <span className="font-head text-2xl font-semibold"><span className="text-vk">k</span> =</span>
          <button type="button" aria-label={t("Make k smaller")} className="grid size-12 place-items-center rounded-xl bg-white text-vk hover:bg-vk hover:text-white disabled:bg-transparent disabled:text-vk disabled:opacity-40" disabled={num(k) <= 0.5} onClick={() => nudge(-0.5)}><ChevronDown size={26} strokeWidth={3.5} /></button>
          <NumInput
            tone="k"
            label={t("Value of {v}", { v: "k" })}
            value={text}
            invalid={!ok}
            className="!w-20"
            onChange={(next) => {
              setText(next);
              const v = parseRat(next);
              if (v && v.n > 0 && num(v) <= K_MAX) onChange(v);
            }}
          />
          <button type="button" aria-label={t("Make k larger")} className="grid size-12 place-items-center rounded-xl bg-white text-vk hover:bg-vk hover:text-white disabled:bg-transparent disabled:text-vk disabled:opacity-40" disabled={num(k) >= K_MAX} onClick={() => nudge(0.5)}><ChevronUp size={26} strokeWidth={3.5} /></button>
        </div>
        <input
          type="range"
          aria-label={t("Slide to change k")}
          min={0.5}
          max={K_MAX}
          step={0.5}
          value={num(k)}
          onChange={(e) => onChange(rat(Number(e.target.value) * 2, 2))}
          className="h-10 min-w-40 flex-1"
        />
      </div>
      {!ok && <p className="mt-2 text-no" role="alert">{t("Type a number greater than 0, up to {n}. Fractions like 3/4 work too.", { n: K_MAX })}</p>}
    </div>
  );
}

/** A bobbing yellow tag that says what to press. Remove it once it has been pressed. */
export function TapHint({ children }: { children: ReactNode }) {
  return (
    <motion.span
      className="inline-flex items-center gap-2 rounded-full border-3 border-navy bg-sun px-4 py-1.5 font-extrabold text-navy"
      animate={{ y: [0, -5, 0] }}
      transition={{ duration: 1.2, repeat: Infinity, ease: "easeInOut" }}
    >
      <Pointer size={20} strokeWidth={2.5} aria-hidden /> {children}
    </motion.span>
  );
}
