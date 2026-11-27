/* =====================================================================
   ПИКСЕЛЬ ӘЛЕМ — фон, жел, шөп, бұлт, құстар, кейіпкер.
   Бәрі кодпен салынады, сурет файлы керек емес.
   Баптаулар: js/data.js -> world
   ===================================================================== */
(function () {
  "use strict";

  const CFG = Object.assign(
    { wind: 1, birds: true, butterflies: true, leaves: true, hero: true, heroSays: ["Hi!"], heroColors: {} },
    (window.SITE && window.SITE.world) || {}
  );

  /* ---------- Көмекші функциялар ---------- */
  function rng(seed) {
    let a = seed >>> 0;
    return function () {
      a = (a + 0x6D2B79F5) >>> 0;
      let t = a;
      t = Math.imul(t ^ (t >>> 15), t | 1);
      t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }
  const make = (w, h) => {
    const c = document.createElement("canvas");
    c.width = Math.max(1, Math.ceil(w));
    c.height = Math.max(1, Math.ceil(h));
    return c;
  };
  const rect = (g, x, y, w, h, col) => {
    g.fillStyle = col;
    g.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h));
  };
  // пиксельді дөңгелек (антиалиассыз)
  function disc(g, cx, cy, r, col) {
    g.fillStyle = col;
    cx = Math.round(cx); cy = Math.round(cy); r = Math.round(r);
    for (let y = -r; y <= r; y++) {
      const half = Math.floor(Math.sqrt(r * r - y * y + r * 0.8));
      g.fillRect(cx - half, cy + y, half * 2 + 1, 1);
    }
  }
  const mix = (a, b, t) => {
    const p = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
    const x = p(a), y = p(b);
    return "#" + x.map((v, i) => Math.round(v + (y[i] - v) * t).toString(16).padStart(2, "0")).join("");
  };

  /* ---------- Аспан ---------- */
  function drawSky(g, w, h) {
    const stops = [[0, "#3b8ff3"], [0.35, "#62abf8"], [0.65, "#a5d6fb"], [1, "#d3eefc"]];
    const bands = 28;
    for (let i = 0; i < bands; i++) {
      const t = i / (bands - 1);
      let k = 0;
      while (k < stops.length - 2 && t > stops[k + 1][0]) k++;
      const col = mix(stops[k][1], stops[k + 1][1], (t - stops[k][0]) / (stops[k + 1][0] - stops[k][0]));
      const y = Math.floor((i * h) / bands), y2 = Math.floor(((i + 1) * h) / bands);
      rect(g, 0, y, w, y2 - y, col);
      // жолақтардың арасын жұмсарту (dithering)
      g.fillStyle = col;
      for (let x = i % 2; x < w; x += 2) g.fillRect(x, y - 1, 1, 1);
    }
  }

  /* ---------- Бұлт ---------- */
  function cloudSprite(width, seed) {
    const r = rng(seed);
    const w = Math.round(width), h = Math.round(width * 0.5);
    const c = make(w, h), g = c.getContext("2d");
    const base = h - 3;
    const puffs = [];
    const n = 7;
    for (let i = 0; i < n; i++) {
      const t = i / (n - 1);
      const rad = Math.max(2, w * (0.07 + Math.sin(t * Math.PI) * 0.12 + r() * 0.03));
      puffs.push([rad + t * (w - rad * 2 - 1), base - rad * 0.72, rad]);
    }
    puffs.forEach((p) => disc(g, p[0], p[1], p[2], "#c4e0fb"));
    puffs.forEach((p) => disc(g, p[0], p[1] - 2, p[2] - 1, "#e2f1fe"));
    puffs.forEach((p) => disc(g, p[0] - 1, p[1] - 4, p[2] * 0.66, "#ffffff"));
    g.clearRect(0, base, w, h - base);
    rect(g, w * 0.12, base - 1, w * 0.76, 1, "#b4d6f9");
    return c;
  }

  /* ---------- Алыстағы таулар / ормандар ---------- */
  function hillLayer(g, w, h, o) {
    const r = rng(o.seed);
    for (let x = -o.size; x < w + o.size; x += o.size * (0.75 + r() * 0.6)) {
      const peakY = o.top + r() * o.vary;
      const half = o.size * (0.8 + r() * 0.5);
      for (let i = -half; i <= half; i++) {
        const k = i / half;
        const y = peakY + (1 - Math.cos(k * Math.PI * 0.5)) * (h - peakY) * 0.85 + Math.round(r() * 1.4);
        rect(g, x + i, y, 1, h - y, o.color);
      }
      // жапырақ текстурасы
      for (let j = 0; j < half * 1.3; j++) {
        const k = r() * 1.7 - 0.85;
        const yy = peakY + (1 - Math.cos(k * Math.PI * 0.5)) * (h - peakY) * 0.85 + 3 + r() * r() * half;
        disc(g, x + k * half, yy, 1 + r() * 2.5, r() > 0.45 ? o.light : o.dark);
      }
    }
    rect(g, 0, o.top + o.vary + o.size * 0.55, w, h, o.color);
    for (let j = 0; j < w * 0.9; j++) {
      const y = o.top + o.vary + o.size * 0.55 + r() * (h - o.top - o.vary);
      disc(g, r() * w, y, 1 + r() * 3, r() > 0.5 ? o.light : o.dark);
    }
  }

  /* ---------- Бұта (бөлек спрайт, желмен тербеледі) ---------- */
  function bushSprite(size, seed) {
    const r = rng(seed);
    const w = Math.round(size), h = Math.round(size * 0.8);
    const c = make(w, h), g = c.getContext("2d");
    const blobs = [];
    for (let i = 0; i < 9; i++) {
      const rad = size * (0.13 + r() * 0.11);
      blobs.push([rad + r() * (w - rad * 2), h - rad * 0.5 - r() * r() * (h - rad * 1.6), rad]);
    }
    blobs.forEach((b) => disc(g, b[0], b[1] + 1, b[2], "#1f7a4c"));
    blobs.forEach((b) => disc(g, b[0], b[1] - 1, b[2] * 0.82, "#37a548"));
    blobs.forEach((b) => disc(g, b[0] - 1, b[1] - b[2] * 0.35, b[2] * 0.45, "#6fca48"));
    for (let i = 0; i < size * 1.4; i++) {
      const b = blobs[Math.floor(r() * blobs.length)];
      rect(g, b[0] + (r() - 0.6) * b[2], b[1] - r() * b[2] * 0.8, 1, 1, r() > 0.4 ? "#b4ea63" : "#228348");
    }
    return c;
  }

  /* ---------- Жер платформасы ---------- */
  function platform(g, x, y, w, h, seed) {
    const r = rng(seed);
    x = Math.round(x); y = Math.round(y); w = Math.round(w); h = Math.round(h);
    rect(g, x, y + 3, w, h, "#a8663d");
    // топырақ пен тастар
    for (let i = 0; i < (w * h) / 22; i++) {
      const px = x + r() * (w - 4), py = y + 6 + r() * (h - 6);
      const s = 2 + Math.floor(r() * 4);
      const dark = r() > 0.5;
      rect(g, px, py, s, s - 1, dark ? "#83472f" : "#bd7a49");
      rect(g, px, py, s - 1, 1, dark ? "#9a5936" : "#d89a60");
      if (r() > 0.7) rect(g, px + 1, py + s - 1, s, 1, "#66362a");
    }
    // шеттерінің көлеңкесі
    rect(g, x, y + 3, 2, h, "#d09058");
    rect(g, x + w - 3, y + 3, 3, h, "#70392a");
    // шөп қабаты
    rect(g, x - 1, y, w + 2, 6, "#4fb83c");
    for (let i = x - 1; i < x + w + 1; i++) {
      const d = 5 + Math.floor((Math.sin(i * 0.55 + seed) + 1) * 1.3 + r() * 2.5);
      rect(g, i, y + 4, 1, d - 1, "#4fb83c");
      rect(g, i, y + 3 + d, 1, 1, "#2c8140");
      rect(g, i, y + 4 + d, 1, 1, "#6a3b29");
    }
    rect(g, x - 1, y, w + 2, 2, "#b6ea55");
    for (let i = 0; i < w * 0.9; i++) {
      rect(g, x + r() * w, y + 1 + r() * 5, 1 + r() * 2, 1, r() > 0.45 ? "#93da46" : "#37993d");
    }
  }

  /* ---------- Құбыр мен кірпіш ---------- */
  function pipe(g, x, y, w, h) {
    x = Math.round(x); y = Math.round(y); w = Math.round(w); h = Math.round(h);
    const shade = ["#147a55", "#2fb464", "#8ce583", "#c3f7a4", "#62d56e", "#3cbd68", "#2a9f64", "#1d8760", "#126a52"];
    const cols = [0, 0.08, 0.16, 0.24, 0.32, 0.46, 0.64, 0.76, 0.88, 1];
    const body = (bx, by, bw, bh) => {
      rect(g, bx - 1, by - 1, bw + 2, bh + 2, "#0c4a45");
      for (let i = 0; i < shade.length; i++) {
        const a = Math.round(cols[i] * bw), b = Math.round(cols[i + 1] * bw);
        rect(g, bx + a, by, b - a, bh, shade[i]);
      }
    };
    const lip = Math.max(6, Math.round(w * 0.28));
    body(x + 3, y + lip, w - 6, h - lip);
    rect(g, x + 3, y + lip + 1, w - 6, 2, "rgba(5,60,50,.45)");
    body(x, y, w, lip);
    rect(g, x + 1, y + 1, w - 2, 1, "#d9ffc0");
  }
  function bricks(g, x, y, cols, rows, bw, bh) {
    x = Math.round(x); y = Math.round(y);
    rect(g, x - 1, y - 1, cols * bw + 2, rows * bh + 2, "#4a2119");
    for (let j = 0; j < rows; j++) {
      const off = j % 2 ? bw / 2 : 0;
      for (let i = -1; i < cols; i++) {
        const a = Math.max(0, i * bw + off), b = Math.min(cols * bw, (i + 1) * bw + off);
        if (b - a < 2) continue;
        rect(g, x + a, y + j * bh, b - a - 1, bh - 1, "#bd6139");
        rect(g, x + a, y + j * bh, b - a - 1, 1, "#eba269");
        rect(g, x + a, y + j * bh + bh - 2, b - a - 1, 1, "#8c3f2c");
      }
    }
  }
  function flower(g, x, y, col) {
    rect(g, x - 1, y, 3, 1, col);
    rect(g, x, y - 1, 1, 3, col);
    rect(g, x, y, 1, 1, "#ffd83d");
  }

  /* ---------- Проект карточкаларына арналған кіші пейзаж ---------- */
  /* Әр проекттің өз пиксель суреті (120 x 70) */
  const bg = (g, top, bottom) => {
    for (let i = 0; i < 14; i++) rect(g, 0, i * 5, 120, 5, mix(top, bottom, i / 13));
  };
  const sparkle = (g, x, y, c) => { rect(g, x - 2, y, 5, 1, c); rect(g, x, y - 2, 1, 5, c); };
  const ART = {
    market(g) {
      bg(g, "#ff9f4d", "#ffe3a3");
      rect(g, 0, 58, 120, 12, "#8a5a3b"); rect(g, 0, 58, 120, 2, "#c08a55");
      rect(g, 22, 24, 3, 35, "#5a3422"); rect(g, 79, 24, 3, 35, "#5a3422");
      for (let i = 0; i < 9; i++) {
        const c = i % 2 ? "#fff6e8" : "#e8483f";
        rect(g, 16 + i * 8, 14, 8, 11, c); disc(g, 19.5 + i * 8, 25, 3, c);
      }
      rect(g, 16, 12, 72, 3, "#7a2a2a");
      rect(g, 19, 44, 66, 15, "#b8743f"); rect(g, 19, 44, 66, 3, "#e0a05c");
      [["#3556f0", 28, 40], ["#27a567", 30, 36], ["#8e4ad0", 27, 32]].forEach((b) => { rect(g, b[1], b[2], 18, 4, b[0]); rect(g, b[1] + 2, b[2] + 1, 14, 1, "#ffffff"); });
      rect(g, 55, 33, 18, 11, "#2d3a5e"); rect(g, 57, 35, 14, 7, "#8fd8ff"); rect(g, 52, 43, 24, 2, "#aab4c8");
      disc(g, 102, 24, 13, "#ffffff");
      const a = "#3556f0";
      rect(g, 94, 19, 13, 3, a); [0, 1, 2, 3].forEach((i) => rect(g, 107 + i, 17 + i, 1, 7 - i * 2, a));
      rect(g, 98, 27, 13, 3, a); [0, 1, 2, 3].forEach((i) => rect(g, 97 - i, 25 + i, 1, 7 - i * 2, a));
    },
    japan(g) {
      bg(g, "#ff8fb4", "#ffe4d6");
      disc(g, 92, 20, 12, "#e83f4f");
      for (let y = 0; y < 42; y++) {
        const half = 6 + y * 1.15;
        rect(g, 52 - half, 20 + y, half * 2, 1, y < 13 ? "#ffffff" : "#5b6bb5");
        if (y >= 13 && y < 18) for (let x = -half; x < half; x += 7) rect(g, 52 + x, 20 + y, Math.max(0, 4 - (y - 13)), 1, "#ffffff");
      }
      rect(g, 0, 58, 120, 12, "#4f9e63"); rect(g, 0, 58, 120, 2, "#8fd171");
      const red = "#c9253a";
      rect(g, 77, 36, 36, 4, "#7d1527"); rect(g, 80, 40, 30, 2, red); rect(g, 82, 47, 26, 3, red);
      rect(g, 84, 40, 4, 24, red); rect(g, 102, 40, 4, 24, red);
      rect(g, 12, 38, 4, 24, "#6a3b2e");
      [[8, 35, 9], [19, 31, 10], [24, 41, 7], [6, 45, 6]].forEach((p) => { disc(g, p[0], p[1], p[2], "#f06fa3"); disc(g, p[0] - 2, p[1] - 2, p[2] - 3, "#ffb3d1"); });
      [[34, 12], [66, 9], [40, 62], [114, 54], [28, 22], [70, 50]].forEach((p) => rect(g, p[0], p[1], 3, 2, "#ffffff"));
    },
    home(g) {
      bg(g, "#141848", "#4b3f9e");
      [[8, 9], [24, 20], [41, 6], [78, 12], [112, 30], [10, 38], [99, 48], [66, 4]].forEach((p) => rect(g, p[0], p[1], 1, 1, "#ffffff"));
      disc(g, 103, 14, 8, "#fff0b0"); disc(g, 107, 11, 7, "#221f5c");
      rect(g, 0, 60, 120, 10, "#1d5b55"); rect(g, 0, 60, 120, 2, "#38a58a");
      rect(g, 36, 36, 48, 25, "#e8ecff");
      for (let y = 0; y < 17; y++) rect(g, 58 - y * 1.9, 20 + y, 4 + y * 3.8, 1, y % 4 === 3 ? "#c5415f" : "#ee5f78");
      [[42, 42], [68, 42]].forEach((p) => { rect(g, p[0], p[1], 10, 9, "#ffd24a"); rect(g, p[0] + 4, p[1], 1, 9, "#9a6a1d"); rect(g, p[0], p[1] + 4, 10, 1, "#9a6a1d"); });
      rect(g, 55, 47, 10, 14, "#4a5acb"); rect(g, 62, 54, 2, 2, "#ffd24a");
      const wave = (cx, cy, rad) => { for (let a = -150; a <= -30; a += 4) rect(g, cx + Math.cos(a * Math.PI / 180) * rad, cy + Math.sin(a * Math.PI / 180) * rad, 2, 2, "#5ef2e8"); };
      wave(20, 40, 5); wave(20, 40, 10); wave(20, 40, 15); rect(g, 19, 39, 3, 3, "#5ef2e8");
      rect(g, 96, 47, 12, 13, "#aab6e8"); rect(g, 99, 50, 6, 4, "#5ef2e8"); rect(g, 99, 56, 2, 2, "#ee5f78");
    },
    nails(g) {
      bg(g, "#b77be0", "#ffd6e7");
      rect(g, 0, 57, 120, 13, "#f7eefe"); rect(g, 0, 57, 120, 2, "#ffffff");
      const bottle = (x, y, w, h, c, light) => {
        rect(g, x + w / 2 - 5, y - 19, 10, 15, "#2c1a46"); rect(g, x + w / 2 - 3, y - 18, 2, 12, "#7d639f");
        rect(g, x + w / 2 - 4, y - 4, 8, 4, "#e8d7f5");
        rect(g, x - 1, y - 1, w + 2, h + 2, "#4a2561");
        rect(g, x, y, w, h, c); rect(g, x + 2, y + 2, 3, h - 5, light); rect(g, x + 3, y + h / 2, w - 6, 5, "#ffffff");
      };
      bottle(28, 35, 22, 23, "#ef3f7f", "#ff9dc0");
      bottle(59, 29, 25, 29, "#8f4bd8", "#c396f2");
      bottle(94, 41, 16, 17, "#ff8f6b", "#ffc2ad");
      const h = "#ef3f7f";
      disc(g, 12, 22, 4, h); disc(g, 19, 22, 4, h);
      for (let i = 0; i < 8; i++) rect(g, 8 + i, 24 + i, 16 - i * 2, 1, h);
      [[41, 9], [98, 13], [53, 22], [110, 29], [12, 46]].forEach((p) => sparkle(g, p[0], p[1], "#ffffff"));
    },
    sort(g) {
      bg(g, "#0b2f3d", "#17736b");
      for (let x = 0; x < 120; x += 10) rect(g, x, 0, 1, 70, "rgba(255,255,255,.06)");
      for (let y = 0; y < 70; y += 10) rect(g, 0, y, 120, 1, "rgba(255,255,255,.06)");
      const cols = ["#5ef2c2", "#59d8ee", "#6aa8ff", "#9b8cff", "#d27cf0", "#ff7fb4", "#ff9c6e", "#ffd25e"];
      cols.forEach((c, i) => { const h = 9 + i * 6; rect(g, 10 + i * 13, 62 - h, 9, h, c); rect(g, 10 + i * 13, 62 - h, 9, 2, "#ffffff"); });
      rect(g, 6, 62, 108, 2, "#d7fff4");
      disc(g, 29, 22, 12, "#ffffff"); disc(g, 29, 22, 9, "#1a6a70"); rect(g, 24, 17, 4, 2, "#ffffff");
      for (let i = 0; i < 10; i++) rect(g, 37 + i, 30 + i, 4, 3, "#ffffff");
    },
    airport(g) {
      bg(g, "#5a46a8", "#ffab63");
      disc(g, 24, 44, 12, "#ffe37a");
      rect(g, 0, 50, 120, 20, "#35405c"); rect(g, 0, 50, 120, 2, "#7d8bad");
      for (let x = 4; x < 120; x += 18) rect(g, x, 60, 10, 2, "#ffffff");
      rect(g, 99, 27, 7, 24, "#d5dcef"); rect(g, 93, 18, 19, 10, "#28324f"); rect(g, 95, 20, 15, 5, "#7fe3ff"); rect(g, 102, 11, 1, 7, "#28324f"); rect(g, 101, 9, 3, 3, "#ff5a5a");
      const wh = "#ffffff";
      rect(g, 28, 24, 50, 9, wh); rect(g, 78, 26, 5, 6, wh); rect(g, 83, 28, 3, 3, wh);
      for (let i = 0; i < 13; i++) rect(g, 28 + i * 0.6, 11 + i, 8, 1, "#e8483f");
      for (let i = 0; i < 13; i++) rect(g, 55 - i * 1.3, 31 + i, 15, 1, "#b9c6e8");
      for (let x = 42; x < 75; x += 6) rect(g, x, 26, 3, 3, "#3556f0");
      [[6, 30, 16], [8, 27, 9]].forEach((p) => rect(g, p[0], p[1], p[2], 2, "rgba(255,255,255,.75)"));
    }
  };

  function thumbnail(canvas, seed, art) {
    const w = 120, h = 70;
    canvas.width = w; canvas.height = h;
    const g = canvas.getContext("2d"), r = rng(seed * 97 + 5);
    if (ART[art]) { ART[art](g); return; }
    drawSky(g, w, h);
    for (let i = 0; i < 3; i++) {
      const c = cloudSprite(18 + r() * 20, seed + i * 11);
      g.drawImage(c, Math.round(i * 38 + r() * 14), Math.round(4 + r() * 18));
    }
    hillLayer(g, w, h, { seed: seed + 1, top: 32, vary: 10, size: 24, color: "#68b7cb", light: "#82cbd2", dark: "#55a4c1" });
    hillLayer(g, w, h, { seed: seed + 2, top: 49, vary: 6, size: 18, color: "#4eb25c", light: "#79cd55", dark: "#37945a" });
    const x = r() * 80;
    platform(g, -4, 63, w + 8, 12, seed);
    if (seed % 2) platform(g, x, 53, 24, 14, seed + 4);
    for (let i = 0; i < 8; i++) flower(g, r() * w, 60 + r() * 2, r() > 0.5 ? "#ffffff" : "#ff9fc4");
  }

  window.PixelWorld = { thumbnail };

  /* ======================= НЕГІЗГІ ФОН ======================= */
  const canvas = document.getElementById("world");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");

  let W = 0, H = 0, PX = 3;
  let sky, scenery, front, floor;
  let clouds = [], tufts = [], bushes = [], topBushes = [], foreBushes = [], blooms = [], flock = [], flies = [], leaves = [], gusts = [];
  let heroSpot = { x: 0, y: 0 };
  const hero = { jump: 0, vy: 0, say: "", sayUntil: 0, n: 0 };
  const mouse = { x: -999, y: -999 };

  function addGrass(x, y, w, seed, dense) {
    const r = rng(seed * 13 + 1);
    for (let i = x; i < x + w; i += dense || 2) {
      const tall = r() > 0.9;
      tufts.push({
        x: Math.round(i), y: Math.round(y) + 1,
        h: Math.round(tall ? 8 + r() * 5 : 3 + r() * 4),
        p: r() * 1.6, c: ["#2f9440", "#55bb3d", "#7ed343", "#a6e350"][Math.floor(r() * 4)]
      });
    }
    for (let i = 0; i < w / 22; i++) {
      blooms.push({ x: x + 3 + r() * Math.max(1, w - 6), y: y - 2 - r() * 4, p: r() * 6,
        c: ["#ffffff", "#ffffff", "#ff9fc4", "#ffe35c"][Math.floor(r() * 4)] });
    }
  }
  function addBush(x, baseY, size, seed, into) {
    const img = bushSprite(size, seed);
    (into || bushes).push({ img, x: Math.round(x - img.width / 2), y: Math.round(baseY - img.height + 2), p: seed });
  }

  function build() {
    const vw = window.innerWidth;
    // телефонда адрес жолағы ашылып-жабылғанда фон секірмесін
    const vh = Math.max(window.innerHeight, document.documentElement.clientHeight);
    PX = Math.max(2, Math.floor(Math.min(vw / 420, vh / 260)));
    W = Math.ceil(vw / PX); H = Math.ceil(vh / PX);
    canvas.width = W; canvas.height = H;
    canvas.style.width = W * PX + "px";
    canvas.style.height = H * PX + "px";
    ctx.imageSmoothingEnabled = false;
    const tall = H > W * 1.15; // телефон

    sky = make(W, H);
    drawSky(sky.getContext("2d"), W, H);

    // алыс таулар
    scenery = make(W, H);
    const s = scenery.getContext("2d");
    const unit = Math.min(W, H * 1.3);
    hillLayer(s, W, H, { seed: 11, top: H * (tall ? 0.52 : 0.45), vary: H * (tall ? 0.06 : 0.13), size: unit * (tall ? 0.26 : 0.15), color: "#77bddd", light: "#8bcce4", dark: "#68afd6" });
    hillLayer(s, W, H, { seed: 23, top: H * 0.62, vary: H * (tall ? 0.04 : 0.08), size: unit * (tall ? 0.2 : 0.11), color: "#57aeb4", light: "#72c4b4", dark: "#4599aa" });
    s.fillStyle = "rgba(185,224,250,.28)"; s.fillRect(0, 0, W, H);
    hillLayer(s, W, H, { seed: 37, top: H * 0.68, vary: H * 0.07, size: unit * 0.075, color: "#3f9e62", light: "#61bb57", dark: "#2e8260" });

    // алдыңғы платформалар
    front = make(W, H);
    const g = front.getContext("2d");
    tufts = []; bushes = []; topBushes = []; foreBushes = []; blooms = [];

    // орта пландағы орман (желмен тербеледі)
    const fr = rng(404);
    const forestStep = Math.max(14, H * 0.08);
    for (let x = 0; x < W + forestStep; x += forestStep) {
      const left = x < W * 0.42;
      const base = H * ((tall ? 0.77 : left ? 0.8 : 0.76) + fr() * 0.07);
      addBush(x + fr() * 6, base, H * (0.1 + fr() * 0.08), 200 + Math.round(x));
    }
    const plats = [];
    const P = (fx, fy, fw, seed) => {
      const p = { x: Math.round(fx * W), y: Math.round(fy * H), w: Math.round(fw * W), seed };
      plats.push(p); return p;
    };

    let tallTop, mid, low;
    if (!tall) {
      P(-0.02, 0.62, 0.075, 4);
      tallTop = P(0.85, 0.43, 0.17, 7);
      low = P(0.755, 0.585, 0.12, 9);
      mid = P(0.485, 0.535, 0.125, 5);
      P(0.605, 0.625, 0.13, 6);
      P(0.30, 0.735, 0.12, 3);
    } else {
      tallTop = P(0.80, 0.40, 0.22, 7);
      // қысқа телефонда кейіпкер батырмаларды жаппасын
      mid = P(0.62, Math.min(0.75, Math.max(0.60, 475 / vh)), 0.40, 5);
      P(-0.04, 0.72, 0.30, 4);
      P(0.30, 0.80, 0.34, 3);
      low = tallTop;
    }

    // құбырлар (платформалардың алдында салынады)
    const pw = Math.max(15, Math.round(Math.min(W * 0.052, H * 0.09)));
    if (!tall) {
      const big = { x: W * 0.885, h: H * 0.15 };
      pipe(g, big.x, tallTop.y - big.h, pw, big.h + 4);
      pipe(g, W * 0.698, H * 0.495, pw * 0.88, H * 0.135 + 2);
      bricks(g, W * 0.757, H * 0.375, 7, 3, Math.max(6, Math.round(W * 0.0155)), Math.max(4, Math.round(H * 0.018)));
      addBush(W * 0.978, tallTop.y, H * 0.12, 41, topBushes);
      addBush(W * 0.005, H * 0.62, H * 0.09, 42, topBushes);
    } else {
      pipe(g, W * 0.855, tallTop.y - H * 0.085, pw, H * 0.085 + 4);
      if (H > 370) bricks(g, W * 0.16, H * 0.59, 5, 2, 9, 6);
    }

    plats.sort((a, b) => a.y - b.y).forEach((p) => {
      platform(g, p.x, p.y, p.w, H - p.y + 8, p.seed);
      addGrass(p.x, p.y, p.w, p.seed);
    });

    // жардың түбіндегі көгал
    const br = rng(515);
    const bs = Math.max(12, H * 0.07);
    for (let x = 0; x < W + bs; x += bs) {
      addBush(x + br() * 8, H * (0.905 + br() * 0.045), H * (0.085 + br() * 0.09), 300 + Math.round(x), foreBushes);
    }

    // ең алдыңғы жер
    floor = make(W, H);
    const f = floor.getContext("2d");
    const gy = Math.round(H * 0.925);
    const ground = [[-0.02, 0.0, 0.2], [0.18, 0.022, 0.16], [0.37, -0.004, 0.26], [0.63, 0.024, 0.15], [0.78, -0.012, 0.25]];
    ground.forEach((q, i) => {
      const x = q[0] * W, y = gy + q[1] * H, w = q[2] * W;
      platform(f, x, y, w, H - y + 8, 60 + i);
      addGrass(x, y, w, 60 + i);
    });
    addBush(W * 0.015, H * 0.9, H * 0.17, 91, foreBushes);
    addBush(W * 0.99, H * 0.89, H * 0.16, 92, foreBushes);

    // кейіпкер тұратын орын
    heroSpot = tall
      ? { x: Math.round(W * 0.76), y: mid.y }
      : { x: Math.round(mid.x + mid.w * 0.55), y: mid.y };

    // бұлттар
    const r = rng(2026);
    const n = tall ? 6 : 9;
    clouds = [];
    const spots = [[0.02, 0.07], [0.52, 0.22], [0.9, 0.04], [0.38, 0.36], [0.72, 0.13], [0.19, 0.2], [0.33, 0.52], [0.62, 0.02], [0.82, 0.3]];
    for (let i = 0; i < n; i++) {
      const big = i < 3;
      const cw = Math.max(22, unit * (big ? 0.15 + r() * 0.05 : 0.065 + r() * 0.05));
      clouds.push({ img: cloudSprite(cw, 100 + i), x: spots[i][0] * W, y: spots[i][1] * H, v: big ? 2.6 : 1.3 + r() });
    }

    flock = CFG.birds ? [
      { x: 0.63, y: 0.33, v: 11, p: 0 }, { x: 0.59, y: 0.355, v: 11, p: 1.3 },
      { x: 0.56, y: 0.31, v: 11, p: 2.1 }, { x: 0.08, y: 0.13, v: 7, p: 0.6 }, { x: 0.04, y: 0.15, v: 7, p: 3 }
    ] : [];
    flies = CFG.butterflies ? [
      { x: 0.45, y: 0.66, c: "#ffd23f", p: 0 }, { x: 0.93, y: 0.72, c: "#ff8fb8", p: 2 }, { x: 0.07, y: 0.82, c: "#ffffff", p: 4 }
    ] : [];
    leaves = [];
    if (CFG.leaves && CFG.wind > 0) {
      for (let i = 0; i < (tall ? 9 : 18); i++) {
        leaves.push({ x: r() * W, y: r() * H, v: 12 + r() * 20, p: r() * 6, c: r() > 0.3 ? "#9bdc48" : "#ffc4da" });
      }
    }
    gusts = [0, 1, 2].map((i) => ({ y: 0.25 + i * 0.22, p: i * 3.7 }));
  }

  /* ---------- Қозғалатын бөліктер ---------- */
  function windAt(x, t) {
    // шөп үстімен жел толқыны өтеді
    const base = Math.sin(t * 1.7 - x * 0.045);
    const gust = Math.max(0, Math.sin(t * 0.6 - x * 0.012));
    return (base * 0.45 + gust * gust * 1.15 + 0.15) * CFG.wind;
  }

  function drawSwaying(s, t) {
    const amp = windAt(s.x, t) * 2;
    const h = s.img.height, step = 3;
    for (let y = 0; y < h; y += step) {
      const k = 1 - y / h;
      const dx = Math.round(amp * k * k + Math.sin(t * 5 + y * 0.7 + s.p) * 0.45 * k * CFG.wind);
      ctx.drawImage(s.img, 0, y, s.img.width, Math.min(step, h - y), s.x + dx, s.y + y, s.img.width, Math.min(step, h - y));
    }
  }

  function drawGrass(t) {
    for (let i = 0; i < tufts.length; i++) {
      const b = tufts[i];
      const bend = (windAt(b.x, t) + Math.sin(t * 4 + b.p * 4) * 0.12 * CFG.wind) * b.h * 0.5;
      ctx.fillStyle = b.c;
      for (let j = 0; j < b.h; j++) {
        const k = j / b.h;
        ctx.fillRect(b.x + Math.round(bend * k * k), b.y - j, j < b.h * 0.45 ? 2 : 1, 1);
      }
    }
    blooms.forEach((f) => {
      flower(ctx, Math.round(f.x + windAt(f.x, t) * 1.7 + Math.sin(t * 2 + f.p) * 0.4), Math.round(f.y), f.c);
    });
  }

  function drawBird(x, y, frame) {
    const wing = [[[0, 0], [1, 1], [2, 2]], [[0, 2], [1, 2], [2, 2]], [[0, 4], [1, 3], [2, 2]]];
    const f = [0, 1, 2, 1][frame];
    ctx.fillStyle = "#ffffff";
    wing[f].forEach(([wx, wy]) => {
      ctx.fillRect(x + wx, y + wy, 2, 1);
      ctx.fillRect(x + 7 - wx, y + wy, 2, 1);
    });
    ctx.fillRect(x + 3, y + 2, 4, 2);
    ctx.fillStyle = "#ff9d3c"; ctx.fillRect(x + 7, y + 2, 2, 1);
    ctx.fillStyle = "#1b3156"; ctx.fillRect(x + 6, y + 2, 1, 1);
  }

  /* ---------- Кейіпкер (өзіндік пиксель-бала) ---------- */
  function drawHero(t) {
    if (!CFG.hero) return;
    const c = Object.assign({ hoodie: "#3a5bf0", pants: "#1d2744", hair: "#161320", skin: "#f1c39b", shoes: "#ffffff" }, CFG.heroColors);
    const x = heroSpot.x - 8, ground = heroSpot.y + 2;
    const up = Math.round(hero.jump);
    const breathe = up === 0 && Math.sin(t * 2.4) > 0.35 ? 1 : 0;
    const y = ground - 24 - up;
    const O = "#101528";
    const R = (px, py, w, h, col) => rect(ctx, x + px, y + py, w, h, col);

    ctx.fillStyle = "rgba(10,50,30,.28)";
    ctx.fillRect(x + 2, ground - 1, 13, 2);

    // аяқтар
    const spread = up > 2 ? 1 : 0;
    R(4 - spread, 17, 5, 6, O); R(9 + spread, 17, 5, 6, O);
    R(5 - spread, 17, 3, 5, c.pants); R(10 + spread, 17, 3, 5, c.pants);
    R(3 - spread, 22, 6, 3, O); R(9 + spread, 22, 6, 3, O);
    R(4 - spread, 22, 4, 2, c.shoes); R(10 + spread, 22, 4, 2, c.shoes);

    // дене
    const b = breathe;
    R(3, 10 + b, 12, 9 - b, O); R(4, 11 + b, 10, 7 - b, c.hoodie);
    R(6, 15, 6, 2, "rgba(0,0,0,.2)");
    R(7, 11 + b, 1, 3, "#ffffff"); R(10, 11 + b, 1, 3, "#ffffff");

    // сол қол
    R(1, 11 + b, 3, 7, O); R(2, 12 + b, 2, 4, c.hoodie); R(2, 16 + b, 2, 1, c.skin);
    // оң қол (анда-санда бұлғайды)
    const waving = up > 0 || (t % 6) < 1.6;
    if (waving) {
      const m = Math.floor(t * 6) % 2;
      R(14, 9 + b, 3, 5, O); R(14, 10 + b, 2, 3, c.hoodie);
      R(15 + m, 5 + b, 4, 5, O); R(16 + m, 6 + b, 2, 3, c.skin);
    } else {
      R(14, 11 + b, 3, 7, O); R(14, 12 + b, 2, 4, c.hoodie); R(14, 16 + b, 2, 1, c.skin);
    }

    // бас
    R(3, 0 + b, 12, 12, O);
    R(4, 1 + b, 10, 10, c.skin);
    R(4, 1 + b, 10, 3, c.hair);
    R(2, 1 + b, 3, 6, c.hair);
    R(13, 2 + b, 2, 4, c.hair);
    R(5, 4 + b, 4, 1, c.hair); R(10, 4 + b, 2, 1, c.hair);
    R(5, -1 + b, 8, 2, c.hair); R(9, -2 + b, 5, 2, c.hair);
    const blink = (t % 3.7) < 0.13;
    R(6, blink ? 7 + b : 6 + b, 2, blink ? 1 : 2, O);
    R(11, blink ? 7 + b : 6 + b, 2, blink ? 1 : 2, O);
    R(5, 8 + b, 2, 1, "rgba(235,90,100,.4)"); R(12, 8 + b, 2, 1, "rgba(235,90,100,.4)");
    R(8, 9 + b, 3, 1, "#9c4a45");
  }

  function drawSpeech(t) {
    const el = document.getElementById("speech");
    if (!el) return;
    if (!CFG.hero || performance.now() > hero.sayUntil) { el.classList.remove("show"); return; }
    el.textContent = hero.say;
    el.style.left = Math.min(window.innerWidth - 90, Math.max(90, heroSpot.x * PX)) + "px";
    el.style.top = (heroSpot.y - 28 - hero.jump) * PX + "px";
    el.classList.add("show");
  }

  function frame(t, dt) {
    ctx.drawImage(sky, 0, 0);
    clouds.forEach((c) => {
      const span = W + c.img.width;
      const x = ((((c.x + t * c.v * (0.4 + CFG.wind * 0.6)) + c.img.width) % span) + span) % span - c.img.width;
      ctx.drawImage(c.img, Math.round(x), Math.round(c.y + Math.sin(t * 0.35 + c.y) * 1.2));
    });
    flock.forEach((b) => {
      const span = W + 40;
      const x = ((b.x * W + t * b.v) % span) - 20;
      const y = b.y * H + Math.sin(t * 1.3 + b.p) * 4;
      drawBird(Math.round(x), Math.round(y), Math.floor(t * 7 + b.p * 2) % 4);
    });
    ctx.drawImage(scenery, 0, 0);
    bushes.forEach((b) => drawSwaying(b, t));
    ctx.drawImage(front, 0, 0);
    topBushes.forEach((b) => drawSwaying(b, t));
    foreBushes.forEach((b) => drawSwaying(b, t));
    ctx.drawImage(floor, 0, 0);
    drawGrass(t);

    // кейіпкер физикасы
    if (hero.jump > 0 || hero.vy > 0) {
      hero.jump += hero.vy * dt;
      hero.vy -= 240 * dt;
      if (hero.jump <= 0) { hero.jump = 0; hero.vy = 0; }
    }
    drawHero(t);

    flies.forEach((f) => {
      const x = Math.round(f.x * W + Math.sin(t * 0.7 + f.p) * 22 + Math.sin(t * 2.3 + f.p) * 4);
      const y = Math.round(f.y * H + Math.sin(t * 1.1 + f.p * 2) * 10 + Math.sin(t * 4 + f.p) * 2);
      const open = Math.floor(t * 9 + f.p) % 2;
      rect(ctx, x - (open ? 3 : 1), y - 1, open ? 3 : 1, 3, f.c);
      rect(ctx, x + 1, y - 1, open ? 3 : 1, 3, f.c);
      rect(ctx, x, y - 1, 1, 4, "#22334d");
    });

    leaves.forEach((l) => {
      l.x += (l.v + windAt(l.x, t) * 14) * dt * CFG.wind;
      l.y += (6 + Math.sin(t * 2 + l.p) * 11) * dt;
      // тышқан жақындаса жапырақ ұшып кетеді
      const dx = l.x - mouse.x, dy = l.y - mouse.y, d = dx * dx + dy * dy;
      if (d < 500 && d > 0.1) { l.x += (dx / d) * 220 * dt; l.y += (dy / d) * 220 * dt; }
      if (l.x > W + 4 || l.y > H + 4) {
        l.x = l.y > H ? Math.random() * W : -4;
        l.y = Math.random() * H * 0.8;
      }
      const flip = Math.sin(t * 6 + l.p) > 0;
      rect(ctx, l.x, l.y, flip ? 3 : 2, 1, l.c);
      rect(ctx, l.x + 1, l.y + (flip ? 1 : -1), 2, 1, l.c);
    });

    // жел сызықтары
    if (CFG.wind > 0) {
      gusts.forEach((gu) => {
        const cycle = (t + gu.p) % 9;
        if (cycle > 3) return;
        const head = (cycle / 3) * (W + 90) - 20;
        for (let i = 0; i < 34; i++) {
          const x = head - i;
          ctx.fillStyle = "rgba(255,255,255," + (0.55 * (1 - i / 34)).toFixed(2) + ")";
          ctx.fillRect(Math.round(x), Math.round(gu.y * H + Math.sin(x * 0.055) * 4), 1, 1);
        }
      });
    }
    drawSpeech(t);
  }

  /* ---------- Іске қосу ---------- */
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
  let saved = null;
  try { saved = localStorage.getItem("motion"); } catch (e) { /* жеке режим */ }
  let playing = saved ? saved === "on" : !reduce.matches;

  // беттер арасында бұлт орны жалғаса берсін
  const clock = () => (Date.now() % 3600000) / 1000;
  let last = 0, raf = 0;

  function loop(now) {
    raf = requestAnimationFrame(loop);
    if (now - last < 32) return; // ~30 кадр/с, батареяны үнемдейді
    const dt = Math.min(0.06, (now - last) / 1000);
    last = now;
    frame(clock(), dt);
  }
  function start() { cancelAnimationFrame(raf); last = performance.now(); if (playing) raf = requestAnimationFrame(loop); }
  function still() { hero.jump = 0; hero.vy = 0; frame(clock(), 0); }

  window.PixelWorld.isPlaying = () => playing;
  window.PixelWorld.toggle = function () {
    playing = !playing;
    try { localStorage.setItem("motion", playing ? "on" : "off"); } catch (e) { /* ештеңе етпейді */ }
    if (playing) start(); else { cancelAnimationFrame(raf); hero.sayUntil = 0; still(); }
    return playing;
  };

  let timer;
  let lastW = window.innerWidth, lastH = window.innerHeight;
  window.addEventListener("resize", () => {
    clearTimeout(timer);
    timer = setTimeout(() => {
      const w = window.innerWidth, h = window.innerHeight;
      if (w === lastW && Math.abs(h - lastH) < 130) return;
      lastW = w; lastH = h;
      build(); frame(clock(), 0);
    }, 150);
  });
  window.addEventListener("pointermove", (e) => { mouse.x = e.clientX / PX; mouse.y = e.clientY / PX; }, { passive: true });

  // кейіпкерді басса секіреді
  const onHero = (e) =>
    CFG.hero &&
    !e.target.closest("a,button,input,textarea,header,nav,.card") &&
    Math.abs(e.clientX / PX - heroSpot.x) < 15 &&
    e.clientY / PX > heroSpot.y - 34 && e.clientY / PX < heroSpot.y + 5;

  document.addEventListener("click", (e) => {
    if (!onHero(e)) return;
    const list = CFG.heroSays && CFG.heroSays.length ? CFG.heroSays : ["Hi!"];
    hero.say = list[hero.n++ % list.length];
    hero.sayUntil = performance.now() + 2200;
    if (playing) { if (hero.jump === 0) hero.vy = 85; }
    else { still(); setTimeout(still, 2300); }
  });
  document.addEventListener("pointermove", (e) => {
    document.body.style.cursor = onHero(e) ? "pointer" : "";
  });
  document.addEventListener("visibilitychange", () => (document.hidden ? cancelAnimationFrame(raf) : start()));

  build();
  frame(clock(), 0);
  start();
})();
