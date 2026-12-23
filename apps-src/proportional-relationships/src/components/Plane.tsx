import { useId, useRef } from "react";
import { useReducedMotion } from "framer-motion";
import * as motion from "framer-motion/m";
import { clipLine, type Bounds } from "../lib/plane.ts";

export interface Dot {
  x: number;
  y: number;
  label?: string;
  tone?: "g" | "k" | "no";
  id?: string | number;
}
interface Props {
  w: Bounds;
  dots?: Dot[];
  line?: { k: number; b?: number } | null;
  /** Draw the line from its start instead of just moving it. Change to replay. */
  drawKey?: string | number;
  glowOrigin?: boolean;
  /** Show the 1-across, k-up walk to (1, k). */
  unitRate?: string;
  /** Guide lines from one point to both axes. */
  guide?: { x: number; y: number } | null;
  /** Dots slide up and down only: x is the dot's own x, y is the pointer's height. */
  onDrag?: (x: number, y: number) => void;
  onHold?: (held: boolean) => void;
  small?: boolean;
  title: string;
}

const COLOR = { g: "#5b47e0", k: "#b84500", no: "#b3261e" };
// Keeps the page from scrolling while a finger drags a dot. touch-action alone doesn't do it inside an SVG,
// and React's own onTouchStart is passive, so it can't stop the scroll.
const hold = (e: TouchEvent) => e.preventDefault();
const noScroll = (el: SVGCircleElement | null) => el?.addEventListener("touchstart", hold, { passive: false });
const tick = (v: number) => String(Number(v.toFixed(4))).replace("-", "−");

