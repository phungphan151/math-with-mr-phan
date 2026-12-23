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

const allSims = document.querySelector("#all-sims");
const chips = document.querySelector("#chips");
if (allSims && chips) {
  const inTopic = (topic) => sims.filter((s) => topic === "All" || s.topic === topic);
  const show = (topic) => {
    allSims.replaceChildren(...inTopic(topic).map(simCard));
    for (const c of chips.children) c.setAttribute("aria-pressed", c.dataset.topic === topic);
  };
  chips.append(...["All", ...topics].map((topic) => {
    const chip = el("button", { type: "button", className: "chip", onclick: () => show(topic) }, `${topic} (${inTopic(topic).length})`);
    chip.dataset.topic = topic;
    return chip;
  }));
  show("All");
}

/* ---------- About: show the "MP" initials if the photo is missing ---------- */
const photo = document.querySelector(".photo img");
if (photo) {
  const drop = () => photo.remove();
  if (photo.complete && !photo.naturalWidth) drop();
  else photo.addEventListener("error", drop);
}

/* ---------- Contact form ---------- */
const form = document.querySelector("#contact-form");
if (form) {
  const { email, message } = form.elements;
  const sent = document.querySelector("#sent");
  const formError = document.querySelector("#form-error");
  const submit = form.querySelector("[type=submit]");
  form.noValidate = true; // we show our own messages below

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
    if (bad.length) return form.elements[bad[0]].focus();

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
      formError.textContent = "Your message wasn't sent. Check your internet connection and try again. What you wrote is still here.";
    } finally {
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
