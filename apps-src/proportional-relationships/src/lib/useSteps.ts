import { useEffect, useState } from "react";
import { play } from "./sound.ts";

/** Drives a step-by-step demonstration: step 0 … last, by hand or on a timer.
    `wait(step)` is how long "Play all" stays on a step. */
export function useSteps(last: number, wait: (step: number) => number = () => 2800) {
  const [step, setStep] = useState(0);
  const [playing, setPlaying] = useState(false);
  const ms = step === 0 ? 600 : wait(step);

  useEffect(() => {
    if (!playing) return;
    if (step >= last) {
      setPlaying(false);
      return;
    }
    const timer = setTimeout(() => {
      setStep(step + 1);
      play(step + 1 === last ? "win" : "step");
    }, ms);
    return () => clearTimeout(timer);
  }, [playing, step, last, ms]);

  const go = (to: number) => {
    setPlaying(false);
    setStep(Math.max(0, Math.min(last, to)));
  };
  return {
    step,
    last,
    playing,
    next: () => {
      play(step + 1 === last ? "win" : "step");
      go(step + 1);
    },
    back: () => {
      play("tap");
      go(step - 1);
    },
    reset: () => go(0),
    toggle: () => {
      play("tap");
      if (step >= last) setStep(0);
      setPlaying(!playing);
    },
  };
}
export type Steps = ReturnType<typeof useSteps>;

/** Counts 0, 1, 2 … as each time in `at` passes. Starts over when `key` changes. */
export function useTimeline(key: string, at: number[]) {
  const [state, setState] = useState({ key, stage: 0 });
  const times = at.join();
  useEffect(() => {
    setState({ key, stage: 0 });
    const timers = times.split(",").filter(Boolean).map((ms, i) => setTimeout(() => setState({ key, stage: i + 1 }), Number(ms)));
    return () => timers.forEach(clearTimeout);
  }, [key, times]);
  return state.key === key ? state.stage : 0;
}
