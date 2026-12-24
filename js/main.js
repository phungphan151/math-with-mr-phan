document.documentElement.classList.add("js");

/* ---------- Mobile menu ---------- */
const menuBtn = document.querySelector(".menu-btn");
const nav = document.querySelector(".nav");

function setMenu(open) {
  nav.classList.toggle("open", open);
  menuBtn.setAttribute("aria-expanded", open);
}
menuBtn.addEventListener("click", () => setMenu(!nav.classList.contains("open")));
// The "Learn Math by Videos" menu closes with Escape, or with a click anywhere else.
const submenu = document.querySelector(".submenu");
document.addEventListener("click", (e) => { if (!submenu.contains(e.target)) submenu.open = false; });
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && submenu.open) {
    submenu.open = false;
    submenu.firstElementChild.focus();
    return;
  }
  if (e.key === "Escape" && nav.classList.contains("open")) {
    setMenu(false);
    menuBtn.focus();
  }
});

/* ---------- Numbers that go up by themselves ---------- */
// Copyright year: every January 1. Years teaching: every July 1 (8 in 2026, 9 from July 1, 2027).
const today = new Date();
const year = Math.max(2026, today.getFullYear());
const teachingYears = Math.max(8, today.getFullYear() - 2018 - (today.getMonth() < 6 ? 1 : 0));
for (const e of document.querySelectorAll(".year")) e.textContent = year;
for (const e of document.querySelectorAll(".teaching-years")) e.textContent = teachingYears;

/* ---------- Simulation cards ---------- */
const sims = window.SIMULATIONS || [];
const topics = [...new Set(sims.map((s) => s.topic))];
// How many simulations there are: it goes up by itself when one is added to data/simulations.js.
if (sims.length) for (const e of document.querySelectorAll(".sim-count")) e.textContent = sims.length;

function el(tag, props = {}, ...children) {
  const node = Object.assign(document.createElement(tag), props);
  node.append(...children);
  return node;
}

function simCard(sim) {
  const play = el("a", { className: "btn btn-primary", href: sim.path }, "Play ▶");
  play.setAttribute("aria-label", "Play " + sim.title);
  return el("li", {},
    el("article", { className: "card sim" },
      el("img", { src: sim.thumbnail, alt: sim.thumbnailAlt || "", width: 400, height: 220 }),
      el("div", { className: "sim-body" },
        el("h3", {}, sim.title),
        el("p", {}, sim.description),
        el("ul", { className: "tags" },
          el("li", {}, sim.grades),
          el("li", { className: "t" + (topics.indexOf(sim.topic) % 4) }, sim.topic)),
        play)));
}

/* ---------- Shared by the two video pages (js/videos.js and js/films.js) ---------- */
// Small letters without accents, so "luong the vinh" finds Lương Thế Vinh. The letter đ needs its own rule.
const plain = (text) => text.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/đ/g, "d");

// YouTube's player is heavy, so the pages show a picture with this button and load the player on the first press.
function playButton(className, title, picture, onclick) {
  const button = el("button", { type: "button", className, onclick }, picture);
  button.setAttribute("aria-label", `Play ${title}`);
  button.insertAdjacentHTML("beforeend", '<span class="play-badge"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 3l15 9-15 9Z"/></svg></span>');
  return button;
}

// YouTube refuses to play (error 153) unless it is told which website the frame is on: that is referrerPolicy.
const youtubeFrame = (id, title, extra = "") => el("iframe", {
  title,
  allowFullscreen: true,
  referrerPolicy: "strict-origin-when-cross-origin",
  allow: "autoplay; encrypted-media; fullscreen; picture-in-picture; web-share",
  src: `https://www.youtube-nocookie.com/embed/${id}?autoplay=1&playsinline=1&rel=0${extra}`
});

const featured = document.querySelector("#featured");
if (featured) {
  featured.replaceChildren(...sims.filter((s) => s.featured).map(simCard));
  startSlider(featured, document.querySelector(".slider-controls"));
}

