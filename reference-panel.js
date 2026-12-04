/**
 * ReferencePanel: the SAT math reference sheet, wired to the existing
 * "Reference" toolbar button on /test3 and /test4.
 *
 * Like calculator-widget.js, this script is self-contained and does not touch
 * the Next.js/React bundle. It listens for clicks on the existing "Reference"
 * button (event delegation) and mounts its own fixed-position subtree on
 * <body>. It never reads or changes test state (answers, timer, navigation).
 *
 * The panel docks to the right edge, between the two multicoloured divider
 * lines of the test page, and takes 40% of the width (the expand button makes
 * it full width). Only the panel body scrolls; the header stays in place.
 */
(function () {
  "use strict";

  var root = null;
  var expanded = false;

  var STROKE = 'stroke="#000" stroke-width="1.5" fill="none" vector-effect="non-scaling-stroke"';
  var DASH = 'stroke-dasharray="5 4"';
  var LBL = 'font-family="Times New Roman,Times,serif" font-style="italic" font-size="18" fill="#000"';
  var NUM = 'font-family="Times New Roman,Times,serif" fill="#000"';

  // Fraction with a horizontal bar, e.g. frac("1", "3").
  function frac(n, d) {
    return '<span class="refp-frac"><span>' + n + '</span><span class="refp-den">' + d + "</span></span>";
  }
  function v(s) {
    return "<i>" + s + "</i>";
  }
  var EQ = '<span class="refp-eq">=</span>';
  var PI = "&pi;";

  // Figures are drawn in a w x h coordinate space and shown at 80% of it.
  var FIG_SCALE = 0.8;
  function svg(w, h, body) {
    return (
      '<svg class="refp-fig" width="' + Math.round(w * FIG_SCALE) + '" height="' + Math.round(h * FIG_SCALE) + '" viewBox="0 0 ' + w + " " + h +
      '" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">' + body + "</svg>"
    );
  }
  function t(x, y, s, extra) {
    // `extra` may override the default font-size (a duplicate attribute would be ignored).
    var attrs = extra && /font-size/.test(extra) ? LBL.replace(/ font-size="\d+"/, "") : LBL;
    return "<text " + attrs + ' x="' + x + '" y="' + y + '"' + (extra ? " " + extra : "") + ">" + s + "</text>";
  }
  function rightAngle(x, y, dx, dy) {
    // Small square marker with its corner at (x, y), opening towards (dx, dy).
    return (
      '<path d="M' + (x + dx) + " " + y + " L" + (x + dx) + " " + (y + dy) + " L" + x + " " + (y + dy) +
      '" stroke="#000" stroke-width="1.2" fill="none"/>'
    );
  }

  var FIGS = {
    circle: svg(130, 120,
      '<circle cx="65" cy="60" r="50" ' + STROKE + "/>" +
      '<circle cx="65" cy="60" r="2.5" fill="#000"/>' +
      '<line x1="65" y1="60" x2="115" y2="60" ' + STROKE + "/>" +
      t(86, 54, "r")),

    rectangle: svg(170, 100,
      '<rect x="15" y="18" width="140" height="62" ' + STROKE + "/>" +
      t(82, 98, "&#8467;") +
      t(160, 54, "w")),

    triangle: svg(170, 110,
      '<path d="M10 90 L160 90 L60 15 Z" ' + STROKE + "/>" +
      '<line x1="60" y1="15" x2="60" y2="90" ' + STROKE + " " + DASH + "/>" +
      rightAngle(60, 90, 8, -8) +
      t(45, 62, "h") +
      t(82, 108, "b")),

    rightTriangle: svg(160, 110,
      '<path d="M20 90 L140 90 L140 18 Z" ' + STROKE + "/>" +
      rightAngle(140, 90, -9, -9) +
      t(66, 48, "c") +
      t(147, 60, "a") +
      t(76, 108, "b")),

    tri3060: svg(160, 130,
      '<path d="M25 100 L25 30 L146.2 100 Z" ' + STROKE + "/>" +
      rightAngle(25, 100, 9, -9) +
      t(90, 58, "2x") +
      t(8, 70, "x") +
      "<text " + LBL + ' x="72" y="120">x<tspan font-style="normal">&#8730;</tspan><tspan text-decoration="overline">3</tspan></text>' +
      "<text " + NUM + ' x="29" y="64" font-size="15">60&#176;</text>' +
      "<text " + NUM + ' x="92" y="96" font-size="15">30&#176;</text>'),

    tri4545: svg(140, 130,
      '<path d="M25 100 L25 15 L110 100 Z" ' + STROKE + "/>" +
      rightAngle(25, 100, 9, -9) +
      t(8, 62, "s") +
      t(63, 120, "s") +
      "<text " + LBL + ' x="72" y="52">s<tspan font-style="normal">&#8730;</tspan><tspan text-decoration="overline">2</tspan></text>' +
      "<text " + NUM + ' x="29" y="62" font-size="15">45&#176;</text>' +
      "<text " + NUM + ' x="68" y="96" font-size="15">45&#176;</text>'),

    box: svg(170, 125,
      // front face
      '<rect x="15" y="45" width="100" height="60" ' + STROKE + "/>" +
      // top and right faces
      '<path d="M15 45 L50 18 L150 18 L115 45 M150 18 L150 78 L115 105" ' + STROKE + "/>" +
      // hidden edges
      '<path d="M50 18 L50 78 L15 105 M50 78 L150 78" ' + STROKE + " " + DASH + "/>" +
      t(60, 122, "&#8467;") +
      t(136, 102, "w") +
      t(156, 52, "h")),

    cylinder: svg(140, 135,
      '<g transform="translate(0,10)">' +
      '<ellipse cx="65" cy="22" rx="45" ry="12" ' + STROKE + "/>" +
      '<line x1="20" y1="22" x2="20" y2="108" ' + STROKE + "/>" +
      '<line x1="110" y1="22" x2="110" y2="108" ' + STROKE + "/>" +
      '<path d="M20 108 A45 12 0 0 0 110 108" ' + STROKE + "/>" +
      '<path d="M20 108 A45 12 0 0 1 110 108" ' + STROKE + " " + DASH + "/>" +
      '<circle cx="65" cy="22" r="2.2" fill="#000"/>' +
      '<line x1="65" y1="22" x2="110" y2="22" ' + STROKE + "/>" +
      t(84, 6, "r") +
      t(117, 70, "h") + "</g>"),

    sphere: svg(130, 120,
      '<circle cx="65" cy="60" r="50" ' + STROKE + "/>" +
      '<path d="M15 60 A50 18 0 0 0 115 60" ' + STROKE + "/>" +
      '<path d="M15 60 A50 18 0 0 1 115 60" ' + STROKE + " " + DASH + "/>" +
      '<circle cx="65" cy="60" r="2.5" fill="#000"/>' +
      '<line x1="65" y1="60" x2="115" y2="60" ' + STROKE + "/>" +
      t(90, 74, "r", 'font-size="16"')),

    cone: svg(140, 135,
      '<path d="M20 104 L65 12 L110 104" ' + STROKE + "/>" +
      '<path d="M20 104 A45 16 0 0 0 110 104" ' + STROKE + "/>" +
      '<path d="M20 104 A45 16 0 0 1 110 104" ' + STROKE + " " + DASH + "/>" +
      '<line x1="65" y1="12" x2="65" y2="104" ' + STROKE + " " + DASH + "/>" +
      rightAngle(65, 104, 8, -8) +
      '<circle cx="65" cy="104" r="2.2" fill="#000"/>' +
      '<line x1="65" y1="104" x2="110" y2="104" ' + STROKE + "/>" +
      t(53, 72, "h") +
      t(95, 101, "r", 'font-size="16"')),

    pyramid: svg(170, 135,
      // base: front-left, front-right, back-right, back-left
      '<path d="M15 110 L115 110 L155 80" ' + STROKE + "/>" +
      '<path d="M15 110 L55 80 L155 80" ' + STROKE + " " + DASH + "/>" +
      // lateral edges to apex
      '<path d="M15 110 L82 12 L115 110 M82 12 L155 80" ' + STROKE + "/>" +
      '<line x1="82" y1="12" x2="55" y2="80" ' + STROKE + " " + DASH + "/>" +
      // height
      '<line x1="82" y1="12" x2="85" y2="95" ' + STROKE + " " + DASH + "/>" +
      '<circle cx="85" cy="95" r="2.2" fill="#000"/>' +
      t(70, 60, "h") +
      t(60, 128, "&#8467;") +
      t(140, 104, "w")),
  };

  var FORMULAS = {
    circle: v("A") + EQ + PI + v("r") + "<sup>2</sup><br>" + v("C") + EQ + "2" + PI + v("r"),
    rectangle: v("A") + EQ + v("&#8467;w"),
    triangle: v("A") + EQ + frac("1", "2") + v("bh"),
    rightTriangle: v("c") + "<sup>2</sup>" + EQ + v("a") + "<sup>2</sup> + " + v("b") + "<sup>2</sup>",
    box: v("V") + EQ + v("&#8467;wh"),
    cylinder: v("V") + EQ + PI + v("r") + "<sup>2</sup>" + v("h"),
    sphere: v("V") + EQ + frac("4", "3") + PI + v("r") + "<sup>3</sup>",
    cone: v("V") + EQ + frac("1", "3") + PI + v("r") + "<sup>2</sup>" + v("h"),
    pyramid: v("V") + EQ + frac("1", "3") + v("&#8467;wh"),
  };

  function cell(key) {
    return (
      '<div class="refp-cell"><div class="refp-figbox">' + FIGS[key] + "</div>" +
      (FORMULAS[key] ? '<div class="refp-formula">' + FORMULAS[key] + "</div>" : "") +
      "</div>"
    );
  }

  function bodyHtml() {
    return (
      '<div class="refp-grid">' +
      cell("circle") + cell("rectangle") +
      cell("triangle") + cell("rightTriangle") +
      '<div class="refp-cell refp-special">' + FIGS.tri3060 + "</div>" +
      '<div class="refp-cell refp-special">' + FIGS.tri4545 + "</div>" +
      '<div class="refp-caption">Special Right Triangles</div>' +
      cell("box") + cell("cylinder") +
      cell("sphere") + cell("cone") +
      cell("pyramid") + '<div class="refp-cell"></div>' +
      "</div>" +
      '<div class="refp-notes">' +
      "<p>The number of degrees of arc in a circle is 360.</p>" +
      "<p>The number of radians of arc in a circle is 2" + PI + ".</p>" +
      "<p>The sum of the measures in degrees of the angles of a triangle is 180.</p>" +
      "</div>"
    );
  }

  var ICON_EXPAND =
    '<svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true" fill="none" stroke="#fff" stroke-width="1.8" stroke-linecap="square">' +
    '<path d="M10.5 2.5h5v5M15.5 2.5l-5.5 5.5M7.5 15.5h-5v-5M2.5 15.5l5.5-5.5"/></svg>';
  var ICON_COLLAPSE =
    '<svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true" fill="none" stroke="#fff" stroke-width="1.8" stroke-linecap="square">' +
    '<path d="M15.5 7.5h-5v-5M10.5 7.5l5.5-5.5M2.5 10.5h5v5M7.5 10.5l-5.5 5.5"/></svg>';
  var ICON_CLOSE =
    '<svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="square">' +
    '<path d="M2.5 2.5l11 11M13.5 2.5l-11 11"/></svg>';

  function injectStyles() {
    if (document.getElementById("refp-styles")) return;
    var style = document.createElement("style");
    style.id = "refp-styles";
    style.textContent = [
      "#refp-root{position:fixed;right:0;top:0;bottom:0;width:34%;max-width:460px;z-index:2147482000;",
      "display:none;flex-direction:column;background:#fff;border-left:1px solid #b5b5b5;",
      "box-sizing:border-box;}",
      "#refp-root.refp-open{display:flex;}",
      "#refp-root.refp-expanded{width:100%;max-width:none;border-left:none;}",
      "@media (max-width:1100px){#refp-root{width:45%;}}",
      "@media (max-width:760px){#refp-root{width:70%;}}",
      "@media (max-width:480px){#refp-root{width:100%;max-width:none;border-left:none;}}",

      "#refp-header{flex:0 0 auto;height:44px;background:#1a1a1a;color:#fff;display:flex;",
      "align-items:center;justify-content:space-between;padding:0 10px 0 16px;user-select:none;}",
      "#refp-title{font-size:17px;font-weight:700;letter-spacing:.1px;}",
      "#refp-actions{display:flex;align-items:center;gap:4px;}",
      ".refp-btn{background:transparent;border:none;padding:6px;margin:0;cursor:pointer;",
      "display:flex;align-items:center;justify-content:center;line-height:0;}",

      "#refp-body{flex:1 1 auto;min-height:0;overflow-y:scroll;overscroll-behavior:contain;",
      "padding:20px 10px 24px;color:#000;font-family:'Times New Roman',Times,serif;}",
      "#refp-body::-webkit-scrollbar{width:12px;}",
      "#refp-body::-webkit-scrollbar-track{background:#f1f1f1;}",
      "#refp-body::-webkit-scrollbar-thumb{background:#c1c1c1;border:2px solid #f1f1f1;border-radius:6px;}",
      "#refp-body::-webkit-scrollbar-thumb:hover{background:#a8a8a8;}",

      ".refp-grid{display:grid;grid-template-columns:1fr 1fr;column-gap:8px;row-gap:20px;",
      "max-width:520px;margin:0 auto;}",
      ".refp-cell{display:flex;flex-direction:column;align-items:center;}",
      ".refp-figbox{height:110px;display:flex;align-items:center;justify-content:center;}",
      ".refp-fig{display:block;max-width:100%;height:auto;overflow:visible;}",
      ".refp-formula{margin-top:6px;font-size:17px;line-height:1.5;text-align:center;white-space:nowrap;}",
      ".refp-formula i{font-style:italic;}",
      ".refp-formula sup{font-size:.7em;line-height:0;}",
      ".refp-eq{margin:0 .3em;}",
      ".refp-frac{display:inline-flex;flex-direction:column;align-items:center;vertical-align:middle;",
      "font-size:.85em;line-height:1.15;margin:0 .12em;}",
      ".refp-den{border-top:1px solid #000;padding:0 .15em;}",
      ".refp-special{justify-content:flex-end;}",
      ".refp-caption{grid-column:1 / span 2;text-align:center;font-size:17px;font-weight:700;margin-top:-12px;}",

      ".refp-notes{max-width:520px;margin:32px auto 0;font-size:18px;line-height:1.4;}",
      ".refp-notes p{margin:0 0 10px;}",
    ].join("");
    document.head.appendChild(style);
  }

  // The test page draws two multicoloured divider lines (under the header and
  // above the footer). The panel sits between them.
  function placeBetweenDividers() {
    if (!root) return;
    // Only the full-width page dividers count: the question area and the
    // question-navigation popup draw shorter copies of the same line.
    var lines = document.querySelectorAll("div.w-full.gap-\\[2px\\]");
    var top = 0;
    var bottom = 0;
    var minTop = Infinity;
    var maxTop = -Infinity;
    var minRect = null;
    for (var i = 0; i < lines.length; i++) {
      var r = lines[i].getBoundingClientRect();
      if (r.width < window.innerWidth * 0.9 || r.height === 0) continue;
      if (r.top < minTop) { minTop = r.top; minRect = r; }
      if (r.top > maxTop) maxTop = r.top;
    }
    if (minRect && maxTop > minTop) {
      top = minRect.bottom;
      bottom = window.innerHeight - maxTop;
    }
    root.style.top = Math.max(0, Math.round(top)) + "px";
    root.style.bottom = Math.max(0, Math.round(bottom)) + "px";
  }

  function setExpandButton(btn) {
    btn.innerHTML = expanded ? ICON_COLLAPSE : ICON_EXPAND;
    btn.setAttribute("aria-label", expanded ? "Collapse reference" : "Expand reference");
    btn.title = expanded ? "Collapse" : "Expand";
  }

  function build() {
    injectStyles();
    root = document.createElement("div");
    root.id = "refp-root";
    root.setAttribute("role", "dialog");
    root.setAttribute("aria-label", "Reference");
    root.innerHTML =
      '<div id="refp-header"><div id="refp-title">Reference</div><div id="refp-actions">' +
      '<button type="button" class="refp-btn" id="refp-expand"></button>' +
      '<button type="button" class="refp-btn" id="refp-close" aria-label="Close reference" title="Close">' +
      ICON_CLOSE + "</button></div></div>" +
      '<div id="refp-body">' + bodyHtml() + "</div>";
    document.body.appendChild(root);

    var expandBtn = root.querySelector("#refp-expand");
    setExpandButton(expandBtn);
    expandBtn.addEventListener("click", function () {
      expanded = !expanded;
      root.classList.toggle("refp-expanded", expanded);
      setExpandButton(expandBtn);
    });
    root.querySelector("#refp-close").addEventListener("click", close);
    window.addEventListener("resize", placeBetweenDividers);
  }

  function open() {
    if (!root) build();
    placeBetweenDividers();
    root.classList.add("refp-open");
  }
  function close() {
    if (root) root.classList.remove("refp-open");
  }
  function toggle() {
    if (root && root.classList.contains("refp-open")) close();
    else open();
  }

  // The toolbar button holds a MathJax-rendered x^2 icon plus a "Reference"
  // label, so match on the label span rather than the whole button text.
  function isReferenceButton(button) {
    if (!button || button.closest("#refp-root")) return false;
    var spans = button.querySelectorAll("span");
    var last = spans.length ? spans[spans.length - 1] : null;
    return !!last && (last.textContent || "").trim() === "Reference";
  }

  document.addEventListener("click", function (e) {
    var button = e.target.closest("button");
    if (isReferenceButton(button)) toggle();
  });
})();
