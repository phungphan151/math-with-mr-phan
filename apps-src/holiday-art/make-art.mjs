/*
  Draws the holiday pictures and saves them in assets/holidays/.
  Run it in the website folder:  node apps-src/holiday-art/make-art.mjs
  Each holiday has 5 pictures: left and right (the two friends), flyer (crosses the sky), garland (under the header)
  and logo (small things to put on top of assets/logo-small.webp).
  The ground is at y = 250 in the left and right pictures.
*/
import { writeFileSync } from "node:fs";
const OUT = new URL("../../assets/holidays/", import.meta.url);

/* ---------- Drawing tools ---------- */
const NAVY = "#1E2140";
const P = (d, f = "none", x = "") => `<path d="${d}" fill="${f}" ${x}/>`;
const E = (x, y, rx, ry, f, more = "") => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${f}" ${more}/>`;
const C = (x, y, r, f, more = "") => `<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" ${more}/>`;
const R = (x, y, w, h, r, f, more = "") => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${f}" ${more}/>`;
const L = (d, color = NAVY, w = 4) => `<path d="${d}" fill="none" stroke="${color}" stroke-width="${w}"/>`;
const limb = (d, color, w) => L(d, NAVY, w + 8) + L(d, color, w); // an arm or a leg with an outline
const G = (inside, x = 0, y = 0, s = 1, r = 0) => `<g transform="translate(${x} ${y}) rotate(${r}) scale(${s})">${inside}</g>`;
// Moves a part: swing turns it around the point (ox, oy).
const move = (name, inside, { ox = 0, oy = 0, time = 2, wait = 0 } = {}) =>
  `<g class="${name}" style="transform-origin:${ox}px ${oy}px;animation-duration:${time}s;animation-delay:${-wait}s">${inside}</g>`;
const flat = (inside) => `<g stroke="none">${inside}</g>`;
const range = (n) => Array.from({ length: n }, (_, i) => i);
const round = (n) => Math.round(n * 10) / 10;

const STYLE = `<style>
g{animation:0s ease-in-out infinite alternate}
.swing{animation-name:swing}.wave{animation-name:wave}.bob{animation-name:bob}.hop{animation-name:hop}.flap{animation-name:flap}
.glow{animation-name:glow}.blink{animation-name:blink;animation-direction:normal;animation-timing-function:linear}
.run{animation-name:run}.puff{animation-name:puff;animation-direction:normal}
@keyframes swing{from{transform:rotate(-5deg)}to{transform:rotate(5deg)}}
@keyframes wave{from{transform:rotate(-14deg)}to{transform:rotate(16deg)}}
@keyframes run{from{transform:rotate(-24deg)}to{transform:rotate(24deg)}}
@keyframes bob{from{transform:translateY(-5px)}to{transform:translateY(5px)}}
@keyframes hop{0%,55%{transform:translateY(0)}100%{transform:translateY(-12px)}}
@keyframes flap{from{transform:scaleY(1)}to{transform:scaleY(.25)}}
@keyframes glow{0%,45%{opacity:1}55%,100%{opacity:.35}}
@keyframes blink{0%,94%,100%{transform:scaleY(1)}97%{transform:scaleY(.1)}}
@keyframes puff{0%{transform:translateY(6px);opacity:0}30%{opacity:.8}100%{transform:translateY(-14px);opacity:0}}
@media (prefers-reduced-motion:reduce){g{animation:none!important}.puff{opacity:.8}}
</style>`;
function save(name, w, h, inside, style = STYLE, top = 0) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 ${top} ${w} ${h}">${style}<g stroke="${NAVY}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" fill="none">${inside}</g></svg>`;
  writeFileSync(new URL(name + ".svg", OUT), svg.replace(/ +\/>/g, "/>").replace(/\n/g, ""));
}

const HEART = "M0 16C-24 0-17-17-7-15-2-15 0-10 0-7 0-10 2-15 7-15 17-17 24 0 0 16Z";
const STAR = "M0-14 4-5 14-4 6.500 2.500 9 12 0 7-9 12-6.500 2.500-14-4-4-5Z";
const heart = (x, y, s, f, r = 0) => G(P(HEART, f, `stroke-width="${round(4 / s)}"`), x, y, s, r);
const star = (x, y, s, f, r = 0) => G(P(STAR, f, `stroke-width="${round(4 / s)}"`), x, y, s, r);

// Two eyes that blink, cheeks and a smile, around the point (x, y).
const face = (x, y, { gap = 13, eye = 4.5, cheeks = "#FF9C9C", smile = true, wait = 0 } = {}) =>
  move("blink", flat(E(x - gap, y, eye, eye * 1.25, NAVY) + E(x + gap, y, eye, eye * 1.25, NAVY)
    + C(x - gap + eye * .35, y - eye * .45, eye * .36, "#fff") + C(x + gap + eye * .35, y - eye * .45, eye * .36, "#fff")), { ox: x, oy: y, time: 4.5, wait })
  + (cheeks ? flat(E(x - gap * 1.8, y + 10, 6, 4, cheeks) + E(x + gap * 1.8, y + 10, 6, 4, cheeks)) : "")
  + (smile ? L(`M${x - 7} ${y + 13}q7 8 14 0`, NAVY, 3.5) : "");

const flower = (x, y, s, f, middle = "#FFC93C") => G(
  range(5).map((i) => G(E(0, -11, 8, 10, f), 0, 0, 1, i * 72)).join("") + C(0, 0, 6.5, middle), x, y, s);
const tulip = (x, y, f, h = 60) => L(`M${x} ${y}v${h}`, NAVY, 10) + L(`M${x} ${y}v${h}`, "#3FA65A", 4)
  + P(`M${x} ${y + h * .8}q-22-6-22-30 20 2 22 30Z`, "#5CC46F") + P(`M${x - 15} ${y - 20}l8 8 7-14 7 14 8-8v14q0 18-15 18t-15-18Z`, f);
const gift = (x, y, w, h, box, ribbon) => R(x, y, w, h, 5, box) + R(x - 4, y - 10, w + 8, 15, 4, box)
  + P(`M${x + w / 2 - 6} ${y - 10}h12V${y + h}h-12Z`, ribbon)
  + P(`M${x + w / 2} ${y - 11}q-22-22-26-6-1 8 26 6ZM${x + w / 2} ${y - 11}q22-22 26-6 1 8-26 6Z`, ribbon);
const cloudPuff = (x, y, s = 1) => G(P("M-26 10q-14 0-12-12 4-10 14-6 4-16 20-12 12 2 12 12 14-4 16 8 0 10-12 10Z", "#fff"), x, y, s);

// A friendly bear from the front, 230 tall, standing at (0, 0). Arms come from outside.
const bear = ({ fur = "#B9774A", belly = "#F0D3AE", back = "", front = "", hat = "", wait = 0 } = {}) =>
  back
  + E(-24, -8, 21, 12, fur) + E(24, -8, 21, 12, fur)
  + P("M-46-22Q-56-110 0-114 56-110 46-22 40-6 0-6-40-6-46-22Z", fur) + flat(E(0, -50, 28, 34, belly))
  + C(-36, -184, 17, fur) + C(36, -184, 17, fur) + flat(C(-36, -184, 8, belly) + C(36, -184, 8, belly))
  + E(0, -146, 52, 47, fur) + flat(E(0, -130, 23, 17, belly)) + flat(E(0, -138, 8, 5.5, NAVY))
  + face(0, -150, { gap: 20, eye: 5.5, smile: false, wait }) + L("M-8-127q8 7 16 0", NAVY, 3.5)
  + hat + front;

/* ---------- Christmas ---------- */
const ORNAMENTS = [[104, 74, "#FFC93C"], [138, 72, "#FF6B5B"], [96, 128, "#3B82F6"], [122, 140, "#FF6B5B"], [148, 126, "#FFC93C"], [78, 192, "#FF6B5B"], [104, 214, "#FFC93C"], [144, 210, "#3B82F6"], [164, 190, "#F79AC0"]];
const snowTip = (x, y, s = 1) => G(P("M-19 3Q-17-10 0-10 17-10 19 3 14 11 8 5 2 13-4 6-12 11-19 3Z", "#fff", 'stroke-width="3"'), x, y, s);
save("christmas-left", 240, 262,
  R(106, 214, 28, 36, 3, "#8A5A3B")
  + P("M120 108 210 212Q120 240 30 212Z", "#1E8A50") + P("M120 62 186 146Q120 170 54 146Z", "#27A25F") + P("M120 26 164 84Q120 102 76 84Z", "#33B96F")
  + [[88, 78, .9], [152, 78, .9], [66, 138, 1], [174, 138, 1], [48, 202, 1.1], [192, 202, 1.1]].map(([x, y, k]) => snowTip(x, y, k)).join("")
  + ORNAMENTS.map(([x, y, f], i) => move("glow", C(x, y, 15, f, 'stroke="none" opacity=".35"'), { time: 1.1, wait: i * .37 }) + C(x, y, 7.5, f, 'stroke-width="3"')).join("")
  + move("swing", star(120, 24, 1.35, "#FFD84D"), { ox: 120, oy: 24, time: 1.6 })
  + gift(14, 210, 50, 40, "#E5383B", "#FFD84D") + gift(172, 216, 54, 34, "#5B47E0", "#fff"));