/* Home page slider: moves one card every 5 seconds, and goes back to the first card after the last. */
function startSlider(track, controls) {
  const SECONDS = 5;
  const calm = matchMedia("(prefers-reduced-motion: reduce)");
  const button = (name) => controls.querySelector(`[data-slide=${name}]`);
  let playing = !calm.matches; // people who ask for less motion press play themselves
  let held = false; // the mouse or a finger is on the cards
  let timer;
  let goal = 0;
  let movingUntil = 0;

  function move(by) {
    const [a, b] = track.children;
    if (!b) return;
    const step = b.offsetLeft - a.offsetLeft;
    const last = Math.round((track.scrollWidth - track.clientWidth) / step);
    const now = Date.now() < movingUntil ? goal : Math.round(track.scrollLeft / step);
    goal = now + by > last ? 0 : now + by < 0 ? last : now + by;
    movingUntil = Date.now() + 1000; // quick clicks count from where the slide is heading
    track.scrollTo({ left: goal * step, behavior: calm.matches ? "auto" : "smooth" });
  }

  function restart() {
    clearTimeout(timer);
    if (!playing || held || document.hidden || track.querySelector(":focus-visible")) return;
    timer = setTimeout(() => { move(1); restart(); }, SECONDS * 1000);
  }
  const hold = (on) => () => { held = on; restart(); };

  function setPlaying(on) {
    playing = on;
    button("pause").setAttribute("aria-label", on ? "Pause slider" : "Play slider");
    button("pause").classList.toggle("paused", !on);
    restart();
  }

  button("prev").addEventListener("click", () => { move(-1); restart(); });
  button("next").addEventListener("click", () => { move(1); restart(); });
  button("pause").addEventListener("click", () => setPlaying(!playing));
  track.addEventListener("pointerenter", (e) => { if (e.pointerType === "mouse") hold(true)(); });
  track.addEventListener("pointerleave", (e) => { if (e.pointerType === "mouse") hold(false)(); });
  track.addEventListener("touchstart", hold(true), { passive: true });
  track.addEventListener("touchend", hold(false));
  track.addEventListener("touchcancel", hold(false));
  track.addEventListener("focusin", restart);
  track.addEventListener("focusout", () => setTimeout(restart));
  document.addEventListener("visibilitychange", restart);

  // No buttons when every card already fits.
  const fit = () => { controls.hidden = track.scrollWidth <= track.clientWidth + 1; };
  addEventListener("resize", fit);
  fit();
  setPlaying(playing);
}

/* ---------- Simulations page: a search box and one button for each topic ---------- */
const allSims = document.querySelector("#all-sims");
const chips = document.querySelector("#chips");
if (allSims && chips) {
  const search = document.querySelector("#sim-search");
  const found = document.querySelector("#sim-found");
  // What the search looks at. "Grades 6–8" also counts as grade 7.
  const textOf = (sim) => {
    const [from, to = from] = sim.grades.match(/\d+/g).map(Number);
    const grades = Array.from({ length: to - from + 1 }, (_, i) => `grade ${from + i}`).join(" ");
    return plain([sim.title, sim.description, sim.topic, sim.grades, grades, sim.keywords].filter(Boolean).join(" "));
  };
  const texts = new Map(sims.map((sim) => [sim, textOf(sim)]));
  let topic = "All";
  // Every word must be in the simulation. "grade 8" stays together, so the 8 doesn't match other numbers.
  const matches = () => {
    const words = plain(search.value).match(/grades? \d+|\S+/g) || [];
    return sims.filter((sim) => words.every((word) => texts.get(sim).includes(word.replace(/^grades (?=\d)/, "grade "))));
  };
  const inTopic = (list, name) => list.filter((sim) => name === "All" || sim.topic === name);

  function show() {
    const list = matches();
    const cards = inTopic(list, topic);
    allSims.replaceChildren(...(cards.length ? cards.map(simCard)
      : [el("li", { className: "no-sims" }, "No simulation matches. Try another word, like “graph”, or press ",
        el("button", { type: "button", className: "btn", onclick: () => { search.value = ""; topic = "All"; show(); search.focus(); } }, "Show all"))]));
    for (const chip of chips.children) {
      const name = chip.dataset.topic;
      chip.setAttribute("aria-pressed", name === topic);
      chip.textContent = `${name} (${inTopic(list, name).length})`;
    }
    found.textContent = search.value.trim() ? `${cards.length} found` : "";
  }
  chips.append(...["All", ...topics].map((name) => {
    const chip = el("button", { type: "button", className: "chip", onclick: () => { topic = name; show(); } });
    chip.dataset.topic = name;
    return chip;
  }));
  search.addEventListener("input", () => { topic = "All"; show(); }); // a new search looks in every topic
  show();
}

/* ---------- About: show the "MP" initials if the photo is missing ---------- */
const photo = document.querySelector(".photo img");
if (photo) {
  const drop = () => photo.remove();
  if (photo.complete && !photo.naturalWidth) drop();
  else photo.addEventListener("error", drop);
}

