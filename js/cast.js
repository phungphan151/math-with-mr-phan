/*
  The three characters at the top of the Quick Lessons and Everyday Math Adventures pages.
  Each picture in assets/characters is a strip of 6 poses: stand, blink, wave, wave, talk, surprised.
  What they say is in data/cast-lines.js, and their voices are in assets/voices.
*/
window.Cast = (() => {
  const BLINK = 1, WAVE = [2, 3, 2, 3, 2, 3, 2, 3], TALK = 4, WOW = 5;
  const calm = matchMedia("(prefers-reduced-motion: reduce)");
  const bubble = document.getElementById("bubble");
  const toons = [...document.querySelectorAll(".toon")].map((button, i) => ({ button, i, name: button.dataset.toon, turn: 0, busy: 0 }));
  const soundButton = document.getElementById("cast-sound");
  const voice = new Audio(); // one player, so a new line always stops the old one
  const listeners = [];
  // The Quick Lessons page has its own words for some lines.
  const lessons = document.getElementById("episodes").dataset.word === "lesson";
  const forPage = (line) => (lessons && window.CAST_LESSON_LINES[line.id]) || line;
  const find = (name) => toons.find((t) => t.name === name);
  const pose = (toon, frame) => toon.button.style.setProperty("--frame", frame);

  function replay(node, className) {
    node.classList.remove(className);
    void node.offsetWidth; // lets the same animation start again
    node.classList.add(className);
  }

  function rest(toon) {
    clearInterval(toon.busy);
    toon.busy = 0;
    pose(toon, 0);
  }

  // Shows poses one after another, then goes back to standing.
  function act(toon, frames, ms = 200) {
    clearInterval(toon.busy);
    if (calm.matches) return;
    let n = 0;
    pose(toon, frames[0]);
    toon.busy = setInterval(() => {
      n += 1;
      if (n < frames.length) return pose(toon, frames[n]);
      rest(toon);
    }, ms);
  }

  /* ---------- Voices ---------- */
  let soundOn = true;
  try { soundOn = localStorage.getItem("cast-sound") !== "off"; } catch { /* private browsing */ }
  const speaking = (on) => listeners.forEach((listener) => listener(on));

  function hush() {
    voice.onplaying = voice.onended = voice.onerror = null;
    if (!voice.paused) voice.pause();
    speaking(false);
  }

  function showSound() {
    soundButton.setAttribute("aria-pressed", soundOn);
    soundButton.classList.toggle("off", !soundOn);
  }
  soundButton.addEventListener("click", () => {
    soundOn = !soundOn;
    try { localStorage.setItem("cast-sound", soundOn ? "on" : "off"); } catch { /* private browsing */ }
    if (!soundOn) {
      hush();
      toons.forEach(rest);
    }
    showSound();
  });
  showSound();

  const POSES = { talk: [TALK, 0], wow: [WOW, TALK], wave: WAVE.slice(0, 2) };

  // Shows a line in the bubble and says it. The character moves for as long as the voice lasts.
  function say(name, { id, text }, how = "talk") {
    const toon = find(name);
    if (!toon) return;
    hush();
    toons.forEach(rest);
    bubble.textContent = text;
    bubble.style.setProperty("--tail", `${(toon.i + 0.5) / toons.length * 100}%`);
    replay(bubble, "pop");
    replay(toon.button, "hop");
    const poses = (seconds) => Array.from({ length: Math.ceil(seconds * 5) }, (_, n) => POSES[how][n % 2]);
    act(toon, poses(1.6));
    if (!soundOn || VisualMode.on) return; // the bubble has the words
    voice.onplaying = () => { act(toon, poses(voice.duration || 2)); speaking(true); };
    voice.onended = voice.onerror = () => { rest(toon); speaking(false); };
    voice.src = `assets/voices/${id}.mp3?v=1`;
    voice.play().catch(() => speaking(false)); // blocked or missing: the bubble is enough
  }

  VisualMode.onChange((on) => { if (on) hush(); });

  const wave = () => toons.forEach((toon) => { replay(toon.button, "hop"); act(toon, WAVE); });

  toons.forEach((toon) => {
    const script = window.CAST_LINES[toon.name].flat().map(forPage);
    toon.button.addEventListener("click", () => {
      const line = script[toon.turn % script.length];
      toon.turn += 1;
      say(toon.name, line, line.text.endsWith("?") ? "wow" : toon.turn === 1 ? "wave" : "talk");
    });
  });

  // They blink now and then, one at a time.
  setInterval(() => {
    const toon = toons[Math.floor(Math.random() * toons.length)];
    if (!toon.busy && !document.hidden) act(toon, [BLINK], 140);
  }, 1300);

  return {
    wave,
    event: (name) => { const { who, how, ...line } = window.CAST_EVENTS[name]; say(who, forPage(line), how); },
    onSpeaking: (listener) => listeners.push(listener) // called with true when a voice starts, false when it stops
  };
})();