const santaHead = (x, y, s = 1) => G(
  C(0, 0, 30, "#FFD3B0") + P("M-31 0Q-40 44 0 52 40 44 31 0 24 16 0 12-24 16-31 0Z", "#fff")
  + P("M-31-12Q-28-50 8-52 38-50 48-22q-10-8-17 10Z", "#E5383B") + C(48, -20, 9, "#fff") + R(-37, -21, 74, 15, 7.5, "#fff")
  + face(0, 2, { gap: 11, eye: 3.8, smile: false }) + P("M0 17q-16-6-19 6 11 7 19 0 8 7 19 0-3-12-19-6Z", "#fff", 'stroke-width="3"') + E(0, 11, 6, 5, "#FF9C82", 'stroke-width="3"'), x, y, s);
const deerHead = (x, y, s = 1, nose = "#FF3B30") => G(
  L("M8-20Q2-44-10-52M4-34-14-36M16-20q8-22 22-28M22-34l18 0", NAVY, 11) + L("M8-20Q2-44-10-52M4-34-14-36M16-20q8-22 22-28M22-34l18 0", "#D9A55F", 4.500)
  + P("M-8-10q-20-12-24 2 8 14 26 8Z", "#A86B3C") + P("M-12-6Q-8-24 14-23 32-20 44-4 52 14 36 18 10 22-4 14-12 8-12-6Z", "#A86B3C")
  + flat(E(36, 6, 12, 10, "#E3BE93")) + C(46, 0, 8, nose) + move("blink", flat(E(12, -6, 4.2, 5.2, NAVY) + C(13.500, -8, 1.500, "#fff")), { ox: 12, oy: -6, time: 4, wait: 1 }) + L("M24 13q8 2 12-3", NAVY, 3), x, y, s);
const deerBody = (gallop) => {
  const leg = (x, wait) => gallop ? move("run", limb(`M${x} 14v18l-5 16`, "#8F5930", 8), { ox: x, oy: 12, time: .42, wait }) : limb(`M${x} 14v34`, "#8F5930", 9);
  return leg(-26, .1) + leg(30, .3) + P("M-46-10q-16-6-14 8 8 6 14 2Z", "#E3BE93") + E(-4, 0, 48, 26, "#A86B3C") + leg(-14, .42) + leg(20, 0)
    + P("M14-10Q26-34 32-52L56-40Q50-10 38 10Z", "#A86B3C");
};
save("christmas-right", 356, 262,
  G(deerBody(false) + P("M24-20 50-8 46 6 18-8Z", "#2BB673") + move("swing", deerHead(44, -56), { ox: 40, oy: -40, time: 2.2 }), 244, 198, 1.05)
  + E(62, 244, 26, 10, "#33365C") + E(118, 244, 26, 10, "#33365C")
  + P("M34 236Q26 142 90 140 154 142 146 236 90 250 34 236Z", "#E5383B") + R(80, 146, 20, 92, 4, "#fff", 'stroke-width="3"')
  + P("M31 194Q90 208 149 194L150 210Q90 224 30 210Z", "#33365C") + R(76, 196, 28, 24, 5, "#FFC93C")
  + limb("M138 164Q160 178 158 200", "#E5383B", 20) + C(158, 206, 11, "#fff")
  + move("wave", limb("M44 164Q18 146 16 118", "#E5383B", 20) + E(16, 112, 15, 7, "#fff") + C(16, 98, 12, "#2BB673"), { ox: 44, oy: 164, time: .7 })
  + santaHead(90, 98, 1.12));

save("christmas-flyer", 676, 200,
  flat(range(9).map((i) => move("glow", G(P(STAR, i % 2 ? "#FFC93C" : "#fff", "stroke=\"none\""), 14 + i * 17, 158 - (i * 37 % 46), .45 + i % 3 * .15), { time: .7, wait: i * .23 })).join(""))
  + L("M250 112Q400 128 560 96", "#7A3E1D", 5)
  + move("bob", C(196, 78, 36, "#8A5A3B") + P("M184 46q12-16 26-2-12 10-26 2Z", "#A9744F") + R(206, 52, 24, 24, 4, "#3B82F6", 'transform="rotate(14 218 64)"')
    + P("M240 134Q236 86 268 84 302 86 298 134Z", "#E5383B") + limb("M286 104Q304 114 316 104", "#E5383B", 14) + C(320, 102, 8, "#2BB673") + santaHead(266, 62, .82)
    + P("M146 90Q140 146 176 148H300Q336 146 342 112 346 98 334 96 322 96 322 112L298 118H210Q178 120 172 88 160 74 146 90Z", "#C1272D") + L("M184 134H296", "#FFD84D", 5)
    + L("M200 150v16M286 150v16M150 168H322Q348 168 350 148", NAVY, 11) + L("M200 150v16M286 150v16M150 168H322Q348 168 350 148", "#FFD84D", 4), { time: 1.2 })
  + move("bob", G(deerBody(true) + deerHead(44, -56, 1, "#4A2C1A"), 430, 112, .92), { time: 1.2, wait: .4 })
  + move("bob", G(deerBody(true) + deerHead(44, -56), 560, 102, .92), { time: 1.2, wait: .8 }));

/* ---------- New Year ---------- */
const NY = ["#5B47E0", "#FFC93C", "#FF6B5B", "#3BBFD0", "#F27BB0"];
save("new-year-left", 272, 272, G(limb("M94 226v18", "#33365C", 12) + limb("M146 226v18", "#33365C", 12) + E(86, 246, 18, 9, "#FF6B5B") + E(154, 246, 18, 9, "#FF6B5B")
  + move("wave", limb("M46 150Q18 134 18 104", "#FFC93C", 14) + C(18, 98, 12, "#fff"), { ox: 48, oy: 152, time: .55 })
  + move("wave", limb("M194 150Q222 134 222 104", "#FFC93C", 14) + C(222, 98, 12, "#fff"), { ox: 192, oy: 152, time: .55, wait: .55 })
  + C(120, 152, 80, "#FFC93C") + C(120, 152, 64, "#fff")
  + range(12).map((i) => { const a = i * Math.PI / 6; const q = i % 3 ? 54 : 50; return L(`M${round(120 + 58 * Math.sin(a))} ${round(152 - 58 * Math.cos(a))}L${round(120 + q * Math.sin(a))} ${round(152 - q * Math.cos(a))}`, NAVY, i % 3 ? 3 : 5); }).join("")
  + face(120, 164, { gap: 21, eye: 6 }) + P("M112 186q8 14 16 0Z", "#FF6B5B", 'stroke-width="3"')
  + L("M120 152V108", NAVY, 7) + L("M120 152 107 118", NAVY, 7) + C(120, 152, 6, "#FF6B5B")
  + P("M84 82 124 6 160 84Q122 68 84 82Z", "#5B47E0") + L("M103 50 143 48M94 66q30-8 58 0", "#FFC93C", 6) + star(124, 12, 1.1, "#FF6B5B"), 16, 12));
const balloon = (x, y, f, wait, to) => move("swing", L(`M${x} ${y + 38}Q${x + 8} ${y + 80} ${to} 214`, NAVY, 3) + P(`M${x - 6} ${y + 46}h12l-6-9Z`, f) + E(x, y, 29, 37, f) + L(`M${x - 13} ${y - 12}q3-10 11-13`, "#fff", 5), { ox: to, oy: 214, time: 2.4, wait });
save("new-year-right", 240, 262,
  balloon(68, 82, NY[2], 0, 104) + balloon(172, 78, NY[3], 1, 104) + balloon(120, 48, NY[1], .5, 104)
  + gift(66, 206, 78, 44, "#5B47E0", "#FFC93C")
  + G(P("M-16 34 0-22 38 6Z", "#F27BB0") + L("M-9 10 14 18M-4-7 28 8", "#fff", 5) + E(20, -9, 24, 9, "#FFE9A8", 'transform="rotate(37 20 -9)"')
    + move("bob", star(34, -34, .7, "#FFC93C") + L("M48-14q12-10 20 0M22-28q-4-14 8-22", NY[0], 4) + flat(C(52, -32, 5, NY[2]) + C(12, -40, 5, NY[3]) + C(60, -2, 4, NY[1])), { time: .8 }), 166, 214, 1));
