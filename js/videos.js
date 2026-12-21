/*
  The Learn Math by Videos page: one YouTube player, with the episodes listed next to it.
  It loads one video at a time. Don't embed the whole playlist: YouTube's player for Shorts
  often answers "Video unavailable" (error 2 or 150) to that, even when every video is fine.
*/
(() => {
  const videos = window.VIDEOS;
  const $ = (id) => document.getElementById(id);
  const list = $("episodes");
  const prev = $("prev-episode");
  const next = $("next-episode");
  const message = $("player-error");
  let current = 0;
  let player; // set when YouTube's script is ready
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
    [...list.children].forEach((li, i) => {
      if (i === current) li.firstChild.setAttribute("aria-current", "true");
      else li.firstChild.removeAttribute("aria-current");
    });
  }

  function play(i) {
    current = i;
    startedAt = Date.now();
    message.hidden = true;
    showCurrent();
    if (player) player.loadVideoById(videos[i].id);
    else frame.src = embed(videos[i].id, "&autoplay=1"); // YouTube's script is blocked or still loading
    const box = $("player-box");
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

  list.replaceChildren(...videos.map(({ id, label, title }, i) =>
    el("li", {},
      el("button", { type: "button", className: "episode", onclick: () => play(i) },
        el("img", { src: `https://i.ytimg.com/vi/${id}/hqdefault.jpg`, alt: "", width: 72, height: 128, loading: "lazy" }),
        el("span", {}, el("span", { className: "episode-num" }, label), el("span", { className: "episode-name" }, title))))));
  $("episode-count").textContent = videos.length === 1 ? "1 episode" : `${videos.length} episodes`;
  prev.addEventListener("click", () => play(current - 1));
  next.addEventListener("click", () => play(current + 1));
  showCurrent();

  // A plain YouTube frame, so the video still plays when a browser blocks YouTube's script.
  // YouTube refuses to play (error 153) unless it is told which website the frame is on: that is referrerPolicy.
  const embed = (id, extra = "") =>
    `https://www.youtube-nocookie.com/embed/${id}?playsinline=1&rel=0&enablejsapi=1` +
    (location.protocol === "file:" ? "" : `&origin=${encodeURIComponent(location.origin)}`) + extra;
  const frame = el("iframe", {
    id: "player",
    title: "Math with Mr. Phan video player",
    referrerPolicy: "strict-origin-when-cross-origin",
    allow: "autoplay; encrypted-media; fullscreen; picture-in-picture; web-share",
    allowFullscreen: true,
    src: embed(videos[0].id)
  });
  $("player").replaceWith(frame);

  // With YouTube's script, the next episode starts by itself when one ends. The last one stops.
  function ended() {
    if (current < videos.length - 1) play(current + 1);
    else player.pauseVideo();
  }
  // The player for Shorts repeats a video instead of saying it ended, so watch for the jump from the end to the start.
  let last = 0;
  function watchForRepeat() {
    const now = player.getCurrentTime() || 0;
    const length = player.getDuration() || 0;
    const jumped = length > 5 && last > length - 1.5 && now < 1.5;
    last = now;
    if (jumped && Date.now() - startedAt > 3000) ended();
  }
  window.onYouTubeIframeAPIReady = () => {
    const made = new YT.Player(frame, {
      events: {
        onReady: () => { player = made; setInterval(watchForRepeat, 300); },
        onStateChange: ({ data }) => {
          if (data === YT.PlayerState.PLAYING) message.hidden = true;
          if (data === YT.PlayerState.ENDED) ended();
        },
        onError: ({ data }) => failed(data)
      }
    });
  };
  const api = document.createElement("script");
  api.src = "https://www.youtube.com/iframe_api";
  document.head.append(api);
})();
