/* The six relationships and the practice questions. Every angle is a whole number of degrees.
   th is the direction of the line that turns, tilt is how far the top line leans (0 = parallel).
   a and b are worked out from the same th and tilt that figure.js draws, so numbers and picture always agree. */
(() => {
  const TILT = -12;
  // sum: what a and b add up to (0 = they are equal). min, max: how small and large a can be, so the labels fit.
  const RELS = {
    alt: { sum: 0, par: true, min: 40, max: 140, start: 65 },
    same: { sum: 180, par: true, min: 40, max: 140, start: 115 },
    corr: { sum: 0, par: true, min: 40, max: 140, start: 60 },
    vert: { sum: 0, min: 30, max: 150, start: 50 },
    comp: { sum: 90, min: 25, max: 65, start: 35 },
    supp: { sum: 180, min: 20, max: 160, start: 55 },
  };
  const KEYS = Object.keys(RELS);
  const angles = (rel, th, tilt = 0) => {
    const r = RELS[rel];
    if (rel === "same") return { a: 180 - th + tilt, b: th };
    return r.sum ? { a: th, b: r.sum - th } : { a: r.par ? th - tilt : th, b: th };
  };
  const turnFor = (rel, a) => rel === "same" ? 180 - a : a;      // the th that gives this a
  const other = (rel, a) => RELS[rel].sum ? RELS[rel].sum - a : a;

  const rnd = (lo, hi) => lo + Math.floor(Math.random() * (hi - lo + 1));
  const shuffle = (list) => { const l = [...list]; for (let i = l.length - 1; i > 0; i -= 1) { const j = rnd(0, i); [l[i], l[j]] = [l[j], l[i]]; } return l; };
  // 45° and 90° are left out: there, two different rules give the same answer.
  const pick = (rel) => { let a; do a = rnd(RELS[rel].min, RELS[rel].max); while (Math.abs(a - 90) < 6 || Math.abs(a - 45) < 3); return a; };

  function nameQuestion(rel) {
    // Same-side interior angles are supplementary too, so that can't be offered as a wrong answer.
    const wrong = shuffle(KEYS.filter((k) => k !== rel && !(rel === "same" && k === "supp"))).slice(0, 3);
    return { type: "name", rel, a: pick(rel), mirror: Math.random() < .5, right: rel, options: shuffle([rel, ...wrong]) };
  }
  // Each wrong number comes from a real mistake: the wrong rule, or a slip of 10 in the subtraction.
  const mistake = (rel, a, v) => v === other(rel, a) ? null : v === a ? "eq" : v === 180 - a ? "s180" : v === 90 - a ? "s90" : "slip";
  function findQuestion(rel) {
    const a = pick(rel), right = other(rel, a), slip = right + (right > 90 ? -10 : 10);
    const wrong = [a, 180 - a, slip, 90 - a, right + (right > 90 ? 10 : 20), right + (right > 90 ? -20 : 30)].filter((v, i, l) => v > 0 && v < 180 && v !== right && l.indexOf(v) === i).slice(0, 3);
    return { type: "find", rel, a, mirror: Math.random() < .5, right, options: [right, ...wrong].sort((x, y) => x - y) };
  }
  // Ten questions. The first name and the last find together cover all six relationships.
  function round() {
    const names = shuffle(KEYS), finds = shuffle(KEYS), skip = names[5];
    const five = [skip, ...finds.filter((k) => k !== skip)].slice(0, 5);
    return shuffle(five).flatMap((k, i) => [nameQuestion(names[i]), findQuestion(k)]);
  }

  (typeof window === "undefined" ? globalThis : window).AngleMath = { TILT, RELS, KEYS, angles, turnFor, other, round, nameQuestion, findQuestion, mistake };
})();