save("new-year-flyer", 460, 180,
  range(7).map((i) => move("glow", star(24 + i * 30, 96 + (i % 2 ? 26 : -20) + i % 3 * 8, .5 + i * .07, NY[i % 5]), { time: .6, wait: i * .2 })).join("")
  + move("bob", move("glow", P("M262 70Q206 74 196 92 206 110 262 114Z", "#FF9F43") + P("M262 80Q232 84 226 92 232 100 262 104Z", "#FFE07A", 'stroke="none"'), { time: .18 })
    + P("M282 66Q262 28 238 34 244 58 254 76ZM282 118Q262 156 238 150 244 126 254 108Z", "#FF6B5B")
    + P("M256 62Q340 44 400 74 420 86 424 92 420 98 400 110 340 140 256 122Q246 92 256 62Z", "#fff") + P("M378 64Q418 78 424 92 418 106 378 120 390 92 378 64Z", "#5B47E0")
    + C(332, 92, 21, "#8FE0F0") + face(332, 90, { gap: 7, eye: 2.8, cheeks: "" }) + L("M280 62v60", "#FFC93C", 6), { time: 1.1 }));

/* ---------- Lunar New Year ---------- */
const RED = "#E0262E", GOLD = "#FFC93C";
const lucky = (x, y, s = 1, r = 0) => G(R(-17, -25, 34, 50, 4, RED) + P("M-17-14H17", "none") + P("M-15-23H15L0-8Z", "#B81C24") + C(0, 6, 9, GOLD, 'stroke-width="3"'), x, y, s, r);
const lantern = (x, y, s = 1) => G(L("M0-34v-10") + L("M0 26v18", GOLD, 5) + E(0, 0, 30, 25, RED) + E(0, 0, 13, 25, "#F0484F") + R(-13, -30, 26, 8, 2, GOLD) + R(-13, 22, 26, 8, 2, GOLD), x, y, s);
const BRANCH = "M120 214Q112 172 128 142 142 112 126 66M124 150Q88 140 62 104M130 132Q168 122 184 82M127 98Q104 84 98 52M74 118Q50 118 36 134M172 106Q196 108 210 122";
const MAI = [[126, 58], [98, 44], [62, 98], [34, 132], [92, 130], [184, 74], [212, 122], [152, 118], [122, 100], [172, 104], [78, 74], [148, 84]];
save("lunar-new-year-left", 240, 262,
  L(BRANCH, NAVY, 15) + L(BRANCH, "#8A5A3B", 7)
  + MAI.map(([x, y], i) => flower(x, y, .92 + i % 3 * .12, "#FFD93B", "#F28C1D")).join("")
  + move("swing", L("M50 112v22", GOLD, 4) + lucky(50, 160, .85), { ox: 50, oy: 112, time: 1.7 }) + move("swing", L("M194 108v20", GOLD, 4) + lucky(194, 154, .85), { ox: 194, oy: 108, time: 1.7, wait: .9 })
  + move("swing", L("M110 104v22", GOLD, 4) + lucky(110, 150, .75), { ox: 110, oy: 104, time: 1.4, wait: .4 })
  + P("M78 200H162Q174 226 152 250H88Q66 226 78 200Z", "#2F6FD0") + R(70, 192, 100, 16, 6, "#4C8BEA") + C(120, 228, 13, "#fff") + flower(120, 228, .55, GOLD, RED)
  + lucky(196, 226, .95, 8) + lucky(42, 226, .95, -8));

const dancerLeg = (x, wait) => move("hop", limb(`M${x} 196v40`, "#FFD84D", 20) + P(`M${x - 13} 222h26v8h-26Z`, RED, 'stroke-width="3"') + E(x + 3, 242, 19, 9, "#33365C"), { time: .55, wait });
save("lunar-new-year-right", 340, 262,
  move("hop", P("M300 128Q334 96 322 70 306 84 290 116Z", GOLD), { time: .55 })
  + dancerLeg(236, .2) + dancerLeg(276, .75)
  + move("hop", P("M130 96Q240 60 304 120 322 160 304 208 240 224 150 204Z", RED)
    + L("M176 92Q196 140 184 206M222 92Q244 140 232 212M262 102Q282 146 272 212", GOLD, 9)
    + P("M150 204q10 18 22 4 10 18 22 5 10 18 22 4 10 18 22 3 10 16 22 1 10 14 22-1 10 10 20-2 12 6 24-10L304 200Q240 216 150 194Z", "#fff"), { time: .55, wait: .1 })
  + dancerLeg(78, 0) + dancerLeg(122, .55)
  + move("swing", P("M36 96Q8 86 14 60 40 58 52 80ZM164 96Q192 86 186 60 160 58 148 80Z", GOLD)
    + P("M26 128Q22 56 100 52 178 56 174 128 176 176 146 186H54Q24 176 26 128Z", RED)
    + P("M88 56Q84 26 100 12 116 26 112 56Z", GOLD) + C(100, 76, 13, "#DDF3FF") + L("M95 72q3-4 7-4", "#fff", 4)
    + P("M36 96q-6-18 10-20 4-14 18-8 14-8 22 6 6 10-2 22Z", "#fff") + P("M164 96q6-18-10-20-4-14-18-8-14-8-22 6-6 10 2 22Z", "#fff")
    + C(66, 108, 20, "#fff") + C(134, 108, 20, "#fff")
    + move("blink", C(68, 110, 10, NAVY) + C(132, 110, 10, NAVY) + flat(C(72, 106, 3.5, "#fff") + C(136, 106, 3.5, "#fff")), { ox: 100, oy: 110, time: 2.6 })
    + E(100, 132, 17, 12, GOLD) + flat(C(94, 134, 3, NAVY) + C(106, 134, 3, NAVY)) + flat(C(42, 142, 9, GOLD) + C(158, 142, 9, GOLD))
    + move("hop", P("M48 164Q100 150 152 164 150 206 100 208 50 206 48 164Z", "#9E1720") + P("M56 164h14v11H56ZM76 161h14v11H76ZM110 161h14v11h-14ZM130 164h14v11h-14Z", "#fff", 'stroke-width="3"')
      + P("M72 196q28-14 56 0-6 11-28 11t-28-11Z", "#FF8A8A") + P("M52 196q4 22 14 14 6 18 16 6 6 18 18 6 12 12 18-6 10 12 16-6 10 8 14-14-14 12-48 12t-48-12Z", "#fff"), { time: .55 })
    + P("M30 150q-20 6-16 22 16 4 24-8ZM170 150q20 6 16 22-16 4-24-8Z", "#fff"), { ox: 100, oy: 190, time: .55 })
  + move("bob", lucky(40, 232, .8, -10), { time: .9 }));

// The dragon: 13 round parts that rise and fall one after another.
const DRAGON = range(13);
save("lunar-new-year-flyer", 680, 210,
  [NAVY].map(() => DRAGON.map((i) => {
    const x = 60 + i * 35, y = 118 + Math.sin(i * .75) * 26, r = 17 + Math.min(i, 5) * 2.2;
    return move("bob", (i === 0 ? P(`M${x} ${y - 10}Q${x - 26} ${y - 40} ${x - 54} ${y - 28}q14 10 8 22-14 2-10 18 32 12 56 2Z`, GOLD) : "")
      + P(`M${x - 12} ${round(y - r + 5)}l8-20 15 17Z`, GOLD)
      + (i === 3 || i === 9 ? limb(`M${x} ${round(y + r - 6)}q-4 16 10 22`, RED, 11) + L(`M${x + 4} ${round(y + r + 20)}l-4 8M${x + 10} ${round(y + r + 21)}v9M${x + 16} ${round(y + r + 18)}l6 7`, GOLD, 5) : ""), { time: .9, wait: i * .16 });
  }).join("")).join("")
  + DRAGON.map((i) => {
    const x = 60 + i * 35, y = round(118 + Math.sin(i * .75) * 26), r = round(17 + Math.min(i, 5) * 2.2);
    return move("bob", C(x, y, r, i % 2 ? "#EE3A41" : RED) + L(`M${x - r * .55} ${round(y + r * .45)}q${round(r * .55)} ${round(r * .5)} ${round(r * 1.1)} 0`, GOLD, 5), { time: .9, wait: i * .16 });
  }).join("")
  + move("bob", G(
    P("M-8-32Q-40-46-58-34-44-26-46-14-62-10-60 6-46 6-40 16-48 28-38 40-22 32-10 36Z", GOLD)
    + L("M6-34Q-4-62-26-68M-6-52l-20 0M24-36Q24-62 8-76", NAVY, 13) + L("M6-34Q-4-62-26-68M-6-52l-20 0M24-36Q24-62 8-76", "#F6E3B4", 5)
    + P("M4 22Q50 52 88 34 84 22 52 16Z", "#B81C24") + P("M24 30Q48 40 70 33 56 22 30 22Z", "#FF8A8A", 'stroke-width="3"')
    + P("M-24-6Q-20-40 18-40 42-38 52-20 76-26 90-14 100-2 92 12 78 22 48 18 20 24 0 30-22 26-24-6Z", RED)
    + P("M50 18l5 10 6-10ZM68 18l5 9 6-11Z", "#fff", 'stroke-width="3"')
    + C(20, -18, 14, "#fff") + move("blink", C(23, -17, 7, NAVY) + flat(C(25, -20, 2.5, "#fff")), { ox: 22, oy: -17, time: 3 }) + P("M2-32Q18-46 38-32 22-34 2-32Z", GOLD)
    + flat(E(84, -8, 3.500, 2.500, NAVY)) + move("swing", L("M88 6q26 6 30 26", NAVY, 9) + L("M88 6q26 6 30 26", GOLD, 4), { ox: 88, oy: 6, time: .8 }) + P("M4 32q-2 18 8 22 2-10 8-12 4 12 12 12-2-12 2-18Z", GOLD), 538, 100, 1.08), { time: .9, wait: 2.2 })
  + move("glow", C(664, 96, 13, "#FFE98A"), { time: .7 }));

