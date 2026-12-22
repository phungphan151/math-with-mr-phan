/*
  The clothes of the three characters, one set for each holiday (the ids are the ones in data/holidays.js).
  Drawn with the same tools as the cartoons (G and Ch come from the video project, see make-characters.mjs).

  A character stands on (0, 0). For people: shoulders y = -322, waist y = -150, middle of the head (0, -404).
  For Math Monster: top y = -300, eyes y = -205, mouth y = -150, ground y = 0.
  Each costume can have:
    style:  colors and clothes of the figure itself       cuff:   color of the ends of the sleeves
    behind: things behind the body                        torso:  things on the body, under the arms
    head:   things on the head (0, 0 is its middle)       hat:    for Mr. Calculator, colors of his hat
*/
(() => {
  const { G, Ch } = globalThis;
  const INK = "#2A2320", GOLD = "#F2B632", RED = "#D3172A", WHITE = "#FFFFFF";
  let n = 2000;
  const seed = () => (n += 7);
  const rect = (c, x, y, w, h, r, fill, lw = 4) => G.rrect(c, x, y, w, h, r, { fill, lw, seed: seed() });
  const oval = (c, x, y, rx, ry, fill, lw = 4) => G.ellipse(c, x, y, rx, ry, { fill, lw, seed: seed() });
  const poly = (c, pts, fill, lw = 4, step = 14) => G.poly(c, pts, { fill, lw, seed: seed(), step });
  const line = (c, pts, color = INK, lw = 4) => G.line(c, pts, { color, lw, seed: seed() });
  const text = (c, s, x, y, size, color, stroke) => G.text(c, s, x, y, { size, align: "center", fam: "Bungee", weight: 400, color, stroke, strokeW: 6, boil: 0 });
  const at = (c, x, y, turn, size, draw) => { c.save(); c.translate(x, y); c.rotate(turn); c.scale(size, size); draw(); c.restore(); };
  const both = (draw) => [-1, 1].forEach(draw);

  /* ---------- Small things ---------- */
  function shapeOf(c, d, fill, x, y, size, turn = 0, lw = 3.5) {
    at(c, x, y, turn, size, () => { const p = new Path2D(d); c.fillStyle = fill; c.fill(p); if (lw) { c.lineWidth = lw / size; c.lineJoin = "round"; c.strokeStyle = INK; c.stroke(p); } });
  }
  const STAR = "M0-14 4-5 14-4 6.500 2.500 9 12 0 7-9 12-6.500 2.500-14-4-4-5Z", HEART = "M0 16C-24 0-17-17-7-15-2-15 0-10 0-7 0-10 2-15 7-15 17-17 24 0 0 16Z";
  const LEAF = "M0-18 5-9 13-12 11-2 18 1 10 7 11 14 2 10 0 18-2 10-11 14-10 7-18 1-11-2-13-12-5-9Z";
  const star = (c, x, y, s, fill = GOLD, turn = 0, lw) => shapeOf(c, STAR, fill, x, y, s, turn, lw);
  const heart = (c, x, y, s, fill = "#F2405F", turn = 0, lw) => shapeOf(c, HEART, fill, x, y, s, turn, lw);
  const leaf = (c, x, y, s, fill = "#D9541E", turn = 0, lw) => shapeOf(c, LEAF, fill, x, y, s, turn, lw);
  function flower(c, x, y, r, fill, middle = "#FFC93C", petals = 5) {
    for (let i = 0; i < petals; i++) { const a = i / petals * Math.PI * 2 - 1.57; oval(c, x + Math.cos(a) * r * .62, y + Math.sin(a) * r * .62, r * .48, r * .48, fill, 2.5); }
    oval(c, x, y, r * .34, r * .34, middle, 2);
  }
  function bow(c, x, y, s, fill) {
    both((d) => poly(c, [[x, y], [x + d * 36 * s, y - 20 * s], [x + d * 36 * s, y + 20 * s]], fill));
    oval(c, x, y, 9 * s, 10 * s, fill);
  }
  const partyHat = (c, x, y, s, fill, stripe) => at(c, x, y, 0, s, () => {
    poly(c, [[-38, 0], [0, -92], [38, 0]], fill);
    line(c, [[-25, -30], [14, -58]], stripe, 8); line(c, [[-8, -4], [27, -28]], stripe, 8);
    star(c, 0, -94, 1.5);
  });

  // Draws only inside the body. w is how wide the person is (Mr. Calculator is 1.3).
  function inBody(c, w, draw, low = -140) {
    c.save(); c.beginPath();
    c.moveTo(-77 * w, -321); c.lineTo(77 * w, -321); c.lineTo(73 * w, low); c.lineTo(-73 * w, low); c.closePath(); c.clip();
    draw(); c.restore();
  }
  const stripes = (c, w, color, gap = 34, wide = 14) => inBody(c, w, () => { c.fillStyle = color; for (let y = -306; y < -130; y += gap) c.fillRect(-120, y, 240, wide); });
  function apron(c, w, fill, edge) {
    both((d) => line(c, [[d * 30, -318], [d * 40 * w, -268]], INK, 13)); both((d) => line(c, [[d * 30, -318], [d * 40 * w, -268]], edge, 6));
    poly(c, [[-42 * w, -270], [42 * w, -270], [48 * w, -214], [70 * w, -196], [74 * w, -92], [-74 * w, -92], [-70 * w, -196], [-48 * w, -214]], fill, 4.5, 20);
    line(c, [[-69 * w, -104], [69 * w, -104]], edge, 6);
  }
  function openVest(c, w, fill, buttons) { // a vest that shows the shirt in the middle
    both((d) => poly(c, [[d * 30, -322], [d * 77 * w, -321], [d * 74 * w, -140], [d * 10, -140], [d * 8, -236]], fill, 4, 20));
    for (let i = 0; i < 3; i++) oval(c, 16, -222 + i * 30, 4, 4, buttons, 1.5);
  }
  const tie = (c, fill, marks) => {
    poly(c, [[-11, -318], [11, -318], [8, -300], [-8, -300]], fill, 3.5);
    poly(c, [[-8, -300], [8, -300], [19, -196], [0, -172], [-19, -196]], fill, 3.5);
    [[-272, 10], [-242, 13], [-212, 15]].forEach(([y, r]) => line(c, [[-r, y + 8], [r, y - 8]], marks, 6));
  };
  // Mr. Calculator's brown hat, the same in every episode; a holiday changes only its band and adds small things.
  function cowboyHat(c, { brim = "#8E5A30", top = "#A86C3C", band = "#4A2E1A" } = {}) {
    G.ellipse(c, 0, -62, 118, 24, { fill: brim, lw: 4.5, seed: 640 });
    G.shape(c, G.polyPts([[-66, -64], [-58, -128], [-24, -142], [0, -128], [24, -142], [58, -128], [66, -64]], 14), { fill: top, lw: 4.5, seed: 641 });
    G.rrect(c, -66, -84, 132, 18, 4, { fill: band, lw: 3, seed: 642 });
  }

  /* ---------- Math Monster's body ---------- */
  const BODY = [[0, -298], [80, -268], [125, -170], [134, -60], [95, -20], [-95, -20], [-134, -60], [-125, -170], [-80, -268]];
  function inMonster(c, draw) {
    c.save(); c.beginPath(); G.path(c, G.polyPts(BODY, 22)); c.clip(); draw(); c.restore();
  }
  // A line from one side of the body to the other; deep is how far it hangs in the middle.
  const across = (y, deep, w = 128) => Array.from({ length: 13 }, (_, i) => { const u = i / 6 - 1; return [u * w, y + deep * (1 - u * u)]; });

  /* ---------- The costumes ---------- */
  globalThis.COSTUMES = {
    "christmas": {
      "mr-phan": {
        style: { outfit: "tee", sleeves: "long", shirt: RED, pants: RED, shoes: "#2B2B33" }, cuff: WHITE,
        torso(c) {
          rect(c, -13, -306, 26, 160, 8, WHITE); rect(c, -79, -152, 158, 28, 13, WHITE); rect(c, -78, -196, 156, 26, 4, "#2B2B33");
          rect(c, -21, -201, 42, 36, 6, GOLD); rect(c, -10, -192, 20, 18, 3, "#2B2B33", 3); rect(c, -46, -334, 92, 26, 13, WHITE);
        },
        head(c) {
          G.shape(c, G.polyPts([[-72, -50], [-58, -104], [-18, -142], [34, -146], [84, -112], [104, -62], [84, -66], [66, -90], [72, -50]], 12), { fill: RED, lw: 4.5, seed: 650 });
          rect(c, -84, -68, 168, 32, 16, WHITE, 4.5); oval(c, 98, -48, 20, 20, WHITE);
        }
      },
      "mr-calculator": {
        style: { outfit: "tee", sleeves: "long", shirt: "#1E8A55" }, cuff: RED,
        torso(c, w) {
          inBody(c, w, () => {
            c.fillStyle = WHITE; c.fillRect(-120, -298, 240, 8); c.fillRect(-120, -176, 240, 8);
            for (let x = -91; x < 100; x += 26) { poly(c, [[x - 11, -272], [x, -288], [x + 11, -272]], RED, 0, 30); poly(c, [[x - 11, -182], [x, -198], [x + 11, -182]], RED, 0, 30); }
          });
          both((d) => { line(c, [[d * 14, -250], [d * 26, -270], [d * 42, -274]], "#5C3A1E", 6); line(c, [[d * 24, -266], [d * 24, -280]], "#5C3A1E", 6); }); // the reindeer on his sweater
          oval(c, 0, -232, 24, 27, "#B9794A", 3.5); both((d) => oval(c, d * 9, -240, 3, 4, INK, 0)); oval(c, 0, -222, 9, 8, "#FF3B3B", 2.5);
          rect(c, -46, -336, 92, 24, 12, RED);
        },
        beforeHat(c) {
          both((d) => [[INK, 22, 20, 18], ["#C98F55", 13, 11, 10]].forEach(([color, a, b, e]) => at(c, d * 60, -92, d * .22, .82, () => {
            line(c, [[0, 0], [d * 24, -34], [d * 34, -70]], color, a); line(c, [[d * 22, -30], [d * 58, -48]], color, b); line(c, [[d * 30, -56], [d * 8, -76]], color, e);
          })));
        },
        hat: { band: RED }
      },
      "math-monster": {
        torso(c) {
          inMonster(c, () => { // lights around him, like a Christmas tree
            [[-92, 34], [-40, 26]].forEach(([y, deep]) => line(c, across(y - 20, deep, 138), "#1E6B43", 6));
          });
          const bulbs = ["#FFD84D", "#FF5A5A", "#4DB8FF", "#5FE08A"];
          [[-92, 34], [-40, 26]].forEach(([y, deep], k) => across(y - 20, deep, 126).forEach(([x, by], i) => { if (i % 2 === k % 2) oval(c, x, by + 9, 8, 11, bulbs[(i + k) % 4], 3); }));
        },
        front(c) {
          at(c, 0, -292, 0, 1, () => { poly(c, [[-40, 4], [-26, -46], [4, -80], [34, -44], [40, 4]], "#1E8A55"); rect(c, -48, -10, 96, 24, 12, WHITE); star(c, 4, -84, 1.7); });
        }
      }
    },
    "new-year": {
      "mr-phan": {
        style: { outfit: "suit", robe: "#2B2D42", pants: "#2B2D42", shoes: "#1E1E1E", trim: WHITE, collar: "#FFFFFE" },
        torso(c) { bow(c, 0, -308, .95, "#5B47E0"); star(c, 50, -262, .8); },
        head(c) { partyHat(c, 4, -78, .74, "#5B47E0", GOLD); }
      },
      "mr-calculator": {
        style: { outfit: "suit", robe: "#7A2E8C", pants: "#3C2350", shoes: "#1E1E1E", trim: WHITE, collar: "#FFFFFE" },
        torso(c) { bow(c, 0, -308, 1, GOLD); },
        hat: { band: GOLD }
      },
      "math-monster": {
        torso(c) {
          inMonster(c, () => { line(c, [[-140, -190], [20, -70], [130, -10]], INK, 45); line(c, [[-140, -190], [20, -70], [130, -10]], "#F27BB0", 36); });
          star(c, -92, -152, .9); star(c, 0, -84, .9); star(c, 74, -42, .9);
        },
        front(c) { partyHat(c, 0, -284, .85, "#3BBFD0", "#FFD84D"); }
      }
    },
    "lunar-new-year": { // áo dài. No headwear for Mr. Phan: he asked for that.
      "mr-phan": {
        style: { outfit: "kameez", shirt: "#D9272E", pants: "#FBF6EA", trim: GOLD, shoes: "#2B2B33" }, cuff: GOLD,
        torso: (c, w) => aoDai(c, w, "#D9272E")
      },
      "mr-calculator": {
        style: { outfit: "kameez", shirt: "#2456B8", pants: "#FBF6EA", trim: GOLD, shoes: "#2B2B33" }, cuff: GOLD,
        torso: (c, w) => aoDai(c, w, "#2456B8"),
        hat: { band: "#D9272E" }
      },
      "math-monster": { // a lion dance collar
        torso(c) {
          both((d) => { for (let i = 0; i < 5; i++) oval(c, d * (128 - i * 7), -62 + i * 11, 15, 13, i % 2 ? GOLD : WHITE, 3); });
          const edge = across(-88, 46, 132);
          line(c, edge, INK, 46); line(c, edge, "#D9272E", 38); line(c, edge.map(([x, y]) => [x, y - 14]), GOLD, 8);
          across(-68, 46, 128).forEach(([x, y], i) => oval(c, x, y + 4, 11, 11, i % 2 ? GOLD : WHITE, 3));
        },
        front(c) { flower(c, 0, -300, 24, "#FFD93B", "#F28C1D"); both((d) => oval(c, d * 120, -196, 14, 14, "#D9272E", 3.5)); }
      }
    },
    "valentines-day": {
      "mr-phan": {
        style: { shirt: "#FFC2D1", collar: WHITE, pants: "#5A2A4A" },
        torso(c, w) { inBody(c, w, () => [[-48, -280], [-52, -218], [-44, -164], [48, -284], [50, -224], [44, -168], [-20, -248], [22, -196]].forEach(([x, y], i) => heart(c, x, y, .62, "#E0315F", i % 2 ? .25 : -.2, 0))); bow(c, 0, -306, 1, "#E0315F"); }
      },
      "mr-calculator": {
        style: { shirt: "#8E1F3F", collar: WHITE },
        torso(c) { heart(c, 52, -254, 1.5, "#FF6F91", .1); bow(c, 0, -306, 1, "#FF9DB5"); },
        hat: { band: "#E0315F", add(c) { heart(c, 40, -78, 1.1, "#FF6F91", .15); } }
      },
      "math-monster": { // Cupid
        behind(c) { both((d) => { oval(c, d * 150, -218, 40, 25, WHITE); oval(c, d * 158, -186, 34, 21, WHITE); oval(c, d * 146, -158, 28, 17, WHITE); }); },
        front(c) { heart(c, 0, -314, 2.1, "#F2405F"); heart(c, 0, -76, 2.6, "#FF6F91"); }
      }
    },
    "easter": { // no bunny ears: Mr. Phan asked for that
      "mr-phan": {
        style: { shirt: "#FAFAFA", pants: "#7F8FC9", shoes: "#A9764A" },
        torso(c) { openVest(c, 1, "#8FD6BE", GOLD); both((d) => [[-280, "#FFE07A"], [-236, "#F79AC0"], [-192, "#7CC7F2"]].forEach(([y, f]) => oval(c, d * 46, y, 10, 13, f, 2.5))); bow(c, 0, -306, .95, "#B79CF0"); }
      },
      "mr-calculator": {
        style: { shirt: "#F9D86B", collar: WHITE, pants: "#6C7BB0" },
        torso(c, w) {
          inBody(c, w, () => {
            c.fillStyle = "#F79AC0"; c.fillRect(-120, -262, 240, 16); c.fillStyle = "#7CC7F2"; c.fillRect(-120, -182, 240, 16);
            line(c, Array.from({ length: 21 }, (_, i) => [-110 + i * 11, i % 2 ? -228 : -208]), WHITE, 7);
          });
        },
        hat: { band: "#8FD694", add(c) { flower(c, -38, -76, 19, "#F79AC0"); flower(c, -8, -74, 15, WHITE); flower(c, 18, -77, 17, "#B79CF0"); } }
      },
      "math-monster": { // just hatched
        torso(c) {
          const top = Array.from({ length: 13 }, (_, i) => [-138 + i * 23, i % 2 ? -92 : -62]);
          poly(c, [...top, [132, -34], [98, -14], [-98, -14], [-132, -34]], "#FFF6DF", 5, 40);
          [[-96, -44, "#F79AC0"], [-50, -34, "#7CC7F2"], [0, -46, "#8FD694"], [50, -34, "#F9D86B"], [96, -44, "#B79CF0"]].forEach(([x, y, f]) => oval(c, x, y, 11, 11, f, 3));
        },
        front(c) { poly(c, [[-40, -284], [-30, -312], [0, -328], [30, -312], [40, -284], [26, -296], [13, -282], [0, -296], [-13, -282], [-26, -296]], "#FFF6DF", 4); oval(c, 6, -312, 6, 6, "#F79AC0", 2.5); }
      }
    },
    "mothers-day": { // no flower crown: Mr. Phan asked for that
      "mr-phan": {
        style: {},
        torso(c) { apron(c, 1, "#FFB3C7", "#E0457B"); heart(c, 0, -236, 1.5, "#E0457B"); flowersInPocket(c, 1); }
      },
      "mr-calculator": {
        style: { shirt: "#C9A7E8", collar: WHITE },
        torso(c) { line(c, [[56, -250], [60, -218]], "#3C8A4A", 6); flower(c, 55, -262, 25, "#FF6F91"); text(c, "MOM", 0, -186, 42, "#7A3FA8", WHITE); },
        hat: { band: "#E0457B", add(c) { flower(c, 40, -78, 20, WHITE); } }
      },
      "math-monster": {
        torso(c) { const f = ["#F2547D", "#FFB25C", WHITE, "#FF9DC4"]; across(-86, 44, 122).forEach(([x, y], i) => flower(c, x, y, 21, f[i % 4])); },
        front(c) { heart(c, 0, -314, 1.9, "#F2405F"); }
      }
    },
    "fathers-day": {
      "mr-phan": {
        style: { shirt: "#BFDDF7", collar: WHITE, pants: "#33365C" },
        torso(c) { openVest(c, 1, "#4A5A8A", GOLD); tie(c, "#D3472A", "#FFD84D"); }
      },
      "mr-calculator": { // the cook at the barbecue
        style: { shirt: "#B8432E" },
        torso(c, w) { apron(c, w, "#33365C", GOLD); text(c, "DAD", 0, -222, 38, WHITE, INK); text(c, "JOKES", 0, -150, 38, "#FFD84D", INK); },
        hat: { band: GOLD }
      },
      "math-monster": {
        front(c) {
          both((d) => poly(c, [[0, -160], [d * 24, -174], [d * 50, -168], [d * 66, -184], [d * 58, -154], [d * 28, -148]], "#3A2418", 3.5, 8));
          poly(c, [[-14, -108], [14, -108], [10, -90], [-10, -90]], "#3B82F6"); poly(c, [[-10, -90], [10, -90], [22, -36], [0, -18], [-22, -36]], "#3B82F6");
          [[-74, 12], [-52, 16]].forEach(([y, r]) => line(c, [[-r, y + 6], [r, y - 6]], WHITE, 6));
          at(c, 0, -296, 0, .58, () => cowboyHat(c, { brim: "#5A6BA8", top: "#7A8BC9", band: "#D3472A" }));
        }
      }
    },
    "july-4th": {
      "mr-phan": { // Uncle Sam
        style: { outfit: "suit", robe: "#2B4BA8", pants: "#F4F4F8", trim: RED, collar: "#FFFFFE", shoes: "#2B2B33" },
        torso(c) { bow(c, 0, -306, 1, RED); both((d) => { star(c, d * 56, -250, .85, WHITE); star(c, d * 54, -196, .85, WHITE); }); },
        head(c) {
          poly(c, [[-60, -54], [-66, -140], [66, -140], [60, -54]], WHITE, 4.5, 30);
          [-42, 0, 42].forEach((x) => poly(c, [[x - 10, -84], [x - 11, -137], [x + 11, -137], [x + 10, -84]], RED, 0, 30));
          poly(c, [[-61, -56], [-63, -90], [63, -90], [61, -56]], "#2B4BA8", 4, 30); [-38, 0, 38].forEach((x) => star(c, x, -73, .8, WHITE, 0, 0));
          oval(c, 0, -52, 96, 13, "#2B4BA8", 4.5);
        }
      },
      "mr-calculator": {
        style: { shirt: WHITE, collar: "#2B4BA8", pants: "#2B4BA8" }, sleeve: "#D3263B",
        torso(c, w) { stripes(c, w, "#D3263B"); star(c, 48, -258, 2.4, "#2B4BA8"); },
        hat: { band: "#2B4BA8", add(c) { [-40, 0, 40].forEach((x) => star(c, x, -75, .7, WHITE, 0, 0)); } }
      },
      "math-monster": {
        torso(c) {
          [[-88, -70], [0, -52], [88, -70]].forEach(([x, y]) => {
            [[48, "#D3263B"], [34, WHITE], [20, "#2B4BA8"]].forEach(([r, f]) => { const p = Array.from({ length: 13 }, (_, i) => [x + Math.cos(i / 12 * Math.PI) * r, y - 12 + Math.sin(i / 12 * Math.PI) * r * .9]); poly(c, p, f, 3, 30); });
          });
        },
        front(c) { [[-20, -14, "#D3263B"], [22, 14, "#2B4BA8"]].forEach(([x, k, f]) => line(c, [[x * .5, -294], [x, -330]], INK, 5)); star(c, -22, -340, 1.7, "#D3263B", -.2); star(c, 24, -340, 1.7, WHITE, .2); }
      }
    },
    "halloween": {
      "mr-phan": { // a wizard
        style: { outfit: "thobe", robe: "#6A45C4", trim: GOLD, shoes: "#2B2B33" }, cuff: GOLD,
        torso(c) {
          rect(c, -30, -340, 60, 50, 12, "#6A45C4", 0); rect(c, -46, -334, 92, 24, 12, "#F2843A"); rect(c, -80, -184, 160, 20, 6, "#F2843A"); rect(c, -15, -188, 30, 28, 5, GOLD);
          [[-46, -262, 1.1], [40, -282, .8], [48, -226, 1], [-34, -214, .7], [-54, -110, 1.1], [18, -120, .9], [58, -76, 1.1], [-22, -58, .8]].forEach(([x, y, s], i) => star(c, x, y, s, GOLD, i, 0));
        },
        head(c) {
          poly(c, [[-62, -56], [-30, -116], [26, -160], [52, -142], [34, -122], [62, -56]], "#6A45C4", 4.5); star(c, -6, -98, 1.1); star(c, 24, -124, .7, GOLD, .4, 0);
          oval(c, 0, -56, 106, 18, "#6A45C4", 4.5); rect(c, -61, -78, 122, 17, 5, "#F2843A", 3.5);
        }
      },
      "mr-calculator": { // a vampire
        style: { shirt: "#F4F4F8", collar: WHITE, pants: "#24222E" }, sleeve: "#24222E",
        behind(c) {
          poly(c, [[-84, -330], [84, -330], [168, -40], [120, -54], [80, -34], [40, -52], [0, -34], [-40, -52], [-80, -34], [-120, -54], [-168, -40]], "#24222E", 5, 26);
          both((d) => poly(c, [[d * 26, -318], [d * 112, -392], [d * 92, -300]], "#C81E3A", 5));
        },
        torso(c) { openVest(c, 1.3, "#8E1430", GOLD); line(c, [[-34, -320], [0, -268], [34, -320]], "#C81E3A", 8); star(c, 0, -262, 1.4); },
        face(c) { both((d) => poly(c, [[d * 9 - 5, 30], [d * 9 + 5, 30], [d * 9, 44]], WHITE, 2, 6)); },
        hat: { brim: "#24222E", top: "#35323F", band: "#C81E3A" }
      },
      "math-monster": { // a mummy
        torso(c) {
          inMonster(c, () => {
            [[-150, -262, 150, -246], [-150, -92, 150, -58], [-150, -48, 150, -72], [-150, -22, 150, -34], [-150, -120, -84, -104], [84, -112, 150, -128]].forEach(([a, b, d, e]) => {
              line(c, [[a, b], [d, e]], INK, 27); line(c, [[a, b], [d, e]], "#F3EDDC", 20);
            });
          });
        },
        front(c) { poly(c, [[64, -56], [82, -50], [92, -6], [74, -8]], "#F3EDDC", 3.5); }
      }
    },
    "thanksgiving": {
      "mr-phan": { // the cook
        style: { shirt: "#C8602E", collar: "#F2D9B0", pants: "#4A3A2E" },
        torso(c, w) { plaid(c, w, "#7A2E1A", "#F2B84B"); apron(c, 1, "#FFF3DC", "#D9541E"); pumpkin(c, 0, -226, .95); leaf(c, -42, -148, .95, "#D9541E", -.3); leaf(c, 0, -136, .95, "#E8A317", .2); leaf(c, 42, -148, .95, "#B5371F", .5); },
        head(c) {
          [[-36, -98, 34], [36, -98, 34], [0, -114, 40]].forEach(([x, y, r]) => oval(c, x, y, r, r * .85, WHITE, 4.5)); poly(c, [[-56, -100], [56, -100], [58, -50], [-58, -50]], WHITE, 4.5, 30);
          c.fillStyle = WHITE; c.fillRect(-46, -112, 92, 22);
        }
      },
      "mr-calculator": {
        style: { shirt: "#D98A2B", collar: "#7A2E1A", pants: "#4A3A2E" },
        torso(c, w) { plaid(c, w, "#8E3B1A", "#FFE0A0"); },
        hat: { band: "#C8401F", add(c) { leaf(c, 42, -82, 1.25, "#F2A33A", .3); leaf(c, 20, -76, .8, "#D9541E", -.3); } }
      },
      "math-monster": { // a turkey
        behind(c) {
          const colors = ["#B5371F", "#E8A317", "#D9541E", "#8A5A2B", "#D9541E", "#E8A317", "#B5371F"];
          colors.forEach((f, i) => { const a = -Math.PI * (.12 + .76 * i / 6); at(c, 0, -140, a + Math.PI / 2, .84, () => { oval(c, 0, -158, 34, 72, f, 5); oval(c, 0, -196, 17, 26, "#FFE0A0", 3); }); });
        },
        front(c) { poly(c, [[-13, -186], [13, -186], [0, -160]], "#F28C1B", 3.5, 8); oval(c, 13, -164, 7, 14, "#D3172A", 3); both((d) => leaf(c, d * 100, -62, 1.2, d < 0 ? "#D9541E" : "#E8A317", d * .3)); }
      }
    }
  };

  function aoDai(c, w, color) {
    c.fillStyle = color; c.fillRect(-5, -306, 66 * w, 116); // no shirt pocket and no shirt buttons
    poly(c, [[-26, -304], [-26, -338], [26, -338], [26, -304]], color, 4); line(c, [[-24, -336], [24, -336]], GOLD, 5); // the standing collar
    line(c, [[0, -316], [34, -290], [62 * w, -276]], GOLD, 5);
    [[4, -308], [30, -288], [56 * w, -274]].forEach(([x, y]) => oval(c, x, y, 5, 5, GOLD, 2));
    [[-38 * w, -238], [36 * w, -214], [-34 * w, -160], [40 * w, -132], [-46 * w, -84], [20, -76]].forEach(([x, y]) => {
      oval(c, x, y, 17, 17, null, 0); G.line(c, G.ellPts(x, y, 16, 16).concat([[x + 16, y]]), { color: GOLD, lw: 4, seed: seed() }); star(c, x, y, .62, GOLD, 0, 0);
    });
    line(c, [[-88 * w, -52], [88 * w, -52]], GOLD, 7);
  }
  function plaid(c, w, a, b) {
    inBody(c, w, () => { c.globalAlpha = .55; c.fillStyle = a; for (let x = -104; x < 110; x += 42) c.fillRect(x, -330, 13, 200); for (let y = -312; y < -130; y += 42) c.fillRect(-120, y, 240, 13); c.globalAlpha = .7; c.fillStyle = b; for (let x = -80; x < 110; x += 42) c.fillRect(x, -330, 4, 200); for (let y = -288; y < -130; y += 42) c.fillRect(-120, y, 240, 4); });
  }
  function pumpkin(c, x, y, s) { at(c, x, y, 0, s, () => { rect(c, -4, -32, 9, 16, 3, "#3C8A4A", 3); both((d) => oval(c, d * 16, 0, 16, 20, "#F28C1B", 3)); oval(c, 0, 0, 13, 22, "#F9A13A", 3); }); }
  function flowersInPocket(c) {
    [[-16, "#F2547D"], [2, WHITE], [20, "#FFB25C"]].forEach(([x, f], i) => { line(c, [[x, -140], [x * 1.2, -168 - (i % 2) * 8]], "#3C8A4A", 5); flower(c, x * 1.25, -174 - (i % 2) * 10, 15, f); });
    rect(c, -34, -156, 68, 48, 10, "#FF8FAE");
  }

  /* ---------- Drawing a dressed character ---------- */
  const LOOK = globalThis.CAST;
  const NAMES = { "mr-phan": LOOK.phan, "mr-calculator": LOOK.calc };
  const SEEDS = { "mr-phan": 300, "mr-calculator": 600 };
  const limb = G.limb, ellipse = G.ellipse, rrect = G.rrect;

  function person(c, name, o, costume) {
    const calc = name === "mr-calculator", s = SEEDS[name], w = calc ? 1.3 : 1;
    const style = { ...NAMES[name], ...costume.style };
    let dressed = false, arm;
    c.save(); c.translate(o.x, o.y); c.scale(o.s || 1, o.s || 1);
    if (costume.behind) { c.save(); costume.behind(c); c.restore(); }
    // The clothes go on just before the first arm, so the arms stay in front.
    G.limb = (ctx, pts, how) => {
      const isArm = pts.length === 3 && (how.seed === s + 12 || how.seed === s + 14);
      const isSleeve = how.seed === s + 14 && pts.length === 3 && how.lw >= 34 || how.seed === s + 16;
      if (isArm && !dressed) { dressed = true; if (costume.torso) costume.torso(c, w); }
      if (isArm && how.lw < 34) arm = pts;
      if (isSleeve && costume.sleeve) how = { ...how, color: costume.sleeve };
      return limb(ctx, pts, how);
    };
    G.ellipse = (ctx, x, y, rx, ry, how) => {
      if (arm && costume.cuff && (how.seed === s + 16 || how.seed === s + 18) && rx === 20) {
        const [, e, h] = arm, on = (k) => [h[0] + (e[0] - h[0]) * k, h[1] + (e[1] - h[1]) * k];
        limb(ctx, [on(.32), on(.2)], { color: costume.cuff, lw: 37, seed: s + 40 });
      }
      return ellipse(ctx, x, y, rx, ry, how);
    };
    Ch.person(c, { pose: "stand", seed: s, blink: 0, ...o, x: 0, y: 0, s: 1, style });
    G.limb = limb; G.ellipse = ellipse; G.rrect = rrect;
    if (!calc && !costume.torso && !o.gesture && !o.handR) G.rrect(c, 22, -292, 9, 40, 3, { fill: "#F28C1B", lw: 2.5, seed: 310 }); // his orange pen
    c.translate(0, -404);
    if (costume.face && o.mouth === "smile") costume.face(c);
    if (calc) {
      if (costume.beforeHat) costume.beforeHat(c);
      cowboyHat(c, costume.hat); if (costume.hat && costume.hat.add) costume.hat.add(c);
    } else if (costume.head) costume.head(c);
    c.restore();
  }

  function monster(c, o, costume) {
    let dressed = false;
    const place = (draw) => { c.save(); c.translate(o.x, o.y); c.scale(o.s || 1, o.s || 1); draw(c); c.restore(); };
    if (costume.behind) place(costume.behind);
    G.limb = (ctx, pts, how) => { // here the drawing is already moved to his feet
      if (!dressed) { dressed = true; if (costume.torso) costume.torso(c); }
      return limb(ctx, pts, how);
    };
    Ch.monster(c, o);
    G.limb = limb;
    if (costume.front) place(costume.front);
  }

  globalThis.drawToon = (c, name, o, holiday) => {
    n = 2000; // the same lines in every pose, so nothing shakes
    const costume = (holiday && globalThis.COSTUMES[holiday][name]) || {};
    if (name === "math-monster") monster(c, o, costume); else person(c, name, o, costume);
  };
})();