/* ---------- About: the cartoon Mr. Phan says his words aloud ---------- */
const peekSays = document.querySelector(".peek-says");
if (peekSays) {
  const button = peekSays.querySelector("button"), toon = document.querySelector(".peek");
  const voice = new Audio("assets/voices/phan-about.mp3?v=1");
  // The same choice as the character voices on the video pages.
  let soundOn = true;
  try { soundOn = localStorage.getItem("cast-sound") !== "off"; } catch { /* private browsing */ }
  const setSound = (on) => {
    soundOn = on;
    try { localStorage.setItem("cast-sound", on ? "on" : "off"); } catch { /* private browsing */ }
    show();
  };
  const show = () => {
    button.setAttribute("aria-pressed", soundOn);
    button.classList.toggle("off", !soundOn);
  };
  const speak = () => {
    if (VisualMode.on) return Promise.resolve(); // the bubble has the words
    voice.currentTime = 0;
    return voice.play();
  };
  VisualMode.onChange((on) => { if (on) voice.pause(); });
  show();

  // Browsers often block sound until the visitor clicks something. Then he speaks at the first click.
  const firstClick = (e) => {
    document.removeEventListener("click", firstClick);
    if (soundOn && !e.target.closest("a, button, summary, .peek")) speak().catch(() => {});
  };
  peekSays.addEventListener("animationstart", () => {
    if (!soundOn || document.hidden) return;
    speak().catch((error) => { if (error.name === "NotAllowedError") document.addEventListener("click", firstClick); });
  });

  // The speaker button stops him while he talks. At any other time it makes him talk.
  button.addEventListener("click", () => {
    document.removeEventListener("click", firstClick);
    if (!voice.paused) { voice.pause(); setSound(false); return; }
    setSound(true);
    speak().catch(() => {});
  });
  toon.addEventListener("click", () => {
    document.removeEventListener("click", firstClick);
    speak().catch(() => {});
  });
}

/* ---------- Contact form ---------- */
const form = document.querySelector("#contact-form");
if (form) {
  const { email, message } = form.elements;
  const sent = document.querySelector("#sent");
  const formError = document.querySelector("#form-error");
  const submit = form.querySelector("[type=submit]");
  form.noValidate = true; // we show our own messages below

  // Robot check (Google reCAPTCHA v2). Formspree checks the token on its server.
  // The normal box is 304px wide, so small phones get the compact one.
  const captcha = document.querySelector("#captcha");
  const captchaError = document.querySelector("#captcha-error");
  if (captcha.clientWidth < 304) captcha.dataset.size = "compact";
  window.captchaDone = () => { captchaError.textContent = ""; };
  const checkCaptcha = () => {
    const box = form.elements["g-recaptcha-response"]; // added by Google's script
    captchaError.textContent = !box
      ? "The robot check didn't load, so your message can't be sent. Refresh the page or try another network."
      : box.value ? "" : "Check the box \"I'm not a robot\" before sending.";
    return !captchaError.textContent;
  };

  const problems = {
    email: () => email.validity.typeMismatch ? "Check your email address. It should look like name@example.com." : "",
    message: () => message.value.trim() ? "" : "Write a message before sending."
  };
  const check = (name) => {
    const text = problems[name]();
    document.querySelector(`#${name}-error`).textContent = text;
    form.elements[name].setAttribute("aria-invalid", Boolean(text));
    return !text;
  };
  for (const name of Object.keys(problems)) {
    form.elements[name].addEventListener("input", () => {
      if (form.elements[name].getAttribute("aria-invalid") === "true") check(name);
    });
  }

  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    formError.textContent = "";
    const bad = Object.keys(problems).filter((name) => !check(name));
    const human = checkCaptcha();
    if (bad.length) return form.elements[bad[0]].focus();
    if (!human) return captcha.querySelector("iframe")?.focus();

    submit.disabled = true;
    submit.textContent = "Sending…";
    try {
      const res = await fetch(form.action, {
        method: "POST",
        body: new FormData(form),
        headers: { Accept: "application/json" }
      });
      if (!res.ok) throw new Error(res.status);
      form.reset();
      form.hidden = true;
      sent.hidden = false;
      sent.focus();
    } catch {
      formError.textContent = "Your message wasn't sent. Check your internet connection, do the robot check again, and resend. What you wrote is still here.";
    } finally {
      window.grecaptcha?.reset(); // each check works for one message only
      submit.disabled = false;
      submit.textContent = "Send message";
    }
  });

  document.querySelector("#again").addEventListener("click", () => {
    sent.hidden = true;
    form.hidden = false;
    form.elements.name.focus();
  });
}