/* ---------- Valentine's Day ---------- */
save("valentines-day-left", 240, 262, G(bear({
  fur: "#C98A5B",
  front: move("hop", heart(0, -58, 2.5, "#F2405F") + L("M-18-78q4-10 12-10", "#fff", 5), { time: .7 }) + limb("M-46-84Q-62-60-36-44", "#C98A5B", 16) + limb("M46-84Q62-60 36-44", "#C98A5B", 16),
  hat: heart(38, -194, .85, "#F2405F", 14)
}), 120, 250, 1.08));
const letter = (x, y, s, r, f = "#fff") => G(R(-24, -16, 48, 32, 4, f) + L("M-22-13 0 4 22-13") + heart(0, 5, .5, "#F2405F"), x, y, s, r);
save("valentines-day-right", 280, 262, G(R(112, 172, 18, 78, 3, "#A9744F")
  + move("hop", letter(66, 98, .95, -18) + letter(112, 82, .95, 8, "#FFE0E8"), { time: .8 })
  + P("M46 176V134Q46 104 78 104H166Q198 104 198 134V176Z", "#F2405F") + P("M46 176V134Q46 104 78 104 110 104 110 134V176Z", "#D92B4C") + R(58, 128, 40, 13, 5, NAVY, 'stroke-width="2"')
  + move("swing", P("M170 128V84h28v18h-20", "#FFC93C"), { ox: 172, oy: 128, time: 1.2 }) + heart(150, 146, 1.05, "#fff")
  + move("swing", L("M204 246Q216 150 206 74", NAVY, 3) + heart(206, 48, 1.75, "#FF9DB5"), { ox: 204, oy: 246, time: 2.3 })
  + move("swing", L("M30 246Q14 160 28 72", NAVY, 3) + heart(30, 46, 1.6, "#F2547D"), { ox: 30, oy: 246, time: 2.3, wait: 1 }), 20, 0));
const wing = (flip) => P(`M0 0Q-6-40-46-54-44-38-52-32-44-26-50-16-40-12-42-2-20 8 0 0Z`, "#fff", flip ? 'transform="scale(-1 1)"' : "");
save("valentines-day-flyer", 420, 180,
  range(6).map((i) => move("bob", heart(26 + i * 32, 104 + (i % 2 ? 16 : -18), .45 + i * .08, i % 2 ? "#FF9DB5" : "#F2547D", -16), { time: 1, wait: i * .3 })).join("")
  + move("bob", G(move("flap", wing(false), { oy: 0, time: .35 }), 272, 82, 1.1) + G(move("flap", wing(true), { oy: 0, time: .35 }), 344, 82, 1.1) + letter(308, 98, 1.9, -5), { time: 1.2 }));

/* ---------- Easter ---------- */
const egg = (x, y, s, f, band, r = 0) => G(
  P("M0-28Q20-22 21 4 20 26 0 26-20 26-21 4-20-22 0-28Z", f) + flat(P("M-20 0l7-7 7 7 6-7 7 7 6-7 7 7v9l-7-7-6 7-7-7-6 7-7-7-7 7Z", band) + C(-9, -13, 3.5, band) + C(6, -17, 3.5, band) + C(-7, 18, 3.5, band) + C(8, 17, 3.5, band)), x, y, s, r);
const bunny = (front = "", fur = "#fff", sitting = false) => move("swing", P("M-14-176Q-42-216-32-252-6-250-4-180Z", fur) + flat(P("M-16-186Q-32-216-27-238-12-230-10-188Z", "#FFB3C7")), { ox: -12, oy: -176, time: 1.9 })
  + move("swing", P("M14-176Q42-216 32-252 6-250 4-180Z", fur) + flat(P("M16-186Q32-216 27-238 12-230 10-188Z", "#FFB3C7")), { ox: 12, oy: -176, time: 1.9, wait: .8 })
  + (sitting ? "" : E(-26, -8, 24, 12, fur) + E(26, -8, 24, 12, fur) + P("M-42-24Q-50-104 0-108 50-104 42-24 36-8 0-8-36-8-42-24Z", fur))
  + E(0, -142, 46, 42, fur) + face(0, -146, { gap: 18, eye: 5.500, smile: false }) + E(0, -134, 5.500, 4, "#FF8FAB", 'stroke-width="3"') + P("M-5-124h10v10h-10Z", "#fff", 'stroke-width="2.500"') + L("M-9-127q5 6 9 0 4 6 9 0", NAVY, 3.500) + front;
save("easter-left", 240, 272, G(bunny(
  move("hop", egg(0, -50, 1.25, "#7CC7F2", "#FFE07A"), { time: .8 }) + limb("M-40-80Q-52-54-24-42", "#fff", 14) + limb("M40-80Q52-54 24-42", "#fff", 14)), 120, 260, 1));
save("easter-right", 240, 272,
  L("M48 180Q56 66 122 66 188 66 196 180", NAVY, 17) + L("M48 180Q56 66 122 66 188 66 196 180", "#D9A55F", 9)
  + egg(78, 162, 1.1, "#F79AC0", "#fff", -14) + egg(166, 162, 1.1, "#B79CF0", "#FFE07A", 14)
  + move("hop", E(122, 142, 33, 34, "#FFDD4A") + face(122, 134, { gap: 12, eye: 4.500, smile: false }) + P("M114 142h16l-8 9Z", "#FF9F43", 'stroke-width="3"') + P("M118 110q-2-12 6-14 0 8 6 8Z", "#FFDD4A"), { time: .7 })
  + P("M86 168l12-13 12 13 12-13 12 13 12-13 12 13-6 26H92Z", "#FFF3E0")
  + P("M36 184H208L190 260H54Z", "#E2B06B") + L("M42 208H202M48 232H196M80 186l8 72M122 186v72M164 186l-8 72", "#B97F3C", 5) + P("M36 184H208L190 260H54Z") + R(28, 174, 188, 18, 9, "#D9A55F")
  + egg(26, 244, .72, "#8FD694", "#fff", -10) + egg(216, 244, .72, "#FF9C7A", "#FFE07A", 12));
save("easter-flyer", 300, 260,
  cloudPuff(52, 170, .9) + cloudPuff(250, 120, .7)
  + move("bob", L("M112 146 130 196M188 146 170 196", NAVY, 4)
    + P("M150 8Q212 26 214 96 206 148 150 150 94 148 86 96 88 26 150 8Z", "#F79AC0") + P("M88 74l16-12 16 12 15-12 15 12 15-12 15 12 16-12 16 12 2 22-18 12-16-12-15 12-15-12-15 12-15-12-16 12-18-12Z", "#FFE07A") + flat(C(130, 38, 7, "#fff") + C(166, 42, 7, "#fff") + C(118, 124, 7, "#fff") + C(150, 130, 7, "#fff") + C(182, 124, 7, "#fff"))
    + G(bunny("", "#fff", true), 150, 252, .42) + P("M124 202H176L170 236H130Z", "#D9A55F") + L("M128 214h44M130 226h40", "#A86B3C", 4) + R(120, 196, 60, 11, 5, "#C08A4A"), { time: 1.8 }), STYLE);

/* ---------- Mother's Day ---------- */
const cub = (front = "", fur = "#D79A66") => bear({ fur, belly: "#F7E2C6", front, wait: 2 });
save("mothers-day-left", 280, 262,
  G(bear({
    fur: "#B9774A", hat: flower(36, -190, 1.05, "#F58CB0"),
    front: P("M-46-34Q0-8 46-34L50-14Q0 12-50-14Z", "#F58CB0") + limb("M46-86Q74-72 66-40", "#B9774A", 16)
      + move("swing", P("M-78-60-46-60-56-14Z", "#fff") + flower(-78, -74, .85, "#FF6B8F") + flower(-56, -84, .9, "#FFC93C", "#F28C1D") + flower(-42, -68, .8, "#B79CF0"), { ox: -58, oy: -30, time: 1.6 }) + limb("M-46-86Q-70-60-50-38", "#B9774A", 16)
  }), 108, 250, 1.02)
  + G(cub(limb("M-46-86Q-84-100-94-128", "#D79A66", 18) + limb("M46-86Q64-116 58-140", "#D79A66", 18) + move("hop", heart(66, -166, 1.9, "#F2405F"), { time: .7 })), 222, 252, .56));
