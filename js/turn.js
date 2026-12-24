/* Turning a 3D drawing: drag what is inside el, or use the arrow keys. Used by Volume and Cube Root.
   view is { yaw, pitch } in degrees. It changes in place, then draw() runs. The page styles .turn and .turn.held. */
window.SimTurn = (el, view, draw) => {
  let held = null;
  const turn = (x, y) => { view.yaw = (view.yaw + x) % 360; view.pitch = Math.max(-89, Math.min(89, view.pitch + y)); draw(); };
  el.classList.add("turn");
  el.tabIndex = 0;
  el.setAttribute("role", "group");
  el.addEventListener("touchstart", (e) => e.preventDefault(), { passive: false });
  el.addEventListener("pointerdown", (e) => { if (held || e.button) return; held = { id: e.pointerId, x: e.clientX, y: e.clientY }; el.setPointerCapture(e.pointerId); el.classList.add("held"); });
  el.addEventListener("pointermove", (e) => { if (!held || e.pointerId !== held.id) return; const x = e.clientX - held.x, y = e.clientY - held.y; held.x = e.clientX; held.y = e.clientY; turn(x * .55, y * .55); });
  ["pointerup", "pointercancel", "lostpointercapture"].forEach((n) => el.addEventListener(n, (e) => { if (held && e.pointerId === held.id) { held = null; el.classList.remove("held"); } }));
  el.addEventListener("keydown", (e) => { const d = { ArrowLeft: [-12, 0], ArrowRight: [12, 0], ArrowUp: [0, -10], ArrowDown: [0, 10] }[e.key]; if (d) { e.preventDefault(); turn(...d); } });
};
