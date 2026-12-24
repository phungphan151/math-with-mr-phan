/*
  Counts visits with GoatCounter (https://www.goatcounter.com): no cookies and no personal data.
  The seven website pages load this file themselves. The simulations get it from js/app-shell.js.
  See "Count visits" in README.md.
*/
(() => {
  // The first part of your GoatCounter address: "mathwithmrphan" for mathwithmrphan.goatcounter.com.
  // If it is empty, nothing is counted.
  const CODE = "mathwithmrphan";
  // The Home page shows the total number of visits once it reaches this number.
  const SHOW_FROM = 1000;

  // The Home page shows the total. It stays hidden below SHOW_FROM, or if GoatCounter doesn't answer.
  addEventListener("DOMContentLoaded", async () => {
    const line = document.querySelector(".visits");
    if (!line || !CODE) return;
    try {
      const reply = await fetch(`https://${CODE}.goatcounter.com/counter/TOTAL.json`);
      if (!reply.ok) return;
      // GoatCounter puts spaces or commas in the number: "1 234".
      const total = Number(String((await reply.json()).count).replace(/\D/g, ""));
      if (total < SHOW_FROM) return;
      line.querySelector(".visits-total").textContent = `${total.toLocaleString("en-US")} visits`;
      line.hidden = false;
    } catch { /* offline or blocked by an ad blocker */ }
  });

  // Count only the real website, not previews on a computer.
  if (!CODE || location.hostname !== "mathwithmrphan.com") return;

  // "/" and "/index.html" are the same page, and so is a page with "?holiday=..." after it.
  window.goatcounter = { path: () => location.pathname.replace(/index\.html$/, "") };

  const script = document.createElement("script");
  script.async = true;
  script.src = "https://gc.zgo.at/count.js";
  script.dataset.goatcounter = `https://${CODE}.goatcounter.com/count`;
  document.head.append(script);
})();
