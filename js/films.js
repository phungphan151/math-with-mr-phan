/*
  The Torch of Numbers page: one film at a time, with a search box and a slider to choose the film.
  YouTube's player loads only when a student presses play.
*/
(() => {
  const $ = (id) => document.getElementById(id);

  // YouTube answers with a tiny gray picture (120 wide) when a video is private.
  // With no answer at all, count the video as ready: its link still works.
  const isReady = (id) => new Promise((done) => {
    const probe = new Image();
    probe.onload = () => done(probe.naturalWidth > 120);
    probe.onerror = () => done(true);
    probe.src = `https://i.ytimg.com/vi/${id}/hqdefault.jpg`;
  });

  // Returns what goes under the banner: the picture with its buttons (left), and the words (right).
  function filmParts({ id, label, title, about, picture, premiere, simulation }) {
    const poster = el("img", { src: picture, alt: "", width: 1280, height: 720 });
    const screen = el("div", { className: "card film-screen" }, poster);
    const actions = el("div", { className: "actions" });
    if (simulation) actions.append(el("a", { className: "btn", href: simulation.path }, `Practice: ${simulation.title}`));

    isReady(id).then((ready) => {
      if (!ready) { actions.prepend(el("span", { className: "film-soon" }, "Coming soon")); return; }
      const youtubeLink = (text) => el("a", { className: "btn btn-youtube", href: `https://www.youtube.com/watch?v=${id}`, target: "_blank", rel: "noopener" }, text);
      // Before the premiere YouTube only shows a countdown, so say when the film starts instead of offering to play it.
      const start = premiere && new Date(premiere);
      if (start > Date.now()) {
        const when = start.toLocaleString("en-US", { month: "short", day: "numeric", hour: "numeric", minute: "2-digit" });
        actions.prepend(el("span", { className: "film-soon" }, `Premieres ${when}`), youtubeLink("Get a reminder on YouTube"));
        return;
      }
      const button = playButton("card film-screen", title, poster, () => {
        const frame = youtubeFrame(id, title);
        button.replaceWith(el("div", { className: "card film-screen" }, frame));
        frame.focus();
      });
      screen.replaceWith(button);
      actions.prepend(youtubeLink("Watch on YouTube"));
    });

    return {
      main: [screen, actions],
      text: [el("p", { className: "episode-num" }, label), el("h2", {}, title), el("p", {}, about)]
    };
  }

  /* ---------- The mathematician's life and work, under the film, in three languages ---------- */
  const LANGS = ["en", "vi", "es"]; // the order of the texts in data/biographies.js
  const LABELS = {
    works: ["Important work", "Công trình tiêu biểu", "Obras importantes"],
    note: ["Good to know", "Bạn nên biết", "Para saber más"],
    sources: ["Sources", "Nguồn tham khảo", "Fuentes"],
    picture: ["Picture", "Ảnh", "Imagen"],
    license: ["License", "Giấy phép", "Licencia"]
  };
  const LANG_KEY = "torch-lang";
  const langButtons = [...document.querySelectorAll("#bio-lang button")];
  let lang = 0;
  let person;
  try {
    const saved = localStorage.getItem(LANG_KEY) || (navigator.language || "").slice(0, 2);
    lang = Math.max(0, LANGS.indexOf(saved));
  } catch { /* private browsing: English */ }

  const outLink = (text, href) => el("a", { href, target: "_blank", rel: "noopener" }, text);
  // "**Bold words** and the rest"
  const rich = (text) => text.split("**").map((part, i) => i % 2 ? el("strong", {}, part) : part);

  function figure(className, { file, size, alt, caption, credit, link, license }) {
    const source = el("small", {}, `${LABELS.picture[lang]}: `, outLink(credit, link));
    if (license) source.append(" · ", outLink(LABELS.license[lang], license));
    return el("figure", { className },
      el("img", { src: `assets/biographies/${file}`, alt: alt[lang], width: size[0], height: size[1], loading: "lazy" }),
      el("figcaption", {}, caption[lang], source));
  }

  function showBio() {
    const bio = window.BIOGRAPHIES[person];
    $("bio").hidden = !bio;
    if (!bio) return;
    $("bio").lang = LANGS[lang];
    langButtons.forEach((b) => b.setAttribute("aria-pressed", b.lang === LANGS[lang]));
    $("bio-name").textContent = bio.name[lang];
    $("bio-dates").textContent = bio.dates[lang];
    $("bio-body").replaceChildren(
      figure("bio-portrait", bio.portrait),
      el("div", { className: "bio-life" },
        ...bio.life.map((p) => el("p", {}, p[lang])),
        el("div", { className: "bio-note" }, el("h3", {}, LABELS.note[lang]), el("p", {}, bio.note[lang]))),
      el("div", { className: "bio-works" },
        el("h3", {}, LABELS.works[lang]),
        el("ul", {}, ...bio.works.map((w) => el("li", {}, ...rich(w[lang]))))),
      figure("bio-work", bio.work),
      el("div", { className: "bio-sources" },
        el("h3", {}, LABELS.sources[lang]),
        el("ul", {}, ...bio.sources.map((s) => el("li", {}, outLink(s.title, s.link))))));
  }

  langButtons.forEach((button, i) => button.addEventListener("click", () => {
    lang = i;
    try { localStorage.setItem(LANG_KEY, LANGS[i]); } catch { /* works until the next page */ }
    showBio();
  }));

  /* ---------- Search, and one film per page ---------- */
  const films = window.FILMS;
  const search = $("film-search");
  const slider = $("film-slider");
  let found = films; // the films that match the search
  let page = 0;
  let shown; // the film on the page now

  function showPage(to) {
    const from = page;
    page = Math.min(Math.max(to, 0), Math.max(0, found.length - 1));
    const film = found[page];
    $("film-count").textContent = !found.length ? "0 found"
      : found.length > 1 ? `${page + 1} of ${found.length}` : `1 ${found.length === films.length ? "film" : "found"}`;
    $("film-pager").hidden = found.length < 2;
    slider.max = Math.max(1, found.length);
    slider.value = page + 1;
    slider.setAttribute("aria-valuetext", film ? `${film.label}, ${film.title}` : "");
    $("film-prev").disabled = page === 0;
    $("film-next").disabled = page >= found.length - 1;
    $("film-none").hidden = Boolean(film);
    if (!film || film === shown) return; // typing in the search box must not stop the film that is playing
    shown = film;
    const { main, text } = filmParts(film);
    $("film-main").replaceChildren(...main);
    $("film-text").replaceChildren(...text);
    person = film.person;
    showBio();
    if (page !== from) main[0].classList.add(page > from ? "from-right" : "from-left");
  }

  search.addEventListener("input", () => {
    const words = plain(search.value).split(/\s+/).filter(Boolean);
    found = films.filter((f) => {
      const text = plain([f.label, f.title, f.about, f.keywords, f.simulation && f.simulation.title].filter(Boolean).join(" "));
      return words.every((word) => text.includes(word));
    });
    page = 0;
    showPage(Math.max(0, found.indexOf(shown)));
  });
  slider.addEventListener("input", () => showPage(slider.value - 1));
  $("film-prev").addEventListener("click", () => showPage(page - 1));
  $("film-next").addEventListener("click", () => showPage(page + 1));
  $("film-tools").hidden = false;
  showPage(0);
})();
