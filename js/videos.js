/*
  The Quick Lessons and Everyday Math Adventures pages: one YouTube player, with the videos listed next to it.
  Each page has its own list (data/lessons.js or data/videos.js) and its own word for a video:
  data-word="lesson" or data-word="episode" on the list. The notes below say "episode" for both.
  The player loads when a student first presses play. Until then the page shows the episode's picture.
  It loads one video at a time. Don't embed the whole playlist: YouTube's player for Shorts
  often answers "Video unavailable" (error 2 or 150) to that, even when every video is fine.
*/
(() => {
  const PER_PAGE = 3; // how many episodes the list shows at once
  const all = window.VIDEOS;
  let videos = all.filter((v) => v.title); // the ones that can be shown (see loadTitles)
  const $ = (id) => document.getElementById(id);
  const list = $("episodes");
  const word = list.dataset.word;
  const Word = word[0].toUpperCase() + word.slice(1);
  const prev = $("prev-episode");
  const next = $("next-episode");
  const message = $("player-error");
  const search = $("episode-search");
  const slider = $("page-slider");
  let found = videos; // the episodes that match the search
  let page = 0;
  let current = 0;
  let frame; // YouTube's player, from the first press of play
  let player; // controls the frame, once YouTube's script is ready
  let startedAt = 0; // when the page last changed the episode

  function showCurrent() {
    const { id, label, title, lesson, simulation } = videos[current];
    $("episode-label").textContent = label;
    $("episode-title").textContent = title;
    $("episode-lesson").textContent = lesson || "";
    $("episode-lesson").hidden = !lesson;
    const sim = $("episode-sim");
    sim.hidden = !simulation;
    if (simulation) {
      sim.href = simulation.path;
      sim.textContent = `Practice: ${simulation.title}`;
    }
    $("player-error-link").href = `https://www.youtube.com/shorts/${id}`;
    prev.disabled = current === 0;
    next.disabled = current === videos.length - 1;
    markCurrent();
    showWords(id);
  }

  /* ---------- The words of the video, from data/transcripts.js. Only Visual mode shows them. ---------- */
  const words = $("transcript"), wordList = $("transcript-lines");
  let lines = []; // [when it starts, who speaks, the words]
  let wordsOf; // the video they belong to
  let goTo = null; // a line that was clicked before the player was ready
  function showWords(id) {
    if (id === wordsOf) return;
    wordsOf = id;
    lines = (window.TRANSCRIPTS || {})[id] || [];
    words.hidden = !VisualMode.on || !lines.length;
    wordList.replaceChildren(...lines.map(([time, who, text]) => {
      const clock = `${Math.floor(time / 60)}:${String(Math.floor(time % 60)).padStart(2, "0")}`;
      const said = el("span", {}, ...(who ? [el("b", {}, `${who}: `)] : []), text.startsWith("[") ? el("i", {}, text) : text);
      return el("li", {}, el("button", { type: "button", onclick: () => jump(time) }, el("time", {}, clock), said));
    }));
    wordList.scrollTop = 0;
  }
  function jump(time) {
    if (player) {
      player.seekTo(time, true);
      player.playVideo();
    } else {
      goTo = time;
      if (!frame) play(current);
    }
  }
  // Colors the line that is being said, and keeps it in sight inside the list. The page itself doesn't move.
  function followWords(now) {
    let at = -1;
    lines.forEach(([time], i) => { if (now >= time - 0.15) at = i; });
    const buttons = wordList.querySelectorAll("button"), button = buttons[at];
    const old = wordList.querySelector("[aria-current]");
    if (button === (old || undefined)) return;
    old?.removeAttribute("aria-current");
    if (!button) return;
    button.setAttribute("aria-current", "true");
    if (words.open) wordList.scrollTo({ top: button.offsetTop - wordList.clientHeight / 3, behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
  }
  words.open = true;
  VisualMode.onChange((on) => {
    words.hidden = !on || !lines.length;
    words.open = true;
    wordList.querySelector("[aria-current]")?.removeAttribute("aria-current"); // followWords finds it again and scrolls to it
  });

  function markCurrent() {
    for (const button of list.querySelectorAll(".episode")) {
      if (button.dataset.id === videos[current].id) button.setAttribute("aria-current", "true");
      else button.removeAttribute("aria-current");
    }
  }

  /* ---------- The list: 3 episodes at a time, with a search ---------- */
  function card(video) {
    const { id, label, title } = video;
    const button = el("button", { type: "button", className: "episode", onclick: () => play(videos.indexOf(video)) },
      el("img", { src: `https://i.ytimg.com/vi/${id}/hqdefault.jpg`, alt: "", width: 72, height: 128 }),
      el("span", {}, el("span", { className: "episode-num" }, label), el("span", { className: "episode-name" }, title)));
    button.dataset.id = id;
    return el("li", {}, button);
  }

  function showPage(to) {
    const pages = Math.max(1, Math.ceil(found.length / PER_PAGE));
    const from = page;
    page = Math.min(Math.max(to, 0), pages - 1);
    const first = page * PER_PAGE;
    const shown = found.slice(first, first + PER_PAGE);
    list.className = "episodes" + (page > from ? " from-right" : page < from ? " from-left" : "");
    list.replaceChildren(...(shown.length ? shown.map(card)
      : [el("li", { className: "no-episodes" }, `No ${word} matches. Try another word, like “percent”.`)]));
    const range = shown.length > 1 ? `${first + 1}–${first + shown.length}` : `${first + 1}`;
    $("episode-count").textContent = !found.length ? "0 found"
      : pages > 1 ? `${range} of ${found.length}` : `${found.length} ${word}${found.length === 1 ? "" : "s"}`;
    $("pager").hidden = pages === 1;
    slider.max = pages;
    slider.value = page + 1;
    slider.setAttribute("aria-valuetext", `${Word}s ${range} of ${found.length}`);
    $("page-prev").disabled = page === 0;
    $("page-next").disabled = page === pages - 1;
    markCurrent();
  }

  // Every word must be in the episode. A number means the episode number first: "12" finds Episode 12.
  function matches() {
    const query = plain(search.value).trim();
    if (!query) return videos;
    const number = query.match(/^(?:ep|episode|lesson)?\s*0*(\d+)$/);
    const exact = number ? videos.filter((v) => (v.label.match(/\d+/) || [])[0] === number[1]) : [];
    const words = query.split(/\s+/);
    const others = videos.filter((v) => {
      const text = plain([v.label, v.title, v.lesson, v.simulation && v.simulation.title].filter(Boolean).join(" "));
      return !exact.includes(v) && words.every((word) => text.includes(word));
    });
    return [...exact, ...others];
  }

  function runSearch() {
    const had = found.length;
    found = matches();
    page = 0;
    showPage(0);
    if (!found.length && had) Cast.event("notFound");
  }
  search.addEventListener("input", runSearch);
  slider.addEventListener("input", () => showPage(slider.value - 1));
  $("page-prev").addEventListener("click", () => showPage(page - 1));
  $("page-next").addEventListener("click", () => showPage(page + 1));

  // Asks YouTube for the titles that the list leaves out. Private videos get no answer, so they stay hidden.
  async function loadTitles() {
    const missing = all.filter((v) => !v.title);
    await Promise.all(missing.map(async (v) => {
      try {
        const address = encodeURIComponent(`https://www.youtube.com/watch?v=${v.id}`);
        const res = await fetch(`https://www.youtube.com/oembed?url=${address}&format=json`);
        if (!res.ok) return;
        // "EP03: The Birdhouse Ladder! #shorts" -> Episode 3, The Birdhouse Ladder!
        const text = (await res.json()).title.replace(/(^|\s)#[^\s#]+/g, "").trim();
        const ep = text.match(/^EP(?:ISODE)?\.?\s*0*(\d+)\s*[:.–—-]*\s*/i);
        v.label ||= `${Word} ${ep ? ep[1] : all.indexOf(v) + 1}`;
        v.title = (ep && text.slice(ep[0].length)) || text || v.label;
      } catch { /* no connection: the episode stays hidden */ }
    }));
    if (!missing.some((v) => v.title)) return;
    const playing = videos[current];
    videos = all.filter((v) => v.title);
    current = Math.max(0, videos.indexOf(playing));
    found = matches();
    showPage(page);
    showCurrent();
  }

  /* ---------- The player ---------- */
  function play(i) {
    current = i;
    startedAt = Date.now();
    message.hidden = true;
    showCurrent();
    const place = found.indexOf(videos[i]);
    if (place >= 0 && Math.floor(place / PER_PAGE) !== page) showPage(Math.floor(place / PER_PAGE));
    if (player) player.loadVideoById(videos[i].id);
    else if (frame) frame.src = youtubeFrame(videos[i].id, "", FRAME_EXTRA).src; // YouTube's script is blocked or still loading
    else loadPlayer(videos[i].id);
    const { top, bottom } = box.getBoundingClientRect();
    if (!document.fullscreenElement && (top < 0 || bottom > innerHeight)) {
      box.scrollIntoView({ block: "start", behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
    }
  }

  // The message shows YouTube's error number, and goes away as soon as a video plays.
  function failed(code) {
    $("player-error-code").textContent = location.protocol === "file:"
      ? "Open this page from the website, not from a file on your computer."
      : `YouTube error ${code}.`;
    message.hidden = false;
  }

  prev.addEventListener("click", () => play(current - 1));
  next.addEventListener("click", () => play(current + 1));
  showPage(0);
  showCurrent();
  loadTitles();

  // The first episode's picture. The large one is missing for some videos; the small one always exists.
  const picture = (size) => `https://i.ytimg.com/vi/${videos[0].id}/${size}.jpg`;
  const poster = el("img", { src: picture("maxresdefault"), alt: "", width: 1280, height: 720 });
  poster.addEventListener("error", () => { poster.src = picture("hqdefault"); }, { once: true });
  const box = $("player-box");
  box.append(playButton("poster", videos[0].title, poster, () => play(current)));

  // A plain YouTube frame first, so the video still plays when a browser blocks YouTube's script.
  const FRAME_EXTRA = "&enablejsapi=1" + (location.protocol === "file:" ? "" : `&origin=${encodeURIComponent(location.origin)}`);
  function loadPlayer(id) {
    frame = youtubeFrame(id, "Math with Mr. Phan video player", FRAME_EXTRA);
    box.replaceChildren(frame);
    frame.focus();
    document.head.append(el("script", { src: "https://www.youtube.com/iframe_api" }));
  }

  // The video gets quieter while a character talks.
  let volume = null;
  Cast.onSpeaking((on) => {
    if (!player) return;
    if (on && volume === null && player.getPlayerState() === YT.PlayerState.PLAYING) {
      volume = player.getVolume();
      player.setVolume(Math.min(volume, 15));
    } else if (!on && volume !== null) {
      player.setVolume(volume);
      volume = null;
    }
  });

  // With YouTube's script, the next episode starts by itself when one ends. The last one stops.
  function ended() {
    if (Date.now() - startedAt < 3000) return; // the episode just changed: don't count the same ending twice
    if (current < videos.length - 1) play(current + 1);
    else {
      player.pauseVideo();
      Cast.event("lastEpisode");
    }
  }
  // The player for Shorts repeats a video instead of saying it ended, so watch for the jump from the end to the start.
  let greeted = false;
  let last = 0;
  function watchForRepeat() {
    const now = player.getCurrentTime() || 0;
    const length = player.getDuration() || 0;
    const jumped = length > 5 && last > length - 1.5 && now < 1.5;
    if (player.getPlayerState() !== YT.PlayerState.CUED) followWords(now);
    last = now;
    if (jumped) ended();
  }
  window.onYouTubeIframeAPIReady = () => {
    const made = new YT.Player(frame, {
      events: {
        onReady: () => {
          player = made;
          setInterval(watchForRepeat, 300);
          if (goTo !== null) player.seekTo(goTo, true);
          goTo = null;
        },
        onStateChange: ({ data }) => {
          if (data === YT.PlayerState.PLAYING) {
            message.hidden = true;
            if (!greeted) Cast.wave(); // the characters wave when the first video starts
            greeted = true;
          }
          if (data === YT.PlayerState.ENDED) ended();
        },
        onError: ({ data }) => failed(data)
      }
    });
  };
})();
