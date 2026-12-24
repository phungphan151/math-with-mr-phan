/*
  Shared by every simulation in sims/: one set of icons, English words read aloud, and soft notes.
  Load it in <head>, before the simulation's own script and without defer:
    <script src="../../js/sim-kit.js"></script>

  Icons: SimKit.icon("soundOn") gives the SVG as text. In HTML, <i data-icon="back"></i>
  turns into that icon once the page loads. The shapes are Lucide's (lucide.dev), the same
  set the Proportional Relationships simulation uses.

  Words: SimKit.sayButton("Percent", label) gives a speaker button that reads the word in
  English, from the recording assets/words/percent.mp3. label is what screen readers say, in the student's language.

  Notes: SimKit.note(520, .12, .3, soundOn) plays one soft note: pitch, length, and how long to wait
  before it starts (in seconds), so notes can follow each other. The last one is false when the student turned
  the sound off. Call it anyway: in Visual mode (js/visual-mode.js) the tunes below show a sign instead.
*/
(() => {
  const SPEAKER = '<path d="M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z"/>';
  const shapes = {
    back: '<path d="m12 19-7-7 7-7"/><path d="M19 12H5"/>',
    prev: '<path d="m15 18-6-6 6-6"/>',
    next: '<path d="m9 18 6-6-6-6"/>',
    down: '<path d="m6 9 6 6 6-6"/>',
    up: '<path d="m18 15-6-6-6 6"/>',
    play: '<path d="M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z"/>',
    pause: '<rect x="14" y="3" width="5" height="18" rx="1"/><rect x="5" y="3" width="5" height="18" rx="1"/>',
    replay: '<path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/>',
    help: '<circle cx="12" cy="12" r="10"/><path d="M9 9.5a3 2.5 0 0 1 6 0c0 2-2 2-3 3.5"/><path d="M12 17h.01"/>',
    soundOn: SPEAKER + '<path d="M16 9a5 5 0 0 1 0 6"/><path d="M19.364 18.364a9 9 0 0 0 0-12.728"/>',
    soundOff: SPEAKER + '<path d="m16.5 14.5 5-5"/><path d="m16.5 9.5 5 5"/>',
  };
  const icon = (name) => `<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${shapes[name]}</svg>`;

  // Reads English words aloud from the recordings in assets/words. A word without one uses the device's own voice.
  const WORDS = new URL("../assets/words/", document.currentScript.src).href;
  let clip;
  const canSpeak = "speechSynthesis" in window;
  let voice = null;
  const pickVoice = () => {
    const all = speechSynthesis.getVoices().filter((v) => /^en[-_]US/i.test(v.lang));
    voice = all.find((v) => v.localService) || all[0] || null;
  };
  if (canSpeak) { pickVoice(); speechSynthesis.addEventListener?.("voiceschanged", pickVoice); }
  function speak(text, btn) {
    if (window.VisualMode?.on) return;
    if (btn) { btn.classList.remove("talk"); void btn.offsetWidth; btn.classList.add("talk"); }
    if (canSpeak) speechSynthesis.cancel();
    if (clip) { clip.onerror = null; clip.pause(); }
    clip = new Audio(`${WORDS}${text.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "")}.mp3?v=1`);
    clip.onerror = () => deviceVoice(text);
    clip.play().catch(() => { /* onerror takes care of a missing file */ });
  }
  function deviceVoice(text) {
    if (!canSpeak) return;
    const u = new SpeechSynthesisUtterance(text);
    u.lang = "en-US";
    u.rate = 0.9;
    if (voice) u.voice = voice;
    speechSynthesis.speak(u);
  }
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
  const sayButton = (word, label = `Hear “${word}”`) =>
    `<button type="button" class="say-btn" data-say="${esc(word)}" data-quiet aria-label="${esc(label)}" title="${esc(label)}">${icon("soundOn")}</button>`;
  document.addEventListener("click", (e) => {
    const b = e.target.closest && e.target.closest("[data-say]");
    if (b) speak(b.dataset.say, b);
  });

  /* The tunes that mean something, in every simulation: "notes / length of each". All others only go with a click or a move.
     A new simulation that uses the same tunes gets the signs of Visual mode for free. */
  const TUNES = {
    yes: ["523,659,784,1047/.14", "523,659,784,1047/.18", "523,659,784,1047/.22", "523,659,784/.14", "523,659,784/.16", "659,880/.14", "880/.3"],
    no: ["330,262/.18", "311,247/.16", "247,208/.18", "392,330/.14", "392/.2", "300/.15", "262/.2", "260/.2", "220/.2"],
    done: ["523,659,784,1047,1319/.2"],
  };
  let heard = [];
  function understand() {
    const tunes = [];
    for (const n of heard) { // a note that doesn't wait longer than the one before it starts another tune
      if (tunes.length && n.wait > tunes.at(-1).at(-1).wait) tunes.at(-1).push(n); else tunes.push([n]);
    }
    heard = [];
    for (const tune of tunes) {
      const key = `${tune.map((n) => n.pitch).join()}/${String(tune[0].length).replace(/^0/, "")}`;
      const meaning = Object.keys(TUNES).find((name) => TUNES[name].includes(key));
      if (meaning) setTimeout(() => window.VisualMode.cue(meaning), tune[0].wait * 1000);
    }
  }

  let audio;
  function note(pitch = 520, length = 0.12, wait = 0, soundOn = true) {
    if (window.VisualMode?.on) {
      if (heard.push({ pitch, length, wait }) === 1) queueMicrotask(understand); // the notes of one tune come together
      return;
    }
    if (!soundOn) return;
    try {
      audio ??= new (window.AudioContext || window.webkitAudioContext)();
      if (audio.state !== "running") audio.resume();
      const osc = audio.createOscillator(), gain = audio.createGain(), start = audio.currentTime + wait;
      osc.frequency.value = pitch;
      gain.gain.setValueAtTime(0.0001, start);
      gain.gain.exponentialRampToValueAtTime(0.07, start + 0.008);
      gain.gain.exponentialRampToValueAtTime(0.0001, start + length);
      osc.connect(gain).connect(audio.destination);
      osc.start(start);
      osc.stop(start + length + 0.02);
    } catch { /* no sound on this device */ }
  }

  const fill = () => document.querySelectorAll("i[data-icon]").forEach((e) => { e.outerHTML = icon(e.dataset.icon); });
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", fill); else fill();

  window.SimKit = { icon, sayButton, note };
})();
