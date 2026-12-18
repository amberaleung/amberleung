/*
  Garden home page (mockup).
  Each project is a flower: taller / bigger bloom = more recent or larger project.
  Below ground, each flower's root runs down through the page, and the roots are
  joined by rhizomes labelled with the skills the projects share.

  No dependencies. If this fails, the page still shows every project in the soil section.
*/
(function () {
  "use strict";

  // x = stem base, h = stem height, dx = lean, r = bloom size
  // type = petal arrangement; palette = colour bands from the centre out [offset, colour]
  var PAL = {
    candy:  [[0, "#fffdf6"], [0.2, "#f7e6a0"], [0.38, "#cfe0a6"], [0.56, "#c8b8f0"], [0.78, "#f2a6c6"], [1, "#ea80ad"]],
    candyB: [[0, "#fff6e2"], [0.35, "#f6d37f"], [0.6, "#c8b8f0"], [0.82, "#f09cc0"], [1, "#e77aa8"]],
    sunny:  [[0, "#f27fa9"], [0.16, "#2f9580"], [0.36, "#a6c7ea"], [0.62, "#e4ecf8"], [0.82, "#f7e2a2"], [1, "#f0cd83"]],
    sunnyB: [[0, "#2f9580"], [0.4, "#9cc0e8"], [0.75, "#f7e4a8"], [1, "#efca7e"]],
    meadow: [[0, "#ffffff"], [0.32, "#f5f8ee"], [0.52, "#a9d084"], [0.72, "#f3bdd3"], [0.88, "#c7b6f3"], [1, "#b6a2ee"]],
    tulip:  [[0, "#f39abb"], [0.35, "#f9e9f1"], [0.62, "#eef6f0"], [0.82, "#8fd0ae"], [1, "#2f8a66"]],
    blush:  [[0, "#fff4d8"], [0.22, "#f8cf78"], [0.42, "#fde9f0"], [0.66, "#d4c4f4"], [0.84, "#f59fc1"], [1, "#ec7da8"]],
    mint:   [[0, "#fff8f2"], [0.3, "#fbd8e2"], [0.6, "#f39dbc"], [0.8, "#f8cfdc"], [0.9, "#acd286"], [1, "#8cbf66"]],
    bud:    [[0, "#f4fbd2"], [0.35, "#d6f07c"], [0.7, "#a6d85a"], [1, "#6fae3f"]]   // unopened: still all green
  };
  // photo = hover preview card
  var FLOWERS = [
    { id: "pyw", lines: ["Pulling", "Your Weight"], year: "2026", href: "projects/pulling-your-weight.html",
      type: "daisy", n: 8, w: 0.44, palette: PAL.candy, back: PAL.candyB,
      photo: { src: "assets/img/pulling-your-weight/results-poster.webp", w: 576, h: 1024 },
      wide: { x: 290, h: 455, dx: -18, r: 94 }, tall: { x: 140, h: 610, dx: 4, r: 80 } },
    { id: "eco", lines: ["EcoCool"], year: "Present", status: "growing", href: "projects/ecocool.html",
      type: "bud", palette: PAL.bud,
      photo: { src: "assets/img/ecocool/rig-poster.webp", w: 1280, h: 720 },
      wide: { x: 615, h: 370, dx: 10, r: 62 }, tall: { x: 300, h: 500, dx: -4, r: 54 } },
    { id: "stamp", lines: ["Stamping", "Time"], year: "2025", href: "projects/stamping-time.html",
      type: "tulip", palette: PAL.tulip,
      photo: { src: "assets/img/stamping-time/hero.webp", w: 668, h: 960 },
      wide: { x: 800, h: 410, dx: -12, r: 80 }, tall: { x: 462, h: 560, dx: -4, r: 66 } },
    { id: "hab", lines: ["High Altitude", "Balloon Payloads"], year: "2023–25", href: "projects/hab-payloads.html",
      type: "scallop", n: 11, palette: PAL.meadow,
      photo: { src: "assets/img/hab-payloads/launch.webp", w: 729, h: 972 },
      wide: { x: 1095, h: 385, dx: -22, r: 82 }, tall: { x: 385, h: 370, dx: 4, r: 62 } },
    { id: "jacket", lines: ["Sustainable", "Jacket Filling"], year: "2025", href: "projects/sustainable-jacket-filling.html",
      type: "daisy", n: 6, w: 0.55, palette: PAL.sunny, back: PAL.sunnyB,
      photo: { src: "assets/img/sustainable-jacket-filling/jacket.webp", w: 500, h: 668 },
      wide: { x: 455, h: 300, dx: 22, r: 76 }, tall: { x: 218, h: 320, dx: 6, r: 62 } },
    { id: "tea", lines: ["twen-tea"], year: "2025", href: "projects/twen-tea.html",
      type: "blossom", n: 5, palette: PAL.blush,
      photo: { src: "assets/img/twen-tea/hero.webp", w: 1600, h: 1066 },
      wide: { x: 115, h: 300, dx: 12, r: 70 }, tall: { x: 62, h: 410, dx: 6, r: 54 } },
    { id: "chess", lines: ["Chess-", "To-Go!"], year: "2025", href: "projects/chess-to-go.html",
      type: "daisy", n: 9, w: 0.3, palette: PAL.mint, back: PAL.mint,
      photo: { src: "assets/img/chess-to-go/hero.webp", w: 1600, h: 1067 },
      wide: { x: 955, h: 200, dx: 14, r: 54 }, tall: { x: 540, h: 250, dx: -6, r: 46 } }
  ];

  // Shared skills → rhizomes between roots: [skill, [projects that share it]]
  var THREADS = [
    ["FEA", ["pyw", "stamp"]],
    ["mass optimization", ["pyw", "hab"]],
    ["design for manufacturing", ["pyw", "tea"]],
    ["machining & tolerancing", ["tea", "chess"]],
    ["modular design", ["stamp", "hab"]],
    ["prototyping", ["stamp", "jacket", "eco"]],
    ["testing and data collection", ["hab", "jacket", "eco"]],
    ["laser cutting", ["hab", "chess"]]
  ];

  var LAYOUTS = {
    wide: { w: 1200, h: 690, ground: 610, font: 17, stem: 9 },
    tall: { w: 600, h: 900, ground: 830, font: 21, stem: 8 }
  };

  var ROOT_W = 13; // root thickness where it leaves the stem (garden units)
  var NS = "http://www.w3.org/2000/svg";
  var XL = "http://www.w3.org/1999/xlink";
  var byId = {};
  FLOWERS.forEach(function (f) { byId[f.id] = f; });

  function el(name, attrs, parent) {
    var n = document.createElementNS(NS, name);
    for (var k in attrs) if (Object.prototype.hasOwnProperty.call(attrs, k)) n.setAttribute(k, attrs[k]);
    if (parent) parent.appendChild(n);
    return n;
  }
  function f1(n) { return n.toFixed(1); }

  // Tiny seeded random so shapes are the same on every visit
  function rng(seed) { var s = seed % 2147483647; if (s <= 0) s += 2147483646; return function () { s = (s * 16807) % 2147483647; return (s - 1) / 2147483646; }; }

  var INK = "#3b3436";

  // One petal: rounded teardrop from (x,y) pointing at angle, length L, half-width W
  function petalPath(x, y, ang, L, W) {
    var c = Math.cos(ang), s = Math.sin(ang);
    function P(u, v) { return f1(x + u * c - v * s) + " " + f1(y + u * s + v * c); }
    return "M" + P(0, 0) + " C" + P(L * 0.22, -W * 0.95) + " " + P(L * 0.9, -W * 1.08) + " " + P(L, 0) +
      " C" + P(L * 0.9, W * 1.08) + " " + P(L * 0.22, W * 0.95) + " " + P(0, 0) + "Z";
  }

  // Scalloped disc (rounded bumps all the way round)
  function scallopPath(cx, cy, R, n, depth, rot) {
    var N = 220, d = "";
    for (var i = 0; i <= N; i++) {
      var t = (i / N) * Math.PI * 2;
      var r = R * (1 - depth + depth * Math.sqrt(Math.abs(Math.sin((n * (t + rot)) / 2))));
      d += (i ? "L" : "M") + f1(cx + r * Math.cos(t)) + " " + f1(cy + r * Math.sin(t));
    }
    return d + "Z";
  }

  // Eight-point star for flower centres (like the reference illustration)
  function starPath(cx, cy, R) {
    var d = "";
    for (var i = 0; i < 16; i++) {
      var r = i % 2 ? R * 0.32 : (i % 4 ? R * 0.62 : R);
      var t = (i / 16) * Math.PI * 2 - Math.PI / 2;
      d += (i ? "L" : "M") + f1(cx + r * Math.cos(t)) + " " + f1(cy + r * Math.sin(t));
    }
    return d + "Z";
  }

  // Angular, slightly flicked leaf: sharp shoulder on one side, soft belly on the other,
  // tip curling up (curl = -1..1). Drawn from (x,y) pointing at angle.
  function leafPath(x, y, ang, L, W, curl) {
    var c = Math.cos(ang), s = Math.sin(ang);
    function P(u, v) { return f1(x + u * c - v * s) + " " + f1(y + u * s + v * c); }
    var tipV = curl * W * 1.1;                                       // tip flicks sideways
    return "M" + P(0, 0) +
      " Q" + P(L * 0.06, -W * 0.9) + " " + P(L * 0.36, -W) +        // quick rise to a hard shoulder
      " L" + P(L * 0.62, -W * 0.7) +                                // straight facet
      " Q" + P(L * 0.86, -W * 0.38 + tipV * 0.4) + " " + P(L, tipV) + // sharp, flicked tip
      " Q" + P(L * 0.8, W * 0.62 + tipV * 0.3) + " " + P(L * 0.42, W * 0.82) + // belly
      " Q" + P(L * 0.12, W * 0.7) + " " + P(0, 0) + "Z";
  }
  function leafRib(x, y, ang, L, W, curl) {
    var c = Math.cos(ang), s = Math.sin(ang);
    function P(u, v) { return f1(x + u * c - v * s) + " " + f1(y + u * s + v * c); }
    return "M" + P(L * 0.05, 0) + " Q" + P(L * 0.55, -W * 0.05) + " " + P(L * 0.93, curl * W * 0.95);
  }
  // Curling tendril: leaves the stem at (x,y) heading `ang`, then spirals inward
  function tendrilPath(x, y, ang, R, dir) {
    var cx = x + Math.cos(ang) * R, cy = y + Math.sin(ang) * R;
    var th0 = Math.atan2(y - cy, x - cx), d = "";
    for (var i = 0; i <= 40; i++) {
      var t = i / 40, th = th0 + dir * t * Math.PI * 2.3, r = R * (1 - 0.82 * t);
      d += (i ? "L" : "M") + f1(cx + r * Math.cos(th)) + " " + f1(cy + r * Math.sin(th));
    }
    return d;
  }

  function radial(defs, id, cx, cy, R, stops) {
    var g = el("radialGradient", { id: id, gradientUnits: "userSpaceOnUse", cx: f1(cx), cy: f1(cy), r: f1(R) }, defs);
    stops.forEach(function (st) { el("stop", { offset: st[0], "stop-color": st[1] }, g); });
    return "url(#" + id + ")";
  }

  // Draws one bloom: overlapping layers of petals, colour bands, ink outline, lifted front layer
  function drawBloom(parent, defs, uid, fl, cx, cy, R) {
    var gid = uid + "-" + fl.id;
    var bloom = el("g", { "class": "bloom", filter: "url(#" + uid + "-grain)" }, parent);
    var line = { stroke: INK, "stroke-width": "1.3", "stroke-linejoin": "round" };
    function add(tag, attrs, to) { for (var k in line) attrs[k] = attrs[k] || line[k]; return el(tag, attrs, to); }
    var front = radial(defs, gid + "-f", cx, cy, R, fl.palette);

    if (fl.type === "daisy") {
      var back = radial(defs, gid + "-b", cx, cy, R * 1.02, fl.back || fl.palette);
      var step = (Math.PI * 2) / fl.n;
      var bg = el("g", {}, bloom);
      for (var i = 0; i < fl.n; i++) add("path", { d: petalPath(cx, cy, i * step + step / 2 - Math.PI / 2, R, R * fl.w * 0.9), fill: back }, bg);
      var fg = el("g", { filter: "url(#" + uid + "-lift)" }, bloom);
      for (var j = 0; j < fl.n; j++) add("path", { d: petalPath(cx, cy, j * step - Math.PI / 2, R * 0.82, R * fl.w * 0.8), fill: front }, fg);
      el("circle", { cx: f1(cx), cy: f1(cy), r: f1(R * 0.2), fill: front }, bloom);
    } else if (fl.type === "blossom") {
      var st = (Math.PI * 2) / fl.n;
      var outer = el("g", {}, bloom);
      for (var a = 0; a < fl.n; a++) add("path", { d: petalPath(cx, cy, a * st - Math.PI / 2, R, R * 0.66), fill: front }, outer);
      var inner = el("g", { filter: "url(#" + uid + "-lift)" }, bloom);
      for (var b = 0; b < fl.n; b++) add("path", { d: petalPath(cx, cy, b * st + st / 2 - Math.PI / 2, R * 0.55, R * 0.36), fill: front }, inner);
      el("circle", { cx: f1(cx), cy: f1(cy), r: f1(R * 0.16), fill: front }, bloom);
      add("path", { d: starPath(cx, cy, R * 0.3), fill: "#ffffff", "stroke-width": "1.1" }, bloom);
    } else if (fl.type === "scallop") {
      add("path", { d: scallopPath(cx, cy, R, fl.n, 0.12, 0), fill: front }, bloom);
      var ring = el("g", { filter: "url(#" + uid + "-lift)" }, bloom);
      add("path", { d: scallopPath(cx, cy, R * 0.68, fl.n - 2, 0.14, 0.2), fill: front }, ring);
    } else if (fl.type === "tulip") {
      var tg = radial(defs, gid + "-t", cx, cy + R * 0.35, R * 1.25, fl.palette);
      var up = -Math.PI / 2, base = cy + R * 0.75;
      add("path", { d: petalPath(cx, base, up, R * 1.7, R * 0.42), fill: tg }, bloom);
      add("path", { d: petalPath(cx - R * 0.08, base, up - 0.36, R * 1.5, R * 0.5), fill: tg }, bloom);
      add("path", { d: petalPath(cx + R * 0.08, base, up + 0.36, R * 1.5, R * 0.5), fill: tg }, bloom);
      var fr = el("g", { filter: "url(#" + uid + "-lift)" }, bloom);
      add("path", { d: petalPath(cx, base + R * 0.05, up, R * 1.32, R * 0.6), fill: tg }, fr);
    } else if (fl.type === "bud") {
      // Unopened bud: a closed green teardrop hugged by sepals — this project is still growing
      var bgr = radial(defs, gid + "-bud", cx - R * 0.2, cy - R * 0.1, R * 1.4, fl.palette);
      var sep = radial(defs, gid + "-sep", cx, cy + R * 0.6, R * 1.1, [[0, "#b9e06a"], [0.6, "#7fc24a"], [1, "#4f9a3a"]]);
      var GREEN = "#2e6a3b", root = cy + R * 0.8, upB = -Math.PI / 2;
      add("path", { d: petalPath(cx, root, upB, R * 1.75, R * 0.58), fill: bgr, stroke: GREEN }, bloom);
      add("path", { d: petalPath(cx + R * 0.05, root - R * 0.1, upB + 0.08, R * 1.45, R * 0.3), fill: "none", stroke: "#6fae3f", "stroke-width": "1.2" }, bloom);
      var sg = el("g", { filter: "url(#" + uid + "-lift)" }, bloom);
      add("path", { d: petalPath(cx, root, upB - 0.42, R * 1.05, R * 0.3), fill: sep, stroke: GREEN }, sg);
      add("path", { d: petalPath(cx, root, upB + 0.42, R * 1.05, R * 0.3), fill: sep, stroke: GREEN }, sg);
      add("path", { d: petalPath(cx, root + R * 0.04, upB, R * 0.8, R * 0.26), fill: sep, stroke: GREEN }, sg);
    }
    return bloom;
  }

  function defsFor(svg, uid) {
    var defs = el("defs", {}, svg);
    // Paper grain over the flowers
    var f = el("filter", { id: uid + "-grain", x: "-5%", y: "-5%", width: "110%", height: "110%", "color-interpolation-filters": "sRGB" }, defs);
    el("feTurbulence", { type: "fractalNoise", baseFrequency: "0.9", numOctaves: "2", seed: "7", stitchTiles: "stitch", result: "noise" }, f);
    el("feColorMatrix", { "in": "noise", type: "saturate", values: "0", result: "grey" }, f);
    var ct = el("feComponentTransfer", { "in": "grey", result: "grain" }, f);
    ["feFuncR", "feFuncG", "feFuncB"].forEach(function (fn) { el(fn, { type: "linear", slope: "0.26", intercept: "0.8" }, ct); });
    el("feFuncA", { type: "linear", slope: "0", intercept: "1" }, ct);
    el("feComposite", { "in": "grain", in2: "SourceAlpha", operator: "in", result: "grainIn" }, f);
    el("feBlend", { "in": "SourceGraphic", in2: "grainIn", mode: "multiply" }, f);

    // Soft shadow under front petals so layers read as overlapping (gives the 3D lift)
    var lift = el("filter", { id: uid + "-lift", x: "-20%", y: "-20%", width: "140%", height: "150%" }, defs);
    el("feGaussianBlur", { "in": "SourceAlpha", stdDeviation: "2.6", result: "b" }, lift);
    el("feOffset", { "in": "b", dy: "3", result: "o" }, lift);
    el("feComponentTransfer", { "in": "o", result: "shadow" }, lift).appendChild(
      (function () { var fa = document.createElementNS(NS, "feFuncA"); fa.setAttribute("type", "linear"); fa.setAttribute("slope", "0.28"); return fa; })());
    var m = el("feMerge", {}, lift);
    el("feMergeNode", { "in": "shadow" }, m);
    el("feMergeNode", { "in": "SourceGraphic" }, m);

    var leaf = el("radialGradient", { id: uid + "-leaf", cx: "18%", cy: "50%", r: "95%" }, defs);
    el("stop", { offset: "0%", "stop-color": "#7fc24a" }, leaf);
    el("stop", { offset: "45%", "stop-color": "#b4e15f" }, leaf);
    el("stop", { offset: "80%", "stop-color": "#d6f07c" }, leaf);
    el("stop", { offset: "100%", "stop-color": "#ecf8b0" }, leaf);
    return defs;
  }

  // ---------------------------------------------------------------- garden
  function buildGarden(root, mode) {
    var L = LAYOUTS[mode], uid = "g" + mode;
    root.innerHTML = "";
    var svg = el("svg", { viewBox: "0 0 " + L.w + " " + L.h, role: "group",
      "aria-label": "A garden of projects. Taller flowers are newer or larger projects." }, root);
    var defs = defsFor(svg, uid);
    var rand = rng(11);

    // Sky sparkles (the little four-point star from the reference)
    [[0.06, 0.16, 14], [0.52, 0.08, 10], [0.9, 0.12, 12]].forEach(function (s) {
      var x = s[0] * L.w, y = s[1] * L.h, r = s[2];
      el("path", { "class": "sparkle", d: "M" + x + " " + (y - r) + " Q" + x + " " + y + " " + (x + r) + " " + y + " Q" + x + " " + y + " " + x + " " + (y + r) +
        " Q" + x + " " + y + " " + (x - r) + " " + y + " Q" + x + " " + y + " " + x + " " + (y - r) + "Z" }, svg);
    });

    // Ground: wavy edge, extended well past both sides so it meets the full-width soil below
    var gy = L.ground, X0 = -1600, X1 = L.w + 1600, edge = "";
    for (var x = X0; x <= X1; x += 20) edge += (x === X0 ? "M" : " L") + x + " " + f1(gy + Math.sin(x / 70) * 4 + Math.sin(x / 23) * 2);
    var ground = el("g", {}, svg);
    el("path", { d: edge + " L" + X1 + " " + (L.h + 2) + " L" + X0 + " " + (L.h + 2) + "Z", "class": "ground-fill" }, ground);
    el("path", { d: edge, "class": "ground-edge" }, ground);
    // root crowns: each stem turns into a root that runs off the bottom into the soil section
    FLOWERS.forEach(function (fl) {
      var x = fl[mode].x, w = ROOT_W;
      el("path", { "class": "crown", d: "M" + (x - w * 0.75) + " " + gy + " Q" + (x - w / 2) + " " + (gy + 12) + " " + (x - w / 2) + " " + (L.h + 2) +
        " L" + (x + w / 2) + " " + (L.h + 2) + " Q" + (x + w / 2) + " " + (gy + 12) + " " + (x + w * 0.75) + " " + gy + "Z" }, ground);
    });

    // Flowers, back (tall) to front (short)
    var sorted = FLOWERS.slice().sort(function (a, b) { return b[mode].h - a[mode].h; });
    var flowerLayer = el("g", {}, svg);
    sorted.forEach(function (fl, idx) {
      var p = fl[mode];
      var bx = p.dx, by = -p.h;
      var base = el("g", { transform: "translate(" + p.x + " " + gy + ")" }, flowerLayer);
      var label = fl.lines.join(" ");
      var holder;
      holder = el("a", { "class": "flower is-link", "data-id": fl.id, href: fl.href, "aria-label": label + ", " + fl.year }, base);
      holder.setAttributeNS(XL, "xlink:href", fl.href);
      var sway = el("g", { "class": "sway", style: "animation-delay:-" + (idx * 1.7).toFixed(1) + "s; animation-duration:" + (7 + idx * 0.9).toFixed(1) + "s" }, holder);

      // stem: a flowing S-curve
      var swing = (idx % 2 ? -1 : 1) * (28 + rand() * 26);
      var P0 = [0, 0], P1 = [swing, by * 0.3], P2 = [bx - swing * 0.7, by * 0.68], P3 = [bx, by];
      function at(t) {
        var u = 1 - t;
        return [u * u * u * P0[0] + 3 * u * u * t * P1[0] + 3 * u * t * t * P2[0] + t * t * t * P3[0],
                u * u * u * P0[1] + 3 * u * u * t * P1[1] + 3 * u * t * t * P2[1] + t * t * t * P3[1]];
      }
      function tangent(t) { var a = at(Math.max(0, t - 0.01)), b = at(Math.min(1, t + 0.01)); return Math.atan2(b[1] - a[1], b[0] - a[0]); }
      var stemD = "M0 0 C" + f1(P1[0]) + " " + f1(P1[1]) + " " + f1(P2[0]) + " " + f1(P2[1]) + " " + f1(bx) + " " + f1(by);
      var plant = el("g", { filter: "url(#" + uid + "-grain)" }, sway);
      var GREEN_INK = "#2e6a3b";

      // tendrils (behind leaves)
      var nT = p.h > 260 ? 2 : 1;
      for (var k = 0; k < nT; k++) {
        var tt = 0.32 + k * 0.28, pt = at(tt), tg = tangent(tt);
        var side2 = (k + idx) % 2 ? 1 : -1;
        var tD = tendrilPath(pt[0], pt[1], tg + side2 * 1.1, 14 + rand() * 8 + p.h * 0.02, side2);
        el("path", { d: tD, fill: "none", stroke: GREEN_INK, "stroke-width": 4.4, "stroke-linecap": "round", "stroke-linejoin": "round" }, plant);
        el("path", { d: tD, fill: "none", stroke: "#a9dc5c", "stroke-width": 2, "stroke-linecap": "round", "stroke-linejoin": "round" }, plant);
      }
      el("path", { d: stemD, fill: "none", stroke: GREEN_INK, "stroke-width": L.stem + 2.4, "stroke-linecap": "round" }, plant);
      el("path", { d: stemD, fill: "none", stroke: "#93d052", "stroke-width": L.stem, "stroke-linecap": "round" }, plant);

      // leaves on short curved stalks, alternating sides, angled up and out
      var nLeaves = p.h > 300 ? 3 : 2;
      for (var i = 0; i < nLeaves; i++) {
        var t = 0.16 + i * (0.52 / nLeaves);
        var sp = at(t), tan = tangent(t);
        var side = (i + idx) % 2 ? -1 : 1;
        var ang = tan + side * (1.15 + rand() * 0.45);              // out from the stem, pointing upward
        var stalk = 10 + rand() * 6;
        var lx = sp[0] + Math.cos(ang) * stalk, ly = sp[1] + Math.sin(ang) * stalk;
        var len = Math.min(118, 52 + p.h * 0.13), wid = len * 0.24, curl = -side * (0.55 + rand() * 0.45);
        var stalkD = "M" + f1(sp[0]) + " " + f1(sp[1]) + " Q" + f1(sp[0] + Math.cos(ang - side * 0.4) * stalk * 0.6) + " " + f1(sp[1] + Math.sin(ang - side * 0.4) * stalk * 0.6) + " " + f1(lx) + " " + f1(ly);
        el("path", { d: stalkD, fill: "none", stroke: GREEN_INK, "stroke-width": 4.6, "stroke-linecap": "round" }, plant);
        el("path", { d: stalkD, fill: "none", stroke: "#93d052", "stroke-width": 2.4, "stroke-linecap": "round" }, plant);
        el("path", { d: leafPath(lx, ly, ang, len, wid, curl), fill: "url(#" + uid + "-leaf)", stroke: GREEN_INK, "stroke-width": "1.3", "stroke-linejoin": "round" }, plant);
        el("path", { d: leafRib(lx, ly, ang, len, wid, curl), fill: "none", stroke: "#6fae3f", "stroke-width": "1.3", "stroke-linecap": "round" }, plant);
      }
      // bloom
      drawBloom(sway, defs, uid, fl, bx, by, p.r);

      // hit area + focus ring
      el("circle", { cx: f1(bx), cy: f1(by), r: f1(p.r * 1.02), fill: "transparent" }, sway);
      el("circle", { "class": "focus-ring", cx: f1(bx), cy: f1(by), r: f1(p.r * 1.16) }, sway);

    });

    // little grass tufts along the edge
    var tufts = el("g", { "class": "tufts" }, svg);
    for (var tx = 30; tx < L.w; tx += 55 + rand() * 60) {
      var ty0 = gy + Math.sin(tx / 70) * 4;
      for (var b = -1; b <= 1; b++) {
        el("path", { d: "M" + f1(tx + b * 3) + " " + f1(ty0 + 2) + " q" + f1(b * 4) + " -8 " + f1(b * 7 + (rand() - 0.5) * 3) + " -" + f1(10 + rand() * 8) }, tufts);
      }
    }
    // Plant markers: a little sign on a stake for each flower, spread so none overlap
    placeMarkers(svg, mode, L, gy);

    // "dig down" cue
    var cue = el("text", { "class": "dig-cue", x: L.w / 2, y: f1(gy + (L.h - gy) * 0.62) }, svg);
    cue.textContent = "dig in ↓";
  }


  // ---------------------------------------------------------------- plant markers
  function placeMarkers(svg, mode, L, gy) {
    var stakes = el("g", { "class": "markers" }, svg);   // all stakes sit behind all boards
    var layer = el("g", { "class": "markers" }, svg);
    var size = mode === "tall" ? 21 : 19;
    var padX = size * 0.65, padY = size * 0.45, gap = mode === "tall" ? 8 : 12;
    var items = FLOWERS.map(function (fl) {
      var g = el("a", { "class": "marker", "data-id": fl.id, href: fl.href, tabindex: "-1", "aria-hidden": "true" }, layer);
      g.setAttributeNS(XL, "xlink:href", fl.href);
      var stake = el("rect", { "class": "stake", width: 5, rx: 2 }, el("g", { "class": "marker", "data-id": fl.id }, stakes));
      var board = el("rect", { "class": "board", rx: 9 }, g);
      var text = el("text", { "class": "marker-text" }, g);
      fl.lines.forEach(function (line, j) {
        var ts = el("tspan", { "class": "title", x: 0, dy: j ? f1(size * 1.15) : "0", style: "font-size:" + size + "px" }, text);
        ts.textContent = line;
      });
      var meta = el("tspan", { "class": fl.status ? "soon" : "meta", x: 0, dy: f1(size * 1.2), style: "font-size:" + f1(size * 0.74) + "px" }, text);
      meta.textContent = fl.year;
      var bb = text.getBBox();
      var w = Math.max(bb.width, 40) + padX * 2, h = bb.height + padY * 2;
      return { fl: fl, g: g, stake: stake, board: board, text: text, bb: bb, w: w, h: h, x: fl[mode].x };
    });

    // Rows: one row on desktop, two staggered rows on phones
    var rows = mode === "tall" ? 2 : 1;
    var sorted = items.slice().sort(function (a, b) { return a.x - b.x; });
    var maxH = 0; items.forEach(function (it) { maxH = Math.max(maxH, it.h); });
    for (var r = 0; r < rows; r++) {
      var row = sorted.filter(function (_, i) { return i % rows === r; });
      // 1-D relaxation: push overlapping neighbours apart, keep inside the canvas
      for (var iter = 0; iter < 80; iter++) {
        for (var i = 0; i < row.length - 1; i++) {
          var A = row[i], B = row[i + 1], need = (A.w + B.w) / 2 + gap, have = B.x - A.x;
          if (have < need) { var push = (need - have) / 2; A.x -= push; B.x += push; }
        }
        row.forEach(function (it) { it.x = Math.max(it.w / 2 + 8, Math.min(L.w - it.w / 2 - 8, it.x)); });
      }
      var lift = 26 + r * (maxH + 14);
      row.forEach(function (it) {
        var top = gy - lift - it.h;
        it.board.setAttribute("x", f1(it.x - it.w / 2)); it.board.setAttribute("y", f1(top));
        it.board.setAttribute("width", f1(it.w)); it.board.setAttribute("height", f1(it.h));
        it.stake.setAttribute("x", f1(it.x - 2.5)); it.stake.setAttribute("y", f1(top + it.h - 4));
        it.stake.setAttribute("height", f1(lift + 14));
        it.text.setAttribute("transform", "translate(" + f1(it.x) + " " + f1(top + padY - it.bb.y) + ")");
      });
    }
  }

  // ---------------------------------------------------------------- roots
  // geo = { left, width } of the drawn garden, relative to the soil section,
  // so every root starts exactly under its flower at any screen size.
  function rootX(fl, mode, geo, y, seed) {
    var x0 = geo.left + (fl[mode].x / LAYOUTS[mode].w) * geo.width;
    var amp = Math.min(40, geo.width * 0.035) * Math.min(1, y / 160);
    return x0 + amp * Math.sin(y / 140 + seed) + amp * 0.5 * Math.sin(y / 53 + seed * 2);
  }

  function taper(points, w0, w1) {
    // points: [[x,y]...] → closed tapered outline
    var left = [], right = [], n = points.length;
    for (var i = 0; i < n; i++) {
      var p = points[i], q = points[Math.min(n - 1, i + 1)], o = points[Math.max(0, i - 1)];
      var dx = q[0] - o[0], dy = q[1] - o[1], len = Math.sqrt(dx * dx + dy * dy) || 1;
      var w = (w0 + (w1 - w0) * (i / (n - 1))) / 2;
      left.push([p[0] - (dy / len) * w, p[1] + (dx / len) * w]);
      right.push([p[0] + (dy / len) * w, p[1] - (dx / len) * w]);
    }
    var pts = left.concat(right.reverse());
    return pts.map(function (P, j) { return (j ? "L" : "M") + f1(P[0]) + " " + f1(P[1]); }).join("") + "Z";
  }

  function buildRoots(holder, section, mode, gardenSvg) {
    var W = section.clientWidth, H = section.scrollHeight;
    if (!W || !H) return;
    var geo = { left: 0, width: W };
    if (gardenSvg && gardenSvg.getBoundingClientRect) {
      // The garden may be scaled by the scroll effect; use its untransformed width,
      // centred where it is now (the scale keeps the horizontal centre fixed).
      var gr = gardenSvg.getBoundingClientRect(), sr = section.getBoundingClientRect();
      var w = gardenSvg.parentNode.clientWidth || gr.width;
      if (gr.width) geo = { left: gr.left + gr.width / 2 - w / 2 - sr.left, width: w };
    }
    holder.innerHTML = "";
    var svg = el("svg", { width: W, height: H, viewBox: "0 0 " + W + " " + H, "aria-hidden": "true", focusable: "false" }, holder);
    var rand = rng(5);
    var netTop = 30;
    var netH = Math.min(520, Math.max(380, H * 0.16));

    var rootsG = el("g", { "class": "roots" }, svg);
    var seeds = {};
    FLOWERS.forEach(function (fl, i) {
      var seed = i * 1.9 + 0.7;
      seeds[fl.id] = seed;
      var depth = H * (0.55 + 0.4 * (fl[mode].h / 620));
      depth = Math.min(H - 20, depth);
      var pts = [];
      for (var y = 0; y <= depth; y += 18) pts.push([rootX(fl, mode, geo, y, seed), y]);
      var w0 = ROOT_W * (geo.width / LAYOUTS[mode].w);
      el("path", { d: taper(pts, w0, 1.5) }, rootsG);
    });

    // Rhizomes: skill links between roots, stacked through the top of the soil
    var linkG = el("g", { "class": "rhizomes" }, svg);
    var labelG = el("g", { "class": "rhizome-labels" }, svg);
    var step = netH / (THREADS.length + 1);
    THREADS.forEach(function (t, i) {
      var skill = t[0], ids = t[1];
      var y = netTop + step * (i + 1);
      var xs = ids.map(function (id) { return rootX(byId[id], mode, geo, y, seeds[id]); });
      var ax = Math.min.apply(null, xs), bx = Math.max.apply(null, xs);
      var sag = Math.min(28, (bx - ax) * 0.08);
      var attrs = { "class": "rhizome", "data-ids": ids.join(" "), "data-skill": skill };
      var g = el("g", attrs, linkG);
      var dpath = "M" + f1(ax) + " " + f1(y) + " C" + f1(ax + (bx - ax) * 0.3) + " " + f1(y + sag) + " " + f1(ax + (bx - ax) * 0.7) + " " + f1(y + sag) + " " + f1(bx) + " " + f1(y);
      el("path", { "class": "rh-under", d: dpath }, g);
      el("path", { "class": "rh-over", d: dpath }, g);
      // a knot on every root the skill passes through
      xs.forEach(function (x) {
        var u = (x - ax) / ((bx - ax) || 1);
        el("circle", { cx: f1(x), cy: f1(y + sag * 3 * u * (1 - u)), r: 3.4 }, g);
      });
      // plain text at the midpoint (not on the path) so short rhizomes never clip their label
      var lg = el("g", attrs, labelG);
      var text = el("text", { x: f1((ax + bx) / 2), y: f1(y + sag * 0.75 - 8), "text-anchor": "middle" }, lg);
      text.textContent = skill;
    });
    return { net: netTop + netH + 24 };
  }

  // ---------------------------------------------------------------- wiring
  function init() {
    var garden = document.getElementById("garden");
    var soil = document.getElementById("soil");
    var rootsHolder = document.getElementById("roots");
    if (!garden || !document.createElementNS) return;
    var mq = window.matchMedia ? window.matchMedia("(max-width: 640px)") : null;
    var mode = null, lastW = 0, lastH = 0, raf = 0;

    function safe(fn) { try { fn(); } catch (e) { if (window.console) console.error("Garden failed:", e); } }

    function renderGarden() {
      var m = mq && mq.matches ? "tall" : "wide";
      if (m === mode) return;
      mode = m;
      safe(function () { buildGarden(garden, mode); });
      lastW = 0; renderRoots();
      geo = null;                                       // new drawing: re-measure before the next frame
    }
    function renderRoots() {
      if (!soil || !rootsHolder) return;
      var W = soil.clientWidth, H = soil.scrollHeight;
      if (W === lastW && Math.abs(H - lastH) < 4) return;
      if (!garden.querySelector("svg")) return;
      lastW = W; lastH = H;
      safe(function () {
        var r = buildRoots(rootsHolder, soil, mode, garden.querySelector("svg"));
        if (r) soil.style.setProperty("--net", r.net + "px");
      });
    }
    function schedule() { cancelAnimationFrame(raf); raf = requestAnimationFrame(renderRoots); }

    // Scroll choreography: p = how far through the landing stage you've scrolled (0 → 1).
    // The garden grows and rises; the intro text shrinks, stays centred between the header and
    // the top of the flowers, and fades out as the soil rises (gone once the soil fills the
    // bottom quarter of the screen).
    // Performance: everything is measured once (on load, resize, font load, redraw or a tuner
    // change), so each scroll frame does a single layout read and then only writes transforms
    // and opacity on two elements, which the browser can hand straight to the GPU.
    var stage = document.getElementById("stage");
    var gardenBox = garden.parentNode;                 // the element that is scaled
    var hero = document.querySelector(".garden-hero");
    var hint = hero && hero.querySelector(".hero-hint");
    var sub = hero && hero.querySelector("p");
    var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    var header = document.querySelector(".site-header");
    var geo = null, lastKey = "", lastP = -1, ticking = false;
    var HERO_END = 0.55;   // text size at the end of the stage, before it's squeezed to fit
    var GAP = 16;          // breathing room above and below the text
    function cssNum(name, fallback) { var v = parseFloat(getComputedStyle(document.body).getPropertyValue(name)); return isNaN(v) ? fallback : v; }
    function clamp01(x) { return Math.min(1, Math.max(0, x)); }
    function measure() {
      var h = header ? header.offsetHeight : 0;
      document.body.style.setProperty("--hdr", h + "px");   // sticky header: the stage pins just below it
      var prev = gardenBox.style.transform;
      gardenBox.style.transform = "none";                   // measure the garden at full size
      var gb = gardenBox.getBoundingClientRect(), top = Infinity;
      garden.querySelectorAll(".bloom").forEach(function (b) { top = Math.min(top, b.getBoundingClientRect().top); });
      gardenBox.style.transform = prev;
      var inner = hero.parentNode;
      geo = {
        hdr: h, innerH: inner.clientHeight, innerW: inner.clientWidth, gardenH: gb.height,
        bloomTop: isFinite(top) ? top - gb.top : gb.height * 0.5,   // highest bloom, down from the garden's top
        natH: hero.offsetHeight, natW: sub ? sub.offsetWidth : hero.offsetWidth,
        s0: cssNum("--s0", 0.86), gy: cssNum("--garden-y", 0), heroY: cssNum("--hero-y", 0), heroX: cssNum("--hero-x", 0)
      };
      lastKey = "";
    }
    function updateP() {
      ticking = false;
      if (!stage || !hero || reduce) return;
      try {
        if (!geo) measure();
        var vh = window.innerHeight, h = geo.hdr;
        var r = stage.getBoundingClientRect();              // the only layout read per frame, before any writes
        var span = r.height - (vh - h);
        var p = span > 0 ? clamp01((h - r.top) / span) : 1;
        var fade = clamp01((vh - r.bottom) / (vh * 0.25));
        var key = p.toFixed(4) + "|" + fade.toFixed(3);
        if (key === lastKey) return;
        lastKey = key;
        if (peek && p !== lastP) peek.classList.remove("is-on");   // don't leave a preview floating mid-scroll
        lastP = p;

        // Garden: pinned at the bottom, grows from its starting size and rises
        var gs = geo.s0 + (1 - geo.s0) * p, gty = (1 - p) * (20 + geo.gy);
        gardenBox.style.transform = "translateY(" + gty.toFixed(1) + "px) scale(" + gs.toFixed(4) + ")";

        // Intro text: centred in the space above the highest bloom
        var flowerTop = geo.innerH - (geo.gardenH - geo.bloomTop) * gs + gty;
        var avail = Math.max(40, flowerTop - GAP * 2);
        var scale = Math.max(0.3, Math.min(1 - (1 - HERO_END) * p, avail / geo.natH));
        var ty = GAP + (avail - geo.natH * scale) / 2 + (1 - p) * geo.heroY;
        var room = Math.max(0, geo.innerW / 2 - 16 - (geo.natW * scale) / 2);   // sideways nudge stays on screen
        var tx = Math.max(-room, Math.min(room, geo.heroX));
        hero.style.transform = "translate(" + tx.toFixed(1) + "px, " + ty.toFixed(1) + "px) scale(" + scale.toFixed(4) + ")";
        hero.style.opacity = (1 - fade).toFixed(3);
        if (hint) hint.style.opacity = (0.9 * clamp01(1 - p / 0.35)).toFixed(3);   // fades slowly as you start scrolling
      } catch (e) { /* leave the text where CSS puts it */ }
    }
    function onScroll() { if (!ticking) { ticking = true; requestAnimationFrame(updateP); } }
    function remeasure() { geo = null; onScroll(); }
    // Pause the flowers' sway while scrolling, so the garden isn't redrawn on every frame
    var docEl = document.documentElement, swayTimer = 0;
    function pauseSway() {
      if (!docEl.classList.contains("is-scrolling")) docEl.classList.add("is-scrolling");
      clearTimeout(swayTimer);
      swayTimer = setTimeout(function () { docEl.classList.remove("is-scrolling"); }, 200);
    }
    window.addEventListener("scroll", function () { pauseSway(); onScroll(); }, { passive: true });
    window.addEventListener("resize", remeasure);
    window.addEventListener("garden:tune", remeasure);  // tuner sliders
    renderGarden(); remeasure();
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { mode = null; renderGarden(); remeasure(); });
    if (mq) { if (mq.addEventListener) mq.addEventListener("change", renderGarden); else if (mq.addListener) mq.addListener(renderGarden); }
    if (window.ResizeObserver && soil) new ResizeObserver(schedule).observe(soil);
    else window.addEventListener("resize", schedule);
    window.addEventListener("load", schedule); // images change the soil height once loaded

    // Hover a flower → light up its rhizomes
    function highlight(id) {
      var on = !!id;
      document.documentElement.classList.toggle("root-focus", on);
      var els = document.querySelectorAll(".rhizome");
      for (var i = 0; i < els.length; i++) {
        var hot = on && (" " + els[i].getAttribute("data-ids") + " ").indexOf(" " + id + " ") > -1;
        els[i].classList.toggle("is-hot", hot);
      }
    }
    function hostOf(e) { return e.target.closest ? e.target.closest(".flower, .marker") : null; }
    // Photo preview card: floats up beside the bloom on hover / keyboard focus
    var host = (garden.closest && garden.closest(".stage-inner")) || garden.parentNode, peek = null, peekImg = null, peekCap = null;
    function ensurePeek() {
      if (peek) return;
      peek = document.createElement("div");
      peek.className = "peek";
      peek.setAttribute("aria-hidden", "true");
      peekImg = document.createElement("img");
      peekImg.alt = "";
      peekImg.decoding = "async";
      peekCap = document.createElement("span");
      peek.appendChild(peekImg); peek.appendChild(peekCap);
      host.appendChild(peek);
    }
    function showPeek(id) {
      var fl = byId[id];
      if (!fl || !fl.photo) { if (peek) peek.classList.remove("is-on"); return; }
      ensurePeek();
      if (peekImg.getAttribute("src") !== fl.photo.src) {
        peekImg.src = fl.photo.src; peekImg.width = fl.photo.w; peekImg.height = fl.photo.h;
      }
      peekCap.textContent = fl.lines.join(" ") + " · " + fl.year;
      var bloomEl = garden.querySelector('.flower[data-id="' + id + '"] .bloom');
      if (!bloomEl) return;
      var hr = host.getBoundingClientRect(), br = bloomEl.getBoundingClientRect();
      var maxImgH = Math.min(230, hr.height * 0.36);
      var cardW = Math.min(300, Math.max(150, hr.width * 0.24), maxImgH * (fl.photo.w / fl.photo.h) + 16);
      var cardH = (cardW - 16) * (fl.photo.h / fl.photo.w) + 42;
      var cx = br.left - hr.left + br.width / 2;
      var left, top;
      if (br.top - hr.top > cardH + 16) {           // room above the bloom
        left = cx - cardW / 2; top = br.top - hr.top - cardH - 10;
      } else {                                       // otherwise beside it
        var right = br.right - hr.left + 12;
        left = right + cardW < hr.width ? right : br.left - hr.left - cardW - 12;
        top = br.top - hr.top + br.height / 2 - cardH / 2;
      }
      left = Math.max(8, Math.min(hr.width - cardW - 8, left));
      top = Math.max(8, top);
      peek.style.width = cardW + "px";
      peek.style.left = left + "px";
      peek.style.top = top + "px";
      peek.classList.add("is-on");
    }

    function setHot(id) {
      highlight(id);
      showPeek(id);
      var all = garden.querySelectorAll(".flower, .marker");
      for (var i = 0; i < all.length; i++) all[i].classList.toggle("is-hot", !!id && all[i].getAttribute("data-id") === id);
    }
    garden.addEventListener("mouseover", function (e) { var h = hostOf(e); setHot(h ? h.getAttribute("data-id") : null); });
    garden.addEventListener("mouseleave", function () { setHot(null); });
    garden.addEventListener("focusin", function (e) { var h = hostOf(e); if (h) setHot(h.getAttribute("data-id")); });
    garden.addEventListener("focusout", function () { setHot(null); });
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
