import { useSyncExternalStore } from "react";

const KEY = "proportional-muted";
let muted = false;
try {
  muted = localStorage.getItem(KEY) === "1";
} catch {
  /* storage can be blocked; sound simply starts on */
}
const listeners = new Set<() => void>();
let ctx: AudioContext | null = null;

type Note = [freq: number, start: number, length: number];
const SOUNDS = {
  tap: [[520, 0, 0.06]],
  step: [[440, 0, 0.08], [660, 0.06, 0.1]],
  plot: [[780, 0, 0.09]],
  win: [[523, 0, 0.14], [659, 0.1, 0.14], [784, 0.2, 0.14], [1047, 0.3, 0.3]],
  oops: [[300, 0, 0.14], [240, 0.13, 0.2]],
} satisfies Record<string, Note[]>;

declare global {
  interface Window {
    /** The site's js/visual-mode.js: signs instead of sounds. */
    VisualMode?: { on: boolean; cue(name: "yes" | "no" | "done"): void };
  }
}

export function play(name: keyof typeof SOUNDS) {
  if (window.VisualMode?.on) {
    if (name === "win") window.VisualMode.cue("yes");
    if (name === "oops") window.VisualMode.cue("no");
    return;
  }
  if (muted) return;
  try {
    ctx ??= new AudioContext();
    void ctx.resume();
    const c = ctx;
    for (const [freq, start, length] of SOUNDS[name]) {
      const osc = c.createOscillator();
      const gain = c.createGain();
      const t = c.currentTime + start;
      osc.type = "triangle";
      osc.frequency.value = freq;
      gain.gain.setValueAtTime(0.0001, t);
      gain.gain.exponentialRampToValueAtTime(0.14, t + 0.012);
      gain.gain.exponentialRampToValueAtTime(0.0001, t + length);
      osc.connect(gain).connect(c.destination);
      osc.start(t);
      osc.stop(t + length + 0.02);
    }
  } catch {
    /* no audio available */
  }
}

export function useMuted() {
  const value = useSyncExternalStore(
    (fn) => {
      listeners.add(fn);
      return () => listeners.delete(fn);
    },
    () => muted,
  );
  const toggle = () => {
    muted = !muted;
    try {
      localStorage.setItem(KEY, muted ? "1" : "0");
    } catch {
      /* not saved, still works for this visit */
    }
    listeners.forEach((fn) => fn());
    play("tap");
  };
  return [value, toggle] as const;
}

let clip: HTMLAudioElement | undefined;

/** Reads an English word aloud from the site's recordings (assets/words), even when the sound effects are off. A word without one uses the device's own voice. */
export function speak(text: string) {
  if (window.VisualMode?.on) return;
  if ("speechSynthesis" in window) speechSynthesis.cancel();
  if (clip) {
    clip.onerror = null;
    clip.pause();
  }
  clip = new Audio(`../../assets/words/${text.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "")}.mp3?v=1`);
  clip.onerror = () => deviceVoice(text);
  clip.play().catch(() => {
    /* onerror takes care of a missing file */
  });
}

function deviceVoice(text: string) {
  if (!("speechSynthesis" in window)) return;
  speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance(text);
  u.lang = "en-US";
  u.rate = 0.9;
  const voices = speechSynthesis.getVoices().filter((v) => /^en[-_]US/i.test(v.lang));
  const voice = voices.find((v) => v.localService) ?? voices[0];
  if (voice) u.voice = voice;
  speechSynthesis.speak(u);
}
