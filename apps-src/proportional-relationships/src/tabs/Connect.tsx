import { useState, type ReactNode } from "react";
import * as motion from "framer-motion/m";
import { Check } from "lucide-react";
import { fmt, kx, mul, rat, type Rat } from "../lib/rational.ts";
import { t } from "../lib/i18n.ts";
import { play } from "../lib/sound.ts";
import { Frac, Math_, T } from "../components/math.tsx";
import { KControl, Panel } from "../components/ui.tsx";
import { LinePlane, ScaleNote } from "./Graphs.tsx";

export function Connect() {
  const [k, setK] = useState<Rat>(rat(3));
  const [x, setX] = useState(1);
  const y = fmt(mul(k, rat(x)));
  const ks = fmt(k);
  const choose = (v: number) => { play("plot"); setX(v); };
  const th = "border-b-3 border-navy px-2 pb-2 align-bottom";

  return (
    <div className="grid gap-6">
      <div>
        <h2 className="text-3xl sm:text-4xl">{t("See the Connection!")}</h2>
        <p className="mt-2 max-w-[65ch] text-lg">{t("One relationship, shown four ways. Change k and all four change together. Pick a row in the table to find the same pair in each one.")}</p>
      </div>
      <Panel className="!py-4"><KControl k={k} onChange={setK} /></Panel>

      <div className="grid gap-5 lg:grid-cols-2">
        <View name={t("Equation")} pulse={ks}>
          <p className="py-4 text-center text-6xl"><Math_>{`y = ${kx(k)}`}</Math_></p>
          <p className="text-center text-xl"><T>{t("When `x = {x}`: `y = {k} · {x} = {y}`", { x, k: ks, y })}</T></p>
        </View>

        <View name={t("Table")} pulse={ks}>
          <table className="w-full border-collapse text-center font-math text-xl font-semibold">
            <thead>
              <tr>
                <th scope="col" className={`${th} w-1/4 border-r-3 text-vx`}>x</th>
                <th scope="col" className={`${th} w-1/4 border-r-3 text-vy`}>y</th>
                <th scope="col" className={th}><Math_>y/x</Math_> <span className="font-head text-base text-vk">({t("Unit Rate")})</span></th>
              </tr>
            </thead>
            <tbody>
              {[1, 2, 3, 4].map((v) => {
                const vy = fmt(mul(k, rat(v)));
                return (
                  <tr key={v} onClick={() => choose(v)} className={`cursor-pointer transition-colors ${v === x ? "bg-sun/45" : "hover:bg-g-soft"}`}>
                    <td className="border-r-3 border-navy text-vx"><button type="button" aria-pressed={v === x} aria-label={`x = ${v}`} className="min-h-14 w-full">{v}</button></td>
                    <td className="border-r-3 border-navy text-vy">{vy}</td>
                    <td><Frac className="text-[0.8em]" top={<span className="text-vy">{vy}</span>} bottom={<span className="text-vx">{v}</span>} /> = <span className="text-vk">{ks}</span></td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </View>

        <View name={t("Graph")} pulse={ks}>
          <LinePlane k={k} setK={setK} mark={x} />
          <p className="text-center"><T>{t("The point ({x}, {y}) is on the line. You can drag the points too.", { x, y })}</T></p>
          <div className="text-center"><ScaleNote k={k} /></div>
        </View>

        <View name={t("Characteristics")} pulse={ks}>
          <ul className="grid gap-4 text-lg">
            <Fact title={t("Constant ratio")}><T>{t("`y/x` is always `{k}`. For `x = {x}`: `{y} ÷ {x} = {k}`.", { k: ks, x, y })}</T></Fact>
            <Fact title={t("Straight line through (0, 0)")}><T>{t("`{k} · 0 = 0`, so the line starts at the origin.", { k: ks })}</T></Fact>
            <Fact title={t("Unit rate")}><T>{t("The line goes through (1, {k}). Each time `x` goes up by 1, `y` goes up by `{k}`.", { k: ks })}</T></Fact>
          </ul>
          <p className="mt-5 rounded-xl bg-vk-soft px-4 py-3 text-lg">
            <T>{t("The same `k = {k}` is in front of `x` in the equation, in every ratio in the table, and in the slope of the line.", { k: ks })}</T>
          </p>
        </View>
      </div>
    </div>
  );
}

/** All four frames flash orange at the same moment when k changes. */
function View({ name, pulse, children }: { name: string; pulse: string; children: ReactNode }) {
  return (
    <Panel className="relative">
      <motion.span key={pulse} aria-hidden className="pointer-events-none absolute -inset-[3px] rounded-[18px] border-[5px] border-[#ff8a3d]" initial={{ opacity: 1 }} animate={{ opacity: 0 }} transition={{ duration: 0.9 }} />
      <h3 className="mb-3 text-2xl">{name}</h3>
      {children}
    </Panel>
  );
}

const Fact = ({ title, children }: { title: string; children: ReactNode }) => (
  <li className="flex gap-3">
    <Check aria-hidden className="mt-0.5 shrink-0 text-vy" size={26} strokeWidth={4} />
    <span><strong className="font-head text-xl font-semibold">{title}</strong><br />{children}</span>
  </li>
);
