import { Fragment, type ReactNode } from "react";

export function Frac({ top, bottom, className = "" }: { top: ReactNode; bottom: ReactNode; className?: string }) {
  return (
    <span className={`mx-[0.12em] inline-flex flex-col items-center align-middle leading-[1.1] ${className}`}>
      <span className="px-[0.2em]">{top}</span>
      <span className="sr-only">/</span>
      <span className="w-full border-t-[0.09em] border-current px-[0.2em] text-center">{bottom}</span>
    </span>
  );
}

const TONE: Record<string, string> = { x: "text-vx", y: "text-vy", k: "text-vk" };
const TOKEN = /(−?\d+\/\d+|y\/x)|([xyk])|(−?\d+(?:\.\d+)?)|([^xyk\d−]+|−)/g;

/** A math expression with x blue, y green, and k (or the number in front of x) orange. */
export function Math_({ children }: { children: string }) {
  const parts = [...children.matchAll(TOKEN)];
  return (
    <span className="font-math font-semibold whitespace-nowrap">
      {parts.map((m, i) => {
        const beforeX = parts[i + 1]?.[0] === "x";
        if (m[1] === "y/x") return <Frac key={i} className="text-[0.85em]" top={<span className="text-vy">y</span>} bottom={<span className="text-vx">x</span>} />;
        if (m[1]) {
          const neg = m[1].startsWith("−");
          const [a, b] = m[1].replace("−", "").split("/");
          return (
            <span key={i} className={beforeX ? "text-vk" : ""}>
              {neg && "−"}
              <Frac className="text-[0.75em]" top={a} bottom={b} />
            </span>
          );
        }
        if (m[2]) return <span key={i} className={TONE[m[2]]}>{m[2]}</span>;
        if (m[3] && beforeX) return <span key={i} className="text-vk">{m[3]}</span>;
        return <Fragment key={i}>{m[0]}</Fragment>;
      })}
    </span>
  );
}

/** Plain text where `backticks` mark math and **stars** mark bold. */
export function T({ children }: { children: string }) {
  return (
    <>
      {children.split(/(`[^`]+`|\*\*[^*]+\*\*)/).map((s, i) => {
        if (s.startsWith("`")) return <Math_ key={i}>{s.slice(1, -1)}</Math_>;
        if (s.startsWith("**")) return <strong key={i} className="font-extrabold">{s.slice(2, -2)}</strong>;
        // Keep points like (1, 3) on one line.
        return <Fragment key={i}>{s.replace(/\(([^\s()]+), ([^\s()]+)\)/g, "($1,\u00a0$2)")}</Fragment>;
      })}
    </>
  );
}
