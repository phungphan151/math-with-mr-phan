/*
  The mathematicians at the top of the Torch of Numbers page. Tap one, and they introduce themselves.
  Their words are in data/mathematicians.js, the voices in assets/voices, the poses in assets/mathematicians.
*/
(() => {
  const VERSION = 1; // add 1 after changing a voice or the poses
  const BLINK = 1, TALK = [4, 2, 5, 3, 2, 3]; // see make-poses.mjs
  const calm = matchMedia("(prefers-reduced-motion: reduce)");
  const box = document.querySelector(".thinkers-box");
  const bubble = document.getElementById("thinker-says");
  const people = [...box.querySelectorAll(".thinker")].map((button) => ({ button, name: button.dataset.name }));
  const voice = new Audio(); // one player, so a new voice always stops the old one
  let speaker, moving, closing;

  const pose = (person, frame) => person.button.style.setProperty("--frame", frame);

  function quiet() {
    clearInterval(moving);
    clearTimeout(closing);
    voice.onplaying = voice.onended = voice.onerror = null;
    voice.pause();
    if (speaker) { pose(speaker, 0); speaker.button.classList.remove("talking"); }
    speaker = undefined;
    bubble.hidden = true;
  }

  // The bubble lies over the person's feet, with its point toward the face, and never leaves the page.
  function place(person) {
    const all = box.getBoundingClientRect(), art = person.button.firstElementChild.getBoundingClientRect();
    const middle = art.left + art.width / 2 - all.left, wide = bubble.offsetWidth;
    const left = Math.min(Math.max(middle - wide / 2, 0), all.width - wide);
    bubble.style.left = `${left}px`;
    bubble.style.top = `${art.top - all.top + art.height * .5}px`;
    bubble.style.setProperty("--tail", `${middle - left}px`);
  }

  function talk(person) {
    let n = 0;
    clearInterval(moving);
    if (calm.matches) return;
    pose(person, TALK[0]);
    moving = setInterval(() => pose(person, TALK[++n % TALK.length]), 170);
  }

  function hello(person) {
    const again = person === speaker;
    quiet();
    if (again) return; // a second tap stops the voice
    speaker = person;
    bubble.hidden = false;
    bubble.textContent = window.MATHEMATICIANS[person.name].text;
    place(person);
    person.button.classList.add("talking");
    talk(person);
    const finish = (wait) => {
      clearInterval(moving);
      pose(person, 0);
      clearTimeout(closing);
      closing = setTimeout(quiet, wait); // time to finish reading
    };
    voice.onended = () => finish(2500);
    voice.onerror = () => finish(8000);
    if (VisualMode.on) { finish(4000 + 60 * bubble.textContent.length); return; } // silent: time to read the bubble
    voice.src = `assets/voices/hello-${person.name}.mp3?v=${VERSION}`;
    voice.play().catch((error) => { if (error.name !== "AbortError" && speaker === person) finish(8000); });
  }

  people.forEach((person) => person.button.addEventListener("click", () => hello(person)));
  VisualMode.onChange(quiet);
  addEventListener("resize", () => { if (speaker) place(speaker); });
  addEventListener("keydown", (e) => { if (e.key === "Escape") quiet(); });
  document.getElementById("film-main").addEventListener("click", quiet); // the film starts

  // The poses load after the page; until then each person is a still picture.
  function wake() {
    people.forEach((person) => {
      const url = `assets/mathematicians/${person.name}-poses.webp?v=${VERSION}`, probe = new Image();
      probe.onload = () => {
        const poses = document.createElement("span");
        poses.className = "thinker-poses";
        poses.style.backgroundImage = `url(${url})`;
        person.button.firstElementChild.append(poses);
        person.button.classList.add("awake");
      };
      probe.src = url;
    });
    // They blink now and then, one at a time.
    setInterval(() => {
      const person = people[Math.floor(Math.random() * people.length)];
      if (person === speaker || calm.matches || document.hidden) return;
      pose(person, BLINK);
      setTimeout(() => { if (person !== speaker) pose(person, 0); }, 140);
    }, 1100);
  }
  if (document.readyState === "complete") wake(); else addEventListener("load", wake);
})();
