// Makes assets/voices/*.mp3 from data/cast-lines.js, with the same voices as the cartoons (Kokoro, on this computer).
//   node apps-src/character-voices/make-voices.mjs            all lines
//   node apps-src/character-voices/make-voices.mjs phan-ten   only the lines named
// Needs ffmpeg, and kokoro-js from the videos project (set KOKORO_PROJECT if that folder moves).
import { createRequire } from "node:module";
import { execFileSync } from "node:child_process";
import { mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

const site = fileURLToPath(new URL("../../", import.meta.url));
const project = process.env.KOKORO_PROJECT || join(site, "../videos/mrphan-promo-reel");
const { KokoroTTS } = await import(createRequire(join(project, "package.json")).resolve("kokoro-js"));

// pitch above 1 is higher and faster, for Math Monster
const VOICES = {
  "mr-phan": { voice: "am_puck", speed: 1, pitch: 1 },
  "mr-calculator": { voice: "am_onyx", speed: 165 / 175, pitch: 1 },
  "math-monster": { voice: "am_echo", speed: 0.84, pitch: 1.35 }
};

const window = {};
new Function("window", readFileSync(join(site, "data/cast-lines.js"), "utf8"))(window);
const lines = Object.entries(window.CAST_LINES).flatMap(([who, list]) => list.flat().map((line) => ({ who, ...line })))
  .concat(Object.values(window.CAST_EVENTS), Object.values(window.CAST_LESSON_LINES));
const only = process.argv.slice(2);

const out = join(site, "assets/voices");
mkdirSync(out, { recursive: true });
const tts = await KokoroTTS.from_pretrained("onnx-community/Kokoro-82M-v1.0-ONNX", { dtype: "fp32", device: "cpu" });
for (const { who, id, text, speak } of lines) {
  if (only.length && !only.includes(id)) continue;
  const { voice, speed, pitch } = VOICES[who];
  const { audio, sampling_rate } = await tts.generate(speak || text, { voice, speed });
  const raw = join(tmpdir(), `${id}-${process.pid}.f32`);
  writeFileSync(raw, Buffer.from(audio.buffer, audio.byteOffset, audio.byteLength));
  const trim = "silenceremove=start_periods=1:start_threshold=-45dB";
  execFileSync("ffmpeg", ["-v", "error", "-y", "-f", "f32le", "-ar", String(Math.round(sampling_rate * pitch)), "-ac", "1", "-i", raw,
    "-af", `${trim},areverse,${trim},areverse,loudnorm=I=-16:TP=-1.5,apad=pad_dur=0.1`, "-ar", "44100", "-b:a", "80k", join(out, `${id}.mp3`)]);
  rmSync(raw);
  console.log(id);
}
