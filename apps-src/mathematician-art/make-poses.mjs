// Draws the mathematicians with the characters of their own films, in 6 poses side by side:
// smile, blink, talk, talk, and two with the hand moving. Saves assets/mathematicians/<name>-poses.webp.
//   node apps-src/mathematician-art/make-poses.mjs                 all of them
//   node apps-src/mathematician-art/make-poses.mjs hypatia         only the ones named
// Needs ffmpeg, Google Chrome (or CHROME=path) and the film projects (or FILMS=path).
import { execFile } from "node:child_process";
import { mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { promisify } from "node:util";

const run = promisify(execFile);
const site = fileURLToPath(new URL("../../", import.meta.url));
const films = process.env.FILMS || join(site, "../videos/torch-of-numbers");
const chrome = process.env.CHROME || "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";
// name: film project, its character file, the function that draws the person, the person in that file
const PEOPLE = {
  "pythagoras": ["film-06-right/right-film", "cast6.js", "gr", "pythagoras"],
  "archimedes": ["film-02-closer/closer-film", "cast2.js", "man", "archi"],
  "eratosthenes": ["film-02-closer/closer-film", "cast2.js", "man", "era"],
  "hypatia": ["film-03-thirteen/thirteen-film", "cast3.js", "fay", "hypatia"],
  "brahmagupta": ["film-04-nothing/nothing-film", "cast4.js", "aj", "brahma"],
  "luong-the-vinh": ["film-05-heavy/heavy-film", "cast5.js", "le", "vinhQuan"]
};
// The glowing idea above each hand.
const SYMBOL = `function symbol(name, c, x, y) {
  c.save(); c.translate(x, y);
  const glow = c.createRadialGradient(0, 0, 0, 0, 0, 78);
  glow.addColorStop(0, "rgba(255,205,110,.75)"); glow.addColorStop(.5, "rgba(255,160,60,.28)"); glow.addColorStop(1, "rgba(255,140,40,0)");
  c.fillStyle = glow; c.fillRect(-80, -80, 160, 160);
  c.strokeStyle = c.fillStyle = "#FFF3C9"; c.lineWidth = 6; c.lineCap = c.lineJoin = "round"; c.shadowColor = "#FF9A3C"; c.shadowBlur = 14;
  const line = (...points) => { c.beginPath(); points.forEach((p, i) => i ? c.lineTo(...p) : c.moveTo(...p)); c.stroke(); };
  const oval = (x, y, a, b, turn = 0) => { c.beginPath(); c.ellipse(x, y, a, b, turn, 0, 7); c.stroke(); };
  if (name === "pythagoras") { c.beginPath(); c.moveTo(-26, -36); c.lineTo(-26, 30); c.lineTo(30, 30); c.closePath(); c.stroke(); c.lineWidth = 4; line([-26, 16], [-12, 16], [-12, 30]); }
  if (name === "eratosthenes") { oval(0, 0, 36, 36); c.lineWidth = 4; oval(0, 0, 15, 36); line([-36, 0], [36, 0]); }
  if (name === "archimedes") { c.font = "700 84px Georgia,serif"; c.textAlign = "center"; c.fillText("\\u03c0", 0, 24); }
  if (name === "hypatia") { line([0, -38], [-32, 30]); line([0, -38], [32, 30]); oval(0, 30, 32, 10); c.lineWidth = 4; oval(0, 0, 19, 7, -.35); }
  if (name === "brahmagupta") { c.lineWidth = 9; oval(0, 0, 25, 35); }
  if (name === "luong-the-vinh") { line([0, -34], [0, 34]); line([-18, 34], [18, 34]); line([-36, -24], [36, -24]); c.lineWidth = 4;
    for (const s of [-1, 1]) { line([s * 36, -24], [s * 36 - 14, 6]); line([s * 36, -24], [s * 36 + 14, 6]); c.beginPath(); c.arc(s * 36, 6, 14, 0, Math.PI); c.fill(); } }
  c.restore();
}`;
// The face, and where the hand is when it is not in its usual place.
const POSES = [
  [{ mouth: "smile" }], [{ mouth: "smile", eyes: "closed" }], [{ mouth: "talk", open: .35 }], [{ mouth: "talk", open: .9 }],
  [{ mouth: "talk", open: .8 }, [60, -58]], [{ mouth: "talk", open: .35 }, [76, -38]]
];
const [W, H] = [630, 1100]; // one pose

const work = mkdtempSync(join(tmpdir(), "poses-"));
const only = process.argv.slice(2);
await Promise.all(Object.entries(PEOPLE).filter(([name]) => !only.length || only.includes(name)).map(async ([name, [film, file, rig, who]]) => {
  const tags = ["paint.js", "cast.js", file].map((f) => `<script src="${pathToFileURL(join(films, film, f))}"></script>`).join("");
  const page = join(work, name + ".html"), png = join(work, name + ".png");
  writeFileSync(page, `<!DOCTYPE html><meta charset="utf-8"><style>body{margin:0;background:transparent}canvas{display:block}</style><canvas id="c" width="${W * 6}" height="${H}"></canvas>${tags}<script>${SYMBOL}
const sheet = document.getElementById("c").getContext("2d");
${JSON.stringify(POSES)}.forEach(([face, hand], i) => {
  const one = document.createElement("canvas"); one.width = 900; one.height = 1300; // like the film, one person per picture
  const c = one.getContext("2d");
  P.light = 1; P.seed(11);
  P.${rig}(c, "${who}", { x: 380, y: 1250, s: 1.95, face, hands: { f: hand || [88, -52] }, front: (q, h) => symbol("${name}", q, h[0] + 14, h[1] - 76) });
  sheet.drawImage(one, 180, 155, ${W}, ${H}, i * ${W}, 0, ${W}, ${H});
});</script>`);
  await run(chrome, ["--headless=new", "--disable-gpu", "--allow-file-access-from-files", `--user-data-dir=${join(work, "profile-" + name)}`, "--hide-scrollbars",
    `--window-size=${W * 6},${H}`, "--default-background-color=00000000", `--screenshot=${png}`, String(pathToFileURL(page))], { timeout: 60000 });
  await run("ffmpeg", ["-v", "error", "-y", "-i", png, "-vf", "scale=2040:-2:flags=lanczos", "-frames:v", "1", "-c:v", "libwebp", "-quality", "84", join(site, `assets/mathematicians/${name}-poses.webp`)]);
  console.log(name);
}));
rmSync(work, { recursive: true, force: true, maxRetries: 5, retryDelay: 200 });
