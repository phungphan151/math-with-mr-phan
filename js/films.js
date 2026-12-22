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
    $("film-none").hidden = Boolean(film);
    if (!film || film === shown) return; // typing in the search box must not stop the film that is playing
    shown = film;
    const { main, text } = filmParts(film);
    $("film-main").replaceChildren(...main);
    $("film-text").replaceChildren(...text);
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