save("mothers-day-right", 240, 262,
  move("swing", tulip(62, 116, "#F2547D", 86) + tulip(178, 116, "#FF9F43", 86), { ox: 120, oy: 200, time: 2.2 }) + move("swing", tulip(92, 90, "#FFC93C", 110) + tulip(150, 88, "#B79CF0", 110), { ox: 120, oy: 200, time: 2.2, wait: 1 }) + tulip(121, 72, "#F58CB0", 124)
  + P("M52 190H190L174 250H68Z", "#4C8BEA") + R(44, 180, 154, 18, 8, "#7CB0F5")
  + G(R(-50, -21, 100, 44, 8, "#fff") + L("M-41 11V-10L-31 3-21-10V11M41 11V-10L31 3 21-10V11", "#E0315F", 6) + heart(0, 1, .62, "#F2405F"), 121, 224, .95));
const butterfly = (x, y, s, f, spot, wait) => move("bob", G(
  move("flap", P("M0 0Q-34-44-46-20-46 0 0 4Z M0 0Q30-46 46-26 48-4 0 4Z", f) + flat(C(-28, -16, 6, spot) + C(29, -18, 6, spot)), { oy: 0, time: .3, wait }) + limb("M-14 8 16-2", "#33365C", 3) + L("M18-4q10-4 12-14M18-4q12 2 18-6", NAVY, 3), x, y, s), { time: 1, wait });
save("mothers-day-flyer", 420, 180, butterfly(70, 116, 1, "#B79CF0", "#fff", 0) + butterfly(206, 70, 1.25, "#F58CB0", "#FFE07A", .4) + butterfly(350, 112, 1.05, "#FFB25C", "#fff", .7)
  + L("M112 104q22-24 40-22M262 76q26 6 38 22", "#E08AA8", 4).replace(/<path /g, '<path stroke-dasharray="1 11" '));

/* ---------- Father's Day ---------- */
save("fathers-day-left", 240, 296, G(
  G(cub(limb("M-46-86Q-76-116-72-146", "#D79A66", 18) + limb("M46-86Q76-116 72-146", "#D79A66", 18)), 0, -166, .5)
  + bear({
    fur: "#8F5C3A", belly: "#E6C49C",
    front: P("M-20-104 0-92 20-104 26-88 6-84 0-92-6-84-26-88Z", "#fff") + P("M-7-92H7L4-82 13-40 0-26-13-40-4-82Z", "#3B82F6") + L("M-8-62 6-72M-9-46 9-58", "#fff", 4)
      + limb("M-46-86Q-72-66-62-34", "#8F5C3A", 17) + move("wave", limb("M46-86Q78-92 82-124", "#8F5C3A", 17), { ox: 46, oy: -86, time: .7 }),
    hat: P("M0-126Q-22-138-30-122-20-112 0-119 20-112 30-122 22-138 0-126Z", "#4A2C1A", 'stroke-width="3"')
  }), 116, 286, 1));
save("fathers-day-right", 246, 296, G(gift(128, 196, 82, 88, "#2BB673", "#FFC93C")
  + move("puff", L("M56 172q-10-12 0-22t0-22", "#8FA3B8", 6), { time: 2.4 }) + move("puff", L("M86 172q-10-12 0-22t0-22", "#8FA3B8", 6), { time: 2.4, wait: 1.2 })
  + L("M30 214Q-2 212 4 240 10 266 34 262", NAVY, 19) + L("M30 214Q-2 212 4 240 10 266 34 262", "#fff", 10).replace("M30", "M32")
  + P("M26 192H120V270Q120 286 104 286H42Q26 286 26 270Z", "#fff") + E(73, 192, 47, 9, "#7A4A2B")
  + L("M37 226v32q17 0 17-16t-17-16ZM64 258l9-32 9 32M67 249h12M93 226v32q17 0 17-16t-17-16Z", "#2B4BA8", 5.500)
  + G(move("swing", P("M150 118q-26-4-22-28h14M190 118q26-4 22-28h-14", "none") + P("M138 82H202Q202 130 178 138V152H162V138Q138 130 138 82Z", "#FFC93C") + R(148, 150, 44, 16, 4, "#8A5A3B") + star(170, 106, .95, "#fff"), { ox: 170, oy: 166, time: 1.8 }), 0, 20), 14, 0));
const plane = (x, y, s, f, dark, wait) => move("bob", G(P("M-50-18 54 0-34 30-18 6Z", f) + P("M-18 6-34 30-6 14Z", dark) + L("M-18 6 54 0"), x, y, s), { time: 1.1, wait });
save("fathers-day-flyer", 460, 180,
  L("M20 128Q74 76 112 104 140 134 108 142 84 134 110 106 132 86 160 90M250 128q24-14 44-14", "#6FA3D8", 4).replace("<path ", '<path stroke-dasharray="1 11" ')
  + plane(214, 78, 1, "#fff", "#C9DDF2", 0) + plane(384, 98, 1.25, "#FFC93C", "#E0A11B", .5));

/* ---------- July 4th ---------- */
// The flag: 13 stripes and 50 stars, moving like cloth.
function flag(x, y, w, h) {
  const wave = (t) => 9 * Math.sin(t * Math.PI * 2);
  const strip = (from, to, right, f) => {
    const steps = range(17).map((i) => i / 16 * right);
    const top = steps.map((t) => `${round(x + t * w)} ${round(y + from * h + wave(t))}`), low = steps.map((t) => `${round(x + t * w)} ${round(y + to * h + wave(t))}`).reverse();
    return P(`M${top.join("L")}L${low.join("L")}Z`, f);
  };
  const stars = range(9).flatMap((row) => range(row % 2 ? 5 : 6).map((col) => {
    const t = (col + (row % 2 ? 1 : .5)) / 6 * .4;
    return C(round(x + t * w), round(y + (row + .9) / 9.8 * 7 / 13 * h + wave(t)), 1.7, "#fff");
  })).join("");
  return flat(range(13).map((i) => strip(i / 13, (i + 1) / 13 + .002, 1, i % 2 ? "#fff" : "#D3263B")).join("") + strip(0, 7 / 13, .4, "#2B4BA8") + stars) + strip(0, 1, 1, "none");
}
const hat = P("M-34-6-28-62H28L34-6Z", "#fff") + flat(P("M-20-60h9l-2 52h-11ZM11-60h9l4 52H13ZM-5-60H5V-8H-5Z", "#D3263B")) + P("M-35-24H35L37-6H-37Z", "#2B4BA8") + star(0, -15, .55, "#fff") + E(0, -4, 52, 10, "#2B4BA8") + P("M-34-6-28-62H28L34-6");
save("july-4th-left", 240, 270,
  G(P("M-20-26 0-2 20-26Z", "#fff") + limb("M-18-16v12M18-16v12", "#FFB52E", 9) + E(-20, -5, 18, 7, "#FFB52E") + E(20, -5, 18, 7, "#FFB52E")
    + move("wave", P("M-24-92Q-80-104-104-150-78-150-66-140-50-104-24-50Z", "#6B4326"), { ox: -40, oy: -84, time: .7 }) + P("M38-96Q70-80 66-28 48-36 38-56Z", "#6B4326")
    + P("M-46-52Q-46-112 0-112 46-112 46-52 40-16 0-16-40-16-46-52Z", "#7D5030") + L("M-18-74q6 8 12 0M6-74q6 8 12 0M-8-54q8 8 16 0M-28-52q6 8 12 0M16-52q6 8 12 0", "#5A371E", 4)
    + P("M-44-98l10 14 11-10 12 13 11-12 12 12 11-13 11 10 10-14Q50-176 0-178-50-176-44-98Z", "#fff")
    + face(0, -138, { gap: 22, eye: 6, smile: false }) + L("M-36-156-14-150M36-156 14-150", NAVY, 5) + P("M-13-134Q0-146 13-134 14-112 0-104-8-110-13-134Z", "#FFB52E")
    + G(hat, 0, -168, .95, -5), 122, 260, 1));
save("july-4th-right", 260, 270,
  L("M46 262V26", NAVY, 14) + L("M46 262V26", "#D7DBE6", 6) + C(46, 20, 9, "#FFC93C") + move("swing", flag(50, 40, 178, 98), { ox: 50, oy: 90, time: 1.8 })
  + [[112, 0, "#D3263B"], [156, .5, "#fff"], [200, .9, "#2B4BA8"]].map(([x, wait, f]) => move("hop",
    L(`M${x} 220v40`, NAVY, 5) + R(x - 13, 184, 26, 48, 3, f) + P(`M${x - 13} 204h26v10h-26Z`, f === "#fff" ? "#D3263B" : "#fff", 'stroke-width="3"') + P(`M${x - 19} 186 ${x} 156 ${x + 19} 186Z`, "#FFC93C"), { time: .8, wait })).join(""));
