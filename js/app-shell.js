/*
  The website's header menu and footer, for use inside the simulations.
  Each simulation's index.html loads this file and css/app-shell.css, then uses
  <site-header></site-header> and <site-footer></site-footer>.
  They live in a shadow root, so a simulation's own styles can't change them
  (and they can't change the simulation).
*/
(() => {
  // The copyright year goes up by itself every January 1. It never shows less than 2026, even if a device's clock is wrong.
  const year = Math.max(2026, new Date().getFullYear());
  document.querySelectorAll(".year").forEach((e) => { e.textContent = year; });

  const root = new URL("../", document.currentScript.src).href;

  // Counts the visit. After a change to js/visits.js, add 1 to ?v= here and in the seven website pages.
  const visits = document.createElement("script");
  visits.src = root + "js/visits.js?v=3";
  document.head.append(visits);

  // Visual mode: signs instead of sounds. Its button goes in the header and the footer below, whichever is ready last.
  const frames = [];
  const visual = document.createElement("script");
  visual.src = root + "js/visual-mode.js?v=1";
  visual.onload = () => frames.forEach((frame) => VisualMode.addTo(frame));
  document.head.append(visual);

  const links = [["index.html", "Home"], ["simulations.html", "Simulations"], ["videos.html", "Learn Math by Videos"], ["about.html", "About me"], ["contact.html", "Contact me"]];
  const series = [["quick-lessons.html", "Quick Lessons", "One skill in under a minute"], ["videos.html", "Everyday Math Adventures", "Short, funny episodes"], ["torch-of-numbers.html", "Torch of Numbers", "Films about great mathematicians"]];
  const videoMenu = `<li><details class="submenu"><summary>Learn Math by Videos</summary><ul>${series.map(([href, text, note]) =>
    `<li><a href="${root}${href}">${text}<small>${note}</small></a></li>`).join("")}</ul></details></li>`;

  const headerList = links.map(([href, text]) => href === "videos.html" ? videoMenu :
    `<li><a href="${root}${href}"${href === "simulations.html" ? ' aria-current="true"' : ""}>${text}</a></li>`).join("");
  const footerList = links.map(([href, text]) => `<li><a href="${root}${href}">${text}</a></li>`).join("");

  // Adds the markup, hidden until the website's stylesheet is ready so it never flashes unstyled.
  function build(host, html) {
    const shadow = host.attachShadow({ mode: "open" });
    const css = document.createElement("link");
    css.rel = "stylesheet";
    css.href = root + "css/style.css?v=24";
    host.style.visibility = "hidden";
    css.onload = css.onerror = () => { host.style.visibility = ""; };
    shadow.innerHTML = html;
    shadow.prepend(css);
    frames.push(shadow);
    window.VisualMode?.addTo(shadow);
    return shadow;
  }

  customElements.define("site-header", class extends HTMLElement {
    connectedCallback() {
      if (this.shadowRoot) return;
      const shadow = build(this, `
        <header class="site-header compact js">
          <div class="wrap bar">
            <a class="brand" href="${root}index.html">
              <img src="${root}assets/logo-small.webp" alt="" width="75" height="50">
              <span><span class="brand-name">Math with Mr.&nbsp;Phan</span><span class="brand-tag">Learn · Practice · Grow</span></span>
            </a>
            <button class="menu-btn" type="button" aria-label="Menu" aria-expanded="false" aria-controls="nav">
              <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" aria-hidden="true"><path class="l1" d="M4 6h16"/><path class="l2" d="M4 12h16"/><path class="l3" d="M4 18h16"/></svg>
            </button>
            <nav class="nav" id="nav" aria-label="Main"><ul>${headerList}</ul></nav>
          </div>
        </header>`);
      const btn = shadow.querySelector(".menu-btn");
      const nav = shadow.querySelector(".nav");
      const setMenu = (open) => {
        nav.classList.toggle("open", open);
        btn.setAttribute("aria-expanded", open);
      };
      btn.addEventListener("click", () => setMenu(!nav.classList.contains("open")));
      // The video menu closes with Escape, or with a click anywhere else.
      const submenu = shadow.querySelector(".submenu");
      document.addEventListener("click", (e) => { if (!e.composedPath().includes(submenu)) submenu.open = false; });
      shadow.addEventListener("keydown", (e) => {
        if (e.key === "Escape" && submenu.open) {
          submenu.open = false;
          submenu.firstElementChild.focus();
          return;
        }
        if (e.key === "Escape" && nav.classList.contains("open")) {
          setMenu(false);
          btn.focus();
        }
      });
    }
  });

  customElements.define("site-footer", class extends HTMLElement {
    connectedCallback() {
      if (this.shadowRoot) return;
      build(this, `
        <footer class="site-footer">
          <div class="wrap">
            <p>© ${year} Math with Mr. Phan · Free for all students</p>
            <nav aria-label="Footer"><ul>${footerList}</ul></nav>
          </div>
        </footer>`);
    }
  });
})();
