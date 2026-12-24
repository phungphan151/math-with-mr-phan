// Makes assets/words/*.mp3, the English words students hear in Vocabulary, from words.json next to this file.
//   node apps-src/character-voices/make-word-voices.mjs            only the words that have no sound yet
//   node apps-src/character-voices/make-word-voices.mjs --all      all of them again
//   node apps-src/character-voices/make-word-voices.mjs "Pi"       only the words named
// Uses the storyteller's voice from the videos (Kokoro, on this computer).
// Your own recording works too: save it as assets/words/<word>.mp3, small letters, with - for spaces.
// Needs ffmpeg, and kokoro-js from the videos project (set KOKORO_PROJECT if that folder moves).
import { createRequire } from "node:module";
import { execFileSync } from "node:child_process";
import { existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

const site = fileURLToPath(new URL("../../", import.meta.url));
const require = createRequire(join(process.env.KOKORO_PROJECT || join(site, "../videos/mrphan-promo-reel"), "package.json"));
const { KokoroTTS } = await import(require.resolve("kokoro-js"));
const { phonemize } = await import(require.resolve("phonemizer"));

const VOICE = "af_heart", SPEED = 0.88;
// Words the voice would read wrongly, spelled the way they sound.
const SPEAK = { "3D shape": "three dee shape", "Pi": "pie", "x-axis": "ex axis", "y-axis": "why axis", "x-coordinate": "ex coordinate", "y-coordinate": "why coordinate", "Pre-image": "pre image" };
// Words with the wrong stress, in the phonetic alphabet.
const SOUNDS = {
  "Alternate interior angles": "ˈɔltəɹnət ɪntˈɪɹiəɹ ˈæŋɡəlz", "Linear equation": "lˈɪniəɹ ɪkwˈeɪʒən", "Simplest form": "sˈɪmpləst fˈɔːɹm",
  "Slope-intercept form": "slˈoʊp ˈɪntəɹsˌɛpt fˈɔːɹm", "y-intercept": "wˈaɪ ˈɪntəɹsˌɛpt"
};

const args = process.argv.slice(2), all = args.includes("--all"), out = join(site, "assets/words");
const slug = (w) => w.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");   // the same rule as js/sim-kit.js
const list = JSON.parse(readFileSync(new URL("words.json", import.meta.url), "utf8"));
const todo = list.filter((w) => all || args.includes(w) || (!args.length && !existsSync(join(out, `${slug(w)}.mp3`))));
mkdirSync(out, { recursive: true });
const tts = todo.length && await KokoroTTS.from_pretrained("onnx-community/Kokoro-82M-v1.0-ONNX", { dtype: "fp32", device: "cpu" });
for (const word of todo) {
  const text = SPEAK[word] || word.toLowerCase(), how = { voice: VOICE, speed: SPEED };
  const { audio, sampling_rate } = SOUNDS[word] ? await tts.generate_from_ids(tts.tokenizer(`${SOUNDS[word]}.`, { truncation: true }).input_ids, how) : await tts.generate(`${text}.`, how);
  const raw = join(tmpdir(), `${slug(word)}-${process.pid}.f32`), trim = "silenceremove=start_periods=1:start_threshold=-52dB:start_silence=0.05";
  writeFileSync(raw, Buffer.from(audio.buffer, audio.byteOffset, audio.byteLength));
  execFileSync("ffmpeg", ["-v", "error", "-y", "-f", "f32le", "-ar", String(sampling_rate), "-ac", "1", "-i", raw,
    "-af", `${trim},areverse,${trim},areverse,loudnorm=I=-16:TP=-1.5,apad=pad_dur=0.12`, "-ar", "44100", "-b:a", "64k", join(out, `${slug(word)}.mp3`)]);
  rmSync(raw);
  console.log(word, "|", SOUNDS[word] || (await phonemize(text, "en-us")).join(" "));
}
