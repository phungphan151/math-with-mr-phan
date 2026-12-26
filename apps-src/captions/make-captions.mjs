// Makes the captions of the Quick Lessons and the Everyday Math Adventures from the scripts the videos were made from,
// so the words and the times are exact:
//   data/transcripts.js            the words under each video on the website
//   ../videos/youtube-captions/    one .srt file per Quick Lesson, to upload in YouTube Studio
//   ../videos/everyday-math-adventures/captions/    the same for the Everyday Math Adventures
// Run it in this folder:  node apps-src/captions/make-captions.mjs
// It needs the videos folder (set VIDEOS if that folder moves).
// A new video: add one line to LESSONS or EPISODES below.
import { createRequire } from "node:module";
import { execFileSync } from "node:child_process";
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

const site = fileURLToPath(new URL("../../", import.meta.url));
const videos = process.env.VIDEOS || join(site, "../videos");
const require = createRequire(import.meta.url);
const reels = join(videos, "mrphan-promo-reel"), films = join(videos, "everyday-math-adventures/episodes");

// YouTube id: [file name, folder in mrphan-promo-reel/src, the finished video]
const LESSONS = {
  "Z9EF__vGi-Y": ["Lesson 1 - What Does y = kx Mean", "ykx", "y-equals-kx-reel"],
  "t1MxDa1BX_g": ["Lesson 2 - Is It Proportional", "prop", "proportional-relationships-reel"],
  "IjKARgZAHXY": ["Lesson 3 - What Does Percent Mean", "percent", "percent-reel"],
  "o2wXKA2arRM": ["Lesson 4 - Adding and Subtracting Integers", "integers", "integers-add-subtract-reel"],
  "tuPOPU0ZaME": ["Lesson 5 - What Is Slope", "slope", "slope-reel"],
  "Jr-uA87b6J4": ["Lesson 6 - The Slope Formula", "slopeform", "slope-formula-reel"],
  "6JUq7j7thdY": ["Lesson 7 - Adding Fractions", "fracadd", "fractions-adding-reel"],
  "7fW7qITNzdo": ["Lesson 8 - Dividing Fractions", "fracdiv", "fractions-dividing-reel"]
};

// YouTube id: [file name, film folder, the finished video, the sounds that matter: [second, what you hear]]
const EPISODES = {
  "yR-DJykaybI": ["Episode 1 - The 50 Percent OFF Disaster", "ep01-50-off-disaster/ep01-50-off-disaster-film", "ep01-50-off-disaster/EP01-The-50-Percent-OFF-Disaster",
    [[4, "Shopping cart skids"], [9, "Record scratch"], [21.5, "Ding!"], [26, "Boing!"], [34.4, "Slow clapping"], [36, "Poof!"], [43.2, "Poof!"], [46, "Phone pings"], [51, "Sad horn"]]],
  "Ne7HJn0iMWA": ["Episode 2 - Negative Number Attack", "ep03-negative-number-attack/ep03-negative-number-attack-film", "ep03-negative-number-attack/EP03-Negative-Number-Attack",
    [[6.1, "Poof!"], [8.5, "Freezing wind"], [16.9, "Footsteps"], [30.5, "Ding!"], [34.7, "Happy music"]]],
  "ZTVlih_yDI4": ["Episode 3 - The Birdhouse Ladder", "ep02-steepest-stairs/ep02-birdhouse-ladder-film", "ep02-steepest-stairs/EP02-The-Birdhouse-Ladder",
    [[0, "Birds chirping"], [9.8, "Splash!"], [12.5, "Crash!"], [27.5, "Ding!"], [39.5, "Poof!"], [42.4, "Ladder scrapes"], [65.9, "Steps on the ladder"], [68.7, "Birds singing"], [71.7, "Birds chirping"]]],
  "5CgF1lN2_CU": ["Episode 4 - Who Ate My Pizza", "ep04-who-ate-my-pizza/ep04-who-ate-my-pizza-film", "ep04-who-ate-my-pizza/EP04-Who-Ate-My-Pizza",
    [[1.2, "Pizza box opens"], [2.2, "Dramatic music"], [36.7, "Footsteps"], [37.5, "Thump!"], [56.3, "Sad horn"], [66, "Thump!"], [70.2, "Burp"]]],
  "k04Gp-nM7k4": ["Episode 5 - The Mysterious Balance", "ep05-mysterious-balance/ep05-mysterious-balance-film", "ep05-mysterious-balance/EP05-The-Mysterious-Balance",
    [[4.6, "Magic chimes"], [26, "Clang!"], [28.7, "Footsteps"], [44.5, "Poof!"], [47.5, "Clang!"], [67.5, "Boing!"], [77, "Crash!"]]]
};

