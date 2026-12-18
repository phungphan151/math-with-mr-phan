import { Volume2 } from "lucide-react";
import { t } from "../lib/i18n.ts";
import { speak } from "../lib/sound.ts";
import { Math_, T } from "../components/math.tsx";
import { Plane } from "../components/Plane.tsx";
import { Panel } from "../components/ui.tsx";

const W = { x0: 0, x1: 5, xs: 1, y0: 0, y1: 10, ys: 2 };
const dots = (b: number) => [0, 1, 2, 3, 4].map((x) => ({ x, y: 2 * x + b }));

/** term, meaning, and an example: math text or a line that starts at b. */
const WORDS: [string, string, string | number][] = [
  ["Proportional relationship", "Two quantities whose ratio `y/x` is always the same. The graph is a straight line through (0, 0).", 0],
  ["Non-proportional relationship", "Two quantities whose ratio `y/x` changes. The graph is not a straight line through (0, 0).", 2],
  ["Constant of proportionality", "The number `k` that always multiplies `x` to give `y`.", "y = kx"],
  ["Unit rate", "How much `y` there is for 1 of `x`. It is the same number as `k`.", "12/4 = 3/1 = 3"],
  ["Ratio", "A comparison of two quantities by division.", "y/x"],
  ["Equivalent ratios", "Ratios that have the same value.", "3/1 = 12/4 = 21/7"],
  ["Equation", "A math sentence that says two things are equal.", "y = 3x"],
  ["Input value", "The number you start with, `x`.", "x = 4"],
  ["Output value", "The number you get, `y`.", "y = 12"],
  ["Simplify", "Divide the top and the bottom of a fraction by the same number to make it smaller, without changing its value.", "12/4 = 3/1"],
  ["Ordered pair", "Two numbers that show where a point is. `x` comes first, then `y`.", "(x, y) = (1, 3)"],
  ["Origin", "The point where the x-axis and the y-axis meet.", "(0, 0)"],
  ["Coordinate plane", "The flat grid made by the x-axis and the y-axis, where you plot points.", "(2, 6)"],
  ["Slope", "How steep a line is. In `y = kx`, the slope is `k`.", "y = 5x"],
];

/** English words stay next to the translation, since classes and tests use them. */
export function Vocabulary() {
  return (
    <div>
      <h2 className="text-3xl sm:text-4xl">{t("Words to know")}</h2>
      <dl className="mt-5 grid gap-5 sm:grid-cols-2">
        {WORDS.map(([word, meaning, example]) => (
          <Panel key={word} className={`flex flex-col gap-3 ${typeof example === "number" ? "" : "justify-between"}`}>
            <div>
              <dt className="vterm font-head text-2xl leading-tight font-semibold">
                <span>
                  {t(word)}
                  {t(word) !== word && <span lang="en" className="block font-body text-base font-bold text-g-dark">{word}</span>}
                </span>
                {"speechSynthesis" in window && (
                  <button type="button" className="say-btn" onClick={(e) => { speak(word); const b = e.currentTarget; b.classList.remove("talk"); void b.offsetWidth; b.classList.add("talk"); }} aria-label={t("Hear “{word}”", { word })} title={t("Hear “{word}”", { word })}>
                    <Volume2 className="ico" strokeWidth={2.5} aria-hidden />
                  </button>
                )}
              </dt>
              <dd className="mt-2"><T>{t(meaning)}</T></dd>
            </div>
            {typeof example === "number" ? (
              <div className="mx-auto w-full max-w-64"><Plane small w={W} line={{ k: 2, b: example }} dots={dots(example)} glowOrigin title={t("Graph of {eq}", { eq: example ? `y = 2x + ${example}` : "y = 2x" })} /></div>
            ) : (
              <p className="rounded-xl bg-g-soft px-4 py-3 text-center text-2xl"><Math_>{example}</Math_></p>
            )}
          </Panel>
        ))}
      </dl>
    </div>
  );
}