save("july-4th-flyer", 600, 170,
  move("bob", L("M330 92 400 88") + P("M16 62Q90 44 170 64T330 60V124Q250 140 170 122T16 124L38 92Z", "#fff") + flat(P("M20 66Q92 50 170 70T328 64V76Q250 90 170 82T28 78ZM30 104Q92 92 170 108T328 104V118Q250 134 170 118T22 118Z", "#D3263B")) + P("M16 62Q90 44 170 64T330 60V124Q250 140 170 122T16 124L38 92Z")
    + star(84, 90, .85, "#2B4BA8") + star(140, 94, .85, "#2B4BA8") + star(196, 95, .85, "#2B4BA8") + star(252, 95, .85, "#2B4BA8") + star(304, 91, .85, "#2B4BA8"), { time: 1.2, wait: .5 })
  + move("bob", P("M408 78 394 44 416 44 440 76Z", "#2B4BA8") + L("M476 116 468 140M520 116l8 24", NAVY, 5) + C(468, 144, 11, "#33365C") + C(528, 144, 11, "#33365C")
    + P("M400 84Q440 66 540 68 566 72 568 92 566 116 530 120 460 124 400 84Z", "#D3263B") + P("M546 70Q568 74 568 92 566 112 546 118Z", "#FFC93C")
    + P("M478 68q16-28 36-2Z", "#8FE0F0") + R(448, 26, 84, 13, 6, "#fff") + L("M462 40l8 28M518 40l-6 28") + R(440, 90, 96, 13, 6, "#fff") + star(436, 88, .55, "#fff")
    + C(572, 92, 6, NAVY) + move("flap", E(574, 92, 5, 36, "#DDE6F7", 'stroke-width="3"'), { oy: 92, time: .09 }), { time: 1.2 }));

/* ---------- Thanksgiving ---------- */
const FEATHERS = ["#C8401F", "#F2A33A", "#8F5C3A", "#E8C547", "#8F5C3A", "#F2A33A", "#C8401F"];
const pumpkin = (x, y, s, smile, wait) => G(P("M-4-44Q-8-64 10-68L14-58Q4-56 6-44Z", "#5C8A3A") + E(-32, 0, 28, 40, "#E8802B") + E(32, 0, 28, 40, "#E8802B") + E(-14, 0, 24, 44, "#F2943A") + E(14, 0, 24, 44, "#F2943A") + E(0, 0, 18, 45, "#F9A64A") + (smile ? face(0, -2, { gap: 17, eye: 5.500, cheeks: "#F0662B", wait }) : ""), x, y, s);
save("thanksgiving-left", 290, 262, G(move("swing", FEATHERS.map((f, i) => G(P("M0-40Q-26-96 0-128 26-96 0-40Z", f, 'stroke-width="4"') + L("M0-60v-40", "#fff", 3), 120, 176, 1, -78 + i * 26)).join(""), { ox: 120, oy: 190, time: 1.8 })
  + limb("M102 230v14M138 230v14", "#F2943A", 7) + L("M88 249h28M124 249h28", NAVY, 11) + L("M88 249h28M124 249h28", "#F2943A", 4)
  + E(120, 190, 52, 48, "#8F5C3A") + flat(E(120, 202, 30, 32, "#C98E5C"))
  + move("wave", P("M72 176Q46 188 50 220 74 220 84 198Z", "#6E4227"), { ox: 74, oy: 178, time: .8 }) + move("wave", P("M168 176Q194 188 190 220 166 220 156 198Z", "#6E4227"), { ox: 166, oy: 178, time: .8, wait: .8 })
  + E(120, 128, 33, 32, "#A86B3C") + face(120, 122, { gap: 14, eye: 5.500, smile: false }) + P("M124 138q14 8 6 26-12-2-12-20Z", "#E0262E") + P("M108 130h24l-12 17Z", "#FFC93C")
  + P("M88 100h64M98 100V72h44v28Z", "#33365C") + R(98, 88, 44, 11, 1, "#C8401F") + L("M84 101h72", NAVY, 8), 25, 0));
const corn = (x, y, r) => G(P("M0-46Q17-40 17-6 14 24 0 24-14 24-17-6-17-40 0-46Z", "#FFD24A") + L("M-13-24H13M-16-8H16M-15 8H15M-6-40V20M6-40V20", "#D99A1E", 3) + P("M0-46Q17-40 17-6 14 24 0 24-14 24-17-6-17-40 0-46Z") + P("M-20-14Q-26 26 0 32 26 26 20-14 6 0 0 20-6 0-20-14Z", "#6FAE4A"), x, y, 1, r);
save("thanksgiving-right", 300, 262,
  corn(66, 128, -16) + corn(234, 128, 16) + pumpkin(150, 150, .95, false)
  + pumpkin(62, 202, 1.02, true, 1) + pumpkin(238, 202, 1.02, true, 2.500)
  + G(move("puff", L("M112 206q-8-9 0-17t0-17M140 206q-8-9 0-17t0-17", "#B98B5A", 5), { time: 2.6 })
  + P("M76 226Q82 206 128 206 174 206 180 226Z", "#E9B260") + L("M104 216l10-6M124 215l10-6M144 216l10-6", "#B97F3C", 4) + P("M68 226H188L172 250H84Z", "#D3DCEB") + R(64, 220, 128, 11, 5, "#F3CB85"), 47, 52, .8));
const goose = (x, y, s, wait) => move("bob", G(
  P("M-44 2Q-66-4-72-14-54-20-36-10Z", "#8F7A66") + P("M34-2Q52-6 62-18L78-10Q66 10 40 14Z", "#3E3A4F") + E(0, 4, 46, 19, "#B8A084") + flat(E(6, 12, 32, 9, "#EADCC6"))
  + E(74, -17, 15, 12, "#3E3A4F") + flat(E(71, -11, 7, 6, "#fff") + C(79, -20, 2.4, "#fff")) + P("M87-20l16 6-16 5Z", "#F2943A", 'stroke-width="3"')
  + move("flap", P("M-22-4Q-34-44-18-64 12-48 22-6Z", "#8F7A66"), { oy: -4, time: .45, wait }), x, y, s), { time: 1.1, wait });
save("thanksgiving-flyer", 520, 220, goose(90, 60, .72, .1) + goose(228, 82, .8, .4) + goose(396, 118, .95, 0) + goose(228, 146, .8, .7) + goose(90, 176, .72, .3));

/* ---------- Halloween ---------- */
const ORANGE = "#F2943A", GLOW = "#FFE36B", NIGHT = "#45406B";
const GRIN = "M-27-6-17-22-7-6ZM27-6 17-22 7-6ZM-30 8Q0 18 30 8 26 32 12 32V25H4V34Q-14 35-20 29V22H-26Z";
const jack = (x, y, s, wait = 0) => pumpkin(x, y, s, false) + G(P(GRIN, "#7A3412") + move("glow", P(GRIN, GLOW), { time: 1.3, wait }), x, y, s);
const ghost = (arms = "") => arms + P("M-52 0V-98Q-52-164 0-164 52-164 52-98V0Q42 14 34 0 26 14 17 0 9 14 0 0-9 14-17 0-26 14-34 0-42 14-52 0Z", "#fff")
  + face(0, -108, { gap: 18, eye: 7, smile: false, cheeks: "#FFB3C7" }) + E(0, -84, 8, 10, NAVY, 'stroke="none"');
const bat = (x, y, s, wait = 0, f = NIGHT) => G(move("flap", P("M0 2Q-14-22-46-22-38-12-40 4-30-4-24 8-14-2 0 12 14-2 24 8 30-4 40 4 38-12 46-22 14-22 0 2Z", f), { oy: 0, time: .28, wait })
  + P("M-10-6-9-19-3-13H3L9-19 10-6Q12 12 0 14-12 12-10-6Z", f) + flat(C(-4, -3, 2.600, "#fff") + C(4, -3, 2.600, "#fff")), x, y, s);
const candy = (x, y, s, f, r = 0) => G(P("M-13 0-28-11V11ZM13 0 28-11V11Z", f) + C(0, 0, 15, f) + L("M-7-7Q2 0-4 10M4-11Q12-1 6 9", "#fff", 4), x, y, s, r);
const candyCorn = (x, y, s, r = 0) => G(P("M0-20Q6-20 9-12L18 12Q18 20 10 20H-10Q-18 20-18 12L-9-12Q-6-20 0-20Z", ORANGE) + flat(P("M0-18Q5-18 7-12L10-5H-10L-7-12Q-5-18 0-18Z", "#fff") + P("M-15 8H15L16 13Q16 18 10 18H-10Q-16 18-16 13Z", "#FFC93C")) + P("M0-20Q6-20 9-12L18 12Q18 20 10 20H-10Q-18 20-18 12L-9-12Q-6-20 0-20Z"), x, y, s, r);
// A pointed hat. The middle of its brim is (0, 0).
const magicHat = (f, band, badge = "") => P("M-34-4Q-22-34-10-58-2-70 24-66 12-58 16-48L34-4Z", f) + P("M-32-16Q0-6 32-16L35-3Q0 8-35-3Z", band) + E(0, 2, 64, 11, f) + P("M-32-16Q0-6 32-16L35-3Q0 8-35-3Z", band) + badge;

