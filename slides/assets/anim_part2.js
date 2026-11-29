/**
 * anim_part2.js — Interactive 60fps Animated Explainer Scenes (Lessons 05–08)
 * Registers 14 scenes into window.ANIM_STUDIO (offline-safe classic IIFE).
 */
(function (S) {
  "use strict";
  if (!S) return;

  var FONT_SANS = "'Inter', 'Segoe UI', system-ui, -apple-system, sans-serif";
  var FONT_MONO = "'JetBrains Mono', 'Fira Code', Consolas, monospace";

  /* --------------------------------------------------------------------------
   * Shared Helpers (Spring physics, SVG builders, HiDPI Canvas primitives)
   * -------------------------------------------------------------------------- */
  function stepSpring(st, target, stiffness, damping, dt) {
    var h = Math.min(dt || 0.016, 0.04);
    var force = (target - st.v) * (stiffness || 160);
    st.vel = (st.vel + force * h) * Math.exp(-(damping || 14) * h);
    st.v += st.vel * h;
    return st.v;
  }

  function addText(parent, x, y, txt, opts) {
    opts = opts || {};
    var attrs = {
      x: x,
      y: y,
      "font-family": opts.mono ? FONT_MONO : FONT_SANS,
      "font-size": opts.size || 13,
      "font-weight": opts.weight || 600,
      fill: opts.fill || "#0f172a",
      "text-anchor": opts.anchor || "start",
      "dominant-baseline": opts.baseline || "central"
    };
    if (opts.opacity !== undefined) attrs.opacity = opts.opacity;
    if (opts.letterSpacing) attrs["letter-spacing"] = opts.letterSpacing;
    var el = document.createElementNS("http://www.w3.org/2000/svg", "text");
    for (var k in attrs) {
      if (Object.prototype.hasOwnProperty.call(attrs, k)) {
        el.setAttribute(k, String(attrs[k]));
      }
    }
    el.textContent = txt === undefined || txt === null ? "" : String(txt);
    parent.appendChild(el);
    return el;
  }

  function svgNode(api, tag, attrs, parent, text) {
    var el = api.svgEl(tag, attrs, text);
    if (parent) parent.appendChild(el);
    return el;
  }

  function ensureGlowDef(api, svg, id, color, stdDev) {
    var defs = svg.querySelector("defs") || svgNode(api, "defs", {}, svg);
    var filt = svgNode(api, "filter", { id: id, x: "-30%", y: "-30%", width: "160%", height: "160%" }, defs);
    svgNode(api, "feGaussianBlur", { stdDeviation: stdDev || 3, result: "blur" }, filt);
    var merge = svgNode(api, "feMerge", {}, filt);
    svgNode(api, "feMergeNode", { in: "blur" }, merge);
    svgNode(api, "feMergeNode", { in: "SourceGraphic" }, merge);
    return defs;
  }

  function roundRectPath(ctx, x, y, w, h, r) {
    var rad = Math.min(r || 6, w / 2, h / 2);
    ctx.beginPath();
    ctx.moveTo(x + rad, y);
    ctx.lineTo(x + w - rad, y);
    ctx.quadraticCurveTo(x + w, y, x + w, y + rad);
    ctx.lineTo(x + w, y + h - rad);
    ctx.quadraticCurveTo(x + w, y + h, x + w - rad, y + h);
    ctx.lineTo(x + rad, y + h);
    ctx.quadraticCurveTo(x, y + h, x, y + h - rad);
    ctx.lineTo(x, y + rad);
    ctx.quadraticCurveTo(x, y, x + rad, y);
    ctx.closePath();
  }

  function fillRoundRect(ctx, x, y, w, h, r, fill, stroke, lw) {
    roundRectPath(ctx, x, y, w, h, r);
    if (fill) {
      ctx.fillStyle = fill;
      ctx.fill();
    }
    if (stroke) {
      ctx.strokeStyle = stroke;
      ctx.lineWidth = lw || 1.5;
      ctx.stroke();
    }
  }

  function drawPill(ctx, cx, cy, txt, bg, fg, border, font) {
    ctx.save();
    ctx.font = font || ("700 12px " + FONT_SANS);
    var tw = ctx.measureText(txt).width;
    var pw = tw + 18;
    var ph = 24;
    fillRoundRect(ctx, cx - pw / 2, cy - ph / 2, pw, ph, 12, bg, border, 1.4);
    ctx.fillStyle = fg || "#0f172a";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(txt, cx, cy + 0.5);
    ctx.restore();
  }

  function softmax(logits, temp) {
    var t = Math.max(0.05, temp || 1);
    var maxL = -Infinity;
    for (var i = 0; i < logits.length; i++) {
      if (logits[i] > maxL) maxL = logits[i];
    }
    var exps = [];
    var sum = 0;
    for (var j = 0; j < logits.length; j++) {
      if (!isFinite(logits[j])) {
        exps.push(0);
      } else {
        var v = Math.exp((logits[j] - maxL) / t);
        exps.push(v);
        sum += v;
      }
    }
    var out = [];
    for (var k = 0; k < exps.length; k++) {
      out.push(sum > 0 ? exps[k] / sum : 0);
    }
    return out;
  }

  /* ==========================================================================
   * 1. L05_02: Goldfish Memory (Bigram, context=1) vs Context Window (block_size=8)
   * ========================================================================== */
  S.register("L05_02", function (_stageEl, api) {
    var C = api.C;
    var svg = api.createSvg(860, 310);
    ensureGlowDef(api, svg, "l0502-glow");

    var chars = ["T", "r", "ă", "m", " ", "n", "ă", "m"];
    var predsBigram = ["r", "a", "t", "?", "c", "g", "t", "?"];
    var predsCtx = ["r", "ă", "m", " ", "n", "ă", "m", "␣"];

    var leftCells = [];
    var rightCells = [];
    var arcPaths = [];
    var cursorL, cursorR, predBoxL, predTextL, predBoxR, predTextR, forgetText, memFillR;
    var cursorSpr = { v: 0, vel: 0 };
    var activeStep = 6;
    var paused = false;
    var timer = 0;

    function build() {
      svgNode(api, "rect", { x: 14, y: 12, width: 404, height: 286, rx: 14, fill: "#fff7ed", stroke: "#fdba74", "stroke-width": 1.8 }, svg);
      svgNode(api, "rect", { x: 442, y: 12, width: 404, height: 286, rx: 14, fill: "#eef2ff", stroke: "#818cf8", "stroke-width": 1.8 }, svg);

      addText(svg, 32, 34, "Bigram (context = 1) — Trí nhớ \"cá vàng\"", { size: 14.5, weight: 800, fill: "#9a3412" });
      addText(svg, 460, 34, "Context Window (block_size = 8) — Ghi nhớ toàn bộ", { size: 14.5, weight: 800, fill: "#3730a3" });

      addText(svg, 32, 56, "Chỉ nhìn đúng 1 ký tự liền trước, quên sạch quá khứ!", { size: 12, weight: 500, fill: "#c2410c" });
      addText(svg, 460, 56, "Giữ sáng cả 8 slot & nối dây ngữ cảnh đến chữ tiếp theo", { size: 12, weight: 500, fill: "#4338ca" });

      var i, xL, xR;
      for (i = 0; i < 8; i++) {
        xL = 30 + i * 47;
        var gL = svgNode(api, "g", {}, svg);
        var rL = svgNode(api, "rect", { x: xL, y: 112, width: 40, height: 48, rx: 9, fill: "#ffffff", stroke: "#fed7aa", "stroke-width": 1.6 }, gL);
        var tL = addText(gL, xL + 20, 136, chars[i] === " " ? "␣" : chars[i], { size: 18, weight: 800, mono: true, anchor: "middle", fill: "#7c2d12" });
        addText(gL, xL + 20, 174, String(i), { size: 10.5, mono: true, anchor: "middle", fill: "#9a3412", opacity: 0.7 });
        leftCells.push({ g: gL, r: rL, t: tL, x: xL + 20 });

        xR = 458 + i * 47;
        var gR = svgNode(api, "g", {}, svg);
        var arc = svgNode(api, "path", { d: "M0,0", fill: "none", stroke: C.secondary, "stroke-width": 2, opacity: 0 }, svg);
        arcPaths.push(arc);
        var rR = svgNode(api, "rect", { x: xR, y: 112, width: 40, height: 48, rx: 9, fill: "#ffffff", stroke: "#c7d2fe", "stroke-width": 1.6 }, gR);
        var tR = addText(gR, xR + 20, 136, chars[i] === " " ? "␣" : chars[i], { size: 18, weight: 800, mono: true, anchor: "middle", fill: "#1e1b4b" });
        addText(gR, xR + 20, 174, "t" + i, { size: 10.5, mono: true, anchor: "middle", fill: "#4338ca", opacity: 0.75 });
        rightCells.push({ g: gR, r: rR, t: tR, x: xR + 20 });
      }

      cursorL = svgNode(api, "rect", { x: 27, y: 108, width: 46, height: 56, rx: 11, fill: "none", stroke: "#ea580c", "stroke-width": 2.8, filter: "url(#l0502-glow)" }, svg);
      cursorR = svgNode(api, "rect", { x: 455, y: 108, width: 46, height: 56, rx: 11, fill: "none", stroke: C.primary, "stroke-width": 2.8, filter: "url(#l0502-glow)" }, svg);

      forgetText = addText(svg, 150, 92, "🐠 Quên mất các chữ trước!", { size: 12, weight: 700, anchor: "middle", fill: "#dc2626" });

      // Prediction boxes at bottom
      svgNode(api, "rect", { x: 30, y: 204, width: 372, height: 76, rx: 10, fill: "#ffffff", stroke: "#fed7aa" }, svg);
      addText(svg, 46, 224, "Góc nhìn Bigram:", { size: 12, weight: 700, fill: "#9a3412" });
      predBoxL = svgNode(api, "rect", { x: 280, y: 215, width: 106, height: 54, rx: 9, fill: "#fee2e2", stroke: "#ef4444", "stroke-width": 1.6 }, svg);
      predTextL = addText(svg, 333, 242, "Đoán: ?", { size: 15, weight: 800, mono: true, anchor: "middle", fill: "#b91c1c" });
      leftCells.desc = addText(svg, 46, 252, "Chỉ thấy '?' -> đoán mò!", { size: 12.5, weight: 600, fill: "#7c2d12" });

      svgNode(api, "rect", { x: 458, y: 204, width: 372, height: 76, rx: 10, fill: "#ffffff", stroke: "#c7d2fe" }, svg);
      addText(svg, 474, 224, "Bộ nhớ 8-slot đang giữ:", { size: 12, weight: 700, fill: "#3730a3" });
      svgNode(api, "rect", { x: 474, y: 242, width: 200, height: 10, rx: 5, fill: "#e0e7ff" }, svg);
      memFillR = svgNode(api, "rect", { x: 474, y: 242, width: 175, height: 10, rx: 5, fill: C.primary }, svg);
      rightCells.desc = addText(svg, 474, 266, "\"Trăm nă\" -> đủ ngữ cảnh!", { size: 12, weight: 700, fill: "#1e1b4b" });
      predBoxR = svgNode(api, "rect", { x: 708, y: 215, width: 106, height: 54, rx: 9, fill: "#d1fae5", stroke: C.success, "stroke-width": 1.8 }, svg);
      predTextR = addText(svg, 761, 242, "Đoán: m", { size: 15, weight: 800, mono: true, anchor: "middle", fill: "#047857" });
    }

    function applyStep(idx, curPos, tNow) {
      var curIdx = Math.round(S.clamp(curPos, 0, 7));
      cursorL.setAttribute("x", String(27 + curPos * 47));
      cursorR.setAttribute("x", String(455 + curPos * 47));

      for (var i = 0; i < 8; i++) {
        // Left: only i === idx is bright; past tokens fade into goldfish fog
        var lActive = i === idx;
        var lPast = i < idx;
        leftCells[i].r.setAttribute("fill", lActive ? "#ffedd5" : lPast ? "#f8fafc" : "#ffffff");
        leftCells[i].r.setAttribute("stroke", lActive ? "#ea580c" : "#e2e8f0");
        leftCells[i].g.setAttribute("opacity", lActive ? "1" : lPast ? "0.24" : "0.45");

        // Right: all 0..idx are illuminated & linked!
        var rInWindow = i <= idx;
        var rFocus = i === idx;
        rightCells[i].r.setAttribute("fill", rFocus ? "#c7d2fe" : rInWindow ? "#e0e7ff" : "#ffffff");
        rightCells[i].r.setAttribute("stroke", rFocus ? C.primary : rInWindow ? C.secondary : "#e2e8f0");
        rightCells[i].g.setAttribute("opacity", rInWindow ? "1" : "0.35");

        // Attention/context arc from i -> idx
        if (i < idx) {
          var x1 = rightCells[i].x;
          var x2 = rightCells[idx].x;
          var span = idx - i;
          var topY = 110 - (14 + span * 5.2);
          arcPaths[i].setAttribute("d", "M " + x1 + " 110 Q " + ((x1 + x2) / 2) + " " + topY + " " + x2 + " 110");
          var pulse = 0.55 + 0.35 * Math.sin((tNow || 0) * 4 - i * 0.6);
          arcPaths[i].setAttribute("opacity", String(pulse.toFixed(2)));
          arcPaths[i].setAttribute("stroke", span > 3 ? C.primary : C.secondary);
        } else {
          arcPaths[i].setAttribute("opacity", "0");
        }
      }

      var curCh = chars[curIdx] === " " ? "␣" : chars[curIdx];
      var prefix = chars.slice(0, curIdx + 1).join("").replace(/ /g, "␣");
      forgetText.setAttribute("opacity", curIdx > 0 ? "1" : "0.2");
      forgetText.setAttribute("x", String(Math.max(92, 30 + curIdx * 47 - 40)));
      leftCells.desc.textContent = "Chỉ thấy '" + curCh + "' (quên " + curIdx + " chữ trước)";
      predTextL.textContent = "Đoán: " + predsBigram[curIdx];

      memFillR.setAttribute("width", String(Math.round(((curIdx + 1) / 8) * 200)));
      rightCells.desc.textContent = "\"" + prefix + "\" (" + (curIdx + 1) + "/8 slot)";
      predTextR.textContent = "Đoán: " + predsCtx[curIdx];

      api.setStepLabel("Bước " + (curIdx + 1) + "/8 · Context: \"" + prefix + "\"");
      api.setCaption("<b>Bigram</b> chỉ nhớ 1 ký tự (<code>'" + curCh + "'</code>) nên đoán mò <code>" + predsBigram[curIdx] +
        "</code>; <b>block_size=8</b> giữ sáng cả " + (curIdx + 1) + " ký tự để đoán đúng <code>" + predsCtx[curIdx] + "</code>.");
    }

    build();

    return {
      init: function () {
        this.renderStatic();
      },
      tick: function (dt, elapsed) {
        if (paused) return;
        timer += dt;
        var cycle = Math.floor((elapsed % 9.6) / 1.2);
        activeStep = S.clamp(cycle, 0, 7);
        stepSpring(cursorSpr, activeStep, 180, 16, dt);
        applyStep(activeStep, cursorSpr.v, elapsed);
      },
      onBeat: function (beatIdx, totalBeats) {
        var mapped = totalBeats > 1 ? Math.round((beatIdx / (totalBeats - 1)) * 7) : 6;
        activeStep = S.clamp(mapped, 0, 7);
        cursorSpr.v = activeStep;
        applyStep(activeStep, activeStep, 2);
      },
      replay: function () {
        activeStep = 0;
        cursorSpr = { v: 0, vel: 0 };
        timer = 0;
        applyStep(0, 0, 0);
      },
      setPaused: function (p) { paused = !!p; },
      renderStatic: function () {
        activeStep = 6;
        cursorSpr = { v: 6, vel: 0 };
        applyStep(6, 6, 1.5);
      }
    };
  });

  /* ==========================================================================
   * 2. L05_08: 2D Embedding Semantic Gravity Spring Canvas
   * ========================================================================== */
  S.register("L05_08", function (_stageEl, api) {
    var C = api.C;
    var cvsObj = api.hiDpiCanvas(860, 310);
    var ctx = cvsObj.ctx;
    var W = 860, H = 310;

    var clusters = [
      { name: "Nhân vật (Người)", cx: 245, cy: 105, rx: 120, ry: 68, color: C.primary, fill: "rgba(99,102,241,0.10)" },
      { name: "Thiên nhiên", cx: 635, cy: 112, rx: 122, ry: 68, color: C.secondary, fill: "rgba(6,182,212,0.10)" },
      { name: "Cảm xúc", cx: 455, cy: 238, rx: 124, ry: 52, color: C.accent, fill: "rgba(245,158,11,0.12)" }
    ];

    var wordsSpec = [
      { text: "Kiều", cl: 0, sx: 680, sy: 255, tx: 195, ty: 86 },
      { text: "Thúy Vân", cl: 0, sx: 140, sy: 250, tx: 292, ty: 94 },
      { text: "Kim Trọng", cl: 0, sx: 510, sy: 55, tx: 242, ty: 135 },
      { text: "trăng", cl: 1, sx: 120, sy: 65, tx: 585, ty: 90 },
      { text: "hoa", cl: 1, sx: 360, sy: 260, tx: 688, ty: 96 },
      { text: "sông", cl: 1, sx: 230, sy: 170, tx: 636, ty: 142 },
      { text: "buồn", cl: 2, sx: 730, sy: 72, tx: 404, ty: 236 },
      { text: "nhớ", cl: 2, sx: 95, sy: 145, tx: 506, ty: 240 }
    ];

    var nodes = [];
    var paused = false;
    var localElapsed = 0;

    function resetScatter() {
      nodes = [];
      for (var i = 0; i < wordsSpec.length; i++) {
        var w = wordsSpec[i];
        nodes.push({
          text: w.text,
          cl: w.cl,
          x: w.sx,
          y: w.sy,
          vx: 0,
          vy: 0,
          tx: w.tx,
          ty: w.ty
        });
      }
      localElapsed = 0;
    }

    var scatterBtn = api.el("button", "as-btn", "✦ Xáo trộn lại");
    scatterBtn.type = "button";
    scatterBtn.addEventListener("click", function (e) {
      e.stopPropagation();
      resetScatter();
      drawFrame(0);
    });
    api.addControl(scatterBtn);

    function stepPhysics(dt) {
      var h = Math.min(dt, 0.035);
      var i, j, n, m, dx, dy, dist;
      var pullGain = localElapsed < 0.7 ? 0.08 : S.clamp((localElapsed - 0.7) / 1.4, 0.1, 1);
      for (i = 0; i < nodes.length; i++) {
        n = nodes[i];
        // Pull toward semantic target
        var fx = (n.tx - n.x) * 6.5 * pullGain;
        var fy = (n.ty - n.y) * 6.5 * pullGain;
        // Mild repulsion to avoid collisions during transit
        for (j = 0; j < nodes.length; j++) {
          if (i === j) continue;
          m = nodes[j];
          dx = n.x - m.x;
          dy = n.y - m.y;
          dist = Math.sqrt(dx * dx + dy * dy) || 1;
          if (dist < 62) {
            var rep = (62 - dist) * 9.0;
            fx += (dx / dist) * rep;
            fy += (dy / dist) * rep;
          }
        }
        n.vx = (n.vx + fx * h) * Math.exp(-4.8 * h);
        n.vy = (n.vy + fy * h) * Math.exp(-4.8 * h);
        n.x += n.vx * h;
        n.y += n.vy * h;
      }
    }

    function drawFrame(tNow) {
      ctx.clearRect(0, 0, W, H);

      // Subtle embedding grid + origin for cosine angle
      var ox = 86, oy = 188;
      ctx.save();
      ctx.strokeStyle = "#f1f5f9";
      ctx.lineWidth = 1;
      for (var gx = 40; gx < W; gx += 48) {
        ctx.beginPath(); ctx.moveTo(gx, 16); ctx.lineTo(gx, H - 16); ctx.stroke();
      }
      for (var gy = 20; gy < H; gy += 42) {
        ctx.beginPath(); ctx.moveTo(20, gy); ctx.lineTo(W - 20, gy); ctx.stroke();
      }
      // Origin axes
      ctx.strokeStyle = "#cbd5e1";
      ctx.lineWidth = 1.3;
      ctx.beginPath(); ctx.moveTo(ox, H - 22); ctx.lineTo(ox, 28); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(42, oy); ctx.lineTo(W - 30, oy); ctx.stroke();
      ctx.fillStyle = "#64748b";
      ctx.font = "600 11px " + FONT_MONO;
      ctx.fillText("O(0,0)", ox - 36, oy + 15);
      ctx.fillText("Dim 1 →", W - 78, oy + 15);
      ctx.fillText("Dim 2 ↑", ox + 8, 34);
      ctx.restore();

      var settle = S.clamp((tNow - 0.8) / 1.8, 0, 1);

      // Cluster halos & animated force lines
      for (var c = 0; c < clusters.length; c++) {
        var cl = clusters[c];
        ctx.save();
        ctx.globalAlpha = 0.2 + 0.8 * settle;
        ctx.fillStyle = cl.fill;
        ctx.strokeStyle = cl.color;
        ctx.lineWidth = 1.6;
        ctx.setLineDash([6, 4]);
        ctx.beginPath();
        ctx.ellipse(cl.cx, cl.cy, cl.rx, cl.ry, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        ctx.setLineDash([]);
        ctx.fillStyle = cl.color;
        ctx.font = "800 12px " + FONT_SANS;
        ctx.textAlign = "center";
        ctx.fillText(cl.name, cl.cx, cl.cy - cl.ry - 9);
        ctx.restore();
      }

      // Force lines from nodes to cluster centroid
      ctx.save();
      for (var i = 0; i < nodes.length; i++) {
        var nd = nodes[i];
        var tgtCl = clusters[nd.cl];
        ctx.strokeStyle = tgtCl.color;
        ctx.globalAlpha = 0.35;
        ctx.lineWidth = 1.5;
        ctx.setLineDash([4, 4]);
        ctx.lineDashOffset = -tNow * 24;
        ctx.beginPath();
        ctx.moveTo(nd.x, nd.y);
        ctx.lineTo(tgtCl.cx, tgtCl.cy);
        ctx.stroke();
      }
      ctx.restore();

      // Cosine similarity vectors from Origin to "Kiều" & "Thúy Vân"
      if (nodes.length >= 2 && settle > 0.35) {
        var aNode = nodes[0]; // Kiều
        var bNode = nodes[1]; // Thúy Vân
        var alphaCos = S.clamp((settle - 0.35) / 0.5, 0, 1);
        ctx.save();
        ctx.globalAlpha = alphaCos;
        ctx.strokeStyle = "#4f46e5";
        ctx.lineWidth = 2.2;
        ctx.beginPath(); ctx.moveTo(ox, oy); ctx.lineTo(aNode.x, aNode.y); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(ox, oy); ctx.lineTo(bNode.x, bNode.y); ctx.stroke();

        var angA = Math.atan2(aNode.y - oy, aNode.x - ox);
        var angB = Math.atan2(bNode.y - oy, bNode.x - ox);
        var aMin = Math.min(angA, angB);
        var aMax = Math.max(angA, angB);
        ctx.strokeStyle = "#10b981";
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.arc(ox, oy, 64, aMin, aMax);
        ctx.stroke();

        drawPill(ctx, ox + 104, oy - 34, "cos(θ) ≈ 0.94", "#ecfdf5", "#047857", "#10b981", "800 11.5px " + FONT_MONO);
        ctx.restore();
      }

      // Draw word nodes as floating pills
      for (var k = 0; k < nodes.length; k++) {
        var wn = nodes[k];
        var wCl = clusters[wn.cl];
        drawPill(ctx, wn.x, wn.y, wn.text, "#ffffff", "#0f172a", wCl.color, "700 13px " + FONT_SANS);
      }

      if (settle < 0.35) {
        api.setStepLabel("Bước 1/3 · Khởi tạo ngẫu nhiên");
        api.setCaption("Ban đầu vector các từ nằm rải rác ngẫu nhiên trong không gian 2D.");
      } else if (settle < 0.85) {
        api.setStepLabel("Bước 2/3 · Lực hút ngữ nghĩa kéo về cụm");
        api.setCaption("Quá trình huấn luyện kéo các từ cùng ngữ cảnh lại gần nhau qua lực lò xo.");
      } else {
        api.setStepLabel("Bước 3/3 · 3 cụm ý nghĩa & Góc Cosine ≈ 0.94");
        api.setCaption("<b>Người</b>, <b>Thiên nhiên</b>, <b>Cảm xúc</b> tách cụm rõ rệt; góc giữa <code>Kiều</code> và <code>Thúy Vân</code> rất hẹp (<code>cos θ ≈ 0.94</code>).");
      }
    }

    resetScatter();

    return {
      init: function () { this.renderStatic(); },
      tick: function (dt) {
        if (paused) return;
        localElapsed += dt;
        if (localElapsed > 9.5) {
          resetScatter();
        }
        stepPhysics(dt);
        drawFrame(localElapsed);
      },
      onBeat: function (beatIdx) {
        if (beatIdx === 0) resetScatter();
        else this.renderStatic();
        drawFrame(localElapsed);
      },
      replay: function () {
        resetScatter();
        drawFrame(0);
      },
      setPaused: function (p) { paused = !!p; },
      renderStatic: function () {
        nodes = [];
        for (var i = 0; i < wordsSpec.length; i++) {
          var w = wordsSpec[i];
          nodes.push({ text: w.text, cl: w.cl, x: w.tx, y: w.ty, vx: 0, vy: 0, tx: w.tx, ty: w.ty });
        }
        localElapsed = 4.2;
        drawFrame(localElapsed);
      }
    };
  });

  /* ==========================================================================
   * 3. L05_11: MLP Architecture Live Forward Pass
   * ========================================================================== */
  S.register("L05_11", function (_stageEl, api) {
    var C = api.C;
    var svg = api.createSvg(860, 310);
    ensureGlowDef(api, svg, "l0511-glow");

    var stageBoxes = [];
    var stageArrows = [];
    var embRows = [];
    var tanhDots = [];
    var outBars = [];
    var packetDot;
    var paused = false;
    var packetSpr = { v: 0, vel: 0 };

    var specs = [
      { x: 18, y: 52, w: 124, h: 196, title: "1. Input IDs", sub: "8 token IDs", color: C.slate, bg: "#f8fafc" },
      { x: 168, y: 52, w: 148, h: 196, title: "2. Embedding", sub: "Lookup (8×16)", color: C.primary, bg: "#eef2ff" },
      { x: 342, y: 52, w: 126, h: 196, title: "3. Flatten", sub: ".view(B, -1) → 128", color: C.secondary, bg: "#ecfeff" },
      { x: 494, y: 52, w: 170, h: 196, title: "4. Hidden + Tanh", sub: "Linear(128→128)", color: C.accent, bg: "#fffbeb" },
      { x: 690, y: 52, w: 152, h: 196, title: "5. Logits + Softmax", sub: "126 ký tự TV", color: C.success, bg: "#ecfdf5" }
    ];

    var outTokens = [
      { ch: "'m'", p: 0.74 },
      { ch: "'n'", p: 0.14 },
      { ch: "'t'", p: 0.07 },
      { ch: "'a'", p: 0.05 }
    ];

    function build() {
      addText(svg, 430, 26, "Luồng đi thẳng (Forward Pass) của mạng MLP dự đoán ký tự tiếp theo", { size: 15, weight: 800, anchor: "middle", fill: C.dark });

      for (var i = 0; i < specs.length; i++) {
        var sp = specs[i];
        var g = svgNode(api, "g", {}, svg);
        var box = svgNode(api, "rect", { x: sp.x, y: sp.y, width: sp.w, height: sp.h, rx: 12, fill: sp.bg, stroke: sp.color, "stroke-width": 1.8 }, g);
        addText(g, sp.x + sp.w / 2, sp.y + 20, sp.title, { size: 12.5, weight: 800, anchor: "middle", fill: sp.color });
        addText(g, sp.x + sp.w / 2, sp.y + 38, sp.sub, { size: 11, weight: 600, mono: true, anchor: "middle", fill: C.slate });
        stageBoxes.push({ g: g, box: box, cx: sp.x + sp.w / 2, cy: sp.y + sp.h / 2, color: sp.color });

        if (i < specs.length - 1) {
          var nx = specs[i + 1];
          var arr = svgNode(api, "line", { x1: sp.x + sp.w + 3, y1: 150, x2: nx.x - 3, y2: 150, stroke: "#94a3b8", "stroke-width": 2.4, "stroke-dasharray": "5 4" }, svg);
          stageArrows.push(arr);
        }
      }

      // Stage 1: 8 Token IDs
      var tokSample = ["14 (T)", "42 (r)", "61 (ă)", "29 (m)", "02 (␣)", "35 (n)", "61 (ă)", "??"];
      for (var t = 0; t < 8; t++) {
        var ty = 104 + t * 17;
        svgNode(api, "rect", { x: 30, y: ty, width: 100, height: 14, rx: 4, fill: t === 7 ? "#fee2e2" : "#ffffff", stroke: t === 7 ? C.danger : "#cbd5e1" }, svg);
        addText(svg, 80, ty + 7, tokSample[t], { size: 10, mono: true, weight: 700, anchor: "middle", fill: t === 7 ? C.danger : C.dark });
      }

      // Stage 2: 8x16 Embedding rows
      for (var r = 0; r < 8; r++) {
        var ry = 104 + r * 17;
        var rowG = svgNode(api, "g", {}, svg);
        for (var c = 0; c < 8; c++) {
          svgNode(api, "rect", {
            x: 182 + c * 15, y: ry, width: 13, height: 13, rx: 2,
            fill: (r + c) % 3 === 0 ? "#818cf8" : (r + c) % 2 === 0 ? "#a5b4fc" : "#c7d2fe"
          }, rowG);
        }
        embRows.push(rowG);
      }

      // Stage 3: Flatten 128 vertical bar
      for (var f = 0; f < 16; f++) {
        svgNode(api, "rect", { x: 368, y: 104 + f * 8.5, width: 74, height: 6.5, rx: 2, fill: f % 2 === 0 ? "#06b6d4" : "#67e8f9" }, svg);
      }
      addText(svg, 405, 232, "[128 số]", { size: 11, mono: true, weight: 800, anchor: "middle", fill: "#0e7490" });

      // Stage 4: Tanh curve + wave dots
      svgNode(api, "rect", { x: 510, y: 106, width: 138, height: 106, rx: 8, fill: "#ffffff", stroke: "#fde68a" }, svg);
      svgNode(api, "line", { x1: 518, y1: 159, x2: 640, y2: 159, stroke: "#cbd5e1", "stroke-width": 1 }, svg);
      svgNode(api, "line", { x1: 579, y1: 114, x2: 579, y2: 204, stroke: "#cbd5e1", "stroke-width": 1 }, svg);
      var pts = [];
      for (var px = -3; px <= 3; px += 0.25) {
        var sx = 579 + px * 19;
        var sy = 159 - Math.tanh(px) * 38;
        pts.push(sx.toFixed(1) + "," + sy.toFixed(1));
      }
      svgNode(api, "polyline", { points: pts.join(" "), fill: "none", stroke: C.accent, "stroke-width": 2.6 }, svg);
      addText(svg, 526, 120, "+1", { size: 9.5, mono: true, fill: C.muted });
      addText(svg, 526, 198, "-1", { size: 9.5, mono: true, fill: C.muted });
      for (var d = 0; d < 5; d++) {
        tanhDots.push(svgNode(api, "circle", { cx: 579, cy: 159, r: 4.5, fill: "#ea580c" }, svg));
      }
      addText(svg, 579, 230, "Nén về (-1, +1)", { size: 11, weight: 700, anchor: "middle", fill: "#b45309" });

      // Stage 5: Output logits & Softmax bars
      for (var o = 0; o < outTokens.length; o++) {
        var oy = 110 + o * 30;
        addText(svg, 700, oy + 9, outTokens[o].ch, { size: 11.5, mono: true, weight: 800, fill: C.dark });
        svgNode(api, "rect", { x: 730, y: oy + 1, width: 74, height: 16, rx: 4, fill: "#d1fae5" }, svg);
        var bar = svgNode(api, "rect", { x: 730, y: oy + 1, width: 4, height: 16, rx: 4, fill: o === 0 ? C.success : "#34d399" }, svg);
        var pct = addText(svg, 810, oy + 9, "0%", { size: 10.5, mono: true, weight: 700, fill: o === 0 ? "#047857" : C.slate });
        outBars.push({ bar: bar, pct: pct, target: outTokens[o].p });
      }
      addText(svg, 766, 232, "Peak: 'm' (74%)", { size: 11, weight: 800, anchor: "middle", fill: "#047857" });

      // Moving packet indicator
      packetDot = svgNode(api, "circle", { cx: 80, cy: 274, r: 9, fill: C.primary, filter: "url(#l0511-glow)" }, svg);
      svgNode(api, "line", { x1: 80, y1: 274, x2: 766, y2: 274, stroke: "#cbd5e1", "stroke-width": 2 }, svg);
      svg.insertBefore(svg.lastChild, packetDot);
    }

    function applyState(stageFloat, tNow) {
      var activeIdx = Math.round(S.clamp(stageFloat, 0, 4));
      for (var i = 0; i < stageBoxes.length; i++) {
        var isLit = i <= activeIdx;
        var isCur = i === activeIdx;
        stageBoxes[i].box.setAttribute("stroke-width", isCur ? "3.2" : "1.6");
        stageBoxes[i].g.setAttribute("opacity", isLit ? "1" : "0.42");
        if (i < stageArrows.length) {
          stageArrows[i].setAttribute("stroke", i < activeIdx ? specs[i + 1].color : "#cbd5e1");
          stageArrows[i].setAttribute("stroke-dashoffset", String((-tNow * 28).toFixed(1)));
        }
      }

      // Animate packet along bottom rail
      var cx = S.lerp(80, 766, S.clamp(stageFloat / 4, 0, 1));
      packetDot.setAttribute("cx", cx.toFixed(1));
      packetDot.setAttribute("fill", specs[activeIdx].color);

      // Animate tanh squashing wave
      for (var d = 0; d < tanhDots.length; d++) {
        var u = Math.sin(tNow * 3.1 + d * 1.1) * 2.5;
        tanhDots[d].setAttribute("cx", (579 + u * 19).toFixed(1));
        tanhDots[d].setAttribute("cy", (159 - Math.tanh(u) * 38).toFixed(1));
      }

      // Softmax bar reveal at stage 4
      var outReveal = S.clamp((stageFloat - 3.0) / 1.0, 0.12, 1);
      for (var o = 0; o < outBars.length; o++) {
        var pVal = outBars[o].target * outReveal;
        outBars[o].bar.setAttribute("width", (pVal * 74).toFixed(1));
        outBars[o].pct.textContent = Math.round(outBars[o].target * outReveal * 100) + "%";
      }

      var labels = [
        "1/5 · Đọc 8 Token IDs đầu vào",
        "2/5 · Tra bảng Embedding (8×16)",
        "3/5 · Trải phẳng .view(B, -1) → 128 số",
        "4/5 · Linear(128→128) + Tanh nén về (-1, +1)",
        "5/5 · Xuất 126 Logits → Softmax chọn 'm'"
      ];
      api.setStepLabel("MLP Forward · " + labels[activeIdx]);
      api.setCaption("8 token (<code>8×16</code>) được trải phẳng thành vector <code>128</code> chiều, đi qua lớp ẩn <code>Tanh</code> trước khi chấm điểm 126 ký tự.");
    }

    build();

    return {
      init: function () { this.renderStatic(); },
      tick: function (dt, elapsed) {
        if (paused) return;
        var stepIdx = Math.floor((elapsed % 7.5) / 1.5);
        stepSpring(packetSpr, stepIdx, 140, 14, dt);
        applyState(packetSpr.v, elapsed);
      },
      onBeat: function (beatIdx, totalBeats) {
        var target = totalBeats > 1 ? Math.round((beatIdx / (totalBeats - 1)) * 4) : 4;
        packetSpr.v = target;
        applyState(target, 2.0);
      },
      replay: function () {
        packetSpr = { v: 0, vel: 0 };
        applyState(0, 0);
      },
      setPaused: function (p) { paused = !!p; },
      renderStatic: function () {
        packetSpr = { v: 4, vel: 0 };
        applyState(4, 1.8);
      }
    };
  });

  /* ==========================================================================
   * 4. L05_14: Train Loss vs Val Loss Live Diverging Chart (Overfitting)
   * ========================================================================== */
  S.register("L05_14", function (_stageEl, api) {
    var C = api.C;
    var cvsObj = api.hiDpiCanvas(860, 310);
    var ctx = cvsObj.ctx;
    var W = 860, H = 310;
    var paused = false;
    var progress = 1; // 0..1 corresponding to step 0..4000

    function trainLossAt(step) {
      var x = step / 4000;
      return 0.70 + 3.15 * Math.exp(-3.9 * x);
    }

    function valLossAt(step) {
      var x = step / 4000;
      var base = 0.95 + 2.9 * Math.exp(-3.6 * x);
      var overfit = step > 2000 ? Math.pow((step - 2000) / 2000, 1.75) * 1.12 : 0;
      return base + overfit;
    }

    function drawChart(prog) {
      ctx.clearRect(0, 0, W, H);
      var padL = 72, padR = 44, padT = 40, padB = 46;
      var plotW = W - padL - padR;
      var plotH = H - padT - padB;
      var maxStep = 4000, maxLoss = 4.2, minLoss = 0.4;

      function xOf(step) { return padL + (step / maxStep) * plotW; }
      function yOf(loss) { return padT + (1 - (loss - minLoss) / (maxLoss - minLoss)) * plotH; }

      var curStep = Math.round(prog * maxStep);

      // Danger zone shading after step 2000
      if (curStep > 2000) {
        var x2000 = xOf(2000);
        var xCur = xOf(curStep);
        ctx.save();
        var grad = ctx.createLinearGradient(x2000, padT, xOf(4000), padT);
        grad.addColorStop(0, "rgba(239, 68, 68, 0.06)");
        grad.addColorStop(1, "rgba(239, 68, 68, 0.20)");
        ctx.fillStyle = grad;
        ctx.fillRect(x2000, padT, xCur - x2000, plotH);
        ctx.restore();
      }

      // Grid lines
      ctx.save();
      ctx.strokeStyle = "#e2e8f0";
      ctx.lineWidth = 1;
      ctx.font = "600 11px " + FONT_MONO;
      ctx.fillStyle = C.muted;
      ctx.textAlign = "right";
      ctx.textBaseline = "middle";
      for (var lv = 1.0; lv <= 4.0; lv += 1.0) {
        var gy = yOf(lv);
        ctx.beginPath(); ctx.moveTo(padL, gy); ctx.lineTo(W - padR, gy); ctx.stroke();
        ctx.fillText(lv.toFixed(1), padL - 10, gy);
      }
      ctx.textAlign = "center";
      ctx.textBaseline = "top";
      for (var st = 0; st <= 4000; st += 1000) {
        var gx = xOf(st);
        ctx.beginPath(); ctx.moveTo(gx, padT); ctx.lineTo(gx, padT + plotH); ctx.stroke();
        ctx.fillText("Step " + st, gx, padT + plotH + 10);
      }
      ctx.restore();

      // Plot axes
      ctx.save();
      ctx.strokeStyle = "#94a3b8";
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.moveTo(padL, padT);
      ctx.lineTo(padL, padT + plotH);
      ctx.lineTo(W - padR, padT + plotH);
      ctx.stroke();
      ctx.restore();

      // Train Loss curve
      ctx.save();
      ctx.strokeStyle = C.primary;
      ctx.lineWidth = 3.2;
      ctx.lineCap = "round";
      ctx.beginPath();
      var samples = Math.max(2, Math.round(prog * 120));
      for (var i = 0; i <= samples; i++) {
        var s = (i / 120) * maxStep;
        if (s > curStep) s = curStep;
        var tx = xOf(s), ty = yOf(trainLossAt(s));
        if (i === 0) ctx.moveTo(tx, ty);
        else ctx.lineTo(tx, ty);
      }
      ctx.stroke();
      ctx.restore();

      // Val Loss curve
      ctx.save();
      ctx.strokeStyle = C.danger;
      ctx.lineWidth = 3.2;
      ctx.lineCap = "round";
      ctx.beginPath();
      for (var j = 0; j <= samples; j++) {
        var s2 = (j / 120) * maxStep;
        if (s2 > curStep) s2 = curStep;
        var vx = xOf(s2), vy = yOf(valLossAt(s2));
        if (j === 0) ctx.moveTo(vx, vy);
        else ctx.lineTo(vx, vy);
      }
      ctx.stroke();
      ctx.restore();

      // Sweet spot marker at Step 2000
      if (curStep >= 2000) {
        var sx2000 = xOf(2000);
        var vy2000 = yOf(valLossAt(2000));
        ctx.save();
        ctx.strokeStyle = C.success;
        ctx.lineWidth = 2;
        ctx.setLineDash([5, 4]);
        ctx.beginPath(); ctx.moveTo(sx2000, padT + 8); ctx.lineTo(sx2000, padT + plotH); ctx.stroke();
        ctx.setLineDash([]);
        ctx.fillStyle = C.success;
        ctx.beginPath(); ctx.arc(sx2000, vy2000, 6.5, 0, Math.PI * 2); ctx.fill();
        ctx.strokeStyle = "#ffffff"; ctx.lineWidth = 2; ctx.stroke();

        drawPill(ctx, sx2000, padT + 14, "★ Early Stopping (Step 2000)", "#ecfdf5", "#047857", "#10b981", "800 11.5px " + FONT_SANS);
        ctx.restore();
      }

      // Overfitting callout past step 2600
      if (curStep > 2700) {
        var xEnd = xOf(curStep);
        var yT = yOf(trainLossAt(curStep));
        var yV = yOf(valLossAt(curStep));
        ctx.save();
        ctx.strokeStyle = "#dc2626";
        ctx.lineWidth = 1.8;
        ctx.beginPath(); ctx.moveTo(xEnd, yV + 6); ctx.lineTo(xEnd, yT - 6); ctx.stroke();
        drawPill(ctx, xOf(3250), padT + 56, "⚠ Học vẹt / Overfitting", "#fef2f2", "#b91c1c", "#ef4444", "800 12px " + FONT_SANS);
        ctx.restore();
      }

      // Leading dots & legend
      var curT = trainLossAt(curStep), curV = valLossAt(curStep);
      ctx.save();
      ctx.fillStyle = C.primary;
      ctx.beginPath(); ctx.arc(xOf(curStep), yOf(curT), 5, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = C.danger;
      ctx.beginPath(); ctx.arc(xOf(curStep), yOf(curV), 5, 0, Math.PI * 2); ctx.fill();
      ctx.restore();

      drawPill(ctx, 180, 18, "Train Loss: " + curT.toFixed(2), "#eef2ff", "#3730a3", C.primary, "800 11.5px " + FONT_MONO);
      drawPill(ctx, 345, 18, "Val Loss: " + curV.toFixed(2), "#fef2f2", "#b91c1c", C.danger, "800 11.5px " + FONT_MONO);

      if (curStep <= 2000) {
        api.setStepLabel("Bước " + curStep + "/4000 · Đang học tổng quát tốt");
        api.setCaption("Cả <b>Train Loss</b> và <b>Val Loss</b> đều giảm song song tới mốc <code>Step 2000</code>.");
      } else {
        api.setStepLabel("Bước " + curStep + "/4000 · Cảnh báo Overfitting!");
        api.setCaption("Sau <code>Step 2000</code>, <b>Train Loss</b> tiếp tục giảm nhưng <b>Val Loss</b> ngóc đầu tăng — dấu hiệu <b>học vẹt</b>!");
      }
    }

    return {
      init: function () { this.renderStatic(); },
      tick: function (dt, elapsed) {
        if (paused) return;
        progress = S.clamp((elapsed % 7.5) / 5.8, 0.02, 1);
        drawChart(progress);
      },
      onBeat: function (beatIdx, totalBeats) {
        progress = totalBeats > 1 ? S.clamp(0.2 + 0.8 * (beatIdx / (totalBeats - 1)), 0.2, 1) : 1;
        drawChart(progress);
      },
      replay: function () {
        progress = 0.02;
        drawChart(progress);
      },
      setPaused: function (p) { paused = !!p; },
      renderStatic: function () {
        progress = 1;
        drawChart(1);
      }
    };
  });

  /* ==========================================================================
   * 5. L06_03: Self-Attention Spotlight on Kiều Verse (Clickable tokens)
   * ========================================================================== */
  S.register("L06_03", function (_stageEl, api) {
    var C = api.C;
    var svg = api.createSvg(860, 310);
    ensureGlowDef(api, svg, "l0603-glow", C.accent, 4);

    var tokens = ["Kiều", "ngồi", "buồn", "trông", "ra", "cửa", "sổ"];
    var weights = [
      [0.34, 0.16, 0.26, 0.14, 0.03, 0.04, 0.03], // Kiều
      [0.28, 0.22, 0.24, 0.12, 0.04, 0.05, 0.05], // ngồi
      [0.44, 0.11, 0.16, 0.22, 0.02, 0.03, 0.02], // buồn -> Kiều (44%), trông (22%)
      [0.24, 0.08, 0.25, 0.14, 0.07, 0.11, 0.11], // trông
      [0.06, 0.05, 0.06, 0.34, 0.14, 0.19, 0.16], // ra
      [0.08, 0.05, 0.06, 0.26, 0.12, 0.18, 0.25], // cửa
      [0.09, 0.05, 0.06, 0.24, 0.09, 0.29, 0.18]  // sổ
    ];

    var nodeEls = [];
    var linkEls = [];
    var pctLabels = [];
    var spotCone;
    var focusIdx = 2; // "buồn"
    var manualLock = false;
    var paused = false;
    var spotSpr = { v: 2, vel: 0 };

    var autoBtn = api.el("button", "as-btn active", "↻ Tự chiếu");
    autoBtn.type = "button";
    autoBtn.addEventListener("click", function (e) {
      e.stopPropagation();
      manualLock = !manualLock;
      autoBtn.classList.toggle("active", !manualLock);
      autoBtn.textContent = manualLock ? "▶ Chạy tự động" : "↻ Tự chiếu";
    });
    api.addControl(autoBtn);

    function build() {
      addText(svg, 430, 26, "Đèn chiếu Self-Attention: Mỗi từ tự tìm các từ liên quan nhất trong câu", { size: 14.5, weight: 800, anchor: "middle", fill: C.dark });
      addText(svg, 430, 46, "(Bấm vào bất kỳ chữ nào để soi liên kết ngữ nghĩa của chữ đó)", { size: 12, weight: 500, anchor: "middle", fill: C.muted });

      spotCone = svgNode(api, "polygon", { points: "0,0", fill: "rgba(245, 158, 11, 0.14)" }, svg);

      var i;
      for (i = 0; i < tokens.length; i++) {
        var cx = 92 + i * 112;
        var arc = svgNode(api, "path", { d: "M0,0", fill: "none", stroke: C.primary, "stroke-linecap": "round" }, svg);
        linkEls.push(arc);
        var pLbl = addText(svg, cx, 198, "0%", { size: 11, mono: true, weight: 800, anchor: "middle", fill: C.primary });
        pctLabels.push(pLbl);
      }

      for (i = 0; i < tokens.length; i++) {
        (function (idx) {
          var cx = 92 + idx * 112;
          var g = svgNode(api, "g", { style: "cursor:pointer" }, svg);
          var box = svgNode(api, "rect", { x: cx - 44, y: 214, width: 88, height: 50, rx: 12, fill: "#ffffff", stroke: "#cbd5e1", "stroke-width": 2 }, g);
          var txt = addText(g, cx, 239, tokens[idx], { size: 16, weight: 800, anchor: "middle", fill: C.dark });
          g.addEventListener("click", function (e) {
            e.stopPropagation();
            focusIdx = idx;
            manualLock = true;
            autoBtn.classList.remove("active");
            autoBtn.textContent = "▶ Chạy tự động";
            spotSpr.v = idx;
            renderFocus(idx, idx, 1.5);
          });
          nodeEls.push({ g: g, box: box, txt: txt, cx: cx });
        })(i);
      }
    }

    function renderFocus(idx, spotPos, tNow) {
      var row = weights[idx];
      var srcX = 92 + spotPos * 112;
      spotCone.setAttribute("points", (srcX - 18) + ",62 " + (srcX + 18) + ",62 " + (srcX + 54) + ",214 " + (srcX - 54) + ",214");

      var bestJ = 0, bestW = -1;
      for (var j = 0; j < tokens.length; j++) {
        var w = row[j];
        if (j !== idx && w > bestW) { bestW = w; bestJ = j; }

        var isSelf = j === idx;
        var isStrong = w >= 0.20;
        nodeEls[j].box.setAttribute("fill", isSelf ? "#fef3c7" : isStrong ? "#eef2ff" : "#ffffff");
        nodeEls[j].box.setAttribute("stroke", isSelf ? C.accent : isStrong ? C.primary : "#cbd5e1");
        nodeEls[j].box.setAttribute("stroke-width", isSelf ? "3" : isStrong ? "2.4" : "1.5");
        nodeEls[j].txt.setAttribute("fill", isSelf ? "#b45309" : isStrong ? "#3730a3" : "#475569");

        var p = Math.round(w * 100);
        pctLabels[j].textContent = p + "%";
        pctLabels[j].setAttribute("fill", isSelf ? "#d97706" : isStrong ? C.primary : "#94a3b8");

        if (j === idx) {
          linkEls[j].setAttribute("opacity", "0");
        } else {
          var dstX = nodeEls[j].cx;
          var dist = Math.abs(dstX - nodeEls[idx].cx);
          var ctrlY = 195 - dist * 0.28;
          linkEls[j].setAttribute("d", "M " + nodeEls[idx].cx + " 212 Q " + ((nodeEls[idx].cx + dstX) / 2) + " " + ctrlY + " " + dstX + " 212");
          linkEls[j].setAttribute("stroke", isStrong ? C.primary : "#cbd5e1");
          linkEls[j].setAttribute("stroke-width", String((1 + w * 13).toFixed(1)));
          var pulse = isStrong ? (0.78 + 0.22 * Math.sin(tNow * 4 + j)) : 0.35;
          linkEls[j].setAttribute("opacity", String(pulse.toFixed(2)));
        }
      }

      api.setStepLabel("Đèn chiếu tại: \"" + tokens[idx] + "\" · Liên kết mạnh nhất: \"" + tokens[bestJ] + "\" (" + Math.round(bestW * 100) + "%)");
      api.setCaption("Khi đứng ở <code>\"" + tokens[idx] + "\"</code>, Self-Attention chiếu sáng mạnh nhất tới <code>\"" + tokens[bestJ] + "\"</code> để hiểu ai đang làm gì.");
    }

    build();

    return {
      init: function () { this.renderStatic(); },
      tick: function (dt, elapsed) {
        if (paused) return;
        if (!manualLock) {
          var cycleOrder = [2, 3, 0, 6]; // buồn -> trông -> Kiều -> sổ
          var slot = Math.floor((elapsed % 8.8) / 2.2);
          focusIdx = cycleOrder[slot];
        }
        stepSpring(spotSpr, focusIdx, 150, 15, dt);
        renderFocus(focusIdx, spotSpr.v, elapsed);
      },
      onBeat: function (beatIdx) {
        focusIdx = [2, 3, 0, 6][beatIdx % 4];
        spotSpr.v = focusIdx;
        renderFocus(focusIdx, focusIdx, 1.5);
      },
      replay: function () {
        manualLock = false;
        autoBtn.classList.add("active");
        autoBtn.textContent = "↻ Tự chiếu";
        focusIdx = 2;
        spotSpr = { v: 2, vel: 0 };
        renderFocus(2, 2, 0);
      },
      setPaused: function (p) { paused = !!p; },
      renderStatic: function () {
        focusIdx = 2;
        spotSpr = { v: 2, vel: 0 };
        renderFocus(2, 2, 1.4);
      }
    };
  });

  /* ==========================================================================
   * 6. L06_06: Q–K–V Library Metaphor Animation
   * ========================================================================== */
  S.register("L06_06", function (_stageEl, api) {
    var C = api.C;
    var svg = api.createSvg(860, 310);
    ensureGlowDef(api, svg, "l0606-glow");

    var books = [
      { word: "Kiều", match: 0.82, color: C.primary },
      { word: "ngồi", match: 0.18, color: "#64748b" },
      { word: "buồn", match: 0.35, color: C.secondary },
      { word: "trông", match: 0.45, color: C.accent },
      { word: "cửa sổ", match: 0.10, color: "#94a3b8" }
    ];

    var qBeams = [], kMeters = [], kPcts = [], vStreams = [], vDots = [];
    var outCard, outGlow;
    var paused = false;

    function build() {
      addText(svg, 95, 24, "1. QUERY (Câu hỏi)", { size: 13.5, weight: 800, anchor: "middle", fill: C.primary });
      addText(svg, 395, 24, "2. KEY (Gáy sách / Nhãn khớp)", { size: 13.5, weight: 800, anchor: "middle", fill: "#0f766e" });
      addText(svg, 745, 24, "3. VALUE (Nội dung tổng hợp)", { size: 13.5, weight: 800, anchor: "middle", fill: "#b45309" });

      // Query card on left
      svgNode(api, "rect", { x: 24, y: 102, width: 142, height: 112, rx: 14, fill: "#eef2ff", stroke: C.primary, "stroke-width": 2.2 }, svg);
      addText(svg, 95, 130, "Token: \"buồn\"", { size: 15, weight: 800, anchor: "middle", fill: "#312e81" });
      addText(svg, 95, 158, "Q = \"Ai đang buồn?\"", { size: 12, weight: 700, anchor: "middle", fill: C.primary });
      addText(svg, 95, 184, "q · k / √d", { size: 11.5, mono: true, weight: 700, anchor: "middle", fill: C.slate });

      // Library shelf + Key spines + Value extraction
      svgNode(api, "rect", { x: 262, y: 42, width: 280, height: 248, rx: 14, fill: "#f8fafc", stroke: "#cbd5e1", "stroke-width": 1.6 }, svg);

      for (var i = 0; i < books.length; i++) {
        var b = books[i];
        var y = 56 + i * 45;
        // Query laser beam to book
        var qb = svgNode(api, "line", { x1: 166, y1: 158, x2: 274, y2: y + 18, stroke: C.primary, "stroke-width": 2.2, "stroke-dasharray": "6 4" }, svg);
        qBeams.push(qb);

        // Book spine
        svgNode(api, "rect", { x: 276, y: y, width: 122, height: 36, rx: 7, fill: "#ffffff", stroke: b.match >= 0.4 ? b.color : "#cbd5e1", "stroke-width": b.match >= 0.4 ? 2 : 1.3 }, svg);
        addText(svg, 288, y + 18, "K: " + b.word, { size: 12.5, weight: 800, fill: C.dark });

        // Dot-product match bar
        svgNode(api, "rect", { x: 406, y: y + 10, width: 84, height: 15, rx: 5, fill: "#e2e8f0" }, svg);
        var km = svgNode(api, "rect", { x: 406, y: y + 10, width: 4, height: 15, rx: 5, fill: b.match >= 0.4 ? C.success : "#94a3b8" }, svg);
        kMeters.push(km);
        var kp = addText(svg, 514, y + 18, Math.round(b.match * 100) + "%", { size: 11.5, mono: true, weight: 800, anchor: "middle", fill: b.match >= 0.4 ? "#047857" : C.muted });
        kPcts.push(kp);

        // Golden Value stream to output
        var vs = svgNode(api, "path", {
          d: "M 542 " + (y + 18) + " C 610 " + (y + 18) + ", 625 158, 666 158",
          fill: "none",
          stroke: C.accent,
          "stroke-width": String((1 + b.match * 8).toFixed(1)),
          "stroke-linecap": "round"
        }, svg);
        vStreams.push(vs);

        var vd = svgNode(api, "circle", { cx: 542, cy: y + 18, r: 2.5 + b.match * 4, fill: "#f59e0b" }, svg);
        vDots.push(vd);
      }

      // Output contextual vector box
      outGlow = svgNode(api, "rect", { x: 666, y: 92, width: 174, height: 132, rx: 16, fill: "#fffbeb", stroke: C.accent, "stroke-width": 2.4, filter: "url(#l0606-glow)" }, svg);
      outCard = svgNode(api, "g", {}, svg);
      addText(outCard, 753, 120, "Output Vector", { size: 14, weight: 800, anchor: "middle", fill: "#92400e" });
      addText(outCard, 753, 146, "Σ (trọng số × Value)", { size: 11.5, mono: true, weight: 700, anchor: "middle", fill: "#b45309" });
      svgNode(api, "rect", { x: 682, y: 164, width: 142, height: 44, rx: 8, fill: "#ffffff", stroke: "#fcd34d" }, outCard);
      addText(outCard, 753, 179, "82% Kiều + 45% trông", { size: 11, weight: 700, anchor: "middle", fill: C.dark });
      addText(outCard, 753, 196, "→ Hiểu ngữ cảnh!", { size: 11, weight: 800, anchor: "middle", fill: "#047857" });
    }

    function applyPhase(phase, tNow) {
      // phase 0..1 Q beam, 1..2 K match, 2..3 V flow
      var qProg = S.clamp(phase, 0, 1);
      var kProg = S.clamp(phase - 0.7, 0, 1);
      var vProg = S.clamp(phase - 1.5, 0, 1);

      for (var i = 0; i < books.length; i++) {
        var b = books[i];
        qBeams[i].setAttribute("opacity", String((qProg * (0.35 + b.match * 0.65)).toFixed(2)));
        qBeams[i].setAttribute("stroke-dashoffset", String((-tNow * 30).toFixed(1)));

        kMeters[i].setAttribute("width", String((b.match * 84 * kProg).toFixed(1)));
        kPcts[i].setAttribute("opacity", String(kProg.toFixed(2)));

        vStreams[i].setAttribute("opacity", String((vProg * (0.2 + b.match * 0.8)).toFixed(2)));

        // Move particle along cubic bezier from 542 -> 666
        var u = (tNow * (0.65 + b.match * 0.5) + i * 0.2) % 1;
        var y0 = 56 + i * 45 + 18;
        var px = S.lerp(542, 666, u);
        var py = S.lerp(y0, 158, S.easeInOutQuad(u));
        vDots[i].setAttribute("cx", px.toFixed(1));
        vDots[i].setAttribute("cy", py.toFixed(1));
        vDots[i].setAttribute("opacity", vProg > 0.15 ? "1" : "0");
      }

      outGlow.setAttribute("opacity", String((0.4 + 0.6 * vProg).toFixed(2)));

      if (phase < 0.9) {
        api.setStepLabel("1/3 · Query bắn tia tìm kiếm");
        api.setCaption("Token <code>\"buồn\"</code> phát ra vector <b>Query (Q)</b> quét toàn bộ gáy sách <b>Key (K)</b>.");
      } else if (phase < 1.8) {
        api.setStepLabel("2/3 · So khớp Key: \"Kiều\" (82%), \"trông\" (45%)");
        api.setCaption("Tích vô hướng <code>Q · K</code> chấm điểm khớp: <code>Kiều</code> đạt <b>82%</b>, <code>trông</code> đạt <b>45%</b>.");
      } else {
        api.setStepLabel("3/3 · Rút Value trộn thành vector ngữ cảnh");
        api.setCaption("Luồng năng lượng vàng từ sách <b>Value (V)</b> chảy tỷ lệ thuận với độ khớp về kết quả cuối.");
      }
    }

    build();

    return {
      init: function () { this.renderStatic(); },
      tick: function (_dt, elapsed) {
        if (paused) return;
        var ph = ((elapsed % 6.6) / 6.6) * 3.0;
        applyPhase(ph, elapsed);
      },
      onBeat: function (beatIdx) {
        applyPhase(0.8 + beatIdx * 0.9, 1.5);
      },
      replay: function () { applyPhase(0.1, 0); },
      setPaused: function (p) { paused = !!p; },
      renderStatic: function () { applyPhase(2.8, 1.4); }
    };
  });

  /* ==========================================================================
   * 7. L06_09: Causal Mask Shutter Reveal (8x8 Matrix)
   * ========================================================================== */
  S.register("L06_09", function (_stageEl, api) {
    var C = api.C;
    var svg = api.createSvg(860, 310);

    var tokens = ["Trăm", "năm", "trong", "cõi", "người", "ta", "chữ", "tài"];
    var rawScores = [
      [1.8, 0.9, 1.2, 0.4, 0.7, 1.1, 0.5, 0.8],
      [1.4, 1.6, 0.8, 0.9, 0.6, 0.5, 1.0, 0.7],
      [0.9, 1.2, 1.7, 1.3, 0.8, 0.6, 0.4, 0.9],
      [0.8, 1.0, 1.4, 1.5, 1.1, 0.7, 0.6, 0.8],
      [0.7, 0.9, 1.1, 1.3, 1.6, 1.2, 0.8, 1.0],
      [0.6, 0.8, 0.9, 1.1, 1.4, 1.5, 0.9, 1.1],
      [0.5, 0.6, 0.8, 0.9, 1.1, 1.0, 1.8, 1.5],
      [0.6, 0.5, 0.7, 1.0, 1.2, 1.1, 1.7, 1.9]
    ];

    var cells = [];
    var rowBars = [];
    var paused = false;

    function build() {
      addText(svg, 270, 22, "Ma trận Causal Mask (8×8): Cấm nhìn lén token tương lai", { size: 14.5, weight: 800, anchor: "middle", fill: C.dark });

      var ox = 84, oy = 60, cs = 29;
      for (var c = 0; c < 8; c++) {
        addText(svg, ox + c * cs + cs / 2, oy - 13, tokens[c], { size: 10.5, weight: 700, anchor: "middle", fill: C.slate });
        addText(svg, ox - 8, oy + c * cs + cs / 2, tokens[c], { size: 10.5, weight: 700, anchor: "end", fill: C.slate });
      }

      for (var r = 0; r < 8; r++) {
        cells[r] = [];
        for (var col = 0; col < 8; col++) {
          var x = ox + col * cs, y = oy + r * cs;
          var rect = svgNode(api, "rect", { x: x + 1, y: y + 1, width: cs - 2, height: cs - 2, rx: 4, fill: "#e2e8f0", stroke: "#cbd5e1" }, svg);
          var txt = addText(svg, x + cs / 2, y + cs / 2, rawScores[r][col].toFixed(1), { size: 9, mono: true, weight: 700, anchor: "middle", fill: C.dark });
          cells[r][col] = { rect: rect, txt: txt, isFuture: col > r };
        }
      }

      // Right explainer & Row 4 softmax output
      svgNode(api, "rect", { x: 382, y: 42, width: 458, height: 252, rx: 14, fill: "#f8fafc", stroke: "#cbd5e1", "stroke-width": 1.6 }, svg);
      addText(svg, 402, 66, "Quy trình che mặt nạ (Ví dụ hàng: \"người\")", { size: 13.5, weight: 800, fill: C.dark });
      addText(svg, 402, 88, "• Ô quá khứ/hiện tại (col ≤ row) → giữ điểm & Softmax", { size: 12, weight: 600, fill: "#0f766e" });
      addText(svg, 402, 108, "• Ô tương lai (col > row) → đóng sập -∞ → Softmax = 0.00", { size: 12, weight: 600, fill: "#b91c1c" });

      var demoRow = 4; // "người"
      var maskedLogits = [];
      for (var k = 0; k < 8; k++) maskedLogits.push(k <= demoRow ? rawScores[demoRow][k] : -Infinity);
      var probs = softmax(maskedLogits, 1.0);

      for (var b = 0; b < 8; b++) {
        var by = 128 + b * 20;
        var future = b > demoRow;
        addText(svg, 406, by + 7, tokens[b], { size: 11, weight: 700, fill: future ? "#94a3b8" : C.dark });
        svgNode(api, "rect", { x: 468, y: by, width: 250, height: 14, rx: 4, fill: future ? "#fee2e2" : "#e2e8f0" }, svg);
        var bar = svgNode(api, "rect", { x: 468, y: by, width: 2, height: 14, rx: 4, fill: future ? C.danger : "#0d9488" }, svg);
        var lbl = addText(svg, 728, by + 7, future ? "-∞ → 0.00" : probs[b].toFixed(2), { size: 10.5, mono: true, weight: 700, fill: future ? "#b91c1c" : "#0f766e" });
        rowBars.push({ bar: bar, lbl: lbl, prob: probs[b], future: future });
      }
    }

    function applyPhase(phase) {
      // phase 0..1 raw scores, 1..2 shutter slam (-inf), 2..3 softmax warm teal + 0.00
      var shutterProg = S.clamp((phase - 0.5) / 1.2, 0, 1);
      var softProg = S.clamp((phase - 1.6) / 1.0, 0, 1);

      for (var r = 0; r < 8; r++) {
        var masked = [];
        for (var c = 0; c < 8; c++) masked.push(c <= r ? rawScores[r][c] : -Infinity);
        var probs = softmax(masked, 1.0);
        for (var col = 0; col < 8; col++) {
          var cell = cells[r][col];
          if (cell.isFuture) {
            var diagReveal = S.clamp((shutterProg * 9 - (col - r)), 0, 1);
            if (diagReveal > 0.3) {
              cell.rect.setAttribute("fill", softProg > 0.5 ? "#1e293b" : "#7f1d1d");
              cell.rect.setAttribute("stroke", "#ef4444");
              cell.txt.setAttribute("fill", softProg > 0.5 ? "#f87171" : "#fecaca");
              cell.txt.textContent = softProg > 0.5 ? "0.00" : "-∞";
            } else {
              cell.rect.setAttribute("fill", "#f1f5f9");
              cell.rect.setAttribute("stroke", "#cbd5e1");
              cell.txt.setAttribute("fill", "#64748b");
              cell.txt.textContent = rawScores[r][col].toFixed(1);
            }
          } else {
            var w = probs[col];
            var tealAlpha = (0.2 + w * 0.75 * softProg + 0.25 * (1 - softProg));
            cell.rect.setAttribute("fill", softProg > 0.3 ? "rgba(13, 148, 136, " + tealAlpha.toFixed(2) + ")" : "#e0e7ff");
            cell.rect.setAttribute("stroke", r === 4 ? C.accent : "#0d9488");
            cell.txt.setAttribute("fill", softProg > 0.3 && w > 0.22 ? "#ffffff" : "#0f172a");
            cell.txt.textContent = softProg > 0.3 ? w.toFixed(2) : rawScores[r][col].toFixed(1);
          }
        }
      }

      for (var b = 0; b < 8; b++) {
        var rb = rowBars[b];
        if (rb.future) {
          rb.bar.setAttribute("width", shutterProg > 0.4 ? "0" : "24");
          rb.lbl.textContent = softProg > 0.5 ? "0.00 (bị khóa)" : shutterProg > 0.4 ? "-∞" : rawScores[4][b].toFixed(1);
        } else {
          rb.bar.setAttribute("width", String((rb.prob * 250 * (0.25 + 0.75 * softProg)).toFixed(1)));
          rb.lbl.textContent = softProg > 0.3 ? rb.prob.toFixed(2) : rawScores[4][b].toFixed(1);
        }
      }

      if (shutterProg < 0.3) {
        api.setStepLabel("1/3 · Ma trận điểm Attention thô");
        api.setCaption("Trước khi che, mỗi từ đều có điểm tương tác với tất cả 8 vị trí.");
      } else if (softProg < 0.4) {
        api.setStepLabel("2/3 · Đóng cửa sập -∞ lên tam giác tương lai");
        api.setCaption("Các ô <code>col &gt; row</code> bị gán <code>-∞</code> để cấm mô hình nhìn trước đáp án.");
      } else {
        api.setStepLabel("3/3 · Qua Softmax: ô tương lai thành 0.00 tuyệt đối");
        api.setCaption("<code>softmax(-∞) = 0.00</code> — đảm bảo sinh chữ hoàn toàn nhân quả theo thời gian.");
      }
    }

    build();

    return {
      init: function () { this.renderStatic(); },
      tick: function (_dt, elapsed) {
        if (paused) return;
        applyPhase(((elapsed % 6.6) / 6.6) * 2.8);
      },
      onBeat: function (beatIdx) {
        applyPhase(0.2 + beatIdx * 1.1);
      },
      replay: function () { applyPhase(0.1); },
      setPaused: function (p) { paused = !!p; },
      renderStatic: function () { applyPhase(2.7); }
    };
  });

  /* ==========================================================================
   * 8. L06_13: Multi-Head Attention 4-Specialist Parallel Scan
   * ========================================================================== */
  S.register("L06_13", function (_stageEl, api) {
    var C = api.C;
    var svg = api.createSvg(860, 310);

    var tokens = ["Tài", "mệnh", "tương", "đố"];
    var heads = [
      { name: "Head 1 · Ngữ pháp", pair: [0, 2], desc: "Chủ ngữ → Vị ngữ", color: C.primary, bg: "#eef2ff" },
      { name: "Head 2 · Vần & Thanh", pair: [1, 3], desc: "Thanh trắc đối xứng", color: C.secondary, bg: "#ecfeff" },
      { name: "Head 3 · Cảm xúc", pair: [1, 2], desc: "Xung khắc bi kịch", color: C.accent, bg: "#fffbeb" },
      { name: "Head 4 · Độ xa ngữ cảnh", pair: [0, 3], desc: "Gom nghĩa cả cụm", color: C.success, bg: "#ecfdf5" }
    ];

    var scanBeams = [];
    var mergeStreams = [];
    var concatBox;
    var paused = false;

    function build() {
      addText(svg, 430, 22, "Multi-Head Attention: 4 chuyên gia đọc song song câu \"Tài mệnh tương đố\"", { size: 14.5, weight: 800, anchor: "middle", fill: C.dark });

      for (var h = 0; h < 4; h++) {
        var hd = heads[h];
        var y = 44 + h * 64;
        svgNode(api, "rect", { x: 18, y: y, width: 572, height: 54, rx: 10, fill: hd.bg, stroke: hd.color, "stroke-width": 1.6 }, svg);
        addText(svg, 32, y + 18, hd.name, { size: 12.5, weight: 800, fill: hd.color });
        addText(svg, 32, y + 37, hd.desc, { size: 11, weight: 600, fill: C.slate });

        for (var t = 0; t < 4; t++) {
          var tx = 212 + t * 88;
          var active = t === hd.pair[0] || t === hd.pair[1];
          svgNode(api, "rect", {
            x: tx - 34, y: y + 11, width: 68, height: 32, rx: 8,
            fill: active ? "#ffffff" : "rgba(255,255,255,0.55)",
            stroke: active ? hd.color : "#cbd5e1",
            "stroke-width": active ? 2.2 : 1
          }, svg);
          addText(svg, tx, y + 27, tokens[t], { size: 12.5, weight: active ? 800 : 600, anchor: "middle", fill: active ? hd.color : C.muted });
        }

        // Link arc between specialist's pair
        var xA = 212 + hd.pair[0] * 88;
        var xB = 212 + hd.pair[1] * 88;
        svgNode(api, "path", {
          d: "M " + xA + " " + (y + 11) + " Q " + ((xA + xB) / 2) + " " + (y - 3) + " " + xB + " " + (y + 11),
          fill: "none", stroke: hd.color, "stroke-width": 2.4
        }, svg);

        // Moving scanner bar
        var sb = svgNode(api, "rect", { x: 178, y: y + 4, width: 32, height: 46, rx: 6, fill: hd.color, opacity: 0.16 }, svg);
        scanBeams.push(sb);

        // Stream to Concat + Linear
        var ms = svgNode(api, "path", {
          d: "M 590 " + (y + 27) + " C 635 " + (y + 27) + ", 640 172, 678 172",
          fill: "none", stroke: hd.color, "stroke-width": 3, "stroke-dasharray": "6 4"
        }, svg);
        mergeStreams.push(ms);
      }

      // Concat + Linear Output box
      concatBox = svgNode(api, "g", {}, svg);
      svgNode(concatBox, "rect", { x: 678, y: 76, width: 166, height: 192, rx: 14, fill: "#0f172a", stroke: C.primary, "stroke-width": 2.4 }, concatBox);
      addText(concatBox, 761, 106, "Concat + Linear", { size: 13.5, weight: 800, anchor: "middle", fill: "#ffffff" });
      addText(concatBox, 761, 128, "[h₁ ‖ h₂ ‖ h₃ ‖ h₄]·W₀", { size: 10.5, mono: true, anchor: "middle", fill: "#a5b4fc" });
      for (var k = 0; k < 4; k++) {
        svgNode(concatBox, "rect", { x: 694 + k * 34, y: 148, width: 28, height: 22, rx: 4, fill: heads[k].color }, concatBox);
        addText(concatBox, 708 + k * 34, 159, "h" + (k + 1), { size: 10.5, mono: true, weight: 800, anchor: "middle", fill: "#ffffff" });
      }
      svgNode(concatBox, "rect", { x: 694, y: 186, width: 134, height: 64, rx: 9, fill: "#1e293b", stroke: "#334155" }, concatBox);
      addText(concatBox, 761, 208, "Hiểu trọn vẹn:", { size: 11.5, weight: 700, anchor: "middle", fill: "#34d399" });
      addText(concatBox, 761, 228, "Ngữ pháp + Vần + Ý", { size: 11.5, weight: 700, anchor: "middle", fill: "#f8fafc" });
    }

    function applyAnim(tNow) {
      var u = (tNow * 0.45) % 1;
      for (var i = 0; i < 4; i++) {
        var bx = S.lerp(178, 535, (u + i * 0.12) % 1);
        scanBeams[i].setAttribute("x", bx.toFixed(1));
        mergeStreams[i].setAttribute("stroke-dashoffset", String((-tNow * 36).toFixed(1)));
      }
      api.setStepLabel("Multi-Head Attention · 4 Head quét song song → Concat");
      api.setCaption("Mỗi <b>Head</b> soi một khía cạnh khác nhau (ngữ pháp, thanh điệu, cảm xúc, độ xa) rồi ghép lại qua <code>Concat + Linear</code>.");
    }

    build();

    return {
      init: function () { this.renderStatic(); },
      tick: function (_dt, elapsed) {
        if (paused) return;
        applyAnim(elapsed);
      },
      onBeat: function (beatIdx) {
        applyAnim(beatIdx * 0.7);
      },
      replay: function () { applyAnim(0); },
      setPaused: function (p) { paused = !!p; },
      renderStatic: function () { applyAnim(1.25); }
    };
  });

  /* ==========================================================================
   * 9. L06_15: Interactive Live Attention Heatmap on Real 8-Token Kiều Verse
   * ========================================================================== */
  S.register("L06_15", function (_stageEl, api) {
    var C = api.C;
    var svg = api.createSvg(860, 310);

    var tokens = ["Chữ", "tài", "chữ", "mệnh", "khéo", "là", "ghét", "nhau"];
    // Causal attention weights for each row 0..7
    var mat = [
      [1.00, 0, 0, 0, 0, 0, 0, 0],
      [0.32, 0.68, 0, 0, 0, 0, 0, 0],
      [0.48, 0.16, 0.36, 0, 0, 0, 0, 0],
      [0.14, 0.46, 0.15, 0.25, 0, 0, 0, 0],
      [0.08, 0.31, 0.07, 0.34, 0.20, 0, 0, 0],
      [0.06, 0.15, 0.06, 0.22, 0.33, 0.18, 0, 0],
      [0.05, 0.34, 0.05, 0.36, 0.08, 0.04, 0.08, 0],
      [0.04, 0.33, 0.04, 0.32, 0.06, 0.04, 0.12, 0.05]
    ];

    var wordCards = [];
    var arcTop1, arcTop2;
    var heatCells = [];
    var barRects = [], barVals = [];
    var activeRow = 6; // "ghét" -> tài (0.34) & mệnh (0.36)
    var manual = false;
    var paused = false;

    var autoBtn = api.el("button", "as-btn active", "↻ Quét từng hàng");
    autoBtn.type = "button";
    autoBtn.addEventListener("click", function (e) {
      e.stopPropagation();
      manual = !manual;
      autoBtn.classList.toggle("active", !manual);
      autoBtn.textContent = manual ? "▶ Tự quét" : "↻ Quét từng hàng";
    });
    api.addControl(autoBtn);

    function build() {
      // Top verse strip + arcs above words
      arcTop1 = svgNode(api, "path", { d: "M0,0", fill: "none", stroke: C.primary, "stroke-width": 3.4, "stroke-linecap": "round" }, svg);
      arcTop2 = svgNode(api, "path", { d: "M0,0", fill: "none", stroke: C.secondary, "stroke-width": 2.6, "stroke-linecap": "round" }, svg);

      for (var i = 0; i < 8; i++) {
        (function (idx) {
          var cx = 82 + idx * 100;
          var g = svgNode(api, "g", { style: "cursor:pointer" }, svg);
          var box = svgNode(api, "rect", { x: cx - 38, y: 68, width: 76, height: 34, rx: 9, fill: "#ffffff", stroke: "#cbd5e1", "stroke-width": 1.8 }, g);
          var txt = addText(g, cx, 85, tokens[idx], { size: 14, weight: 800, anchor: "middle", fill: C.dark });
          g.addEventListener("click", function (e) {
            e.stopPropagation();
            manual = true;
            autoBtn.classList.remove("active");
            autoBtn.textContent = "▶ Tự quét";
            activeRow = idx;
            renderRow(idx);
          });
          wordCards.push({ box: box, txt: txt, cx: cx });
        })(i);
      }

      // Bottom-left: 8x8 Heatmap
      var hx = 92, hy = 126, hs = 21;
      addText(svg, 176, 115, "Heatmap Attention (Nhấp chọn hàng)", { size: 11.5, weight: 800, anchor: "middle", fill: C.slate });
      for (var r = 0; r < 8; r++) {
        heatCells[r] = [];
        var rLbl = addText(svg, hx - 8, hy + r * hs + hs / 2, tokens[r], { size: 10, weight: 700, anchor: "end", fill: C.slate });
        for (var c = 0; c < 8; c++) {
          (function (rr) {
            var rect = svgNode(api, "rect", {
              x: hx + c * hs + 1, y: hy + rr * hs + 1, width: hs - 2, height: hs - 2, rx: 3,
              fill: "#f1f5f9", stroke: "#e2e8f0", style: "cursor:pointer"
            }, svg);
            rect.addEventListener("click", function (e) {
              e.stopPropagation();
              manual = true;
              autoBtn.classList.remove("active");
              autoBtn.textContent = "▶ Tự quét";
              activeRow = rr;
              renderRow(rr);
            });
            heatCells[r][c] = { rect: rect, lbl: rLbl };
          })(r);
        }
      }

      // Bottom-right: Intensity bars for active row
      svgNode(api, "rect", { x: 316, y: 118, width: 516, height: 178, rx: 12, fill: "#f8fafc", stroke: "#cbd5e1" }, svg);
      addText(svg, 334, 136, "Phân bổ trọng số hàng đang chọn (Top-2 được tô sáng trên câu thơ):", { size: 12, weight: 800, fill: C.dark });
      for (var b = 0; b < 8; b++) {
        var bx = 334, by = 152 + b * 17;
        addText(svg, bx, by + 6, tokens[b], { size: 11, weight: 700, fill: C.slate });
        svgNode(api, "rect", { x: 392, y: by, width: 340, height: 12, rx: 4, fill: "#e2e8f0" }, svg);
        var br = svgNode(api, "rect", { x: 392, y: by, width: 0, height: 12, rx: 4, fill: C.primary }, svg);
        var bv = addText(svg, 744, by + 6, "0.00", { size: 10.5, mono: true, weight: 700, fill: C.dark });
        barRects.push(br);
        barVals.push(bv);
      }
    }

    function renderRow(rowIdx) {
      var weights = mat[rowIdx];
      // Find top-2 attended neighbors (excluding self if possible, else top-2 overall)
      var pairs = [];
      for (var j = 0; j < 8; j++) {
        if (j <= rowIdx) pairs.push({ j: j, w: weights[j] });
      }
      pairs.sort(function (a, b) { return b.w - a.w; });
      var topA = pairs[0] ? pairs[0].j : rowIdx;
      var topB = pairs[1] ? pairs[1].j : topA;

      for (var i = 0; i < 8; i++) {
        var isQuery = i === rowIdx;
        var isTop = (i === topA || i === topB) && !isQuery;
        wordCards[i].box.setAttribute("fill", isQuery ? "#fef3c7" : isTop ? "#eef2ff" : "#ffffff");
        wordCards[i].box.setAttribute("stroke", isQuery ? C.accent : isTop ? C.primary : "#cbd5e1");
        wordCards[i].box.setAttribute("stroke-width", isQuery ? "2.8" : isTop ? "2.4" : "1.4");
        wordCards[i].txt.setAttribute("fill", isQuery ? "#b45309" : isTop ? "#3730a3" : "#475569");
      }

      // Draw top-2 arcs above words
      function setArc(arcEl, targetIdx) {
        if (targetIdx === rowIdx) {
          arcEl.setAttribute("opacity", "0");
          return;
        }
        var x1 = wordCards[rowIdx].cx;
        var x2 = wordCards[targetIdx].cx;
        var hTop = Math.max(12, 62 - Math.abs(x1 - x2) * 0.11);
        arcEl.setAttribute("d", "M " + x1 + " 66 Q " + ((x1 + x2) / 2) + " " + hTop + " " + x2 + " 66");
        arcEl.setAttribute("opacity", "1");
      }
      setArc(arcTop1, topA === rowIdx ? topB : topA);
      setArc(arcTop2, topA === rowIdx ? (pairs[2] ? pairs[2].j : topA) : topB);

      // Update Heatmap
      for (var r = 0; r < 8; r++) {
        heatCells[r][0].lbl.setAttribute("fill", r === rowIdx ? C.accent : C.slate);
        for (var c = 0; c < 8; c++) {
          var v = mat[r][c];
          var cell = heatCells[r][c].rect;
          if (c > r) {
            cell.setAttribute("fill", "#f1f5f9");
          } else {
            var alpha = (0.14 + v * 1.1).toFixed(2);
            cell.setAttribute("fill", r === rowIdx ? "rgba(79, 70, 229, " + Math.min(1, Number(alpha)) + ")" : "rgba(6, 182, 212, " + Math.min(0.85, Number(alpha)) + ")");
          }
          cell.setAttribute("stroke", r === rowIdx ? C.accent : "#e2e8f0");
          cell.setAttribute("stroke-width", r === rowIdx ? "1.4" : "0.8");
        }
      }

      // Update right bars
      for (var b = 0; b < 8; b++) {
        var w = weights[b];
        var isHi = b === topA || b === topB;
        barRects[b].setAttribute("width", String((w * 340).toFixed(1)));
        barRects[b].setAttribute("fill", b > rowIdx ? "#cbd5e1" : isHi ? C.primary : C.secondary);
        barVals[b].textContent = b > rowIdx ? "0.00 (future)" : w.toFixed(2);
        barVals[b].setAttribute("fill", b > rowIdx ? "#94a3b8" : isHi ? "#3730a3" : C.dark);
      }

      api.setStepLabel("Hàng " + (rowIdx + 1) + "/8: \"" + tokens[rowIdx] + "\" · Top chú ý: \"" + tokens[topA] + "\"");
      api.setCaption("Từ <code>\"" + tokens[rowIdx] + "\"</code> dồn trọng số cao nhất vào <code>\"" + tokens[topA] + "\"</code> (" +
        Math.round(weights[topA] * 100) + "%)" + (topB !== topA ? " và <code>\"" + tokens[topB] + "\"</code> (" + Math.round(weights[topB] * 100) + "%)" : "") + ".");
    }

    build();

    return {
      init: function () { this.renderStatic(); },
      tick: function (_dt, elapsed) {
        if (paused || manual) return;
        var r = Math.floor((elapsed % 9.6) / 1.2);
        if (r !== activeRow) {
          activeRow = r;
          renderRow(activeRow);
        }
      },
      onBeat: function (beatIdx) {
        activeRow = beatIdx % 8;
        renderRow(activeRow);
      },
      replay: function () {
        manual = false;
        autoBtn.classList.add("active");
        autoBtn.textContent = "↻ Quét từng hàng";
        activeRow = 0;
        renderRow(0);
      },
      setPaused: function (p) { paused = !!p; },
      renderStatic: function () {
        activeRow = 6;
        renderRow(6);
      }
    };
  });

  /* ==========================================================================
   * 10. L07_03: 4-Floor GPTMini Tower Cutaway Architecture
   * ========================================================================== */
  S.register("L07_03", function (_stageEl, api) {
    var C = api.C;
    var svg = api.createSvg(860, 310);
    ensureGlowDef(api, svg, "l0703-glow");

    var floors = [];
    var packet, beamRing1, beamRing2, predCharText;
    var packetSpr = { v: 0, vel: 0 };
    var paused = false;
    var outChars = ["'m'", "' '", "'t'", "'r'"];

    function build() {
      addText(svg, 138, 30, "Kiến trúc GPTMini 4 tầng", { size: 16, weight: 800, anchor: "middle", fill: C.dark });
      addText(svg, 138, 52, "n_embd = 192 · n_head = 6 · 4 Blocks", { size: 11.5, mono: true, weight: 600, anchor: "middle", fill: C.muted });

      // Tower frame centered at x = 445
      // Base: Token + Pos Emb
      var baseG = svgNode(api, "g", {}, svg);
      var baseBox = svgNode(api, "rect", { x: 265, y: 258, width: 360, height: 38, rx: 9, fill: "#ecfeff", stroke: C.secondary, "stroke-width": 2 }, baseG);
      addText(baseG, 445, 277, "Tầng Nền: Token Emb (126×192) + Pos Emb (64×192)", { size: 12, weight: 800, anchor: "middle", fill: "#0e7490" });
      floors.push({ g: baseG, box: baseBox, y: 277, color: C.secondary });

      // 4 Transformer Blocks
      for (var b = 0; b < 4; b++) {
        var y = 212 - b * 40;
        var g = svgNode(api, "g", {}, svg);
        var box = svgNode(api, "rect", { x: 265, y: y, width: 360, height: 34, rx: 8, fill: "#eef2ff", stroke: "#818cf8", "stroke-width": 1.8 }, g);
        addText(g, 282, y + 17, "Block " + (b + 1), { size: 12, weight: 800, fill: "#3730a3" });
        // Mini cutaway pills inside block
        svgNode(g, "rect", { x: 345, y: y + 7, width: 52, height: 20, rx: 5, fill: "#ffffff", stroke: "#a5b4fc" }, g);
        addText(g, 371, y + 17, "LN", { size: 10, mono: true, weight: 700, anchor: "middle", fill: C.slate });
        svgNode(g, "rect", { x: 404, y: y + 7, width: 88, height: 20, rx: 5, fill: "#e0e7ff", stroke: C.primary }, g);
        addText(g, 448, y + 17, "6-Head Attn", { size: 10, mono: true, weight: 800, anchor: "middle", fill: "#312e81" });
        svgNode(g, "rect", { x: 499, y: y + 7, width: 112, height: 20, rx: 5, fill: "#fef3c7", stroke: C.accent }, g);
        addText(g, 555, y + 17, "FFN 192→768→192", { size: 9.5, mono: true, weight: 700, anchor: "middle", fill: "#92400e" });
        floors.push({ g: g, box: box, y: y + 17, color: C.primary });
      }

      // Final Norm + lm_head
      var roofG = svgNode(api, "g", {}, svg);
      var roofBox = svgNode(api, "rect", { x: 285, y: 46, width: 320, height: 38, rx: 10, fill: "#ecfdf5", stroke: C.success, "stroke-width": 2 }, roofG);
      addText(roofG, 445, 65, "Final LayerNorm → lm_head (192 → 126)", { size: 12, mono: true, weight: 800, anchor: "middle", fill: "#047857" });
      floors.push({ g: roofG, box: roofBox, y: 65, color: C.success });

      // Top Antenna & radio broadcast
      svgNode(api, "line", { x1: 445, y1: 46, x2: 445, y2: 20, stroke: C.success, "stroke-width": 3 }, svg);
      svgNode(api, "circle", { cx: 445, cy: 18, r: 5.5, fill: C.success, filter: "url(#l0703-glow)" }, svg);
      beamRing1 = svgNode(api, "circle", { cx: 445, cy: 18, r: 12, fill: "none", stroke: C.success, "stroke-width": 2 }, svg);
      beamRing2 = svgNode(api, "circle", { cx: 445, cy: 18, r: 22, fill: "none", stroke: C.success, "stroke-width": 1.4 }, svg);

      // Right Output Prediction card
      svgNode(api, "path", { d: "M 455 18 Q 595 14 662 65", fill: "none", stroke: C.success, "stroke-width": 2.2, "stroke-dasharray": "5 4" }, svg);
      svgNode(api, "rect", { x: 658, y: 46, width: 182, height: 112, rx: 14, fill: "#ffffff", stroke: C.success, "stroke-width": 2 }, svg);
      addText(svg, 749, 72, "Ký tự dự đoán tiếp theo", { size: 12, weight: 800, anchor: "middle", fill: "#047857" });
      addText(svg, 749, 94, "Input: \"Trăm nă\"", { size: 11.5, mono: true, weight: 600, anchor: "middle", fill: C.muted });
      predCharText = addText(svg, 749, 130, "'m'", { size: 28, mono: true, weight: 900, anchor: "middle", fill: C.success });

      // Side parameter summary
      svgNode(api, "rect", { x: 658, y: 182, width: 182, height: 114, rx: 12, fill: "#f8fafc", stroke: "#cbd5e1" }, svg);
      addText(svg, 674, 204, "Thông số GPTMini:", { size: 12, weight: 800, fill: C.dark });
      addText(svg, 674, 228, "• Layers: 4 Blocks", { size: 11.5, mono: true, fill: C.slate });
      addText(svg, 674, 248, "• Heads: 6 (d_head=32)", { size: 11.5, mono: true, fill: C.slate });
      addText(svg, 674, 268, "• Params: ~1.8 triệu", { size: 11.5, mono: true, fill: C.primary, weight: 700 });

      // Ascending packet
      packet = svgNode(api, "circle", { cx: 250, cy: 277, r: 8, fill: C.accent, filter: "url(#l0703-glow)" }, svg);
    }

    function applyFloor(flFloat, tNow) {
      var cur = Math.round(S.clamp(flFloat, 0, 5));
      for (var i = 0; i < floors.length; i++) {
        var lit = i <= cur;
        var active = i === cur;
        floors[i].box.setAttribute("stroke-width", active ? "3" : "1.5");
        floors[i].g.setAttribute("opacity", lit ? "1" : "0.42");
      }

      var flIdxLow = Math.floor(S.clamp(flFloat, 0, 4.999));
      var frac = S.clamp(flFloat - flIdxLow, 0, 1);
      var py = S.lerp(floors[flIdxLow].y, floors[Math.min(5, flIdxLow + 1)].y, frac);
      packet.setAttribute("cy", py.toFixed(1));

      var pulse = (tNow * 1.4) % 1;
      beamRing1.setAttribute("r", String((8 + pulse * 18).toFixed(1)));
      beamRing1.setAttribute("opacity", String((1 - pulse).toFixed(2)));
      beamRing2.setAttribute("r", String((12 + ((pulse + 0.5) % 1) * 20).toFixed(1)));
      beamRing2.setAttribute("opacity", String((1 - ((pulse + 0.5) % 1)).toFixed(2)));

      var stepNames = [
        "Tầng nền: Cộng Token + Position Embedding",
        "Tầng 1/4: Block 1 (Attention + FFN)",
        "Tầng 2/4: Block 2 tinh chỉnh ngữ nghĩa",
        "Tầng 3/4: Block 3 kết nối ngữ cảnh xa",
        "Tầng 4/4: Block 4 hoàn thiện biểu diễn",
        "Đỉnh tháp: Final Norm → lm_head phát chữ 'm'"
      ];
      api.setStepLabel("GPTMini · " + stepNames[cur]);
      api.setCaption("Dữ liệu đi từ đáy tháp <b>Embedding</b> leo qua 4 tầng <b>Transformer Block</b> và phóng ra xác suất 126 ký tự tại <code>lm_head</code>.");
    }

    build();

    return {
      init: function () { this.renderStatic(); },
      tick: function (dt, elapsed) {
        if (paused) return;
        var step = Math.floor((elapsed % 7.2) / 1.2);
        stepSpring(packetSpr, step, 150, 14, dt);
        applyFloor(packetSpr.v, elapsed);
        if (step === 5) {
          predCharText.textContent = outChars[Math.floor(elapsed / 7.2) % outChars.length];
        }
      },
      onBeat: function (beatIdx) {
        var idx = S.clamp(beatIdx, 0, 5);
        packetSpr.v = idx;
        applyFloor(idx, 1.2);
      },
      replay: function () {
        packetSpr = { v: 0, vel: 0 };
        predCharText.textContent = "'m'";
        applyFloor(0, 0);
      },
      setPaused: function (p) { paused = !!p; },
      renderStatic: function () {
        packetSpr = { v: 5, vel: 0 };
        predCharText.textContent = "'m'";
        applyFloor(5, 0.35);
      }
    };
  });

  /* ==========================================================================
   * 11. L07_06: Residual Connection (x + F(x)) Bypass Highway vs Vanishing Signal
   * ========================================================================== */
  S.register("L07_06", function (_stageEl, api) {
    var C = api.C;
    var svg = api.createSvg(860, 310);
    ensureGlowDef(api, svg, "l0706-glow");

    var leftOrbs = [], rightOrbs = [], leftLabels = [], rightLabels = [];
    var pulseL, pulseR;
    var paused = false;

    var valsL = [1.0, 0.5, 0.25, 0.08];

    function build() {
      // Left Panel: Vanishing Signal
      svgNode(api, "rect", { x: 16, y: 14, width: 404, height: 282, rx: 14, fill: "#fef2f2", stroke: "#fca5a5", "stroke-width": 1.8 }, svg);
      addText(svg, 218, 38, "Không có Residual (Mạng thường)", { size: 14.5, weight: 800, anchor: "middle", fill: "#991b1b" });
      addText(svg, 218, 58, "Tín hiệu & Gradient yếu dần sau mỗi lớp (Vanishing)", { size: 11.5, weight: 600, anchor: "middle", fill: "#b91c1c" });

      // Right Panel: Residual Highway
      svgNode(api, "rect", { x: 440, y: 14, width: 404, height: 282, rx: 14, fill: "#ecfdf5", stroke: "#6ee7b7", "stroke-width": 1.8 }, svg);
      addText(svg, 642, 38, "Có Residual Highway (x + F(x))", { size: 14.5, weight: 800, anchor: "middle", fill: "#065f46" });
      addText(svg, 642, 58, "Đường cao tốc rẽ nhánh giữ nguyên xung 1.00 xuyên tầng", { size: 11.5, weight: 600, anchor: "middle", fill: "#047857" });

      // Tunnel lines
      svgNode(api, "line", { x1: 42, y1: 158, x2: 392, y2: 158, stroke: "#fecaca", "stroke-width": 8, "stroke-linecap": "round" }, svg);
      svgNode(api, "line", { x1: 466, y1: 186, x2: 816, y2: 186, stroke: "#a7f3d0", "stroke-width": 6, "stroke-linecap": "round" }, svg);

      // 4 layers on left and 4 residual blocks on right
      for (var i = 0; i < 4; i++) {
        var lx = 68 + i * 86;
        svgNode(api, "rect", { x: lx, y: 132, width: 54, height: 52, rx: 9, fill: "#ffffff", stroke: "#f87171", "stroke-width": 1.6 }, svg);
        addText(svg, lx + 27, 158, "F" + (i + 1) + "(x)", { size: 12, mono: true, weight: 800, anchor: "middle", fill: "#991b1b" });
        var lOrb = svgNode(api, "circle", { cx: lx + 27, cy: 108, r: 4 + valsL[i] * 9, fill: C.danger, opacity: 0.25 + valsL[i] * 0.75 }, svg);
        var lTxt = addText(svg, lx + 27, 86, valsL[i].toFixed(2), { size: 11.5, mono: true, weight: 800, anchor: "middle", fill: "#b91c1c" });
        leftOrbs.push(lOrb);
        leftLabels.push(lTxt);

        // Right side: F_i(x) box + bypass highway arc above + '+' junction
        var rx = 490 + i * 84;
        svgNode(api, "rect", { x: rx, y: 162, width: 48, height: 46, rx: 9, fill: "#ffffff", stroke: C.secondary, "stroke-width": 1.6 }, svg);
        addText(svg, rx + 24, 185, "F" + (i + 1), { size: 12, mono: true, weight: 800, anchor: "middle", fill: "#0e7490" });

        // Bypass highway ramp
        svgNode(api, "path", {
          d: "M " + (rx - 14) + " 186 C " + (rx - 14) + " 118, " + (rx + 62) + " 118, " + (rx + 62) + " 186",
          fill: "none", stroke: C.success, "stroke-width": 3.4
        }, svg);

        // '+' junction
        svgNode(api, "circle", { cx: rx + 62, cy: 186, r: 10, fill: C.success, stroke: "#ffffff", "stroke-width": 1.8 }, svg);
        addText(svg, rx + 62, 186, "+", { size: 14, weight: 900, anchor: "middle", fill: "#ffffff" });

        var rOrb = svgNode(api, "circle", { cx: rx + 24, cy: 108, r: 12, fill: C.success }, svg);
        var rTxt = addText(svg, rx + 24, 86, "1.00", { size: 11.5, mono: true, weight: 800, anchor: "middle", fill: "#047857" });
        rightOrbs.push(rOrb);
        rightLabels.push(rTxt);
      }

      // Bottom summary meters
      svgNode(api, "rect", { x: 40, y: 234, width: 356, height: 44, rx: 9, fill: "#ffffff", stroke: "#fca5a5" }, svg);
      addText(svg, 54, 256, "Tín hiệu còn lại:", { size: 12, weight: 700, fill: "#991b1b" });
      svgNode(api, "rect", { x: 174, y: 249, width: 150, height: 14, rx: 5, fill: "#fee2e2" }, svg);
      svgNode(api, "rect", { x: 174, y: 249, width: 12, height: 14, rx: 5, fill: C.danger }, svg);
      addText(svg, 336, 256, "0.08 💀", { size: 12, mono: true, weight: 800, fill: "#b91c1c" });

      svgNode(api, "rect", { x: 464, y: 234, width: 356, height: 44, rx: 9, fill: "#ffffff", stroke: "#6ee7b7" }, svg);
      addText(svg, 478, 256, "Tín hiệu qua (+):", { size: 12, weight: 700, fill: "#065f46" });
      svgNode(api, "rect", { x: 598, y: 249, width: 150, height: 14, rx: 5, fill: "#d1fae5" }, svg);
      svgNode(api, "rect", { x: 598, y: 249, width: 150, height: 14, rx: 5, fill: C.success }, svg);
      addText(svg, 758, 256, "1.00 ⚡", { size: 12, mono: true, weight: 800, fill: "#047857" });

      pulseL = svgNode(api, "circle", { cx: 48, cy: 158, r: 9, fill: C.danger, filter: "url(#l0706-glow)" }, svg);
      pulseR = svgNode(api, "circle", { cx: 472, cy: 186, r: 9, fill: "#f59e0b", filter: "url(#l0706-glow)" }, svg);
    }

    function applyAnim(tNow) {
      var u = (tNow * 0.42) % 1;
      // Left shrinking pulse
      var lx = S.lerp(48, 386, u);
      var lStrength = Math.pow(0.08, u);
      pulseL.setAttribute("cx", lx.toFixed(1));
      pulseL.setAttribute("r", String((3 + lStrength * 8).toFixed(1)));
      pulseL.setAttribute("opacity", String((0.25 + lStrength * 0.75).toFixed(2)));

      // Right gliding highway pulse along the 4 bypass arches!
      var seg = Math.min(3, Math.floor(u * 4));
      var su = (u * 4) - seg;
      var rxBase = 490 + seg * 84;
      var px = S.lerp(rxBase - 14, rxBase + 62, su);
      var py = 186 - Math.sin(su * Math.PI) * 52;
      pulseR.setAttribute("cx", px.toFixed(1));
      pulseR.setAttribute("cy", py.toFixed(1));

      api.setStepLabel("Residual Highway · " + Math.round(u * 100) + "% hành trình xuyên 4 lớp");
      api.setCaption("Không có rẽ nhánh, tín hiệu teo từ <code>1.00 → 0.50 → 0.25 → 0.08</code>; đường cao tốc <code>x + F(x)</code> giữ nguyên xung <b>1.00</b>.");
    }

    build();

    return {
      init: function () { this.renderStatic(); },
      tick: function (_dt, elapsed) {
        if (paused) return;
        applyAnim(elapsed);
      },
      onBeat: function (beatIdx) { applyAnim(0.6 + beatIdx * 0.5); },
      replay: function () { applyAnim(0); },
      setPaused: function (p) { paused = !!p; },
      renderStatic: function () { applyAnim(1.45); }
    };
  });

  /* ==========================================================================
   * 12. L07_14: 3,000-Step Training Timelapse (Loss Curve + Live Poem Ticker)
   * ========================================================================== */
  S.register("L07_14", function (_stageEl, api) {
    var C = api.C;
    var cvsObj = api.hiDpiCanvas(860, 310);
    var ctx = cvsObj.ctx;
    var W = 860, H = 310;
    var paused = false;
    var progress = 1;

    var milestones = [
      { step: 0, loss: 4.80, tag: "Step 0 · Hỗn loạn", poem: "xkq?z m#p!a r9w... (Chưa biết ghép chữ)", color: C.danger },
      { step: 500, loss: 2.60, tag: "Step 500 · Bắt vần âm tiết", poem: "Tră... cõi... ngưi... là ghét...", color: C.accent },
      { step: 1500, loss: 1.95, tag: "Step 1500 · Đúng từ & nhịp", poem: "Trăm năm trăng gió một nhà...", color: C.secondary },
      { step: 3000, loss: 1.58, tag: "Step 3000 · Lục bát Truyện Kiều", poem: "Trăm năm trong cõi người ta / Chữ tài chữ mệnh khéo là ghét nhau", color: C.success }
    ];

    function lossAt(step) {
      if (step <= 500) return S.lerp(4.80, 2.60, S.easeOutCubic(step / 500));
      if (step <= 1500) return S.lerp(2.60, 1.95, S.easeOutCubic((step - 500) / 1000));
      return S.lerp(1.95, 1.58, S.easeOutCubic((step - 1500) / 1500));
    }

    function drawFrame(prog) {
      ctx.clearRect(0, 0, W, H);
      var padL = 70, padR = 44, padT = 30, plotW = W - padL - padR, plotH = 148;
      var curStep = Math.round(prog * 3000);
      var curLoss = lossAt(curStep);

      function xOf(st) { return padL + (st / 3000) * plotW; }
      function yOf(ls) { return padT + (1 - (ls - 1.2) / (5.0 - 1.2)) * plotH; }

      // Grid
      ctx.save();
      ctx.strokeStyle = "#e2e8f0";
      ctx.lineWidth = 1;
      ctx.font = "600 10.5px " + FONT_MONO;
      ctx.fillStyle = C.muted;
      ctx.textAlign = "right";
      ctx.textBaseline = "middle";
      for (var lv = 1.5; lv <= 4.5; lv += 1.0) {
        var gy = yOf(lv);
        ctx.beginPath(); ctx.moveTo(padL, gy); ctx.lineTo(W - padR, gy); ctx.stroke();
        ctx.fillText(lv.toFixed(1), padL - 10, gy);
      }
      ctx.textAlign = "center";
      ctx.textBaseline = "top";
      for (var m = 0; m < milestones.length; m++) {
        var gx = xOf(milestones[m].step);
        ctx.beginPath(); ctx.moveTo(gx, padT); ctx.lineTo(gx, padT + plotH); ctx.stroke();
        ctx.fillText("Step " + milestones[m].step, gx, padT + plotH + 6);
      }
      ctx.restore();

      // Loss Curve
      ctx.save();
      var grad = ctx.createLinearGradient(padL, padT, W - padR, padT);
      grad.addColorStop(0, C.danger);
      grad.addColorStop(0.25, C.accent);
      grad.addColorStop(0.55, C.secondary);
      grad.addColorStop(1, C.success);
      ctx.strokeStyle = grad;
      ctx.lineWidth = 3.5;
      ctx.lineCap = "round";
      ctx.beginPath();
      var N = 120;
      for (var i = 0; i <= N; i++) {
        var s = (i / N) * 3000;
        if (s > curStep) s = curStep;
        var px = xOf(s), py = yOf(lossAt(s));
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.stroke();
      ctx.restore();

      // Milestone pins
      var activeMile = milestones[0];
      for (var k = 0; k < milestones.length; k++) {
        var ms = milestones[k];
        if (curStep >= ms.step) {
          activeMile = ms;
          var mx = xOf(ms.step), my = yOf(ms.loss);
          ctx.save();
          ctx.fillStyle = ms.color;
          ctx.beginPath(); ctx.arc(mx, my, 5.5, 0, Math.PI * 2); ctx.fill();
          ctx.strokeStyle = "#ffffff"; ctx.lineWidth = 2; ctx.stroke();
          ctx.fillStyle = ms.color;
          ctx.font = "800 11px " + FONT_MONO;
          ctx.textAlign = k === 0 ? "left" : k === 3 ? "right" : "center";
          ctx.fillText(ms.loss.toFixed(2), mx + (k === 0 ? 8 : k === 3 ? -8 : 0), my - 12);
          ctx.restore();
        }
      }

      // Live Telemetry pill
      drawPill(ctx, W - 152, 22, "Step " + curStep + " · Loss " + curLoss.toFixed(2), "#0f172a", "#ffffff", C.primary, "800 12px " + FONT_MONO);

      // Bottom Synchronized Poem Evolution Ticker
      fillRoundRect(ctx, 28, 212, W - 56, 84, 14, "#0f172a", activeMile.color, 2.2);
      ctx.save();
      ctx.fillStyle = activeMile.color;
      ctx.font = "800 12px " + FONT_SANS;
      ctx.textAlign = "left";
      ctx.fillText("LIVE SAMPLE · " + activeMile.tag.toUpperCase(), 48, 236);
      ctx.fillStyle = "#f8fafc";
      ctx.font = "700 16px " + FONT_MONO;
      ctx.fillText("\"" + activeMile.poem + "\"", 48, 268);
      ctx.restore();

      api.setStepLabel("Timelapse · " + activeMile.tag + " (Loss: " + curLoss.toFixed(2) + ")");
      api.setCaption("Loss giảm đều <code>4.80 → 1.58</code> sau 3.000 bước, biến chuỗi nhiễu loạn thành cặp câu lục bát hoàn chỉnh.");
    }

    return {
      init: function () { this.renderStatic(); },
      tick: function (_dt, elapsed) {
        if (paused) return;
        progress = S.clamp((elapsed % 8.4) / 6.8, 0.01, 1);
        drawFrame(progress);
      },
      onBeat: function (beatIdx) {
        var targets = [0.02, 0.18, 0.52, 1.0];
        progress = targets[beatIdx % 4];
        drawFrame(progress);
      },
      replay: function () {
        progress = 0.01;
        drawFrame(progress);
      },
      setPaused: function (p) { paused = !!p; },
      renderStatic: function () {
        progress = 1;
        drawFrame(1);
      }
    };
  });

  /* ==========================================================================
   * 13. L08_06: Live Interactive Temperature (T) & Top-k Probability Lab
   * ========================================================================== */
  S.register("L08_06", function (_stageEl, api) {
    var C = api.C;
    var svg = api.createSvg(860, 310);

    var candidates = [
      { word: "\"ta\"", logit: 3.4 },
      { word: "\"ai\"", logit: 2.3 },
      { word: "\"đời\"", logit: 1.8 },
      { word: "\"xưa\"", logit: 1.2 },
      { word: "\"buồn\"", logit: 0.5 },
      { word: "\"mây\"", logit: -0.3 }
    ];

    var T = 0.8;
    var K = 4;
    var userInteracted = false;
    var paused = false;

    // Animated current probabilities with springs
    var probSprings = [];
    for (var p = 0; p < candidates.length; p++) probSprings.push({ v: 0, vel: 0 });

    // Build interactive sliders via api.addControl(...)
    var tWrap = api.el("label", "", "");
    tWrap.style.cssText = "display:inline-flex;align-items:center;gap:5px;font-size:12px;font-weight:700;color:#334155;";
    var tLabel = api.el("span", "", "T = 0.8");
    var tInput = document.createElement("input");
    tInput.type = "range"; tInput.min = "0.2"; tInput.max = "1.8"; tInput.step = "0.1"; tInput.value = "0.8";
    tInput.className = "as-range";
    tWrap.appendChild(tLabel);
    tWrap.appendChild(tInput);
    api.addControl(tWrap);

    var kWrap = api.el("label", "", "");
    kWrap.style.cssText = "display:inline-flex;align-items:center;gap:5px;font-size:12px;font-weight:700;color:#334155;";
    var kLabel = api.el("span", "", "Top-k = 4");
    var kInput = document.createElement("input");
    kInput.type = "range"; kInput.min = "2"; kInput.max = "6"; kInput.step = "1"; kInput.value = "4";
    kInput.className = "as-range";
    kInput.style.width = "72px";
    kWrap.appendChild(kLabel);
    kWrap.appendChild(kInput);
    api.addControl(kWrap);

    tInput.addEventListener("input", function (e) {
      e.stopPropagation();
      userInteracted = true;
      T = parseFloat(tInput.value) || 0.8;
      syncLabels();
      drawBars(computeTargets());
    });
    kInput.addEventListener("input", function (e) {
      e.stopPropagation();
      userInteracted = true;
      K = parseInt(kInput.value, 10) || 4;
      syncLabels();
      drawBars(computeTargets());
    });

    function syncLabels() {
      tLabel.textContent = "T=" + T.toFixed(1);
      kLabel.textContent = "k=" + K;
    }

    function computeTargets() {
      var masked = [];
      for (var i = 0; i < candidates.length; i++) {
        masked.push(i < K ? candidates[i].logit : -Infinity);
      }
      return softmax(masked, T);
    }

    var rowBars = [], rowPcts = [], rowMasks = [], moodBadge, moodText;

    function build() {
      addText(svg, 36, 26, "Ngữ cảnh: \"Trăm năm trong cõi người ___\"", { size: 15, weight: 800, fill: C.dark });
      moodBadge = svgNode(api, "rect", { x: 582, y: 12, width: 254, height: 28, rx: 14, fill: "#eef2ff", stroke: C.primary }, svg);
      moodText = addText(svg, 709, 26, "Cân bằng sáng tạo (T=0.8)", { size: 12, weight: 800, anchor: "middle", fill: "#3730a3" });

      svgNode(api, "rect", { x: 24, y: 48, width: 812, height: 246, rx: 14, fill: "#f8fafc", stroke: "#cbd5e1", "stroke-width": 1.6 }, svg);
      addText(svg, 46, 70, "Ứng viên", { size: 12, weight: 800, fill: C.muted });
      addText(svg, 152, 70, "Logit gốc", { size: 12, weight: 800, fill: C.muted });
      addText(svg, 240, 70, "Xác suất sau Softmax(logits / T) & Top-k Mask", { size: 12, weight: 800, fill: C.muted });

      for (var i = 0; i < candidates.length; i++) {
        var c = candidates[i];
        var y = 92 + i * 33;
        addText(svg, 46, y + 11, c.word, { size: 14, mono: true, weight: 800, fill: C.dark });
        addText(svg, 178, y + 11, c.logit.toFixed(1), { size: 12, mono: true, weight: 700, anchor: "middle", fill: C.slate });

        svgNode(api, "rect", { x: 238, y: y + 1, width: 470, height: 20, rx: 6, fill: "#e2e8f0" }, svg);
        var bar = svgNode(api, "rect", { x: 238, y: y + 1, width: 0, height: 20, rx: 6, fill: C.primary }, svg);
        var pct = addText(svg, 722, y + 11, "0.0%", { size: 12.5, mono: true, weight: 800, fill: C.dark });
        var msk = addText(svg, 795, y + 11, "", { size: 11, weight: 800, anchor: "middle", fill: C.danger });
        rowBars.push(bar);
        rowPcts.push(pct);
        rowMasks.push(msk);
      }
    }

    function drawBars(probs) {
      for (var i = 0; i < candidates.length; i++) {
        var isMasked = i >= K;
        var p = probs[i];
        rowBars[i].setAttribute("width", String((p * 470).toFixed(1)));
        rowBars[i].setAttribute("fill", isMasked ? "#cbd5e1" : i === 0 ? C.primary : C.secondary);
        rowPcts[i].textContent = (p * 100).toFixed(1) + "%";
        rowPcts[i].setAttribute("fill", isMasked ? "#94a3b8" : C.dark);
        rowMasks[i].textContent = isMasked ? "✖ Bị cắt" : "✓ Giữ";
        rowMasks[i].setAttribute("fill", isMasked ? C.danger : C.success);
      }

      if (T <= 0.45) {
        moodBadge.setAttribute("fill", "#ecfdf5");
        moodBadge.setAttribute("stroke", C.success);
        moodText.setAttribute("fill", "#047857");
        moodText.textContent = "Rất chắc chắn / Nhọn (T=" + T.toFixed(1) + ")";
      } else if (T >= 1.3) {
        moodBadge.setAttribute("fill", "#fffbeb");
        moodBadge.setAttribute("stroke", C.accent);
        moodText.setAttribute("fill", "#b45309");
        moodText.textContent = "Bay bổng / Phẳng (T=" + T.toFixed(1) + ")";
      } else {
        moodBadge.setAttribute("fill", "#eef2ff");
        moodBadge.setAttribute("stroke", C.primary);
        moodText.setAttribute("fill", "#3730a3");
        moodText.textContent = "Cân bằng sáng tạo (T=" + T.toFixed(1) + ")";
      }

      api.setStepLabel("Sampling Lab · T = " + T.toFixed(1) + " · Top-k = " + K);
      api.setCaption("Kéo thanh trượt <b>T</b> và <b>Top-k</b> ở thanh dưới! <code>T</code> thấp dồn xác suất vào <code>\"ta\"</code>; <code>T</code> cao chia đều cơ hội cho từ lạ.");
    }

    build();

    return {
      init: function () { this.renderStatic(); },
      tick: function (dt, elapsed) {
        if (paused) return;
        if (!userInteracted) {
          // Gentle demo sweep until user grabs a slider
          var cycle = (elapsed % 8.0) / 8.0;
          T = Number((0.3 + 1.4 * (0.5 - 0.5 * Math.cos(cycle * Math.PI * 2))).toFixed(1));
          K = cycle < 0.33 ? 2 : cycle < 0.66 ? 4 : 6;
          tInput.value = String(T);
          kInput.value = String(K);
          syncLabels();
        }
        var targets = computeTargets();
        var shown = [];
        for (var i = 0; i < candidates.length; i++) {
          shown.push(stepSpring(probSprings[i], targets[i], 200, 18, dt));
          shown[i] = S.clamp(shown[i], 0, 1);
        }
        drawBars(shown);
      },
      onBeat: function (beatIdx) {
        var presets = [{ t: 0.3, k: 2 }, { t: 0.8, k: 4 }, { t: 1.5, k: 6 }];
        var p = presets[beatIdx % presets.length];
        T = p.t; K = p.k;
        tInput.value = String(T); kInput.value = String(K);
        syncLabels();
        var targets = computeTargets();
        for (var i = 0; i < targets.length; i++) probSprings[i].v = targets[i];
        drawBars(targets);
      },
      replay: function () {
        userInteracted = false;
        T = 0.8; K = 4;
        tInput.value = "0.8"; kInput.value = "4";
        syncLabels();
        var targets = computeTargets();
        for (var i = 0; i < targets.length; i++) probSprings[i] = { v: targets[i], vel: 0 };
        drawBars(targets);
      },
      setPaused: function (p) { paused = !!p; },
      renderStatic: function () {
        T = 0.8; K = 4;
        tInput.value = "0.8"; kInput.value = "4";
        syncLabels();
        var targets = computeTargets();
        for (var i = 0; i < targets.length; i++) probSprings[i] = { v: targets[i], vel: 0 };
        drawBars(targets);
      }
    };
  });

  /* ==========================================================================
   * 14. L08_10: 3-Stage LLM Evolution Pipeline (Pre-train -> SFT -> RLHF)
   * ========================================================================== */
  S.register("L08_10", function (_stageEl, api) {
    var C = api.C;
    var svg = api.createSvg(860, 310);

    var stages = [
      {
        title: "Giai đoạn 1 · Pre-training",
        sub: "Học nối chữ từ hàng nghìn tỷ token",
        badge: "Base GPT",
        data: "Sách, Web, Wikipedia...",
        prompt: "Thủ đô Việt Nam là gì?",
        reply: "...và có nhiều thành phố lớn như TP.HCM, Đà Nẵng... (Nối văn bản, chưa trả lời câu hỏi)",
        color: C.secondary,
        bg: "#ecfeff"
      },
      {
        title: "Giai đoạn 2 · SFT",
        sub: "Fine-tune trên cặp Hỏi–Đáp chuẩn",
        badge: "Instruct / Assistant",
        data: "100k cặp (Prompt → Answer)",
        prompt: "Thủ đô Việt Nam là gì?",
        reply: "Thủ đô của Việt Nam là Hà Nội. (Trả lời đúng khuôn mẫu câu hỏi)",
        color: C.primary,
        bg: "#eef2ff"
      },
      {
        title: "Giai đoạn 3 · RLHF",
        sub: "Tinh chỉnh theo phản hồi người 👍/👎",
        badge: "ChatGPT (An toàn, Tinh tế)",
        data: "Reward Model + PPO / DPO",
        prompt: "Thủ đô Việt Nam là gì?",
        reply: "Thủ đô của Việt Nam là Hà Nội — trung tâm chính trị, văn hóa ngàn năm văn hiến bên sông Hồng.",
        color: C.success,
        bg: "#ecfdf5"
      }
    ];

    var cards = [], pipes = [], previewTitle, previewText, previewBadge;
    var activeStage = 2;
    var manual = false;
    var paused = false;

    function build() {
      addText(svg, 430, 22, "Hành trình tiến hóa 3 bước từ Base GPT thành trợ lý AI (Nhấp vào từng bước)", { size: 14.5, weight: 800, anchor: "middle", fill: C.dark });

      for (var i = 0; i < 3; i++) {
        (function (idx) {
          var st = stages[idx];
          var x = 22 + idx * 280;
          var g = svgNode(api, "g", { style: "cursor:pointer" }, svg);
          var box = svgNode(api, "rect", { x: x, y: 42, width: 254, height: 146, rx: 14, fill: st.bg, stroke: st.color, "stroke-width": 2 }, g);
          addText(g, x + 127, 64, st.title, { size: 13.5, weight: 800, anchor: "middle", fill: st.color });
          addText(g, x + 127, 84, st.sub, { size: 11.5, weight: 600, anchor: "middle", fill: C.slate });
          svgNode(g, "rect", { x: x + 16, y: 100, width: 222, height: 34, rx: 8, fill: "#ffffff", stroke: "#cbd5e1" }, g);
          addText(g, x + 127, 117, st.data, { size: 11.5, weight: 700, anchor: "middle", fill: C.dark });
          svgNode(g, "rect", { x: x + 28, y: 144, width: 198, height: 30, rx: 15, fill: st.color }, g);
          addText(g, x + 127, 159, st.badge, { size: 12, weight: 800, anchor: "middle", fill: "#ffffff" });

          g.addEventListener("click", function (e) {
            e.stopPropagation();
            manual = true;
            activeStage = idx;
            renderStage(idx, 1.5);
          });
          cards.push({ g: g, box: box });

          if (i < 2) {
            var p = svgNode(api, "line", { x1: x + 256, y1: 115, x2: x + 278, y2: 115, stroke: st.color, "stroke-width": 3.2, "stroke-dasharray": "5 3" }, svg);
            pipes.push(p);
          }
        })(i);
      }

      // Live Chat Preview Box at bottom
      svgNode(api, "rect", { x: 22, y: 204, width: 816, height: 92, rx: 14, fill: "#0f172a", stroke: "#334155", "stroke-width": 1.8 }, svg);
      addText(svg, 42, 226, "HỎI: \"Thủ đô Việt Nam là gì?\"", { size: 12.5, weight: 800, fill: "#94a3b8" });
      previewBadge = svgNode(api, "rect", { x: 642, y: 214, width: 178, height: 24, rx: 12, fill: C.success }, svg);
      previewTitle = addText(svg, 731, 226, "ChatGPT", { size: 11.5, weight: 800, anchor: "middle", fill: "#ffffff" });
      previewText = addText(svg, 42, 260, "", { size: 13.5, weight: 600, fill: "#f8fafc" });
    }

    function renderStage(idx, tNow) {
      for (var i = 0; i < 3; i++) {
        var active = i === idx;
        var passed = i <= idx;
        cards[i].g.setAttribute("opacity", passed ? "1" : "0.45");
        cards[i].box.setAttribute("stroke-width", active ? "3.4" : "1.5");
        if (i < pipes.length) {
          pipes[i].setAttribute("opacity", i < idx ? "1" : "0.35");
          pipes[i].setAttribute("stroke-dashoffset", String((-tNow * 28).toFixed(1)));
        }
      }
      var st = stages[idx];
      previewBadge.setAttribute("fill", st.color);
      previewTitle.textContent = st.badge;
      previewText.textContent = "ĐÁP: \"" + st.reply + "\"";

      api.setStepLabel((idx + 1) + "/3 · " + st.title + " → " + st.badge);
      api.setCaption("<b>" + st.title + "</b>: " + st.sub + " — kết quả cho ra mô hình <b>" + st.badge + "</b>.");
    }

    build();

    return {
      init: function () { this.renderStatic(); },
      tick: function (_dt, elapsed) {
        if (paused) return;
        if (!manual) {
          activeStage = Math.floor((elapsed % 7.5) / 2.5);
        }
        renderStage(activeStage, elapsed);
      },
      onBeat: function (beatIdx) {
        activeStage = beatIdx % 3;
        renderStage(activeStage, 1.5);
      },
      replay: function () {
        manual = false;
        activeStage = 0;
        renderStage(0, 0);
      },
      setPaused: function (p) { paused = !!p; },
      renderStatic: function () {
        activeStage = 2;
        renderStage(2, 1.5);
      }
    };
  });
})(window.ANIM_STUDIO);