const WHO = { phan: "Mr. Phan", calc: "Mr. Calculator", nar: "Narrator", mon: "Math Monster" };
const problems = [];
const seconds = (file) => Number(execFileSync("ffprobe", ["-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", file]));
function sameLength(name, script, file) {
  const real = seconds(file);
  if (Math.abs(real - script) > 0.12) problems.push(`${name}: the script is ${script.toFixed(2)} s long, but the video is ${real.toFixed(2)} s. They may be different versions.`);
}

/* ---------- Read the scripts. Every line: { t, end, who, parts: [{ t, end, text }] } ---------- */
async function lesson([name, folder, video]) {
  const { build } = require(join(reels, "node_modules/esbuild"));
  const { outputFiles } = await build({ entryPoints: [join(reels, "src", folder, "timing.ts")], bundle: true, write: false, format: "esm", logLevel: "error" });
  const { ORDER, timing } = await import(`data:text/javascript;base64,${Buffer.from(outputFiles[0].text).toString("base64")}`);
  sameLength(name, timing.total / 30, join(reels, "out", `${video}.mp4`));
  return ORDER.map((id) => {
    const l = timing.line(id), from = timing.sceneStart(id), at = (frame) => (from + frame) / 30;
    const parts = l.phrases.map((text, i) => ({ text, t: at(l.at(i)), end: at(i + 1 < l.phrases.length ? l.at(i + 1) : l.endFrame) }));
    return { who: "", t: parts[0].t, end: at(l.endFrame), parts };
  });
}

