document.documentElement.classList.add("js");

/* ---------- Mobile menu ---------- */
const menuBtn = document.querySelector(".menu-btn");
const nav = document.querySelector(".nav");

function setMenu(open) {
  nav.classList.toggle("open", open);
  menuBtn.setAttribute("aria-expanded", open);
}
menuBtn.addEventListener("click", () => setMenu(!nav.classList.contains("open")));
document.addEventListener("keydown", (e) => {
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

const featured = document.querySelector("#featured");
if (featured) featured.replaceChildren(...sims.filter((s) => s.featured).map(simCard));

const allSims = document.querySelector("#all-sims");
const chips = document.querySelector("#chips");
if (allSims && chips) {
  const show = (topic) => {
    allSims.replaceChildren(...sims.filter((s) => topic === "All" || s.topic === topic).map(simCard));
    for (const c of chips.children) c.setAttribute("aria-pressed", c.textContent === topic);
  };
  chips.append(...["All", ...topics].map((topic) =>
    el("button", { type: "button", className: "chip", onclick: () => show(topic) }, topic)));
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
