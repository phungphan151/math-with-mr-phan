// Makes assets/voices/hello-<name>.mp3 from data/mathematicians.js, with the voices of the films (Kokoro, on this computer).
//   node apps-src/character-voices/make-mathematician-voices.mjs              all of them
//   node apps-src/character-voices/make-mathematician-voices.mjs hypatia      only the ones named
// Needs ffmpeg, and kokoro-js from the videos project (set KOKORO_PROJECT if that folder moves).
import { createRequire } from "node:module";
import { execFileSync } from "node:child_process";
import { readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

const site = fileURLToPath(new URL("../../", import.meta.url));
const project = process.env.KOKORO_PROJECT || join(site, "../videos/mrphan-promo-reel");
const require = createRequire(join(project, "package.json"));
const { KokoroTTS } = await import(require.resolve("kokoro-js"));
const { phonemize } = await import(require.resolve("phonemizer"));

// [voice, pace]. Two voices with + are mixed. These are the ones chosen for the films;
// the film about Pythagoras has no voice yet, so his is new.
const VOICES = {
  "pythagoras": ["am_onyx:0.5+am_adam:0.5", .8],
  "archimedes": ["am_michael:0.5+am_fenrir:0.5", .82],
  "eratosthenes": ["am_michael:1", .9],
  "hypatia": ["af_sarah:0.6+af_kore:0.4", .82],
  "brahmagupta": ["am_michael:0.6+am_echo:0.4", .82],
  "luong-the-vinh": ["am_liam:0.6+am_eric:0.4", .78]
};
// How to say the names, in the phonetic alphabet.
const NAMES = {
  Pythagoras: "pəθˈæɡəɹəs", Archimedes: "ˌɑːɹkəmˈiːdiːz", Syracuse: "sˈɪɹəkjˌuːs", Eratosthenes: "ˌɛɹətˈɑːsθənˌiːz", Hypatia: "haɪpˈeɪʃə",
  Brahmagupta: "bɹˌɑːməɡˈʊptə", "Lương": "lˈuːəŋ", "Thế": "tˈeɪ", Vinh: "vˈɪn", LetterA: "ˈeɪ", LetterB: "bˈiː", LetterC: "sˈiː"
};

async function phonemes(text) {
  let out = "";
  for (const part of text.split(new RegExp(`(${Object.keys(NAMES).join("|")}|[,.!?;:]+)`))) {
    if (!part.trim()) continue;
    if (/^[,.!?;:]+$/.test(part)) { out += part[0]; continue; }
    out += (out ? " " : "") + (NAMES[part] || (await phonemize(part.trim(), "en-us")).join(" "));
  }
  return out.replace(/ʲ/g, "j").replace(/r/g, "ɹ").replace(/x/g, "k").replace(/ɬ/g, "l").trim();
}

const window = {};
new Function("window", readFileSync(join(site, "data/mathematicians.js"), "utf8"))(window);
const only = process.argv.slice(2);
const tts = await KokoroTTS.from_pretrained("onnx-community/Kokoro-82M-v1.0-ONNX", { dtype: "fp32", device: "cpu" });
const Tensor = tts.tokenizer("a").input_ids.constructor;
const voices = require.resolve("kokoro-js").replace(/dist.*/, "voices/");
function mix(recipe, length) {
  const style = new Float32Array(256), from = 256 * Math.min(Math.max(length - 2, 0), 509);
  for (const [name, share] of recipe.split("+").map((v) => v.split(":"))) {
    const file = readFileSync(voices + name + ".bin");
    const numbers = new Float32Array(file.buffer.slice(file.byteOffset, file.byteOffset + file.length));
    for (let i = 0; i < 256; i++) style[i] += numbers[from + i] * share;
  }
  return new Tensor("float32", style, [1, 256]);
}
for (const [name, { text, speak }] of Object.entries(window.MATHEMATICIANS)) {
  if (only.length && !only.includes(name)) continue;
  const [voice, pace] = VOICES[name], sounds = await phonemes(speak || text);
  const { input_ids } = tts.tokenizer(sounds, { truncation: true });
  const { waveform } = await tts.model({ input_ids, style: mix(voice, input_ids.dims.at(-1)), speed: new Tensor("float32", [pace], [1]) });
  const raw = join(tmpdir(), `${name}-${process.pid}.f32`);
  writeFileSync(raw, Buffer.from(waveform.data.buffer, waveform.data.byteOffset, waveform.data.byteLength));
  const trim = "silenceremove=start_periods=1:start_threshold=-45dB";
  execFileSync("ffmpeg", ["-v", "error", "-y", "-f", "f32le", "-ar", "24000", "-ac", "1", "-i", raw,
    "-af", `${trim},areverse,${trim},areverse,loudnorm=I=-16:TP=-1.5,apad=pad_dur=0.1`, "-ar", "44100", "-b:a", "80k", join(site, `assets/voices/hello-${name}.mp3`)]);
  rmSync(raw);
  console.log(name, sounds);
}