function episode([name, folder, video, sounds]) {
  const score = require(join(films, folder, "score.js"));
  const spoken = JSON.parse(readFileSync(join(films, folder, "out/voice.json"), "utf8")).lines;
  sameLength(name, score.DURATION, join(films, `${video}.mp4`));
  const lines = score.vo.map((line, i) => {
    const said = spoken[i], words = (line.cap || line.text).split(/\s+/);
    if (said.text !== line.text) problems.push(`${name}: line ${i + 1} is not the line in voice.json`);
    // One part per sentence. The words of the caption and the voice match one to one; if not, share the time by length.
    const time = (n) => said.words.length === words.length ? said.words[n].t : said.t + (said.end - said.t) * n / words.length;
    const parts = [];
    words.forEach((word, n) => {
      const last = parts.at(-1);
      if (!last || /[^.][.?!]["”]?$/.test(words[n - 1]) && !/^Mrs?\.$/.test(words[n - 1]) && last.text.length > 12) parts.push({ t: n ? time(n) : said.t, text: word });
      else last.text += ` ${word}`;
    });
    parts.forEach((part, n) => { part.end = parts[n + 1]?.t ?? said.end; });
    return { who: WHO[line.who], t: said.t, end: said.end, parts };
  });
  for (const [t, text] of sounds) {
    if (lines.some((l) => !l.sound && t > l.t + 0.05 && t < l.end - 0.05)) problems.push(`${name}: the sound "${text}" at ${t} s is in the middle of a line`);
    lines.push({ sound: true, who: "", t, end: t + 1.5, parts: [{ t, end: t + 1.5, text: `[${text}]` }] });
  }
  return lines.sort((a, b) => a.t - b.t);
}

/* ---------- Captions: at most 2 short rows, on screen long enough to read ---------- */
const ROW = 40;
function rows(text) {
  if (text.length <= ROW) return text;
  const words = text.split(" ");
  // Good places to break: after punctuation. Bad ones: inside a calculation, a name or a speaker's name.
  const cost = (n) => {
    const a = words[n - 1], b = words[n], first = words.slice(0, n).join(" ").length, second = words.slice(n).join(" ").length;
    const maths = /^[-−+×÷=\d(]/, joins = /^(over|plus|minus|times|divided|by|equals?|is|of|out)$/i;
    let c = Math.abs(first - second) + Math.max(0, first - ROW - 4, second - ROW - 4) * 20;
    if (/[.?!,:]["”]?$/.test(a)) c -= 14;
    if (/^M(rs?|R)\.$/.test(a) || /^[A-Z]+$/.test(a) && /^[A-Z]+:$/.test(b)) c += 200;
    if (!/[.?!,:]$/.test(a) && (maths.test(a) || maths.test(b)) && (maths.test(a) && maths.test(b) || joins.test(a) || joins.test(b))) c += 40;
    if (/^\([^)]*$/.test(a) || /^\$\d/.test(b)) c += 100; // (1, 2) and "2 tickets, $6" stay together
    return c;
  };
  let best = 1;
  for (let n = 2; n < words.length; n++) if (cost(n) < cost(best)) best = n;
  return `${words.slice(0, best).join(" ")}\n${words.slice(best).join(" ")}`;
}
// "3 ÷ 1 = 3" and "6 ÷ 2 = 3" are two calculations, so they need a comma between them.
const join2 = (a, b) => a + (a.includes("=") && /^\d.*=/.test(b) && !/[.?!,:]$/.test(a) ? ", " : " ") + b;
function cues(lines) {
  const list = [];
  let speaker = "";
  let waiting; // a sound just before a line goes on the same caption as the line
  lines.forEach((line, n) => {
    const next = lines[n + 1];
    if (line.sound && next && !next.sound && next.t - line.t < 0.95) { waiting = line; return; }
    const group = [];
    for (const part of line.parts) {
      const last = group.at(-1);
      if (last && last.text.length + part.text.length < ROW * 1.7 && part.end - last.t < 5.5) { last.text = join2(last.text, part.text); last.end = part.end; }
      else group.push({ ...part });
    }
    if (line.who && line.who !== speaker) { group[0].text = `${line.who.toUpperCase()}: ${group[0].text}`; speaker = line.who; }
    if (waiting) { group[0].text = `${waiting.parts[0].text} ${group[0].text}`; group[0].t = waiting.t; waiting = undefined; }
    list.push(...group);
  });
  list.forEach((cue, n) => { // stay a little longer, but never over the next caption
    const limit = list[n + 1]?.t ?? Infinity;
    cue.end = Math.min(Math.max(cue.end + 0.4, cue.t + 1.2), limit);
    if (rows(cue.text).split("\n").some((row) => row.length > ROW + 8)) problems.push(`too long: ${rows(cue.text)}`);
    if (cue.end - cue.t < 0.7) problems.push(`too short (${(cue.end - cue.t).toFixed(2)} s): ${cue.text}`);
  });
  return list;
}
const stamp = (s) => new Date(Math.round(s * 1000)).toISOString().slice(11, 23).replace(".", ",");
const srt = (list) => list.map((c, n) => `${n + 1}\n${stamp(c.t)} --> ${stamp(c.end)}\n${rows(c.text)}\n`).join("\n");

/* ---------- Write the files ---------- */
const site_ = {};
for (const [list, read, folder] of [[LESSONS, lesson, "youtube-captions"], [EPISODES, episode, "everyday-math-adventures/captions"]]) {
  const out = join(videos, folder);
  mkdirSync(out, { recursive: true });
  for (const [id, video] of Object.entries(list)) {
    const lines = await read(video);
    writeFileSync(join(out, `${video[0]}.srt`), srt(cues(lines)));
    site_[id] = lines.map((l) => [Math.round(l.t * 10) / 10, l.who, l.parts.map((p) => p.text).reduce(join2)]);
    console.log(`${video[0]}: ${lines.length} lines`);
  }
}
const body = Object.entries(site_).map(([id, lines]) => `  ${JSON.stringify(id)}: [\n${lines.map((l) => `    ${JSON.stringify(l)}`).join(",\n")}\n  ]`).join(",\n");
writeFileSync(join(site, "data/transcripts.js"), `/*
  THE WORDS OF EACH VIDEO, shown under the player on the Quick Lessons and Everyday Math Adventures pages.
  Made by apps-src/captions/make-captions.mjs from the scripts of the videos: run it again instead of editing here.
  Each line: [when it starts, in seconds, who speaks, the words]. [Words like this] are sounds.
*/
window.TRANSCRIPTS = {
${body}
};
`);
console.log(problems.length ? `\nCHECK:\n${problems.join("\n")}` : "\nEverything matches the videos.");