save("halloween-left", 290, 262,
  move("bob", G(ghost(
    P("M44-94Q76-98 80-80 78-66 44-64Z", "#fff") + P("M-44-94Q-76-106-82-86-78-68-44-64Z", "#fff")), 100, 232, 1)
    + G(L("M-20-8Q-18-34 0-34 18-34 20-8", NAVY, 5) + jack(0, 14, .56, .6) + candy(-8, -10, .5, "#F27BB0", -20) + candyCorn(11, -11, .55, 14), 184, 176, 1), { time: 1.7 })
  + jack(242, 216, .8, .3)
  + candy(24, 244, .62, "#8FD694", 12));
save("halloween-right", 300, 278, G(C(226, 62, 44, "#FFE9A0") + flat(C(212, 50, 7, "#F6D67A") + C(238, 74, 9, "#F6D67A") + C(236, 42, 4.500, "#F6D67A")) + bat(214, 78, .62, .2) + bat(272, 122, .5, .5) + bat(40, 74, .62)
  + move("swing", limb("M172 150Q214 154 210 120 206 98 222 96", NIGHT, 11), { ox: 172, oy: 150, time: 1.3 })
  + jack(138, 200, 1.12)
  + P("M96 156Q92 108 136 102 180 108 176 156 156 166 136 166 112 166 96 156Z", NIGHT) + E(116, 160, 13, 8, NIGHT) + E(156, 160, 13, 8, NIGHT)
  + P("M100 66 98 38 118 50H154L174 38 172 66Q182 112 136 114 90 112 100 66Z", NIGHT) + flat(P("M104 58 103 46 112 52ZM168 58 169 46 160 52Z", "#F79AC0"))
  + move("blink", flat(E(118, 80, 11, 12, GLOW) + E(154, 80, 11, 12, GLOW) + E(118, 80, 3.500, 10, NAVY) + E(154, 80, 3.500, 10, NAVY)), { ox: 136, oy: 80, time: 3.4 })
  + P("M131 92h10l-5 6Z", "#F79AC0", 'stroke-width="2.500"') + L("M128 101q4 5 8 0 4 5 8 0", "#fff", 3) + L("M96 90 78 86M96 97 78 99M176 90 194 86M176 97 194 99", NAVY, 3)
  + G(magicHat("#7B4FD0", ORANGE), 136, 50, .82, -4)
  + candyCorn(40, 236, .95, -14) + candy(238, 238, .8, "#F27BB0", -10) + candyCorn(270, 232, .8, 16), 0, 16));
save("halloween-flyer", 470, 230,
  range(6).map((i) => move("glow", star(16 + i * 17, 176 + (i % 2 ? 14 : -14), .4 + i % 3 * .12, i % 2 ? "#FFC93C" : "#B79CF0"), { time: .6, wait: i * .25 })).join("")
  + move("bob", G(P("M4-6Q-52-30-84-16-66-6-86 2-64 8-82 20-48 28 4 8Z", "#E9B260") + L("M-56-8-18-2M-58 6-18 3", "#B97F3C", 4) + R(-4, -11, 14, 22, 4, RED), 176, 168, 1, -4)
    + limb("M186 167 424 150", "#A9744F", 6)
    + G(P("M-16 0Q-20-30 2-32 22-30 20 0Z", NIGHT) + P("M-10-36-14-54-2-48H8L20-54 16-36Q18-20 3-19-12-20-10-36Z", NIGHT) + flat(C(-2, -37, 3.500, GLOW) + C(9, -37, 3.500, GLOW)) + move("wave", limb("M-14-6Q-32-8-30-28", NIGHT, 6), { ox: -14, oy: -6, time: .8 }), 224, 166, 1)
    + limb("M300 158Q326 164 330 188", "#fff", 11) + L("M311 156l-4 12M323 163l-9 8M333 174l-12 3", "#7B4FD0", 5) + P("M320 186h20q14 6 18 16h-36Z", "#33365C")
    + move("swing", P("M262 104Q222 118 206 146 236 146 266 160Z", "#5B47E0"), { ox: 268, oy: 110, time: .6 })
    + P("M262 162Q256 104 290 98 320 104 318 158 290 170 262 162Z", "#7B4FD0") + limb("M296 118Q318 136 346 146", "#7B4FD0", 13) + C(350, 148, 9, "#FFD3B0")
    + P("M262 74Q246 106 256 122 276 120 280 104L300 100Q318 104 324 70Z", "#F2703A") + C(294, 76, 27, "#FFD3B0") + face(299, 76, { gap: 10, eye: 4 })
    + G(magicHat("#7B4FD0", ORANGE), 290, 56, .82, -8), { time: 1.2 }));

/* ---------- Garlands ---------- */
// One tile is 240 wide and repeats. The string hangs from the header and carries four things.
const HANG = [[30, 11], [90, 17.500], [150, 17.500], [210, 11]];
const string = (color) => L("M-4 1Q120 34 244 1", NAVY, 6) + L("M-4 1Q120 34 244 1", color, 2.500);
const garland = (name, color, item) => save(`${name}-garland`, 240, 64, string(color) + HANG.map(([x, y], i) => G(item(i), x, y + 1)).join(""));
const BULBS = ["#FF4D4D", "#FFC93C", "#2BB673", "#3B82F6"];
garland("christmas", "#2E8B57", (i) => move("glow", E(0, 21, 19, 20, BULBS[i], 'stroke="none" opacity=".4"'), { time: .9, wait: i * .45 }) + P("M0 7Q13 16 10 27 6 36 0 37-6 36-10 27-13 16 0 7Z", BULBS[i]) + R(-6, 1, 12, 9, 2, "#33365C"));
garland("new-year", "#FFC93C", (i) => i % 2 ? star(0, 20, 1.1, "#FFC93C") : P("M-17 2H17L0 36Z", ["#5B47E0", "", "#F27BB0"][i]));
garland("lunar-new-year", "#FFC93C", (i) => i % 2 ? G(range(3).map((j) => R(-13, 4 + j * 11, 10, 11, 2, RED, 'stroke-width="3"') + R(3, 4 + j * 11, 10, 11, 2, RED, 'stroke-width="3"')).join("") + L("M0 0v38", GOLD, 4)) : lantern(0, 22, .62));
garland("valentines-day", "#F2547D", (i) => heart(0, 18, 1.05, ["#F2405F", "#FF9DB5", "#fff", "#F2547D"][i]));
garland("easter", "#8FD694", (i) => egg(0, 21, .68, ["#F79AC0", "#7CC7F2", "#FFE07A", "#B79CF0"][i], i === 2 ? "#FF9C7A" : "#fff"));
garland("mothers-day", "#5CC46F", (i) => flower(0, 17, .85, ["#F58CB0", "#FFC93C", "#FF8F6B", "#B79CF0"][i], i === 1 ? "#F28C1D" : "#FFC93C"));
garland("fathers-day", "#8A5A3B", (i) => P("M-7 1H7L4 9 10 32 0 41-10 32-4 9Z", ["#3B82F6", "#FF6B5B", "#2BB673", "#FFC93C"][i]) + L(i % 2 ? "M-4 18H4M-6 27H6" : "M-3 21 5 15M-6 30 7 21", "#fff", 3));
garland("july-4th", "#fff", (i) => i % 2 ? star(0, 20, 1.1, "#fff") : P("M-26 1H26Q24 34 0 36-24 34-26 1Z", "#D3263B") + P("M-17 1H17Q15 23 0 24-15 23-17 1Z", "#fff", 'stroke-width="3"') + P("M-9 1H9Q8 12 0 13-8 12-9 1Z", "#2B4BA8", 'stroke-width="3"'));
garland("halloween", "#7B4FD0", (i) => [() => jack(0, 24, .37), () => bat(0, 20, .62), () => `<g stroke-width="14">${G(ghost(), 0, 38, .22)}</g>`, () => candyCorn(0, 21, .85)][i]());
garland("thanksgiving", "#8A5A3B", (i) => i % 2 ? P("M-10 13Q-10 33 0 40 10 33 10 13Z", "#C98E5C") + P("M-14 13Q-12 2 0 2 12 2 14 13Z", "#8A5A3B") : G(P("M0-18 5-9 13-12 11-2 18 1 10 7 11 14 2 10 0 18-2 10-11 14-10 7-18 1-11-2-13-12-5-9Z", i ? "#E8A317" : "#D9541E"), 0, 20, 1));

// Snow for the buttons: the two ends keep their shape and the middle repeats.
save("christmas-snow", 128, 20,
  P("M3 14Q0 8 8 7 13 1 22 3 28 1 34 2.500 49 6 64 2.500 79-.5 94 2.500 100 1 106 3 116 1 120 7 128 8 125 14 122 19 116 14 111 20 105 14 100 13 94 13 86 13 80 17 73 19 68 14 58 12 52 15 45 19 40 14 37 13 34 13 29 13 23 14 17 20 12 14 6 19 3 14Z", "#CFE3F8", 'stroke="#4E78AD" stroke-width="1.800"')
  + P("M7 11Q6 9 11 8.500 15 3.500 22 5 28 3 34 4.500 49 8 64 4.500 79 1.500 94 4.500 100 3 106 5 114 3.500 118 8.500 123 9 121 11 108 7.500 94 9.500 79 6.500 64 9.500 49 12.500 34 9.500 20 7.500 7 11Z", "#fff", 'stroke="none"'), "");

