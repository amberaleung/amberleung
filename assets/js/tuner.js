/*
  Sky tuner — a design tool, not part of the public page.
  Only appears when the URL has ?tune (e.g. index.html?tune).
  Sliders change the CSS variables on <body>; "Copy values" copies the CSS to paste
  back into assets/css/garden.css (or send to Claude).
*/
(function () {
  "use strict";
  if (!/[?&#]tune\b/.test(location.search + location.hash)) return;

  var CONTROLS = [
    { group: "Background colour" },
    { key: "--sky-h", label: "Hue", min: 170, max: 235, step: 1, unit: "", def: 197, hint: "teal ← → blue" },
    { key: "--sky-s", label: "Saturation", min: 10, max: 95, step: 1, unit: "%", def: 65 },
    { key: "--sky-l", label: "Lightness", min: 30, max: 85, step: 1, unit: "%", def: 58 },
    { group: "Centre gradient" },
    { key: "--glow-l", label: "Brightness", min: 0, max: 30, step: 1, unit: "%", def: 10, hint: "0 = flat colour" },
    { key: "--glow-w", label: "Width", min: 20, max: 120, step: 1, unit: "%", def: 60 },
    { key: "--glow-h", label: "Height", min: 200, max: 1400, step: 20, unit: "px", def: 640 },
    { group: "Grain" },
    { key: "--grain", label: "Amount", min: 0, max: 1, step: 0.05, unit: "", def: 0.65, hint: "0 = smooth" },
    { group: "Intro text" },
    { key: "--hero-title-size", label: "Title size", min: 32, max: 140, step: 1, unit: "px", measure: ".garden-hero h1" },
    { key: "--hero-sub-size", label: "Subtitle size", min: 13, max: 32, step: 0.5, unit: "px", measure: ".garden-hero p" },
    { key: "--sky-ink", label: "Text colour", type: "color", def: "#12313f" },
    { group: "Text position" },
    { key: "--hero-y", label: "Up / down", min: -120, max: 320, step: 2, unit: "px", def: 0, hint: "before you scroll; more = lower" },
    { key: "--hero-x", label: "Left / right", min: -400, max: 400, step: 2, unit: "px", def: 0 },
    { key: "--hero-gap", label: "Title–subtitle gap", min: 0, max: 80, step: 1, unit: "px", def: 18 },
    { key: "--hero-w", label: "Subtitle width", min: 18, max: 60, step: 0.5, unit: "em", def: 40 },
    { key: "--hero-lh", label: "Line spacing", min: 1.1, max: 2.2, step: 0.05, unit: "", def: 1.5 },
    { group: "Soil colour" },
    { key: "--soil-h", label: "Hue", min: 0, max: 360, step: 1, unit: "", def: 46, hint: "brown ≈ 30–40" },
    { key: "--soil-s", label: "Saturation", min: 0, max: 90, step: 1, unit: "%", def: 61 },
    { key: "--soil-l", label: "Lightness", min: 45, max: 95, step: 1, unit: "%", def: 80, hint: "top layer; deeper layers are darker" },
    { group: "Flowers" },
    { key: "--s0", label: "Starting size", min: 0.25, max: 1, step: 0.01, unit: "", def: 0.5, hint: "size before you scroll; 1 = full size" },
    { key: "--garden-y", label: "Starting height", min: -300, max: 200, step: 2, unit: "px", def: 0, hint: "before you scroll; negative = higher" }
  ];
  // Sizes that depend on screen width start from whatever the page shows right now
  CONTROLS.forEach(function (c) {
    if (c.measure) {
      var el = document.querySelector(c.measure);
      c.def = el ? Math.round(parseFloat(getComputedStyle(el).fontSize) * 2) / 2 : c.min;
    }
    else if (c.key) {
      // Everything else starts from the page's own CSS default (which can differ on phones)
      var raw = getComputedStyle(document.body).getPropertyValue(c.key).trim();
      if (c.type === "color") { if (/^#[0-9a-f]{6}$/i.test(raw)) c.def = raw; }
      else if (raw && !isNaN(parseFloat(raw))) c.def = parseFloat(raw);
    }
  });
  var STORE = "garden-sky-tune";
  var body = document.body;

  function load() { try { return JSON.parse(localStorage.getItem(STORE)) || {}; } catch (e) { return {}; } }
  function save(v) { try { localStorage.setItem(STORE, JSON.stringify(v)); } catch (e) { /* private mode: fine */ } }
  var values = load();

  function apply(c, v) { body.style.setProperty(c.key, v + c.unit); nudge(); }
  function nudge() { try { window.dispatchEvent(new Event("garden:tune")); } catch (e) { /* old browser */ } }

  // ---- panel
  var panel = document.createElement("aside");
  panel.className = "tuner";
  panel.setAttribute("aria-label", "Garden tuner");
  var head = document.createElement("div");
  head.className = "tuner-head";
  head.innerHTML = '<strong>Garden tuner</strong>';
  var collapse = document.createElement("button");
  collapse.type = "button"; collapse.className = "tuner-x"; collapse.textContent = "–";
  collapse.setAttribute("aria-label", "Collapse tuner"); collapse.setAttribute("aria-expanded", "true");
  head.appendChild(collapse);
  panel.appendChild(head);
  var bodyEl = document.createElement("div");
  bodyEl.className = "tuner-body";
  panel.appendChild(bodyEl);

  var inputs = {};
  CONTROLS.forEach(function (c, i) {
    if (c.group) {
      var h = document.createElement("p"); h.className = "tuner-group"; h.textContent = c.group; bodyEl.appendChild(h);
      return;
    }
    c.unit = c.unit || "";
    var v = values[c.key] != null ? values[c.key] : c.def;
    var id = "tune-" + i;
    var row = document.createElement("div"); row.className = "tuner-row";
    var lab = document.createElement("label"); lab.htmlFor = id; lab.textContent = c.label;
    var out = document.createElement("output"); out.htmlFor = id; out.textContent = v + c.unit;
    var inp = document.createElement("input");
    if (c.type === "color") {
      inp.type = "color"; inp.id = id; inp.value = v;
      row.classList.add("tuner-row--color");
    } else {
      inp.type = "range"; inp.id = id; inp.min = c.min; inp.max = c.max; inp.step = c.step; inp.value = v;
    }
    if (c.hint) inp.title = c.hint;
    inp.addEventListener("input", function () {
      values[c.key] = c.type === "color" ? inp.value : Number(inp.value);
      out.textContent = inp.value + c.unit;
      apply(c, inp.value);
      save(values);
    });
    row.appendChild(lab); row.appendChild(out); row.appendChild(inp);
    bodyEl.appendChild(row);
    inputs[c.key] = { inp: inp, out: out, c: c };
    if (!c.measure || values[c.key] != null) apply(c, v);
  });

  var swatch = document.createElement("div"); swatch.className = "tuner-swatch"; swatch.setAttribute("aria-hidden", "true");
  bodyEl.appendChild(swatch);

  var actions = document.createElement("div"); actions.className = "tuner-actions";
  var copyBtn = document.createElement("button"); copyBtn.type = "button"; copyBtn.textContent = "Copy values";
  var resetBtn = document.createElement("button"); resetBtn.type = "button"; resetBtn.textContent = "Reset";
  actions.appendChild(copyBtn); actions.appendChild(resetBtn);
  bodyEl.appendChild(actions);
  var status = document.createElement("p"); status.className = "tuner-status"; status.setAttribute("role", "status");
  bodyEl.appendChild(status);

  function cssText() {
    return CONTROLS.filter(function (c) { return c.key && (!c.measure || values[c.key] != null); }).map(function (c) {
      var v = values[c.key] != null ? values[c.key] : c.def;
      return "  " + c.key + ": " + v + c.unit + ";";
    }).join("\n");
  }
  function hex() {
    var probe = getComputedStyle(body).backgroundColor; // rgb(...)
    var m = probe.match(/\d+(\.\d+)?/g);
    if (!m) return "";
    return "#" + m.slice(0, 3).map(function (n) { return ("0" + Math.round(+n).toString(16)).slice(-2); }).join("");
  }
  function updateSwatch() { swatch.textContent = "Base colour " + hex(); }
  bodyEl.addEventListener("input", updateSwatch);
  updateSwatch();

  copyBtn.addEventListener("click", function () {
    var text = cssText() + "\n  /* base colour " + hex() + " */";
    function done(ok) { status.textContent = ok ? "Copied — paste it to Claude or into garden.css" : "Couldn’t copy; select the text below"; if (!ok) fallback(text); }
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(text).then(function () { done(true); }, function () { done(false); });
    else done(false);
  });
  function fallback(text) {
    var ta = document.createElement("textarea"); ta.className = "tuner-copy"; ta.readOnly = true; ta.value = text;
    bodyEl.appendChild(ta); ta.select();
  }
  resetBtn.addEventListener("click", function () {
    values = {}; save(values);
    for (var k in inputs) { var o = inputs[k]; o.inp.value = o.c.def; o.out.textContent = o.c.def + o.c.unit; body.style.removeProperty(k); }
    nudge();
    status.textContent = "Back to the current design";
    updateSwatch();
  });
  collapse.addEventListener("click", function () {
    var open = !panel.classList.toggle("is-collapsed");
    collapse.textContent = open ? "–" : "+";
    collapse.setAttribute("aria-expanded", String(open));
  });

  document.body.appendChild(panel);
})();
