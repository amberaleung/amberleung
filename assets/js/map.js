/*
  Project map — organic blobs joined by skill threads.
  No dependencies. If this script fails, the project index on the page still works.

  To edit: change PROJECTS / THREADS / TUBES below.
    r      — blob size (bigger = more recent / bigger project)
    wide   — [x, y] position on desktop (canvas 1200 x 660)
    tall   — [x, y] position on phones  (canvas 600 x 1140)
    href   — page link, or null to show "coming soon"
*/
(function () {
  "use strict";

  var PROJECTS = [
    { id: "pyw", lines: ["Pulling", "Your Weight"], year: "2026", href: "projects/pulling-your-weight.html",
      color: "#b3c796", r: 122, shape: [7, 0.11, 0.3, 2, 0.04], wide: [250, 330], tall: [205, 200] },
    { id: "stamp", lines: ["Stamping", "Time"], year: "2025", href: "projects/stamping-time.html",
      color: "#d095aa", r: 104, shape: [3, 0.15, 1.1, 5, 0.03], wide: [560, 175], tall: [430, 420] },
    { id: "tea", lines: ["twen-tea"], year: "2025", href: "projects/twen-tea.html",
      color: "#f1c79b", r: 92, shape: [4, 0.12, 0.2, 7, 0.02], wide: [575, 485], tall: [175, 590] },
    { id: "jacket", lines: ["Sustainable", "Jacket Filling"], year: "2025", href: "projects/sustainable-jacket-filling.html",
      color: "#a6cad8", r: 98, shape: [5, 0.05, 0.9, 2, 0.05], wide: [860, 410], tall: [405, 780] },
    { id: "hab", lines: ["High Altitude", "Balloon Payloads"], year: "2023–25", href: "projects/hab-payloads.html",
      color: "#c0afd6", r: 100, shape: [6, 0.07, 0.5, 3, 0.03], wide: [1000, 175], tall: [430, 990] },
    { id: "chess", lines: ["Chess-", "To-Go!"], year: "2025", href: "projects/chess-to-go.html",
      color: "#ecdb98", r: 66, shape: [4, 0.2, 0.8, 8, 0.02], wide: [1080, 525], tall: [175, 1120] }
  ];

  // Skills shared between projects: [from, to, label, [bend on desktop, bend on phones]]
  var THREADS = [
    ["pyw", "stamp", "FEA", [40, 40]],
    ["pyw", "hab", "mass optimization", [-430, -330]],
    ["pyw", "tea", "design for manufacturing", [30, 40]],
    ["tea", "chess", "machining & tolerancing", [60, 40]],
    ["stamp", "hab", "modular design", [50, -210]],
    ["stamp", "jacket", "prototyping", [-40, 40]],
    ["hab", "jacket", "testing", [30, 30]],
    ["hab", "chess", "laser cutting", [-50, 40]]
  ];

  // Decorative membranes that melt into the blobs: [from, to, bend, "wide" = desktop only]
  var TUBES = [
    ["pyw", "stamp", -60],
    ["pyw", "tea", 70],
    ["tea", "jacket", -30],
    ["jacket", "chess", 40],
    ["stamp", "hab", -70, "wide"],
    ["jacket", "hab", 30, "tall"]
  ];

  var LAYOUTS = {
    wide: { w: 1200, h: 660, font: 19, thread: 13, tube: 13 },
    tall: { w: 600, h: 1220, font: 22, thread: 15, tube: 12 }
  };

  var NS = "http://www.w3.org/2000/svg";
  var byId = {};
  PROJECTS.forEach(function (p) { byId[p.id] = p; });

  function el(name, attrs, parent) {
    var n = document.createElementNS(NS, name);
    for (var k in attrs) if (Object.prototype.hasOwnProperty.call(attrs, k)) n.setAttribute(k, attrs[k]);
    if (parent) parent.appendChild(n);
    return n;
  }

  // Organic outline: a circle wobbled by two sine waves.
  function blobPath(cx, cy, R, s) {
    var k1 = s[0], a1 = s[1], ph = s[2], k2 = s[3], a2 = s[4];
    var N = 160, d = "";
    for (var i = 0; i <= N; i++) {
      var t = (i / N) * Math.PI * 2;
      var r = R * (1 + a1 * Math.sin(k1 * t + ph) + a2 * Math.sin(k2 * t + ph * 2));
      var x = cx + r * Math.cos(t), y = cy + r * Math.sin(t);
      d += (i ? "L" : "M") + x.toFixed(1) + " " + y.toFixed(1);
    }
    return d + "Z";
  }

  // Quadratic curve between two points; always runs left→right so text reads upright.
  function ctrl(a, b, bend) {
    var p = a, q = b;
    if (q[0] < p[0]) { p = b; q = a; bend = -bend; }
    var mx = (p[0] + q[0]) / 2, my = (p[1] + q[1]) / 2;
    var dx = q[0] - p[0], dy = q[1] - p[1], len = Math.sqrt(dx * dx + dy * dy) || 1;
    return { p: p, q: q, c: [mx - (dy / len) * bend, my + (dx / len) * bend], swapped: p !== a };
  }
  function curve(a, b, bend) {
    var k = ctrl(a, b, bend);
    return "M" + k.p[0] + " " + k.p[1] + " Q" + k.c[0].toFixed(1) + " " + k.c[1].toFixed(1) + " " + k.q[0] + " " + k.q[1];
  }
  // Label path: the same curve as a polyline, plus where the open gap between
  // the two blobs is centred (as a % of length) so the label sits in clear space.
  function labelPath(a, b, ra, rb, bend) {
    var k = ctrl(a, b, bend);
    var rp = k.swapped ? rb : ra, rq = k.swapped ? ra : rb;
    function pt(t) {
      var u = 1 - t;
      return [u * u * k.p[0] + 2 * u * t * k.c[0] + t * t * k.q[0], u * u * k.p[1] + 2 * u * t * k.c[1] + t * t * k.q[1]];
    }
    function dist(x, y) { return Math.sqrt((x[0] - y[0]) * (x[0] - y[0]) + (x[1] - y[1]) * (x[1] - y[1])); }
    var N = 100, pts = [], acc = [0], total = 0, gapStart = -1, gapEnd = -1;
    for (var i = 0; i <= N; i++) {
      var P = pt(i / N);
      if (i) { total += dist(P, pts[i - 1]); acc.push(total); }
      pts.push(P);
      if (dist(P, k.p) > rp && dist(P, k.q) > rq) { if (gapStart < 0) gapStart = i; gapEnd = i; }
    }
    var mid = gapStart < 0 ? N / 2 : Math.round((gapStart + gapEnd) / 2);
    return {
      d: pts.map(function (P, j) { return (j ? "L" : "M") + P[0].toFixed(1) + " " + P[1].toFixed(1); }).join(""),
      offset: total ? ((acc[mid] / total) * 100).toFixed(1) + "%" : "50%"
    };
  }

  function build(root, mode) {
    var L = LAYOUTS[mode];
    var uid = "m" + mode;
    root.innerHTML = "";

    var svg = el("svg", {
      viewBox: "0 0 " + L.w + " " + L.h,
      role: "group",
      "aria-label": "Map of projects. Larger shapes are more recent or larger projects; threads show shared skills."
    }, root);

    var defs = el("defs", {}, svg);

    // Gooey filter: melts blobs + tubes together, adds a fine outline and paper grain.
    var f = el("filter", { id: uid + "-goo", x: "-10%", y: "-10%", width: "120%", height: "120%", "color-interpolation-filters": "sRGB" }, defs);
    el("feGaussianBlur", { "in": "SourceGraphic", stdDeviation: "9", result: "blur" }, f);
    el("feColorMatrix", { "in": "blur", mode: "matrix", values: "1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 24 -10", result: "goo" }, f);
    el("feComposite", { "in": "SourceGraphic", in2: "goo", operator: "atop", result: "fill" }, f);
    el("feTurbulence", { type: "fractalNoise", baseFrequency: "0.85", numOctaves: "2", seed: "4", stitchTiles: "stitch", result: "noise" }, f);
    el("feColorMatrix", { "in": "noise", type: "saturate", values: "0", result: "grey" }, f);
    var ct = el("feComponentTransfer", { "in": "grey", result: "grain" }, f);
    ["feFuncR", "feFuncG", "feFuncB"].forEach(function (fn) { el(fn, { type: "linear", slope: "0.32", intercept: "0.74" }, ct); });
    el("feFuncA", { type: "linear", slope: "0", intercept: "1" }, ct);
    el("feComposite", { "in": "grain", in2: "goo", operator: "in", result: "grainIn" }, f);
    el("feBlend", { "in": "fill", in2: "grainIn", mode: "multiply", result: "textured" }, f);
    el("feMorphology", { "in": "goo", operator: "dilate", radius: "1.4", result: "fat" }, f);
    el("feFlood", { "flood-color": "#6d5a63", "flood-opacity": "0.85", result: "ink" }, f);
    el("feComposite", { "in": "ink", in2: "fat", operator: "in", result: "outline" }, f);
    var merge = el("feMerge", {}, f);
    el("feMergeNode", { "in": "outline" }, merge);
    el("feMergeNode", { "in": "textured" }, merge);

    // Per-blob radial gradients: pale sky core, colour at the rim (like watercolour).
    PROJECTS.forEach(function (p) {
      var g = el("radialGradient", { id: uid + "-g-" + p.id, cx: "50%", cy: "50%", r: "55%" }, defs);
      el("stop", { offset: "0%", "stop-color": "#e6f1f4" }, g);
      el("stop", { offset: "30%", "stop-color": "#eef3ef" }, g);
      el("stop", { offset: "70%", "stop-color": p.color, "stop-opacity": "0.8" }, g);
      el("stop", { offset: "100%", "stop-color": p.color }, g);
    });

    // --- Threads (under blobs) ---
    var threadLayer = el("g", { "class": "threads" }, svg);
    var threadEls = [];
    var labelJobs = [];
    THREADS.forEach(function (t, i) {
      var A = byId[t[0]], B = byId[t[1]];
      var bend = t[3][mode === "tall" ? 1 : 0];
      var attrs = { "class": "thread", "data-a": t[0], "data-b": t[1], "data-skill": t[2] };
      var g = el("g", attrs, threadLayer);
      var id = uid + "-t" + i;
      el("path", { d: curve(A[mode], B[mode], bend), "stroke-dasharray": "2 5" }, g);
      var lp = labelPath(A[mode], B[mode], A.r * 1.12, B.r * 1.12, bend);
      el("path", { id: id, d: lp.d }, defs);
      threadEls.push(g);
      labelJobs.push({ id: id, attrs: attrs, text: t[2], offset: lp.offset });
    });

    // --- Blobs + tubes, melted together by the goo filter ---
    var goo = el("g", { filter: "url(#" + uid + "-goo)" }, svg);
    TUBES.forEach(function (t, i) {
      if (t[3] && t[3] !== mode) return;
      var A = byId[t[0]], B = byId[t[1]];
      var gid = uid + "-tube" + i;
      var lg = el("linearGradient", { id: gid, gradientUnits: "userSpaceOnUse",
        x1: A[mode][0], y1: A[mode][1], x2: B[mode][0], y2: B[mode][1] }, defs);
      el("stop", { offset: "0%", "stop-color": A.color }, lg);
      el("stop", { offset: "100%", "stop-color": B.color }, lg);
      el("path", { d: curve(A[mode], B[mode], t[2]), fill: "none", stroke: "url(#" + gid + ")",
        "stroke-width": L.tube, "stroke-linecap": "round" }, goo);
    });
    var shapeById = {};
    PROJECTS.forEach(function (p) {
      var c = p[mode];
      shapeById[p.id] = el("path", { "class": "shape", d: blobPath(c[0], c[1], p.r, p.shape), fill: "url(#" + uid + "-g-" + p.id + ")" }, goo);
    });

    // Thread labels sit above the blobs, with a white halo, so they never get hidden.
    var labelLayer = el("g", { "class": "thread-labels" }, svg);
    labelJobs.forEach(function (j) {
      var g = el("g", j.attrs, labelLayer);
      var text = el("text", { dy: "-5", style: "font-size:" + L.thread + "px" }, g);
      var tp = el("textPath", { href: "#" + j.id, startOffset: j.offset, "text-anchor": "middle" }, text);
      tp.setAttributeNS("http://www.w3.org/1999/xlink", "xlink:href", "#" + j.id);
      tp.textContent = j.text;
      threadEls.push(g);
    });

    // --- Interactive layer: invisible hit areas + labels (crisp, outside the filter) ---
    var top = el("g", {}, svg);
    var blobEls = [];
    PROJECTS.forEach(function (p) {
      var c = p[mode];
      var label = p.lines.join(" ");
      var wrap;
      if (p.href) {
        wrap = el("a", { "class": "map-blob map-link", href: p.href, "data-id": p.id, "aria-label": label + ", " + p.year }, top);
        wrap.setAttributeNS("http://www.w3.org/1999/xlink", "xlink:href", p.href);
      } else {
        wrap = el("g", { "class": "map-blob", "data-id": p.id, tabindex: "0", role: "img", "aria-label": label + ", " + p.year + " — page coming soon" }, top);
      }
      el("path", { d: blobPath(c[0], c[1], p.r * 1.04, p.shape), fill: "transparent" }, wrap);
      el("path", { "class": "focus-ring", d: blobPath(c[0], c[1], p.r * 1.14, p.shape) }, wrap);

      var size = Math.max(14, Math.min(L.font * 1.25, L.font * (p.r / 100)));
      var n = p.lines.length;
      var text = el("text", { "class": "map-label", x: c[0], y: c[1], "aria-hidden": "true" }, wrap);
      var startY = c[1] - ((n - 1) * size * 1.1) / 2 - size * 0.25;
      p.lines.forEach(function (line, i) {
        var ts = el("tspan", { "class": "title", x: c[0], y: (startY + i * size * 1.1).toFixed(1), style: "font-size:" + size.toFixed(1) + "px" }, text);
        ts.textContent = line;
      });
      var meta = el("tspan", { "class": p.href ? "meta" : "soon", x: c[0], y: (startY + n * size * 1.1 + 4).toFixed(1), style: "font-size:" + (size * 0.68).toFixed(1) + "px" }, text);
      meta.textContent = p.href ? p.year : p.year + " · soon";
      blobEls.push(wrap);

      // Hover / focus → highlight this blob's threads + skills
      var on = function () { highlight({ id: p.id }); };
      var off = function () { highlight(null); };
      wrap.addEventListener("mouseenter", on);
      wrap.addEventListener("mouseleave", off);
      wrap.addEventListener("focus", on);
      wrap.addEventListener("blur", off);
      wrap.addEventListener("touchstart", on, { passive: true });
    });

    // --- Skill chips ---
    var skills = [];
    THREADS.forEach(function (t) { if (skills.indexOf(t[2]) < 0) skills.push(t[2]); });
    var ul = document.createElement("ul");
    ul.className = "skills";
    ul.setAttribute("aria-label", "Skills that connect projects");
    var chipEls = {};
    skills.forEach(function (s) {
      var li = document.createElement("li");
      var b = document.createElement("button");
      b.type = "button";
      b.className = "skill";
      b.textContent = s;
      b.addEventListener("mouseenter", function () { highlight({ skill: s }); });
      b.addEventListener("mouseleave", function () { highlight(null); });
      b.addEventListener("focus", function () { highlight({ skill: s }); });
      b.addEventListener("blur", function () { highlight(null); });
      li.appendChild(b);
      ul.appendChild(li);
      chipEls[s] = b;
    });
    root.appendChild(ul);

    function highlight(q) {
      var hotIds = {};
      var hotSkills = {};
      threadEls.forEach(function (g) {
        var a = g.getAttribute("data-a"), b = g.getAttribute("data-b"), s = g.getAttribute("data-skill");
        var hot = !!q && ((q.id && (a === q.id || b === q.id)) || (q.skill && s === q.skill));
        g.classList.toggle("is-hot", hot);
        if (hot) { hotIds[a] = 1; hotIds[b] = 1; hotSkills[s] = 1; }
      });
      root.classList.toggle("is-focused", !!q);
      blobEls.forEach(function (w) {
        var id = w.getAttribute("data-id");
        var hot = !!q && (q.skill ? !!hotIds[id] : id === q.id);
        w.classList.toggle("is-hot", hot);
        shapeById[id].style.transform = hot ? "scale(1.06) rotate(2deg)" : "";
      });
      for (var s in chipEls) chipEls[s].classList.toggle("is-hot", !!hotSkills[s]);
    }
  }

  function init() {
    var root = document.getElementById("project-map");
    if (!root || !document.createElementNS) return;
    var mq = window.matchMedia ? window.matchMedia("(max-width: 640px)") : null;
    var current = null;
    function render() {
      var mode = mq && mq.matches ? "tall" : "wide";
      if (mode === current) return;
      current = mode;
      try { build(root, mode); } catch (e) {
        // Never leave a broken map on screen; the card index below still lists every project.
        root.innerHTML = "";
        root.style.display = "none";
        if (window.console) console.error("Project map failed:", e);
      }
    }
    render();
    if (mq) {
      if (mq.addEventListener) mq.addEventListener("change", render);
      else if (mq.addListener) mq.addListener(render);
    }
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
