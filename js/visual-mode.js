/*
  VISUAL MODE, for Deaf and hard of hearing students, on every page and in every simulation.
  A button in the header (and in the footer) turns it on, and the choice is remembered. While it is on:
    - the site makes no sound (videos keep theirs), and the speaker buttons go away
    - what a sound would tell you is shown: a glowing border with a sign, and a short vibration on phones that can
    - the words of a video are next to it (hidden while Visual mode is off)
  The seven website pages load this file themselves. The simulations get it from js/app-shell.js.
  After a change, add 1 to ?v= in both places.

  VisualMode.on              true while it is on. Check it before playing any sound.
  VisualMode.cue("yes")      shows a sign, only while it is on: "yes" (right), "no" (try again) or "done" (finished)
  VisualMode.onChange(fn)    calls fn(on) after every change
*/
window.VisualMode = (() => {
  const KEY = "visual-mode";
  const root = document.documentElement;
  const calm = matchMedia("(prefers-reduced-motion: reduce)");
  const listeners = [], buttons = [];
  const svg = (paths) => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${paths}</svg>`;
  // Lucide's "ear-off", close to the international sign for deaf access
  const EAR = svg('<path d="M6 18.5a3.5 3.5 0 1 0 7 0c0-1.57.92-2.52 2.04-3.46"/><path d="M6 8.5c0-.75.13-1.47.36-2.14"/><path d="M8.8 3.15A6.5 6.5 0 0 1 19 8.5c0 1.63-.44 2.81-1.09 3.76"/><path d="M12.5 6A2.5 2.5 0 0 1 15 8.5M10 13a2 2 0 0 0 1.82-1.18"/><path d="M2 2l20 20"/>');
  // The sign is different for each, not only the color, for students who don't see colors well.
  const CUES = {
    yes: { word: "Right", color: "#0b7d4c", buzz: [40, 60, 40], sign: svg('<path d="M5 13l5 5L20 7"/>') },
    no: { word: "Try again", color: "#c2410c", buzz: [180], sign: svg('<path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/>') },
    done: { word: "Finished", color: "#5b47e0", buzz: [40, 60, 40, 60, 160], sign: svg('<path d="M12 2.8l2.8 5.9 6.4.8-4.7 4.5 1.2 6.4L12 17.2l-5.7 3.2 1.2-6.4L2.8 9.5l6.4-.8z"/>') }
  };

  const style = document.createElement("style");
  style.textContent = `
.visual-mode :is(#snd,#snb,#soundBtn,.sound-btn,.say-btn,.cast-sound){display:none!important}
.visual-cue{position:fixed;inset:0;z-index:2000;pointer-events:none;border:10px solid var(--cue);box-shadow:inset 0 0 44px var(--cue);animation:visual-cue 1.5s ease both}
.visual-cue svg{position:absolute;top:18px;left:50%;box-sizing:border-box;width:84px;height:84px;margin-left:-42px;padding:16px;border:5px solid #fff;border-radius:50%;background:var(--cue);color:#fff;animation:visual-sign .3s cubic-bezier(.3,1.6,.5,1)}
@keyframes visual-cue{0%,70%{opacity:1}to{opacity:0}}
@keyframes visual-sign{from{transform:scale(.6)}}
.visual-note{position:fixed;z-index:2001;left:50%;bottom:20px;box-sizing:border-box;width:min(460px,100% - 24px);transform:translateX(-50%);padding:16px 60px 16px 18px;border:3px solid #1e2140;border-radius:20px;background:#fff;color:#1e2140;box-shadow:4px 4px 0 #1e2140;font:700 17px/1.4 Nunito,system-ui,sans-serif}
.visual-note p{margin:0}
.visual-note b{font-weight:800}
.visual-note ul{display:flex;flex-wrap:wrap;gap:8px 18px;margin:10px 0 0;padding:0;list-style:none}
.visual-note li{display:flex;align-items:center;gap:7px;margin:0}
.visual-note li svg{box-sizing:border-box;width:30px;height:30px;padding:6px;border-radius:50%;background:var(--cue);color:#fff}
.visual-note button{position:absolute;top:8px;right:8px;display:grid;place-items:center;width:44px;height:44px;min-height:0;margin:0;padding:11px;border:0;border-radius:12px;background:none;color:inherit;cursor:pointer}
.visual-note button:hover{background:#ece9fc}
.visual-note button svg{width:22px;height:22px}
@media (prefers-reduced-motion:reduce){.visual-cue{animation:none!important}.visual-cue svg{animation:none!important}}`;
  document.head.append(style);

  const mode = { on: false, cue, onChange: (fn) => listeners.push(fn), addTo };
  try { mode.on = localStorage.getItem(KEY) === "on"; } catch { /* private browsing */ }

  /* ---------- Signs ---------- */
  let shown, last = 0;
  function cue(name) {
    if (!mode.on || !CUES[name]) return;
    const now = Date.now();
    if (now - last < 500 && shown?.dataset.cue === name) return; // never a fast flicker
    last = now;
    shown?.remove();
    const { color, sign, buzz } = CUES[name];
    shown = document.createElement("div");
    shown.className = "visual-cue";
    shown.dataset.cue = name;
    shown.setAttribute("aria-hidden", "true"); // the page already says it in words
    shown.style.setProperty("--cue", color);
    shown.innerHTML = sign;
    document.body.append(shown);
    // The time counts from the first frame it is seen in, so a slow device still shows it in full.
    const mine = shown;
    requestAnimationFrame(() => setTimeout(() => mine.remove(), 1600));
    if (!calm.matches) navigator.vibrate?.(buzz);
  }

  /* ---------- On and off ---------- */
  let note, closing;
  function explain() {
    note?.remove();
    clearTimeout(closing);
    note = document.createElement("div");
    note.className = "visual-note";
    note.setAttribute("role", "status");
    note.innerHTML = mode.on
      ? `<p><b>Visual mode is on.</b> The site is silent. Watch for these signs:</p><ul>${Object.values(CUES).map((c) => `<li style="--cue:${c.color}">${c.sign}${c.word}</li>`).join("")}</ul>`
      : "<p><b>Visual mode is off.</b> Sounds can play again.</p>";
    const close = document.createElement("button");
    close.type = "button";
    close.setAttribute("aria-label", "Close");
    close.innerHTML = svg('<path d="M5 5l14 14M19 5L5 19"/>');
    close.onclick = () => note.remove();
    note.append(close);
    document.body.append(note);
    closing = setTimeout(() => note.remove(), mode.on ? 12000 : 4000);
  }
  function show() {
    root.classList.toggle("visual-mode", mode.on);
    buttons.forEach((b) => b.setAttribute("aria-pressed", mode.on));
  }
  function set(on) {
    mode.on = on;
    show();
    listeners.forEach((fn) => fn(on));
  }
  function toggle() {
    set(!mode.on);
    try { localStorage.setItem(KEY, mode.on ? "on" : "off"); } catch { /* works for this page only */ }
    explain();
  }
  addEventListener("storage", (e) => { if (e.key === KEY) set(e.newValue === "on"); }); // changed in another tab

  /* ---------- The buttons ---------- */
  // Puts a button at the end of the header's list and of the footer's list. "where" is the page, or a simulation's header or footer.
  function addTo(where) {
    for (const list of where.querySelectorAll(".nav > ul, .site-footer ul")) {
      const item = document.createElement("li"), button = document.createElement("button");
      button.type = "button";
      button.className = "visual-btn";
      button.title = "Visual mode: signs instead of sounds";
      button.innerHTML = `${EAR}<span>Visual mode</span>`;
      button.onclick = toggle;
      buttons.push(button);
      item.append(button);
      list.append(item);
    }
    show();
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", () => addTo(document)); else addTo(document);
  show();
  return mode;
})();
