/*
  The Torch of Numbers page: one tall film at a time, with a search box and small pictures to choose the film.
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

  // The film's own tall picture, or the person from the banner on a night sky.
  const poster = ({ picture, person }) => picture
    ? el("img", { src: picture, alt: "", width: 720, height: 1280, loading: "lazy" })
    : el("img", { className: "film-person", src: `assets/mathematicians/${person}.webp`, alt: "", width: 400, height: 698 });

  // Returns what goes under the banner: the screen (left), and the words with their buttons (right).
  function filmParts(film) {
    const { id, label, title, about, release, simulation } = film;
    const picture = poster(film);
    const screen = el("div", { className: "card film-screen" }, picture);
    const actions = el("div", { className: "actions" });
    if (simulation) actions.append(el("a", { className: "btn", href: simulation.path }, `Practice: ${simulation.title}`));
    const youtubeLink = (path) => el("a", { className: "btn btn-youtube", href: `https://www.youtube.com/${path}`, target: "_blank", rel: "noopener" }, "Watch on YouTube");
    const soon = (text) => actions.prepend(el("span", { className: "film-soon" }, text));

    const start = release && new Date(release);
    if (start > Date.now()) {
      soon(`Coming ${start.toLocaleString("en-US", { month: "short", day: "numeric", ...(start.getFullYear() !== new Date().getFullYear() && { year: "numeric" }), hour: "numeric", minute: "2-digit" })}`);
    } else if (!id) {
      // It is out, but its address is not in data/films.js yet: the channel has it.
      if (start) actions.prepend(youtubeLink("@MathWithMrPhan/shorts"));
      else soon("Coming soon");
    } else {
      isReady(id).then((ready) => {
        if (!ready) { soon("Coming soon"); return; }
        const button = playButton("card film-screen", title, picture, () => {
          const frame = youtubeFrame(id, title);
          button.replaceWith(el("div", { className: "card film-screen" }, frame));
          frame.focus();
        });
        screen.replaceWith(button);
        actions.prepend(youtubeLink(`shorts/${id}`));
      });
    }

    return {
      main: [screen],
      text: [el("p", { className: "episode-num" }, label), el("h2", {}, title), el("p", {}, about), actions]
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
      ...(bio.portrait ? [figure("bio-portrait", bio.portrait)] : []),
      el("div", { className: bio.portrait ? "bio-life" : "bio-life bio-wide" },
        ...bio.life.map((p) => el("p", {}, p[lang])),
        el("div", { className: "bio-note" }, el("h3", {}, LABELS.note[lang]), el("p", {}, bio.note[lang]))),
      el("div", { className: bio.work ? "bio-works" : "bio-works bio-wide" },
        el("h3", {}, LABELS.works[lang]),
        el("ul", {}, ...bio.works.map((w) => el("li", {}, ...rich(w[lang]))))),
      ...(bio.work ? [figure("bio-work", bio.work)] : []),
      el("div", { className: "bio-sources" },
        el("h3", {}, LABELS.sources[lang]),
        el("ul", {}, ...bio.sources.map((s) => el("li", {}, outLink(s.title, s.link))))));
  }

  langButtons.forEach((button, i) => button.addEventListener("click", () => {
    lang = i;
    try { localStorage.setItem(LANG_KEY, LANGS[i]); } catch { /* works until the next page */ }
    showBio();
  }));

  /* ---------- Search, and the small pictures to choose a film ---------- */
  const films = window.FILMS;
  const search = $("film-search");
  let shown; // the film on the page now

  const picks = films.map((film) => el("button", { type: "button", className: "film-pick", onclick: () => show(film) },
    el("span", { className: "film-thumb" }, poster(film)), el("span", {}, film.name)));
  $("film-list").append(...picks.map((pick) => el("li", {}, pick)));

  function show(film) {
    if (film === shown) return;
    const back = films.indexOf(film) < films.indexOf(shown);
    const first = !shown;
    shown = film;
    picks.forEach((pick, i) => films[i] === film ? pick.setAttribute("aria-current", "true") : pick.removeAttribute("aria-current"));
    const { main, text } = filmParts(film);
    $("film-main").replaceChildren(...main);
    $("film-text").replaceChildren(...text);
    if (first || (film.era !== era && !search.value.trim())) showEra(film.era);
    era = film.era;
    person = film.person;
    showBio();
    if (first) return;
    main[0].classList.add(back ? "from-left" : "from-right");
    // On a phone the small pictures are under the film, so go back up to it.
    if ($("film-main").getBoundingClientRect().top < 0) {
      $("film-main").scrollIntoView({ block: "start", behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
    }
  }

  /* ---------- The four times in history: a button shows the films of that time ---------- */
  let era;
  const eras = window.ERAS;
  const eraButtons = eras.map(({ id, name, years }) => el("button", { type: "button", className: "film-era", onclick: () => { search.value = ""; showEra(id); } },
    name, el("small", {}, years)));
  $("film-eras").append(...eraButtons);

  function showEra(id) {
    era = id;
    filter();
  }

  // Searching looks in every time in history. It only filters the small pictures, so typing never stops the film that is playing.
  function filter() {
    const words = plain(search.value).split(/\s+/).filter(Boolean);
    let count = 0;
    films.forEach((f, i) => {
      const text = plain([f.name, f.label, f.title, f.about, f.keywords, f.simulation && f.simulation.title].filter(Boolean).join(" "));
      const match = words.length ? words.every((word) => text.includes(word)) : f.era === era;
      picks[i].parentNode.hidden = !match;
      if (match) count++;
    });
    eraButtons.forEach((button, i) => button.setAttribute("aria-pressed", !words.length && eras[i].id === era));
    $("film-count").textContent = words.length ? `${count} found` : `${count} films`;
    $("film-none").hidden = !words.length || count > 0;
    $("film-soon").hidden = words.length > 0 || count > 0;
  }
  search.addEventListener("input", filter);
  $("film-tools").hidden = false;

  // Start with the newest film that is out, or the first one that is coming.
  show(films.filter((f) => !f.release || new Date(f.release) <= Date.now()).pop() || films[0]);
})();
