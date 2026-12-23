/*
  The scenery of the banner on Quick Lessons and Everyday Math Adventures: sky, hills, trees, and what falls.
  Winter: December to February. Spring: March to May. Summer: June to August. Fall: September to November.
  It follows the date on the visitor's own device. The holiday decorations (js/holidays.js) go on top of it.
  To see a season now, add ?season=spring (or summer, fall, winter) to the address.
  This file runs right after the hills, so the banner never changes color while the page loads.
  The colors are in css/style.css, under "Seasons".
*/
(() => {
  const scene = document.querySelector(".scene");
  const NAMES = ["winter", "spring", "summer", "fall"];
  const asked = new URLSearchParams(location.search);
  const now = new Date();
  // ?holiday=halloween shows the season of that holiday.
  const holiday = (window.HOLIDAYS || []).find((h) => h.id === asked.get("holiday"));
  const month = (holiday && holiday.date(now.getFullYear()) || [now.getMonth() + 1])[0];
  const season = NAMES.includes(asked.get("season")) ? asked.get("season") : NAMES[Math.floor(month % 12 / 3)];
  scene.dataset.season = season;

  /* ---------- Pictures. Each stands on the bottom of its box. ---------- */
  const svg = (w, h, inside) => `<svg viewBox="0 0 ${w} ${h}" fill="none" stroke="#1E2140" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">${inside}</svg>`;
  const tree = (color, light) => svg(90, 120, `<path d="M39 118V78h12v40Z" fill="#9A6A45"/><path d="M45 4C62 2 72 14 70 26 84 30 88 46 79 57 74 74 56 78 45 72 34 78 16 74 11 57 2 46 6 30 20 26 18 14 28 2 45 4Z" fill="${color}"/><path d="M29 22q7-8 16-7M20 44q3-7 9-9" stroke="${light}" stroke-width="5"/>`);
  const pine = svg(90, 120, `<path d="M39 118V98h12v20Z" fill="#9A6A45"/><path d="M45 44 82 100H8Z" fill="#3D9A78"/><path d="M45 24 74 70H16Z" fill="#48AA86"/><path d="M45 4 66 40H24Z" fill="#54BA94"/><path d="M45 4 57 25q-6 5-12 0-6 5-12 0ZM29 49.5 16 70q8 5 14-1 7 6 15 0 8 6 15 0 6 6 14 1L61 49.5q-8 7-16 1-8 6-16-1Z" fill="#fff"/>`);
  const snowman = svg(90, 110, `<path d="M18 66 4 52M72 66 86 52" stroke="#7A5236" stroke-width="4"/><circle cx="45" cy="82" r="26" fill="#fff"/><circle cx="45" cy="42" r="19" fill="#fff"/><path d="M26 25h38M33 25V6h24v19" fill="#5B47E0"/><path d="M29 57q16 9 32 0l2 7q-9 5-14 5l3 15-9 1-2-16q-8 0-14-5Z" fill="#FF6B5B"/><path d="M45 44 62 48 45 50Z" fill="#F28B30"/><path d="M38 38v.1M52 38v.1M45 92v.1" stroke-width="6"/>`);
  const tulips = svg(70, 64, ["#FF6B5B 14 30", "#FFC93C 35 20", "#F58CB0 56 32"].map((f) => { const [c, x, y] = f.split(" "), X = +x, Y = +y; return `<path d="M${X} 63V${Y}M${X} 58q-9-2-10-13 9 2 10 13" stroke="#2F8F5B" fill="#5CC48A"/><path d="M${X - 8} ${Y - 14}l4 5 4-7 4 7 4-5v9q0 8-8 8t-8-8Z" fill="${c}"/>`; }).join(""));
  const sunflowers = svg(84, 100, [[26, 40], [60, 26]].map(([x, y]) => `<path d="M${x} 99V${y}M${x} 84q13-1 15-13-13 0-15 13" stroke="#2F8F5B" fill="#5CC48A"/>${Array.from({ length: 10 }, (_, i) => `<ellipse cx="${x}" cy="${y - 15}" rx="5" ry="8" transform="rotate(${i * 36} ${x} ${y})" fill="#FFC93C" stroke-width="2"/>`).join("")}<circle cx="${x}" cy="${y}" r="9" fill="#8A5A34"/>`).join(""));
  const pumpkins = svg(100, 58, `<path d="M36 18q-1-9 6-14" stroke="#2F8F5B" stroke-width="5"/><path d="M36 17C10 10 2 26 4 38 6 54 22 58 36 56 50 58 66 54 68 38 70 26 62 10 36 17Z" fill="#F28B30"/><path d="M36 17q-14 18 0 39M36 17q14 18 0 39" stroke-width="2.5"/><path d="M80 30q0-6 4-9" stroke="#2F8F5B" stroke-width="4"/><path d="M80 30c-14-4-18 5-17 12 1 10 9 14 17 13 8 1 16-3 17-13 1-7-3-16-17-12Z" fill="#FFB45C"/>`);
  const sun = svg(100, 100, `<g stroke="#F2A900" stroke-width="6">${Array.from({ length: 8 }, (_, i) => `<path d="M50 6V16" transform="rotate(${i * 45} 50 50)"/>`).join("")}</g><circle cx="50" cy="50" r="24" fill="#FFD45C"/>`);
  const cloud = svg(130, 60, `<path d="M28 56C2 56 4 30 26 32 28 8 62 2 70 22 88 10 104 22 100 36 126 34 126 56 104 56Z" fill="#fff" stroke-width="0"/>`);
  const butterfly = (c) => svg(40, 34, `<g stroke-width="2.5"><path d="M20 18C10-4-2 6 4 15 0 28 14 32 20 18Z" fill="${c}"/><path d="M20 18C30-4 42 6 36 15 40 28 26 32 20 18Z" fill="${c}"/><path d="M20 10V28"/></g>`);

  // [picture, how far from the left in %, how far above the bottom in px, height in px, extra class]
  const VIEW = {
    winter: [[pine, 1, 40, 118], [pine, 6.5, 26, 84], [snowman, 38, 14, 78], [pine, 46, 44, 74], [pine, 94, 34, 104]],
    spring: [[tree("#F9A8C9", "#FFD9E8"), 1, 44, 118], [tulips, 8, 14, 46], [tulips, 30, 12, 42], [tree("#8ED68A", "#C9F0C0"), 45, 46, 72], [tree("#F9A8C9", "#FFD9E8"), 94, 36, 100], [butterfly("#FFC93C"), 24, 92, 26, "flies"], [butterfly("#8DB8FF"), 40, 118, 22, "flies late"]],
    summer: [[sun, 14, 0, 84, "high"], [cloud, 34, 0, 46, "high drifts"], [cloud, 3, 0, 38, "high drifts late"], [tree("#4FBF73", "#A5E8B0"), 1, 42, 118], [sunflowers, 8, 12, 72], [tree("#5CC97F", "#B2EDBB"), 45, 46, 74], [tree("#4FBF73", "#A5E8B0"), 94, 36, 100]],
    fall: [[tree("#F2843A", "#FFC08A"), 1, 42, 118], [tree("#E0573A", "#FFA48C"), 7, 30, 82], [pumpkins, 34, 12, 46], [tree("#F2B134", "#FFE09A"), 45, 46, 74], [tree("#E0573A", "#FFA48C"), 94, 36, 100]]
  };
  const drop = (inside) => `<svg viewBox="-12 -12 24 24">${inside}</svg>`;
  const leaf = (c) => drop(`<path d="M0-11 3-5 8-7 7-1 11 1 6 4 7 8 1 6 0 11-1 6-7 8-6 4-11 1-7-1-8-7-3-5Z" fill="${c}"/>`);
  const petal = (c) => drop(`<path d="M0-9C7-5 7 4 0 9-7 4-7-5 0-9Z" fill="${c}"/>`);
  const FALL = {
    winter: [drop('<circle r="6" fill="#fff"/>'), drop('<circle r="9" fill="#fff"/>'), drop('<path d="M0-10V10M-8.7-5 8.7 5M-8.7 5 8.7-5" stroke="#fff" stroke-width="2.5" stroke-linecap="round"/>')],
    spring: [petal("#F9A8C9"), petal("#F58CB0"), petal("#FFD0E2")],
    summer: [],
    fall: [leaf("#D9541E"), leaf("#E8A317"), leaf("#C97B2B")]
  };
  const props = VIEW[season].map(([art, left, bottom, height, extra = ""]) => `<span class="${extra}${left > 20 && left < 60 ? " middle" : ""}" style="${left > 60 ? "right:1" : `left:${left}`}%;--up:${bottom}px;height:${height}px">${art}</span>`).join("");
  const drops = FALL[season].length ? Array.from({ length: 18 }, (_, i) => `<i style="left:${(i * 37 + 4) % 100}%;width:${12 + i * 5 % 11}px;animation-duration:${9 + i * 3 % 7}s;animation-delay:-${i * 2.3 % 15}s">${FALL[season][i % FALL[season].length]}</i>`).join("") : "";
  scene.querySelector(".scene-hills").insertAdjacentHTML("afterend", `<div class="scene-props" aria-hidden="true">${props}</div><div class="scene-fall" aria-hidden="true">${drops}</div>`);
})();
