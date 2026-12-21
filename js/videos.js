/* The Videos page: one YouTube player, with the playlist's episodes listed next to it. */
(() => {
  const { playlist, notes } = window.VIDEOS;
  const $ = (id) => document.getElementById(id);
  const list = $("episodes");
  const prev = $("prev-episode");
  const next = $("next-episode");
  let ids = Object.keys(notes); // used until YouTube sends the real list
  let current = 0;
  let player;
  const titles = Object.fromEntries(ids.map((id) => [id, notes[id].title]));

  // "EP02: Negative Number Attack! #shorts" -> { label: "Episode 2", name: "Negative Number Attack!" }
  function parts(id, i) {
    const text = (titles[id] || "").replace(/(^|\s)#[^\s#]+/g, "").trim();
    const ep = text.match(/^EP(?:ISODE)?\.?\s*0*(\d+)\s*[:.–—-]*\s*/i);
    return {
      label: ep ? `Episode ${ep[1]}` : `Video ${i + 1}`,
      name: (ep ? text.slice(ep[0].length) : text) || "Math with Mr. Phan"
    };
  }

  function showCurrent() {
    const id = ids[current];
    const { label, name } = parts(id, current);
    const note = notes[id] || {};
    $("episode-label").textContent = label;
    $("episode-title").textContent = name;
    $("episode-lesson").textContent = note.lesson || "";
    $("episode-lesson").hidden = !note.lesson;
    const sim = $("episode-sim");
    sim.hidden = !note.simulation;
    if (note.simulation) {
      sim.href = note.simulation.path;
      sim.textContent = `Practice: ${note.simulation.title}`;
    }
    prev.disabled = current === 0;
    next.disabled = current === ids.length - 1;
    [...list.children].forEach((li, i) => {
      if (i === current) li.firstChild.setAttribute("aria-current", "true");
      else li.firstChild.removeAttribute("aria-current");
    });
  }

  function render() {
    list.replaceChildren(...ids.map((id, i) => {
      const { label, name } = parts(id, i);
      return el("li", {},
        el("button", { type: "button", className: "episode", onclick: () => play(i) },
          el("img", { src: `https://i.ytimg.com/vi/${id}/hqdefault.jpg`, alt: "", width: 72, height: 128, loading: "lazy" }),
          el("span", {}, el("span", { className: "episode-num" }, label), el("span", { className: "episode-name" }, name))));
    }));
    $("episode-count").textContent = ids.length === 1 ? "1 episode" : `${ids.length} episodes`;
    showCurrent();
  }

  function play(i) {
    if (!ids[i]) return;
    if (!player) { // the player couldn't load: open the episode on YouTube instead
      open(`https://www.youtube.com/watch?v=${ids[i]}&list=${playlist}`, "_blank", "noopener");
      return;
    }
    current = i;
    showCurrent();
    player.playVideoAt(i);
    const box = $("player-box");
    const { top, bottom } = box.getBoundingClientRect();
    if (top < 0 || bottom > innerHeight) {
      box.scrollIntoView({ block: "start", behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
    }
  }

  // Asks YouTube for the titles of episodes that have no note in data/videos.js.
  async function loadTitles() {
    await Promise.all(ids.filter((id) => !titles[id]).map(async (id) => {
      try {
        const video = encodeURIComponent(`https://www.youtube.com/watch?v=${id}`);
        const res = await fetch(`https://www.youtube.com/oembed?url=${video}&format=json`);
        if (res.ok) titles[id] = (await res.json()).title;
      } catch { /* the episode keeps its number */ }
    }));
    render();
  }

  // Called when the player has the playlist, and each time an episode starts.
  function sync() {
    const found = player.getPlaylist();
    if (!found || !found.length) return;
    const index = player.getPlaylistIndex();
    if (index >= 0) current = index;
    if (found.join() !== ids.join()) {
      ids = found;
      render();
      loadTitles();
    } else showCurrent();
  }

  prev.addEventListener("click", () => play(current - 1));
  next.addEventListener("click", () => play(current + 1));
  render();

  const failed = () => { $("player-error").hidden = false; };
  window.onYouTubeIframeAPIReady = () => {
    const made = new YT.Player("player", {
      host: "https://www.youtube-nocookie.com",
      width: "100%",
      height: "100%",
      playerVars: { listType: "playlist", list: playlist, playsinline: 1, rel: 0 },
      events: {
        onReady: () => { player = made; sync(); },
        onStateChange: () => { if (player) sync(); },
        onError: failed
      }
    });
  };
  const api = document.createElement("script");
  api.src = "https://www.youtube.com/iframe_api";
  api.onerror = failed;
  document.head.append(api);
})();
