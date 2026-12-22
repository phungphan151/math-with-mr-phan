/*
  The Torch of Numbers page: one film at a time, with a search box and a slider to choose the film.
  YouTube's player loads only when a student presses play.
*/
(() => {
  // YouTube answers with a tiny gray picture (120 wide) when a video is private.
  // With no answer at all, count the video as ready: its link still works.
  const isReady = (id) => new Promise((done) => {
    const probe = new Image();
    probe.onload = () => done(probe.naturalWidth > 120);
    probe.onerror = () => done(true);
    probe.src = `https://i.ytimg.com/vi/${id}/hqdefault.jpg`;
  });

  function filmCard({ id, label, title, about, picture, simulation }) {
    const poster = () => el("img", { src: picture, alt: "", width: 1280, height: 720 });
    const screen = el("div", { className: "card film-screen" }, poster());
    const status = el("p", { className: "note", hidden: true }, "Coming soon. This film is not open to the public yet.");
    const actions = el("div", { className: "actions" });
    if (simulation) actions.append(el("a", { className: "btn", href: simulation.path }, `Practice: ${simulation.title}`));

    isReady(id).then((ready) => {
      if (!ready) { status.hidden = false; return; }
      const button = el("button", { type: "button", className: "card film-screen" }, poster());
      button.setAttribute("aria-label", `Play ${title}`);
      button.insertAdjacentHTML("beforeend", '<span class="film-play"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 3l15 9-15 9Z"/></svg></span>');
      button.addEventListener("click", () => {
        // YouTube refuses to play (error 153) unless it is told which website the frame is on: that is referrerPolicy.
        const frame = el("iframe", {
          title, allowFullscreen: true, referrerPolicy: "strict-origin-when-cross-origin",
          allow: "autoplay; encrypted-media; fullscreen; picture-in-picture; web-share",
          src: `https://www.youtube-nocookie.com/embed/${id}?autoplay=1&playsinline=1&rel=0`
        });
        button.replaceWith(el("div", { className: "card film-screen" }, frame));
        frame.focus();
      });
      screen.replaceWith(button);
      actions.prepend(el("a", { className: "btn btn-youtube", href: `https://www.youtube.com/watch?v=${id}`, target: "_blank", rel: "noopener" }, "Watch on YouTube"));
    });

    return el("article", { className: "film" }, screen,
      el("div", { className: "film-text" },
        el("p", { className: "episode-num" }, label), el("h2", {}, title), el("p", {}, about), status, actions));
  }

  /* ---------- Search, and one film per page ---------- */
  const films = window.FILMS;
  const $ = (id) => document.getElementById(id);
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
    if (film && film === shown) return; // typing in the search box must not stop the film that is playing
    shown = film;
    const view = film ? filmCard(film) : el("p", { className: "no-episodes" }, "No film matches. Try a name, like “Eratosthenes”, or a word, like “Earth”.");
    if (page !== from) view.classList.add(page > from ? "from-right" : "from-left");
    $("films").replaceChildren(view);
  }

  // Small letters without accents, so "luong the vinh" finds Lương Thế Vinh. The letter đ needs its own rule.
  const plain = (text) => text.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/đ/g, "d");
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
