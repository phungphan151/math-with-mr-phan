// Draws the three characters in their everyday clothes and in their holiday clothes (costumes.js).
//   node apps-src/character-art/make-characters.mjs              every holiday, and the everyday "peek" picture
//   node apps-src/character-art/make-characters.mjs christmas    only the ones named
// Saves assets/characters/<holiday>/<character>.webp, a strip of 6 poses (see js/cast.js), and peek.webp,
// Mr. Phan beside his photo on the About me page, a strip of 10 poses. The everyday peek.webp is in assets/characters.
// Needs ffmpeg, Google Chrome (or CHROME=path) and the cartoon project with the drawing tools (or TOONS=path).
import { execFile, spawn } from "node:child_process";
import { promisify } from "node:util";
import { mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const here = fileURLToPath(new URL(".", import.meta.url));
const out = fileURLToPath(new URL("../../assets/characters/", import.meta.url));
const toons = process.env.TOONS || join(here, "../../../videos/everyday-math-adventures/youtube-banner");
const chrome = process.env.CHROME || "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";
const tag = (file) => `<script src="${pathToFileURL(file)}"></script>`;
const engine = (name) => tag(join(toons, "engine", name));

// The film's own code, up to where the film starts: it holds the looks of the characters.
const film = readFileSync(join(toons, "film.js"), "utf8").split("  Studio.film({")[0] + "})();";
const work = mkdtempSync(join(tmpdir(), "toons-"));
writeFileSync(join(work, "film.js"), film);
const only = process.argv.slice(2);
writeFileSync(join(work, "index.html"), `<!DOCTYPE html><meta charset="utf-8"><body>
${["util.js", "music.js"].map(engine).join("")}${tag(join(toons, "score.js"))}
${["video/gfx.js", "video/chars.js", "video/ui.js", "video/shots.js", "subs.js", "data/geo.js", "video/data.js", "video/boot.js"].map(engine).join("")}
${tag(join(work, "film.js"))}${tag(join(here, "costumes.js"))}
<script>
const people = [{ eyes: "normal", mouth: "smile" }, { eyes: "closed", mouth: "smile" }, { gesture: "wave", eyes: "happy", mouth: "grin", brows: "up", t: .1 }, { gesture: "wave", eyes: "happy", mouth: "grin", brows: "up", t: .32 }, { eyes: "normal", mouth: "open", brows: "up" }, { eyes: "wide", mouth: "o", brows: "up" }];
const monster = [{ eyes: "normal", mouth: "grin" }, { eyes: "closed", mouth: "grin" }, { arms: "wave", eyes: "happy", mouth: "open", t: .1 }, { arms: "wave", eyes: "happy", mouth: "open", t: .32 }, { eyes: "normal", mouth: "open" }, { eyes: "wide", mouth: "o", arms: "up" }];
function strip(count, w, h, k, draw) {
  const canvas = document.createElement("canvas"); canvas.width = Math.round(w * k) * count; canvas.height = Math.round(h * k);
  const c = canvas.getContext("2d"); G.scale = k;
  for (let i = 0; i < count; i++) { c.setTransform(k, 0, 0, k, 0, 0); c.save(); c.beginPath(); c.rect(i * w, 0, w, h); c.clip(); draw(c, i, i * w); c.restore(); }
  return canvas.toDataURL("image/png");
}
const only = ${JSON.stringify(only)};
new FontFace("Bungee", "url(${pathToFileURL(join(toons, "engine/fonts/Bungee-Regular.ttf"))})").load().then((font) => {
  document.fonts.add(font);
  const pictures = {};
  for (const holiday of [null, ...Object.keys(COSTUMES)]) {
    if (only.length && !only.includes(holiday || "everyday")) continue;
    const folder = holiday ? holiday + "/" : "";
    if (holiday) for (const name of ["mr-phan", "mr-calculator", "math-monster"]) pictures[folder + name] = strip(6, 400, 600, .7, (c, i, x) => {
      const o = { x: x + 200, y: 580, s: 1, t: .5, ...(name === "math-monster" ? monster : people)[i] };
      G.setTime(o.t); drawToon(c, name, o, holiday);
    });
    // He looks out (1 pose), walks (4 poses) and waves with the hand on the left of the picture (5 poses).
    pictures[folder + "peek"] = strip(10, 460, 600, .84, (c, i, x) => {
      const o = { x: x + 250, y: 580, s: 1, t: .5, eyes: "normal", mouth: "smile", look: -.8 };
      if (i > 0 && i < 5) Object.assign(o, { pose: "walk", walk: (i - 1) / 4, mouth: "grin" });
      if (i > 4) {
        const angle = Math.PI + .52 + (i - 5) * .15;
        Object.assign(o, { look: 0, eyes: "happy", mouth: "grin", brows: "up", handL: [-70 + Math.cos(angle) * 160, -306 + Math.sin(angle) * 160] });
      }
      G.setTime(.5); drawToon(c, "mr-phan", o, holiday);
    });
  }
  const pre = document.createElement("pre"); pre.id = "out"; pre.textContent = JSON.stringify(pictures); document.body.append(pre);
}).catch((error) => { document.title = String(error); });
</script>`);

// Chrome prints the finished page, with the pictures in it.
const page = await new Promise((done, fail) => {
  const child = spawn(chrome, ["--headless=new", "--disable-gpu", "--allow-file-access-from-files", `--user-data-dir=${join(work, "profile")}`,
    "--virtual-time-budget=60000", "--dump-dom", String(pathToFileURL(join(work, "index.html")))], { stdio: ["ignore", "pipe", "ignore"] });
  let text = "";
  const stop = setTimeout(() => { child.kill(); fail(new Error("Chrome took too long")); }, 120000);
  child.stdout.on("data", (part) => { text += part; if (text.includes("</html>")) { clearTimeout(stop); child.kill(); done(text); } });
  child.on("error", fail);
});
const found = page.match(/<pre id="out">(.*?)<\/pre>/s);
if (!found) throw new Error("No pictures: " + (page.match(/<title>(.*?)<\/title>/) || [])[1]);
const pictures = Object.entries(JSON.parse(found[1].replaceAll("&amp;", "&")));
const run = promisify(execFile);
await Promise.all([0, 1, 2, 3].map(async (worker) => { // four at a time
  for (let i = worker; i < pictures.length; i += 4) {
    const [name, data] = pictures[i], png = join(work, i + ".png");
    writeFileSync(png, Buffer.from(data.split(",")[1], "base64"));
    mkdirSync(join(out, name, ".."), { recursive: true });
    await run("ffmpeg", ["-v", "error", "-y", "-i", png, "-c:v", "libwebp", "-pix_fmt", "yuva420p", "-quality", "86", join(out, name + ".webp")]);
    console.log(name);
  }
}));
rmSync(work, { recursive: true, force: true, maxRetries: 5, retryDelay: 200 });