export function Plane({ w, dots = [], line, drawKey, glowOrigin, unitRate, guide, onDrag, onHold, small, title }: Props) {
  const svg = useRef<SVGSVGElement>(null);
  const clip = useId();
  const calm = useReducedMotion();
  const W = small ? 250 : 440;
  const H = small ? 220 : 380;
  const m = small ? { l: 34, r: 26, t: 22, b: 30 } : { l: 48, r: 30, t: 28, b: 40 };
  const px = (x: number) => m.l + ((x - w.x0) / (w.x1 - w.x0)) * (W - m.l - m.r);
  const py = (y: number) => H - m.b - ((y - w.y0) / (w.y1 - w.y0)) * (H - m.t - m.b);
  const range = (a: number, b: number, s: number) => Array.from({ length: Math.round((b - a) / s) + 1 }, (_, i) => a + i * s);
  const spring = calm ? { duration: 0 } : { type: "spring" as const, stiffness: 260, damping: 28 };
  const ends = line && clipLine(line.k, line.b ?? 0, w);
  const font = small ? 12 : 14;
  // Labels sit under a steep line and above a shallow one, so they never cover it.
  const steep = !line || Math.abs((py(line.k) - py(0)) / (px(1) - px(0))) > 0.55;

  const move = (e: React.PointerEvent, dotX: number) => {
    if (!onDrag || !svg.current || !e.currentTarget.hasPointerCapture(e.pointerId)) return;
    const box = svg.current.getBoundingClientRect();
    const sy = ((e.clientY - box.top) / box.height) * H;
    onDrag(dotX, w.y0 + ((H - m.b - sy) / (H - m.t - m.b)) * (w.y1 - w.y0));
  };

  return (
    <svg ref={svg} viewBox={`0 0 ${W} ${H}`} role="img" aria-label={title} className="block h-auto w-full select-none" fontFamily="Fredoka, Nunito, sans-serif" fontWeight={600}>
      <defs>
        <clipPath id={clip}><rect x={m.l - 2} y={m.t - 2} width={W - m.l - m.r + 4} height={H - m.t - m.b + 4} /></clipPath>
      </defs>
      {range(w.x0, w.x1, w.xs).map((v) => (
        <g key={`x${v}`}>
          <line x1={px(v)} x2={px(v)} y1={m.t} y2={H - m.b} stroke="#dcd9ee" strokeWidth={1.5} />
          {Math.abs(v) > 1e-9 && <text x={px(v)} y={H - m.b + font + 5} textAnchor="middle" fontSize={font} fill="#4d5070">{tick(v)}</text>}
        </g>
      ))}
      {range(w.y0, w.y1, w.ys).map((v) => (
        <g key={`y${v}`}>
          <line x1={m.l} x2={W - m.r} y1={py(v)} y2={py(v)} stroke="#dcd9ee" strokeWidth={1.5} />
          {Math.abs(v) > 1e-9 && <text x={m.l - 7} y={py(v) + font * 0.35} textAnchor="end" fontSize={font} fill="#4d5070">{tick(v)}</text>}
        </g>
      ))}
      <line x1={m.l} x2={W - m.r + 8} y1={py(0)} y2={py(0)} stroke="#1e2140" strokeWidth={3} strokeLinecap="round" />
      <line x1={px(0)} x2={px(0)} y1={H - m.b} y2={m.t - 8} stroke="#1e2140" strokeWidth={3} strokeLinecap="round" />
      <text x={W - m.r + 13} y={py(0) + 5} fontSize={font + 4} fill="#1b5fd0">x</text>
      <text x={px(0)} y={m.t - 13} fontSize={font + 4} textAnchor="middle" fill="#0a7747">y</text>
      <text x={glowOrigin ? px(0) : px(0) - 6} y={py(0) + font + (glowOrigin ? 20 : 4)} textAnchor={glowOrigin ? "middle" : "end"} fontSize={font} fill={glowOrigin ? "#5b47e0" : "#4d5070"}>{!glowOrigin ? "0" : small ? "" : "(0, 0)"}</text>

      {guide && (
        <g strokeWidth={3} strokeDasharray="2 7" strokeLinecap="round">
          <motion.line initial={false} animate={{ x1: px(guide.x), x2: px(guide.x), y1: py(0), y2: py(guide.y) }} transition={spring} stroke="#0a7747" />
          <motion.line initial={false} animate={{ x1: px(0), x2: px(guide.x), y1: py(guide.y), y2: py(guide.y) }} transition={spring} stroke="#1b5fd0" />
        </g>
      )}

      {ends && (
        <g clipPath={`url(#${clip})`}>
          <motion.line
            key={drawKey}
            initial={drawKey === undefined || calm ? false : { x1: px(ends.x1), y1: py(ends.y1), x2: px(ends.x1), y2: py(ends.y1) }}
            animate={{ x1: px(ends.x1), y1: py(ends.y1), x2: px(ends.x2), y2: py(ends.y2) }}
            transition={spring.duration === 0 ? spring : drawKey === undefined ? spring : { duration: 0.9, ease: "easeInOut" }}
            stroke="#5b47e0"
            strokeWidth={small ? 4 : 5}
            strokeLinecap="round"
          />
        </g>
      )}

      {glowOrigin && (
        <motion.circle
          cx={px(0)} cy={py(0)} fill="none" stroke="#ffc93c" strokeWidth={6}
          initial={{ r: 4, opacity: 0 }}
          animate={calm ? { r: 15, opacity: 1 } : { r: [10, 19, 15], opacity: 1 }}
          transition={{ duration: 0.6 }}
        />
      )}

      {unitRate && line && (
        <g>
          <Arrow from={[px(0), py(0)]} to={[px(1), py(0)]} color="#1b5fd0" />
          <Arrow from={[px(1), py(0)]} to={[px(1), py(line.k)]} color="#0a7747" delay={0.5} />
          <Tag x={px(0.5)} y={py(0) + 22} text="1" color="#1b5fd0" />
          <Tag x={px(1) + 20} y={py(line.k * 0.3) + 4} text={unitRate} color="#0a7747" />
        </g>
      )}

      {dots.map((d, i) => {
        const color = COLOR[d.tone ?? "g"];
        const isOrigin = d.x === 0 && d.y === 0;
        return (
          <g key={d.id ?? i}>
            <motion.circle
              initial={calm ? false : { r: 0, cx: px(d.x), cy: py(d.y) }}
              animate={{ r: small ? 5.5 : 8, cx: px(d.x), cy: py(d.y) }}
              transition={spring}
              fill={color}
              stroke="#fff"
              strokeWidth={2.5}
            />
            {d.label && !isOrigin && (
              <motion.text
                initial={calm ? false : { opacity: 0 }}
                animate={{ opacity: 1 }}
                x={px(d.x) + (steep ? 11 : 0)}
                y={py(d.y) + (steep ? 17 : -14)}
                textAnchor={steep ? "start" : "middle"}
                fontSize={font + 1}
                fill={color}
                stroke="#fff"
                strokeWidth={5}
                paintOrder="stroke"
              >
                {d.label}
              </motion.text>
            )}
            {onDrag && !isOrigin && (
              <circle
                ref={noScroll}
                cx={px(d.x)} cy={py(d.y)} r={20} fill="transparent"
                style={{ cursor: "ns-resize", touchAction: "none" }}
                onPointerDown={(e) => { e.currentTarget.setPointerCapture(e.pointerId); onHold?.(true); }}
                onLostPointerCapture={() => onHold?.(false)}
                onPointerMove={(e) => move(e, d.x)}
              />
            )}
          </g>
        );
      })}
    </svg>
  );
}

function Arrow({ from, to, color, delay = 0 }: { from: [number, number]; to: [number, number]; color: string; delay?: number }) {
  const [x1, y1] = from;
  const [x2, y2] = to;
  const len = Math.hypot(x2 - x1, y2 - y1) || 1;
  const ux = (x2 - x1) / len;
  const uy = (y2 - y1) / len;
  const head = Math.min(11, len / 2);
  const tip = [x2 - ux * 8, y2 - uy * 8];
  const base = [tip[0] - ux * head, tip[1] - uy * head];
  return (
    <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay, duration: 0.3 }}>
      <line x1={x1} y1={y1} x2={base[0]} y2={base[1]} stroke={color} strokeWidth={5} />
      <path d={`M${tip[0]} ${tip[1]}L${base[0] - uy * 7} ${base[1] + ux * 7}L${base[0] + uy * 7} ${base[1] - ux * 7}Z`} fill={color} />
    </motion.g>
  );
}

function Tag({ x, y, text, color }: { x: number; y: number; text: string; color: string }) {
  return <text x={x} y={y} textAnchor="middle" fontSize={18} fill={color} stroke="#fff" strokeWidth={5} paintOrder="stroke">{text}</text>;
}