/* ---------- The logo dresses up ---------- */
// These pictures lie exactly on the logo, measured as 1500 wide and 1000 tall, with 110 more above it for tall hats.
// The logo is small on the page, so everything here is big and simple.
const onHead = (inside) => G(inside, 607, 104, 3, 8); // the middle of Mr. Phan's hairline; his head leans 8 degrees
const onBooks = (inside, s = 3) => G(inside, 178, 512, s, -6); // standing on the top book
const inCorner = (inside, s = 3) => G(inside, 1372, 190, s); // the empty corner at the top right
const onCalculator = (inside, s = 2.4) => G(inside, 1308, 428, s, 14);
const headband = (color) => P("M-49-2Q-50-33-3-34 46-33 50-2Z", "#1F1F27", 'stroke="none"') + L("M-54 8Q-53-34-3-35 48-34 55 8", NAVY, 14) + L("M-54 8Q-53-34-3-35 48-34 55 8", color, 6.500);
const logo = (name, ...parts) => save(`${name}-logo`, 1500, 1110, parts.join(""), STYLE, -110);

logo("christmas",
  range(5).map((i) => G(L(i < 4 ? "M0 0Q16 11 32-2" : "", NAVY, 3.5) + move("glow", C(0, 8, 13, BULBS[i % 4], 'stroke="none" opacity=".4"'), { time: .9, wait: i * .4 }) + E(0, 8, 7.5, 9, BULBS[i % 4]), 805 + i * 84, 150 - i * 5, 2.7)).join(""),
  onHead(P("M-57-4Q-56-64 2-64 54-64 80-12 66-22 52-2Z", "#E5383B") + move("swing", C(80, -4, 14, "#fff"), { ox: 66, oy: -30, time: 1.4 }) + R(-65, -15, 126, 25, 12.5, "#fff")),
  onBooks(gift(-22, -34, 44, 34, "#E5383B", "#FFD84D")),
  onCalculator(snowTip(0, 0, 1.5), 3));
logo("new-year",
  onHead(P("M-31-20 4-68 34-24Q0-12-31-20Z", "#5B47E0") + L("M-17-38Q4-32 22-40", "#FFC93C", 6) + move("swing", star(4, -62, .75, "#FF6B5B"), { ox: 4, oy: -58, time: .8 })),
  G(L("M-6-2Q8 6 16 0", NAVY, 11) + L("M-6-2Q8 6 16 0", "#FFC93C", 5) + move("bob", P("M14-9 58-14V10L14 8Z", "#F27BB0") + L("M28-9V7M42-11V8", "#fff", 5) + C(60, -2, 13, "#F27BB0") + C(60, -2, 5, "#fff"), { time: .5 }), 672, 306, 2.4, 4),
  inCorner(move("swing", L("M-6 32Q-12 70-22 84", NAVY, 3) + E(-6, 0, 25, 32, "#3BBFD0") + L("M-17-10q3-9 9-11", "#fff", 5), { ox: -22, oy: 84, time: 2 })),
  onBooks(star(-6, -22, 1.5, "#FFC93C", -8)));
logo("lunar-new-year",
  onBooks(lucky(-24, -26, 1, -14) + lucky(10, -28, 1.05, 8)),
  inCorner(move("swing", lantern(0, 4, 1.25), { oy: -50, time: 1.6 })),
  [[800, 158, 1], [868, 140, .8], [1130, 138, 1]].map(([x, y, k], i) => flower(x, y, 3.2 * k, i % 2 ? "#F9A8C0" : "#FFD93B", "#F28C1D")).join(""));
logo("valentines-day",
  onHead(headband("#F2547D")
    + move("swing", L("M-26-31-33-40", NAVY, 5) + heart(-36, -43, 1, "#F2405F", -16), { ox: -26, oy: -31, time: .8 }) + move("swing", L("M24-32 32-46", NAVY, 5) + heart(35, -50, 1, "#F2405F", 12), { ox: 26, oy: -36, time: .8, wait: .8 })),
  G(P("M0 0Q-34-22-36-6-38 18-32 20-24 20 0 6Z", "#F2405F") + P("M0 0Q34-22 36-6 38 18 32 20 24 20 0 6Z", "#F2405F") + C(0, 3, 8, "#FF9DB5"), 600, 420, 2.6, 6),
  onBooks(letter(-4, -20, 1.15, -8)), inCorner(move("hop", heart(0, 10, 1.75, "#FF9DB5", 10), { time: .7 })));
logo("easter",
  onBooks(egg(-24, -24, .95, "#7CC7F2", "#FFE07A", -12) + egg(16, -24, .95, "#F79AC0", "#fff", 10)),
  onCalculator(move("hop", E(0, -28, 34, 33, "#FFDD4A") + face(0, -36, { gap: 13, eye: 5, smile: false }) + P("M-9-28H9L0-18Z", "#FF9F43"), { time: .7 })));
logo("mothers-day",
  onBooks(P("M-26-24H22L8 4H-12Z", "#fff") + flower(-22, -34, .95, "#F2547D") + flower(18, -34, .95, "#B79CF0") + flower(-2, -46, 1.05, "#FFB25C")),
  inCorner(butterfly(-8, 24, .82, "#F58CB0", "#FFE07A", 0)));
logo("fathers-day",
  onHead(P("M-45-10Q-48-62-24-64-10-58 0-57 12-58 26-64 48-62 45-10Z", "#8A5A3B") + P("M-46-26Q0-14 46-26L46-8Q0 4-46-8Z", "#33365C") + P("M-78-12Q-40-2 0-2 40-2 78-12 74 10 0 11-74 10-78-12Z", "#A9744F")
    + P("M10 49Q-2 42-9 49-13 55-20 52-18 63-6 63 6 62 10 57 14 62 26 63 38 63 40 52 33 55 29 49 22 42 10 49Z", "#3A2418", 'stroke-width="2"')),
  onBooks(P("M-24-44H18V-6Q18 0 12 0H-18Q-24 0-24-6Z", "#fff") + L("M20-34Q38-36 36-22 34-10 20-12", NAVY, 11) + L("M20-34Q38-36 36-22 34-10 20-12", "#fff", 4) + heart(-3, -23, .8, "#F2405F")),
  inCorner(plane(-12, 20, .8, "#fff", "#C9DDF2", 0)));
logo("july-4th",
  onHead(G(hat, 0, 2, 1.13)),
  onBooks(L("M-26 2V-66", NAVY, 10) + L("M-26 2V-66", "#D7DBE6", 4) + move("swing", flag(-23, -60, 54, 34), { ox: -24, oy: -40, time: 1.4 }), 3),
  inCorner(range(8).map((i) => move("glow", G(L("M0-14V-26", i % 2 ? "#2B4BA8" : "#D3263B", 8) + C(0, -37, 4, i % 2 ? "#D3263B" : "#2B4BA8", 'stroke="none"'), 0, 12, .9, i * 45), { time: .7, wait: i * .1 })).join("") + star(0, 12, .8, "#FFC93C")));
logo("halloween",
  onHead(`<g transform="translate(0 5) scale(1.28 1)">${magicHat("#7B4FD0", ORANGE, star(2, -36, .65, "#FFC93C", -8))}</g>`),
  onBooks(jack(-2, -22, .62), 3), inCorner(bat(-4, 14, .85)), onCalculator(candyCorn(0, -18, 1.1, 8)));
logo("thanksgiving",
  onHead(P("M-42-10Q-42-46-18-66 6-66 20-60 40-46 43-10Z", "#A8703F") + P("M-43-24Q0-12 43-24L45-7Q0 5-45-7Z", "#C8401F") + P("M-80-6Q-44-14 0-4 46-14 80-6 66 12 0 12-66 12-80-6Z", "#C68B50")
    + P("M28-18Q22-52 48-66 58-40 40-14Z", "#F2A33A") + L("M37-22 46-50", "#fff", 3) + G(P("M0-18 5-9 13-12 11-2 18 1 10 7 11 14 2 10 0 18-2 10-11 14-10 7-18 1-11-2-13-12-5-9Z", "#E8A317"), 20, -17, .95)),
  onBooks(pumpkin(-2, -22, .62, true, 1), 3),
  inCorner(move("swing", P("M0-18 5-9 13-12 11-2 18 1 10 7 11 14 2 10 0 18-2 10-11 14-10 7-18 1-11-2-13-12-5-9Z", "#D9541E", 'transform="translate(0 14) scale(2)" stroke-width="2"'), { oy: -20, time: 1.5 })));
