/**
 * anim_part1.js — 21 Interactive 60fps Explainer Scenes (L00 - L04)
 * Registered into window.ANIM_STUDIO. Offline-safe IIFE, no external assets.
 */
(function (S) {
  "use strict";
  if (!S) return;

  var W = 860;
  var H = 310;
  var FONT = '"Be Vietnam Pro", "Segoe UI", system-ui, -apple-system, sans-serif';
  var MONO = '"JetBrains Mono", "Cascadia Code", Consolas, monospace';

  function roundRect(ctx, x, y, w, h, r) {
    var rad = Math.min(r || 0, w / 2, h / 2);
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

  function fillStrokeBox(ctx, x, y, w, h, r, fill, stroke, lw, dashed) {
    roundRect(ctx, x, y, w, h, r);
    if (fill) {
      ctx.fillStyle = fill;
      ctx.fill();
    }
    if (stroke) {
      ctx.save();
      if (dashed) ctx.setLineDash([5, 4]);
      ctx.strokeStyle = stroke;
      ctx.lineWidth = lw || 1.8;
      ctx.stroke();
      ctx.restore();
    }
  }

  function drawArrow(ctx, x1, y1, x2, y2, color, lw, headSize) {
    var hs = headSize || 7;
    var ang = Math.atan2(y2 - y1, x2 - x1);
    ctx.save();
    ctx.strokeStyle = color;
    ctx.fillStyle = color;
    ctx.lineWidth = lw || 2.2;
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.lineTo(x2, y2);
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(x2, y2);
    ctx.lineTo(x2 - hs * Math.cos(ang - Math.PI / 6), y2 - hs * Math.sin(ang - Math.PI / 6));
    ctx.lineTo(x2 - hs * Math.cos(ang + Math.PI / 6), y2 - hs * Math.sin(ang + Math.PI / 6));
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }

  function drawCanvasBg(ctx, subtleGrid) {
    ctx.clearRect(0, 0, W, H);
    ctx.fillStyle = "#ffffff";
    ctx.fillRect(0, 0, W, H);
    if (subtleGrid) {
      ctx.save();
      ctx.strokeStyle = "rgba(148, 163, 184, 0.14)";
      ctx.lineWidth = 1;
      for (var x = 20; x < W; x += 28) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, H);
        ctx.stroke();
      }
      for (var y = 20; y < H; y += 28) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(W, y);
        ctx.stroke();
      }
      ctx.restore();
    }
  }

  function makeBtn(api, label, active) {
    var b = api.el("button", "as-btn" + (active ? " active" : ""), label);
    b.type = "button";
    return b;
  }

  // =========================================================================
  // 1. L00_04: Traditional Programming vs Machine Learning
  // =========================================================================
  S.register("L00_04", function (_stage, api) {
    var C = api.C;
    var cvsObj, ctx;
    var t = 0;

    function drawLane(yTop, title, badgeColor, badgeBg, leftA, leftB, coreLabel, outLabel, outSub, phase, isML) {
      // Lane container
      fillStrokeBox(ctx, 20, yTop, 820, 126, 14, "#f8fafc", "#cbd5e1", 1.5);
      // Title pill
      fillStrokeBox(ctx, 34, yTop + 10, 210, 24, 999, badgeBg, badgeColor, 1.4);
      ctx.fillStyle = badgeColor;
      ctx.font = "800 12px " + FONT;
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText(title, 139, yTop + 22);

      // Conveyor track
      var trackY = yTop + 76;
      ctx.strokeStyle = "#cbd5e1";
      ctx.lineWidth = 6;
      ctx.lineCap = "round";
      ctx.beginPath();
      ctx.moveTo(215, trackY);
      ctx.lineTo(665, trackY);
      ctx.stroke();

      // Moving conveyor chevrons
      ctx.save();
      ctx.strokeStyle = isML ? "rgba(6, 182, 212, 0.45)" : "rgba(99, 102, 241, 0.45)";
      ctx.lineWidth = 2;
      var offset = (phase * 140) % 24;
      for (var cx = 225 + offset; cx < 650; cx += 24) {
        ctx.beginPath();
        ctx.moveTo(cx - 4, trackY - 3);
        ctx.lineTo(cx + 2, trackY);
        ctx.lineTo(cx - 4, trackY + 3);
        ctx.stroke();
      }
      ctx.restore();

      // Left Input Boxes
      fillStrokeBox(ctx, 38, yTop + 42, 165, 32, 8, "#ffffff", C.primary, 1.6);
      ctx.fillStyle = C.dark;
      ctx.font = "700 13px " + FONT;
      ctx.textAlign = "center";
      ctx.fillText(leftA, 120, yTop + 58);

      fillStrokeBox(ctx, 38, yTop + 82, 165, 32, 8, "#ffffff", isML ? C.success : C.accent, 1.6);
      ctx.fillStyle = C.dark;
      ctx.fillText(leftB, 120, yTop + 98);

      // Center Machine Core
      var coreX = 365;
      var coreW = 148;
      var pulse = Math.sin(phase * Math.PI * 2);
      var glowAlpha = 0.14 + 0.12 * Math.max(0, pulse);
      fillStrokeBox(ctx, coreX - 4, yTop + 34, coreW + 8, 80, 14,
        isML ? "rgba(6,182,212," + glowAlpha + ")" : "rgba(99,102,241," + glowAlpha + ")", null);
      fillStrokeBox(ctx, coreX, yTop + 38, coreW, 72, 12,
        isML ? "#0f172a" : "#312e81", isML ? C.secondary : C.primary, 2);

      // Spinning gear icon inside core
      ctx.save();
      ctx.translate(coreX + 26, yTop + 74);
      ctx.rotate(phase * Math.PI * 2 * (isML ? 1.5 : 1));
      ctx.strokeStyle = isML ? "#38bdf8" : "#a5b4fc";
      ctx.lineWidth = 2.4;
      ctx.beginPath();
      ctx.arc(0, 0, 10, 0, Math.PI * 2);
      ctx.stroke();
      for (var g = 0; g < 6; g++) {
        var a = (g * Math.PI) / 3;
        ctx.beginPath();
        ctx.moveTo(Math.cos(a) * 10, Math.sin(a) * 10);
        ctx.lineTo(Math.cos(a) * 14, Math.sin(a) * 14);
        ctx.stroke();
      }
      ctx.restore();

      ctx.fillStyle = "#ffffff";
      ctx.font = "800 13.5px " + FONT;
      ctx.textAlign = "left";
      ctx.fillText(coreLabel, coreX + 46, yTop + 65);
      ctx.fillStyle = isML ? "#67e8f9" : "#c7d2fe";
      ctx.font = "600 11.5px " + FONT;
      ctx.fillText(isML ? "Tìm quy luật ẩn" : "Chạy code cứng", coreX + 46, yTop + 85);

      // Right Output Box
      var outReady = phase > 0.62 ? api.clamp((phase - 0.62) / 0.25, 0, 1) : 0.2;
      fillStrokeBox(ctx, 648, yTop + 38, 174, 72, 12,
        isML ? "#ecfdf5" : "#eef2ff", isML ? C.success : C.primary, 1.8 + outReady);
      ctx.fillStyle = isML ? "#065f46" : "#312e81";
      ctx.font = "800 14px " + FONT;
      ctx.textAlign = "center";
      ctx.fillText(outLabel, 735, yTop + 63);
      ctx.fillStyle = C.slate;
      ctx.font = "600 11.5px " + FONT;
      ctx.fillText(outSub, 735, yTop + 86);

      // Flowing Data Packets
      for (var p = 0; p < 2; p++) {
        var u = (phase + p * 0.5) % 1;
        var px = api.lerp(205, 646, u);
        var inCore = px > coreX && px < coreX + coreW;
        if (!inCore) {
          var isPost = px >= coreX + coreW;
          var pCol = isPost ? (isML ? C.success : C.primary) : (p === 0 ? C.primary : (isML ? C.success : C.accent));
          ctx.save();
          ctx.fillStyle = pCol;
          ctx.shadowColor = pCol;
          ctx.shadowBlur = 8;
          ctx.beginPath();
          ctx.arc(px, trackY, 7, 0, Math.PI * 2);
          ctx.fill();
          ctx.fillStyle = "#ffffff";
          ctx.font = "800 9px " + MONO;
          ctx.textAlign = "center";
          ctx.textBaseline = "middle";
          ctx.fillText(isPost ? (isML ? "f()" : "y") : (p === 0 ? "x" : (isML ? "y*" : "R")), px, trackY + 0.5);
          ctx.restore();
        }
      }
    }

    function render(elapsed) {
      drawCanvasBg(ctx, true);
      var cycle = (elapsed % 6.0) / 6.0;
      drawLane(
        18,
        "1. LẬP TRÌNH TRUYỀN THỐNG",
        "#4338ca",
        "#eef2ff",
        "Dữ liệu (Input)",
        "Luật (if / else tay)",
        "Chương trình",
        "Kết quả (Output)",
        "Con người phải viết luật",
        cycle,
        false
      );
      drawLane(
        166,
        "2. MACHINE LEARNING (HỌC MÁY)",
        "#0e7490",
        "#ecfeff",
        "Dữ liệu (Input)",
        "Đáp án mẫu (Target)",
        "Thuật toán ML",
        "Bộ Luật Tự Động",
        "Mô hình tự rút ra quy luật!",
        (cycle + 0.12) % 1,
        true
      );

      if (cycle < 0.35) {
        api.setStepLabel("Bước 1/3: Nạp nguyên liệu đầu vào");
        api.setCaption("Lập trình truyền thống cần con người tự viết <b>Luật</b>; Machine Learning nhận <b>Dữ liệu + Đáp án</b>.");
      } else if (cycle < 0.7) {
        api.setStepLabel("Bước 2/3: Xử lý trong lõi tính toán");
        api.setCaption("Cỗ máy ML tự điều chỉnh tham số nội bộ để khớp với hàng triệu cặp ví dụ mẫu.");
      } else {
        api.setStepLabel("Bước 3/3: Sinh ra bộ quy luật tự động");
        api.setCaption("Kết quả của Machine Learning là <b>Bộ Luật (Model Weights)</b> dùng để dự đoán dữ liệu mới!");
      }
    }

    return {
      init: function () {
        cvsObj = api.hiDpiCanvas(W, H);
        ctx = cvsObj.ctx;
        render(0);
      },
      tick: function (dt) {
        t += dt;
        render(t);
      },
      onBeat: function (b) {
        t = (b % 3) * 2.0 + 0.5;
        render(t);
      },
      replay: function () {
        t = 0;
        render(0);
      },
      setPaused: function () {},
      renderStatic: function () {
        render(4.5);
      }
    };
  });

  // =========================================================================
  // 2. L00_05: Secret Behind ChatGPT (Context Window + Softmax Race)
  // =========================================================================
  S.register("L00_05", function (_stage, api) {
    var C = api.C;
    var cvsObj, ctx;
    var t = 0;
    var words = ["Trăm", "năm", "trong", "cõi", "người"];
    var candidates = [
      { tok: '"ta"', prob: 0.72, color: C.success, tag: "Phù hợp nhất (Kiều)" },
      { tok: '"đời"', prob: 0.18, color: C.primary, tag: "Khả dĩ" },
      { tok: '"này"', prob: 0.06, color: C.secondary, tag: "Ít gặp" },
      { tok: '"khác"', prob: 0.04, color: "#94a3b8", tag: "Hiếm" }
    ];

    function render(elapsed) {
      drawCanvasBg(ctx, false);
      var cyc = (elapsed % 6.0) / 6.0;

      // Top section: Streaming sentence + Context Window
      fillStrokeBox(ctx, 24, 18, 812, 92, 14, "#f8fafc", "#cbd5e1", 1.5);
      ctx.fillStyle = C.muted;
      ctx.font = "800 12px " + FONT;
      ctx.textAlign = "left";
      ctx.textBaseline = "middle";
      ctx.fillText("CỬA SỔ NGỮ CẢNH (CONTEXT WINDOW) ĐỌC LẠI TỪNG CHỮ ĐÃ CÓ:", 42, 37);

      var scanIdx = api.clamp(cyc / 0.45, 0, 1) * words.length;
      var xCursor = 42;
      for (var i = 0; i < words.length; i++) {
        var boxW = words[i].length * 13 + 34;
        var vis = api.clamp(scanIdx - i + 0.6, 0, 1);
        var active = Math.abs(scanIdx - (i + 0.5)) < 0.7;
        ctx.save();
        ctx.globalAlpha = 0.25 + 0.75 * vis;
        fillStrokeBox(ctx, xCursor, 52, boxW, 40, 10,
          active ? "#eef2ff" : "#ffffff",
          active ? C.primary : "#a5b4fc",
          active ? 2.4 : 1.5);
        ctx.fillStyle = active ? "#312e81" : C.dark;
        ctx.font = "700 16px " + MONO;
        ctx.textAlign = "center";
        ctx.fillText(words[i], xCursor + boxW / 2, 72);
        ctx.restore();
        xCursor += boxW + 10;
      }

      // Target placeholder ???
      var targetChosen = cyc > 0.78;
      var slotPulse = 0.5 + 0.5 * Math.sin(elapsed * 6);
      fillStrokeBox(ctx, xCursor + 6, 52, 96, 40, 10,
        targetChosen ? "#ecfdf5" : "#fffbeb",
        targetChosen ? C.success : C.accent, 2.2);
      ctx.fillStyle = targetChosen ? "#065f46" : "#b45309";
      ctx.font = "800 17px " + MONO;
      ctx.textAlign = "center";
      ctx.fillText(targetChosen ? '"ta"' : "???", xCursor + 54, 72);

      // Scanning beam line
      var beamX = api.lerp(56, xCursor - 18, api.clamp(cyc / 0.45, 0, 1));
      if (cyc < 0.5) {
        ctx.save();
        ctx.strokeStyle = "rgba(99, 102, 241, 0.45)";
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.moveTo(beamX, 46);
        ctx.lineTo(beamX, 98);
        ctx.stroke();
        ctx.restore();
      }

      // Middle: Neural Net Softmax Arrow
      drawArrow(ctx, 210, 114, 210, 146, C.primary, 2.6, 8);
      fillStrokeBox(ctx, 230, 118, 410, 26, 999, "#eef2ff", "#c7d2fe", 1.2);
      ctx.fillStyle = "#3730a3";
      ctx.font = "800 12.5px " + FONT;
      ctx.textAlign = "center";
      ctx.fillText("GPT tính xác suất Softmax cho toàn bộ từ điển (126+ ký tự)", 435, 131);

      // Bottom: Live Probability Race Bars
      fillStrokeBox(ctx, 24, 152, 812, 142, 14, "#f8fafc", "#cbd5e1", 1.5);
      var raceT = api.easeOutCubic(api.clamp((cyc - 0.25) / 0.5, 0, 1));
      var barMaxW = 470;
      for (var k = 0; k < candidates.length; k++) {
        var rowY = 166 + k * 31;
        var item = candidates[k];
        var curP = item.prob * raceT;
        // Token label
        fillStrokeBox(ctx, 42, rowY, 82, 24, 7, "#ffffff", item.color, 1.6);
        ctx.fillStyle = C.dark;
        ctx.font = "700 13px " + MONO;
        ctx.textAlign = "center";
        ctx.fillText(item.tok, 83, rowY + 12);

        // Track
        fillStrokeBox(ctx, 136, rowY + 3, barMaxW, 18, 999, "#e2e8f0", null);
        var bw = Math.max(4, barMaxW * curP);
        fillStrokeBox(ctx, 136, rowY + 3, bw, 18, 999, item.color, null);

        // Percentage readout
        ctx.fillStyle = k === 0 && cyc > 0.72 ? "#047857" : C.dark;
        ctx.font = "800 13.5px " + MONO;
        ctx.textAlign = "left";
        ctx.fillText(Math.round(curP * 100) + "%", 618, rowY + 12);

        ctx.fillStyle = C.muted;
        ctx.font = "600 12px " + FONT;
        ctx.fillText(item.tag, 668, rowY + 12);
      }

      if (cyc < 0.3) {
        api.setStepLabel("Bước 1/3: Quét ngữ cảnh phía trước");
        api.setCaption("ChatGPT đọc chuỗi chữ vừa xuất hiện: <code>\"Trăm năm trong cõi người...\"</code>");
      } else if (cyc < 0.75) {
        api.setStepLabel("Bước 2/3: Đua xác suất Softmax");
        api.setCaption("Mô hình chấm điểm mọi ứng viên tiếp theo: <b>\"ta\" (72%)</b> bứt phá vượt <b>\"đời\" (18%)</b>.");
      } else {
        api.setStepLabel("Bước 3/3: Chọn từ tiếp theo → \"ta\"");
        api.setCaption("Toàn bộ bí mật của ChatGPT chỉ là <b>dự đoán token tiếp theo</b> cực kỳ chuẩn xác!");
      }
    }

    return {
      init: function () {
        cvsObj = api.hiDpiCanvas(W, H);
        ctx = cvsObj.ctx;
        render(0);
      },
      tick: function (dt) {
        t += dt;
        render(t);
      },
      onBeat: function (b) {
        t = (b % 3) * 2.0 + 1.0;
        render(t);
      },
      replay: function () {
        t = 0;
        render(0);
      },
      setPaused: function () {},
      renderStatic: function () {
        render(5.0);
      }
    };
  });

  // =========================================================================
  // 3. L00_07: Autoregressive Loop
  // =========================================================================
  S.register("L00_07", function (_stage, api) {
    var C = api.C;
    var cvsObj, ctx;
    var t = 0;
    var baseWords = ["Trăm", "năm"];
    var genWords = ["trong", "cõi", "người", "ta"];

    function render(elapsed) {
      drawCanvasBg(ctx, true);
      var stepDuration = 2.0;
      var totalCycle = stepDuration * genWords.length;
      var loopT = elapsed % totalCycle;
      var stepIdx = Math.floor(loopT / stepDuration);
      var subT = (loopT % stepDuration) / stepDuration;

      // Top Context Buffer Box
      fillStrokeBox(ctx, 26, 20, 808, 72, 14, "#eef2ff", "#a5b4fc", 1.8);
      ctx.fillStyle = "#3730a3";
      ctx.font = "800 12px " + FONT;
      ctx.textAlign = "left";
      ctx.textBaseline = "middle";
      ctx.fillText("BỘ ĐỆM ĐẦU VÀO (TỰ ĐỘNG NỐI DÀI SAU MỖI VÒNG):", 44, 37);

      var visibleCount = baseWords.length + stepIdx;
      var curList = baseWords.concat(genWords.slice(0, stepIdx));
      var xPos = 44;
      for (var i = 0; i < curList.length; i++) {
        var isNew = i >= baseWords.length;
        var bw = curList[i].length * 11 + 28;
        fillStrokeBox(ctx, xPos, 49, bw, 32, 8,
          isNew ? "#ecfdf5" : "#ffffff",
          isNew ? C.success : C.primary, 1.6);
        ctx.fillStyle = isNew ? "#065f46" : C.dark;
        ctx.font = "700 14px " + MONO;
        ctx.textAlign = "center";
        ctx.fillText(curList[i], xPos + bw / 2, 65);
        xPos += bw + 8;
      }

      // GPT Brain in the center
      var brainX = 330, brainY = 128, brainW = 200, brainH = 74;
      var pulsing = subT < 0.45 ? Math.sin((subT / 0.45) * Math.PI) : 0;
      fillStrokeBox(ctx, brainX - 5 * pulsing, brainY - 4 * pulsing,
        brainW + 10 * pulsing, brainH + 8 * pulsing, 16,
        "rgba(99,102,241," + (0.12 + 0.18 * pulsing) + ")", null);
      fillStrokeBox(ctx, brainX, brainY, brainW, brainH, 14, "#1e1b4b", C.primary, 2.2);
      ctx.fillStyle = "#ffffff";
      ctx.font = "800 16px " + FONT;
      ctx.textAlign = "center";
      ctx.fillText("GPTMini Brain", brainX + brainW / 2, brainY + 26);
      ctx.fillStyle = "#67e8f9";
      ctx.font = "700 12.5px " + MONO;
      ctx.fillText("Vòng #" + (stepIdx + 1) + ": dự đoán 1 từ", brainX + brainW / 2, brainY + 50);

      // Down arrow from input buffer to GPT brain
      drawArrow(ctx, 430, 94, 430, 125, C.primary, 2.5, 8);

      // Output token box on bottom right
      var nextWord = genWords[stepIdx];
      var outReady = api.easeOutCubic(api.clamp((subT - 0.3) / 0.25, 0, 1));
      drawArrow(ctx, 534, 165, 620, 165, C.success, 2.5, 8);
      fillStrokeBox(ctx, 626, 138, 152, 54, 12, "#ecfdf5", C.success, 2.2);
      ctx.fillStyle = "#065f46";
      ctx.font = "800 11px " + FONT;
      ctx.textAlign = "center";
      ctx.fillText("CHỮ MỚI SINH RA", 702, 154);
      ctx.save();
      ctx.globalAlpha = 0.2 + 0.8 * outReady;
      ctx.fillStyle = "#047857";
      ctx.font = "800 17px " + MONO;
      ctx.fillText('"' + nextWord + '"', 702, 175);
      ctx.restore();

      // Circular feedback belt back to input buffer
      ctx.save();
      ctx.strokeStyle = C.accent;
      ctx.lineWidth = 3;
      ctx.setLineDash([8, 6]);
      ctx.lineDashOffset = -elapsed * 45;
      ctx.beginPath();
      ctx.moveTo(702, 194);
      ctx.lineTo(702, 252);
      ctx.lineTo(130, 252);
      ctx.lineTo(130, 94);
      ctx.stroke();
      ctx.restore();
      drawArrow(ctx, 130, 108, 130, 94, C.accent, 2.6, 8);

      // Feedback belt label
      fillStrokeBox(ctx, 290, 238, 280, 28, 999, "#fffbeb", C.accent, 1.5);
      ctx.fillStyle = "#92400e";
      ctx.font = "800 12px " + FONT;
      ctx.textAlign = "center";
      ctx.fillText("Vòng lặp Autoregressive: Nối vào cuối câu!", 430, 252);

      // Moving flying token along feedback belt during subT > 0.55
      if (subT > 0.55) {
        var flyU = api.easeInOutQuad((subT - 0.55) / 0.45);
        var fx, fy;
        if (flyU < 0.25) {
          fx = 702;
          fy = api.lerp(185, 252, flyU / 0.25);
        } else if (flyU < 0.75) {
          fx = api.lerp(702, 130, (flyU - 0.25) / 0.5);
          fy = 252;
        } else {
          fx = api.lerp(130, Math.min(xPos + 30, 740), (flyU - 0.75) / 0.25);
          fy = api.lerp(252, 65, (flyU - 0.75) / 0.25);
        }
        fillStrokeBox(ctx, fx - 34, fy - 14, 68, 28, 8, "#fef3c7", C.accent, 2);
        ctx.fillStyle = "#78350f";
        ctx.font = "800 13px " + MONO;
        ctx.fillText(nextWord, fx, fy);
      }

      // Bottom history strip
      ctx.fillStyle = C.muted;
      ctx.font = "700 12.5px " + FONT;
      ctx.textAlign = "center";
      ctx.fillText("Câu đang nối dài: \"" + curList.join(" ") + (subT > 0.4 ? " " + nextWord : "") + "...\"", 430, 290);

      api.setStepLabel("Vòng " + (stepIdx + 1) + "/4: Sinh \"" + nextWord + "\" rồi quay vòng");
      api.setCaption("<b>Autoregressive:</b> Đầu ra <code>\"" + nextWord + "\"</code> được dán ngược vào đầu vào để dự đoán chữ kế tiếp.");
    }

    return {
      init: function () {
        cvsObj = api.hiDpiCanvas(W, H);
        ctx = cvsObj.ctx;
        render(0);
      },
      tick: function (dt) {
        t += dt;
        render(t);
      },
      onBeat: function (b) {
        t = (b % 4) * 2.0 + 1.1;
        render(t);
      },
      replay: function () {
        t = 0;
        render(0);
      },
      setPaused: function () {},
      renderStatic: function () {
        render(6.85);
      }
    };
  });

  // =========================================================================
  // 4. L00_09: 4-Stage Pipeline to Build GPTMini
  // =========================================================================
  S.register("L00_09", function (_stage, api) {
    var C = api.C;
    var svg, trainGrp, progressPath;
    var t = 0;
    var stations = [
      { x: 40,  col: C.primary,   bg: "#eef2ff", tag: "L01 - L02", title: "1. Tokenization", sub: "Chữ → Số nguyên ID" },
      { x: 245, col: C.secondary, bg: "#ecfeff", tag: "L03 - L04", title: "2. Bigram & Grad", sub: "Softmax, Loss & Đạo hàm" },
      { x: 450, col: C.accent,    bg: "#fffbeb", tag: "L05 - L06", title: "3. Attention", sub: "Embedding & Self-Attn" },
      { x: 655, col: C.success,   bg: "#ecfdf5", tag: "L07 - L08", title: "4. GPTMini 1.85M", sub: "Train & ChatKiều" }
    ];
    var cardRects = [];
    var cardGlows = [];

    function init() {
      svg = api.createSvg(W, H);
      // Track line
      svg.appendChild(api.svgEl("line", {
        x1: 100, y1: 185, x2: 760, y2: 185,
        stroke: "#cbd5e1", "stroke-width": 8, "stroke-linecap": "round"
      }));
      progressPath = api.svgEl("line", {
        x1: 100, y1: 185, x2: 100, y2: 185,
        stroke: C.primary, "stroke-width": 8, "stroke-linecap": "round"
      });
      svg.appendChild(progressPath);

      for (var i = 0; i < stations.length; i++) {
        var st = stations[i];
        var cx = st.x + 82;
        // Station node on rail
        svg.appendChild(api.svgEl("circle", {
          cx: cx, cy: 185, r: 12,
          fill: "#ffffff", stroke: st.col, "stroke-width": 4
        }));

        var glow = api.svgEl("rect", {
          x: st.x - 4, y: 36, width: 172, height: 122, rx: 16,
          fill: st.col, opacity: 0
        });
        svg.appendChild(glow);
        cardGlows.push(glow);

        var rect = api.svgEl("rect", {
          x: st.x, y: 40, width: 164, height: 114, rx: 14,
          fill: st.bg, stroke: st.col, "stroke-width": 2.2
        });
        svg.appendChild(rect);
        cardRects.push(rect);

        // Badge
        svg.appendChild(api.svgEl("rect", {
          x: st.x + 14, y: 52, width: 76, height: 22, rx: 11,
          fill: st.col
        }));
        var bTxt = api.svgEl("text", {
          x: st.x + 52, y: 67, "text-anchor": "middle",
          fill: "#ffffff", "font-size": 11.5, "font-weight": 800, "font-family": MONO
        }, st.tag);
        svg.appendChild(bTxt);

        svg.appendChild(api.svgEl("text", {
          x: st.x + 14, y: 98,
          fill: C.dark, "font-size": 15, "font-weight": 800, "font-family": FONT
        }, st.title));

        svg.appendChild(api.svgEl("text", {
          x: st.x + 14, y: 120,
          fill: C.slate, "font-size": 12, "font-weight": 600, "font-family": FONT
        }, st.sub));

        svg.appendChild(api.svgEl("line", {
          x1: cx, y1: 154, x2: cx, y2: 173,
          stroke: st.col, "stroke-width": 2.5, "stroke-dasharray": "3 3"
        }));
      }

      // Summary banner at bottom
      svg.appendChild(api.svgEl("rect", {
        x: 90, y: 235, width: 680, height: 48, rx: 12,
        fill: "#0f172a"
      }));
      svg.appendChild(api.svgEl("text", {
        x: 430, y: 264, "text-anchor": "middle",
        fill: "#e2e8f0", "font-size": 14, "font-weight": 700, "font-family": FONT
      }, "Lộ trình 8 bài: Từ chữ cái rời rạc → Chatbot thơ lục bát 1.85 triệu tham số!"));

      // Glowing Data Train
      trainGrp = api.svgEl("g", {});
      trainGrp.appendChild(api.svgEl("rect", {
        x: -36, y: -16, width: 72, height: 32, rx: 10,
        fill: "#0f172a", stroke: "#38bdf8", "stroke-width": 2.5
      }));
      trainGrp.appendChild(api.svgEl("text", {
        x: 0, y: 4, "text-anchor": "middle",
        fill: "#fde047", "font-size": 12, "font-weight": 800, "font-family": MONO
      }, "DATA ▸"));
      svg.appendChild(trainGrp);

      render(0);
    }

    function render(elapsed) {
      var cyc = (elapsed % 6.4) / 6.4;
      var trainX = api.lerp(112, 748, api.easeInOutQuad(cyc));
      trainGrp.setAttribute("transform", "translate(" + trainX.toFixed(1) + ",185)");
      progressPath.setAttribute("x2", trainX.toFixed(1));

      var activeIdx = Math.min(3, Math.floor(cyc * 4));
      for (var i = 0; i < 4; i++) {
        var cx = stations[i].x + 82;
        var dist = Math.abs(trainX - cx);
        var glowOp = dist < 85 ? (1 - dist / 85) * 0.25 : 0;
        cardGlows[i].setAttribute("opacity", glowOp.toFixed(3));
        cardRects[i].setAttribute("stroke-width", i === activeIdx ? "3.2" : "2");
      }

      var labels = [
        "Chặng 1/4 (L01-02): Mã hóa chữ Việt thành ID",
        "Chặng 2/4 (L03-04): Bigram, Softmax & Autograd",
        "Chặng 3/4 (L05-06): Embedding & Self-Attention",
        "Chặng 4/4 (L07-08): Lắp ráp GPTMini 1.85M & ChatKiều"
      ];
      var caps = [
        "Đầu tiên biến văn bản <i>Truyện Kiều</i> thành chuỗi số nguyên chuẩn NFC.",
        "Học cách đoán xác suất từ tiếp theo và tự sửa lỗi bằng Gradient Descent.",
        "Giúp mỗi token biết trò chuyện với ngữ cảnh xung quanh qua cơ chế Attention.",
        "Xếp chồng Transformer Block thành <b>GPTMini 1.85M</b> tự làm thơ lục bát!"
      ];
      api.setStepLabel(labels[activeIdx]);
      api.setCaption(caps[activeIdx]);
    }

    return {
      init: init,
      tick: function (dt) { t += dt; render(t); },
      onBeat: function (b) { t = (b % 4) * 1.6 + 0.5; render(t); },
      replay: function () { t = 0; render(0); },
      setPaused: function () {},
      renderStatic: function () { render(5.4); }
    };
  });

  // =========================================================================
  // 5. L01_05: String (str) Indexed Train Cars + Slicing
  // =========================================================================
  S.register("L01_05", function (_stage, api) {
    var C = api.C;
    var cvsObj, ctx;
    var t = 0;
    var chars = ["T", "r", "ă", "m", " ", "n", "ă", "m"];
    var modes = [
      { label: "s[0:4]", start: 0, end: 4, res: '"Trăm"' },
      { label: "s[5:8]", start: 5, end: 8, res: '"năm"' },
      { label: "s[2:6]", start: 2, end: 6, res: '"ăm n"' }
    ];
    var manualMode = -1;
    var btns = [];

    function drawFrame(elapsed) {
      drawCanvasBg(ctx, false);
      var modeIdx = manualMode >= 0 ? manualMode : Math.floor((elapsed / 2.6) % modes.length);
      var m = modes[modeIdx];
      var subP = manualMode >= 0 ? 1 : api.easeOutCubic(api.clamp((elapsed % 2.6) / 0.7, 0, 1));

      // Header code pill
      fillStrokeBox(ctx, 32, 16, 796, 44, 10, "#0f172a", null);
      ctx.fillStyle = "#94a3b8";
      ctx.font = "700 15px " + MONO;
      ctx.textAlign = "left";
      ctx.textBaseline = "middle";
      ctx.fillText('s = "Trăm năm"   |   len(s) = 8   |   Cắt lát: ', 52, 38);
      ctx.fillStyle = "#fde047";
      ctx.font = "800 17px " + MONO;
      ctx.fillText(m.label + "  →  " + m.res, 495, 38);

      // Train track
      ctx.strokeStyle = "#cbd5e1";
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.moveTo(45, 206);
      ctx.lineTo(815, 206);
      ctx.stroke();

      var startX = 68;
      var carW = 82;
      var gap = 10;

      // Magnifying scanner bracket
      var boxL = startX + m.start * (carW + gap) - 6;
      var boxR = startX + m.end * (carW + gap) - gap + 6;
      var curBoxR = api.lerp(boxL + 40, boxR, subP);
      fillStrokeBox(ctx, boxL, 84, curBoxR - boxL, 134, 14, "rgba(99, 102, 241, 0.08)", C.primary, 2.5);
      fillStrokeBox(ctx, boxL + 8, 72, 92, 24, 999, C.primary, null);
      ctx.fillStyle = "#ffffff";
      ctx.font = "800 12px " + MONO;
      ctx.textAlign = "center";
      ctx.fillText(m.label, boxL + 54, 84);

      for (var i = 0; i < chars.length; i++) {
        var cx = startX + i * (carW + gap);
        var inSlice = i >= m.start && i < m.end;
        // Coupling
        if (i > 0) {
          ctx.strokeStyle = "#64748b";
          ctx.lineWidth = 3;
          ctx.beginPath();
          ctx.moveTo(cx - gap, 152);
          ctx.lineTo(cx, 152);
          ctx.stroke();
        }
        // Train car
        fillStrokeBox(ctx, cx, 108, carW, 84, 12,
          inSlice ? "#eef2ff" : "#f8fafc",
          inSlice ? C.primary : "#cbd5e1",
          inSlice ? 2.4 : 1.5);
        // Wheels
        ctx.fillStyle = "#334155";
        ctx.beginPath();
        ctx.arc(cx + 18, 200, 6, 0, Math.PI * 2);
        ctx.arc(cx + carW - 18, 200, 6, 0, Math.PI * 2);
        ctx.fill();

        // Char
        ctx.fillStyle = inSlice ? "#312e81" : C.slate;
        ctx.font = "800 28px " + MONO;
        ctx.textAlign = "center";
        ctx.fillText(chars[i] === " " ? "␣" : chars[i], cx + carW / 2, 144);

        // Index pill
        fillStrokeBox(ctx, cx + 18, 166, 46, 20, 6, inSlice ? C.primary : "#e2e8f0", null);
        ctx.fillStyle = inSlice ? "#ffffff" : C.muted;
        ctx.font = "800 12px " + MONO;
        ctx.fillText("[" + i + "]", cx + carW / 2, 176);
      }

      // Bottom explanation bar
      fillStrokeBox(ctx, 130, 232, 600, 56, 12, "#ecfdf5", C.success, 1.6);
      ctx.fillStyle = "#065f46";
      ctx.font = "700 14px " + FONT;
      ctx.textAlign = "center";
      ctx.fillText("Quy tắc Python: s[start:end] lấy từ vị trí start đến sát trước end (không lấy end)", 430, 250);
      ctx.fillStyle = "#047857";
      ctx.font = "800 16px " + MONO;
      ctx.fillText("len(s) = 8 ký tự   |   " + m.label + " == " + m.res, 430, 273);

      api.setStepLabel("Đang cắt lát " + m.label + " → " + m.res);
      api.setCaption("Chuỗi <code>str</code> giống đoàn tàu đánh số từ <code>0</code>. Khoảng trống <code>\" \"</code> cũng là 1 toa hợp lệ!");
    }

    return {
      init: function () {
        cvsObj = api.hiDpiCanvas(W, H);
        ctx = cvsObj.ctx;
        for (var i = 0; i < modes.length; i++) {
          (function (idx) {
            var b = makeBtn(api, modes[idx].label, false);
            b.addEventListener("click", function (e) {
              e.stopPropagation();
              manualMode = manualMode === idx ? -1 : idx;
              for (var j = 0; j < btns.length; j++) btns[j].classList.toggle("active", j === manualMode);
              drawFrame(t);
            });
            api.addControl(b);
            btns.push(b);
          })(i);
        }
        drawFrame(0);
      },
      tick: function (dt) { t += dt; drawFrame(t); },
      onBeat: function (b) { t = (b % 3) * 2.6 + 0.7; drawFrame(t); },
      replay: function () {
        t = 0; manualMode = -1;
        for (var j = 0; j < btns.length; j++) btns[j].classList.remove("active");
        drawFrame(0);
      },
      setPaused: function () {},
      renderStatic: function () { manualMode = 0; drawFrame(1.0); }
    };
  });

  // =========================================================================
  // 6. L01_07: List (list) Multi-slot Tray (.append, [i], [1:4])
  // =========================================================================
  S.register("L01_07", function (_stage, api) {
    var C = api.C;
    var cvsObj, ctx;
    var t = 0;
    var forcedOp = -1;
    var ops = [
      { key: "append", label: "ids.append(99)", desc: "Thêm phần tử 99 vào cuối khay danh sách (độ dài tăng 4 → 5)" },
      { key: "index",  label: "ids[2] → 75",    desc: "Truy xuất trực tiếp ngăn chỉ số [2] lấy ngay giá trị 75" },
      { key: "slice",  label: "ids[1:4]",       desc: "Cắt lát con từ ngăn [1] đến sát ngăn [4] → [44, 75, 39]" }
    ];
    var opBtns = [];

    function render(elapsed) {
      drawCanvasBg(ctx, false);
      var opIdx = forcedOp >= 0 ? forcedOp : Math.floor((elapsed / 2.8) % 3);
      var subP = forcedOp >= 0 ? 1 : api.easeOutCubic(api.clamp((elapsed % 2.8) / 1.1, 0, 1));
      var op = ops[opIdx];

      // Code header
      fillStrokeBox(ctx, 32, 16, 796, 44, 10, "#0f172a", null);
      ctx.fillStyle = "#e2e8f0";
      ctx.font = "700 15px " + MONO;
      ctx.textAlign = "left";
      ctx.textBaseline = "middle";
      ctx.fillText("ids = [24, 44, 75, 39]", 50, 38);
      ctx.fillStyle = "#38bdf8";
      ctx.font = "800 16px " + MONO;
      ctx.fillText("Thao tác: " + op.label, 380, 38);

      // Multi-slot tray
      var baseItems = [24, 44, 75, 39];
      var slotW = 112, gap = 14, startX = 122, trayY = 92;
      var totalSlots = op.key === "append" ? 5 : 4;
      var trayW = totalSlots * slotW + (totalSlots - 1) * gap + 36;
      fillStrokeBox(ctx, startX - 18, trayY - 14, trayW, 102, 16, "#f8fafc", "#cbd5e1", 1.8);

      for (var i = 0; i < 4; i++) {
        var sx = startX + i * (slotW + gap);
        var hi = (op.key === "index" && i === 2) || (op.key === "slice" && i >= 1 && i <= 3);
        fillStrokeBox(ctx, sx, trayY, slotW, 64, 12,
          hi ? "#eef2ff" : "#ffffff",
          hi ? C.primary : "#94a3b8", hi ? 2.6 : 1.5);
        ctx.fillStyle = hi ? "#312e81" : C.dark;
        ctx.font = "800 22px " + MONO;
        ctx.textAlign = "center";
        ctx.fillText(String(baseItems[i]), sx + slotW / 2, trayY + 26);
        ctx.fillStyle = hi ? C.primary : C.muted;
        ctx.font = "700 12px " + MONO;
        ctx.fillText("[" + i + "]", sx + slotW / 2, trayY + 50);
      }

      if (op.key === "append") {
        var nx = startX + 4 * (slotW + gap);
        var ny = api.lerp(215, trayY, subP);
        fillStrokeBox(ctx, nx, trayY, slotW, 64, 12, "#ecfdf5", C.success, 2, true);
        ctx.save();
        ctx.globalAlpha = subP;
        fillStrokeBox(ctx, nx, ny, slotW, 64, 12, "#d1fae5", C.success, 2.5);
        ctx.fillStyle = "#065f46";
        ctx.font = "800 22px " + MONO;
        ctx.textAlign = "center";
        ctx.fillText("99", nx + slotW / 2, ny + 26);
        ctx.fillStyle = "#047857";
        ctx.font = "700 12px " + MONO;
        ctx.fillText("[4]", nx + slotW / 2, ny + 50);
        ctx.restore();
      } else if (op.key === "index") {
        var ix = startX + 2 * (slotW + gap) + slotW / 2;
        drawArrow(ctx, ix, trayY + 72, ix, 218, C.primary, 2.5, 8);
        fillStrokeBox(ctx, ix - 80, 224, 160, 44, 10, "#eef2ff", C.primary, 2);
        ctx.fillStyle = "#312e81";
        ctx.font = "800 17px " + MONO;
        ctx.textAlign = "center";
        ctx.fillText("ids[2] == 75", ix, 246);
      } else if (op.key === "slice") {
        var sliceVals = [44, 75, 39];
        var outY = api.lerp(trayY + 10, 216, subP);
        for (var k = 0; k < 3; k++) {
          var ox = startX + (k + 1) * (slotW + gap);
          ctx.save();
          ctx.globalAlpha = 0.25 + 0.75 * subP;
          fillStrokeBox(ctx, ox, outY, slotW, 46, 10, "#fffbeb", C.accent, 2.2);
          ctx.fillStyle = "#92400e";
          ctx.font = "800 18px " + MONO;
          ctx.textAlign = "center";
          ctx.fillText(String(sliceVals[k]), ox + slotW / 2, outY + 23);
          ctx.restore();
        }
      }

      // Bottom summary
      ctx.fillStyle = C.slate;
      ctx.font = "700 13.5px " + FONT;
      ctx.textAlign = "center";
      ctx.fillText(op.desc, 430, 290);

      api.setStepLabel("List: " + op.label);
      api.setCaption("<code>list</code> cho phép thay đổi kích thước (<code>.append()</code>), truy cập <code>[i]</code> và cắt lát <code>[1:4]</code> linh hoạt.");
    }

    return {
      init: function () {
        cvsObj = api.hiDpiCanvas(W, H);
        ctx = cvsObj.ctx;
        for (var i = 0; i < ops.length; i++) {
          (function (idx) {
            var b = makeBtn(api, ops[idx].key, false);
            b.addEventListener("click", function (e) {
              e.stopPropagation();
              forcedOp = forcedOp === idx ? -1 : idx;
              for (var j = 0; j < opBtns.length; j++) opBtns[j].classList.toggle("active", j === forcedOp);
              render(t);
            });
            api.addControl(b);
            opBtns.push(b);
          })(i);
        }
        render(0);
      },
      tick: function (dt) { t += dt; render(t); },
      onBeat: function (b) { t = (b % 3) * 2.8 + 1.2; render(t); },
      replay: function () {
        t = 0; forcedOp = -1;
        for (var j = 0; j < opBtns.length; j++) opBtns[j].classList.remove("active");
        render(0);
      },
      setPaused: function () {},
      renderStatic: function () { forcedOp = 0; render(1.2); }
    };
  });

  // =========================================================================
  // 7. L01_08: Dict (dict) Hash Lookup Lightning Beam
  // =========================================================================
  S.register("L01_08", function (_stage, api) {
    var C = api.C;
    var cvsObj, ctx;
    var t = 0;
    var entries = [
      { key: '" "', id: 1,   hash: "h=0" },
      { key: '"T"', id: 48,  hash: "h=1" },
      { key: '"n"', id: 83,  hash: "h=2" },
      { key: '"r"', id: 92,  hash: "h=3" },
      { key: '"ă"', id: 112, hash: "h=4" }
    ];
    var selectedIdx = 4; // "ă" -> 112 by default
    var autoCycle = true;
    var keyBtns = [];

    function render(elapsed) {
      drawCanvasBg(ctx, true);
      var activeIdx = autoCycle ? Math.floor((elapsed / 2.2) % entries.length) : selectedIdx;
      var subP = autoCycle ? api.clamp((elapsed % 2.2) / 0.9, 0, 1) : 1;
      var item = entries[activeIdx];

      // Left: Query Key
      fillStrokeBox(ctx, 34, 96, 150, 112, 16, "#eef2ff", C.primary, 2.2);
      ctx.fillStyle = "#3730a3";
      ctx.font = "800 12px " + FONT;
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText("TỪ KHÓA ĐẦU VÀO", 109, 118);
      ctx.fillStyle = C.dark;
      ctx.font = "800 32px " + MONO;
      ctx.fillText(item.key, 109, 156);
      ctx.fillStyle = C.primary;
      ctx.font = "700 12px " + MONO;
      ctx.fillText("stoi[" + item.key + "]", 109, 190);

      // Center: Hash Function Prism
      fillStrokeBox(ctx, 265, 112, 146, 80, 14, "#0f172a", C.secondary, 2.2);
      ctx.fillStyle = "#38bdf8";
      ctx.font = "800 13px " + FONT;
      ctx.fillText("BẢNG BĂM O(1)", 338, 134);
      ctx.fillStyle = "#fde047";
      ctx.font = "800 14px " + MONO;
      ctx.fillText("hash(" + item.key + ")", 338, 156);
      ctx.fillStyle = "#94a3b8";
      ctx.font = "700 11.5px " + FONT;
      ctx.fillText("Không dò từng ô!", 338, 176);

      drawArrow(ctx, 188, 152, 260, 152, C.primary, 2.6, 8);

      // Right: Bucket Table
      var boxX = 540, boxW = 286, boxH = 44, gap = 10;
      for (var i = 0; i < entries.length; i++) {
        var by = 26 + i * (boxH + gap);
        var isHit = i === activeIdx;
        fillStrokeBox(ctx, boxX, by, boxW, boxH, 10,
          isHit ? "#fffbeb" : "#f8fafc",
          isHit ? C.accent : "#cbd5e1",
          isHit ? 2.8 : 1.4);

        ctx.fillStyle = isHit ? "#92400e" : C.muted;
        ctx.font = "700 14px " + MONO;
        ctx.textAlign = "left";
        ctx.fillText(entries[i].key, boxX + 20, by + 22);

        ctx.fillStyle = isHit ? C.accent : "#cbd5e1";
        ctx.font = "800 14px " + FONT;
        ctx.fillText("→", boxX + 76, by + 22);

        fillStrokeBox(ctx, boxX + 110, by + 8, 86, 28, 7,
          isHit ? C.accent : "#e2e8f0", null);
        ctx.fillStyle = isHit ? "#ffffff" : C.slate;
        ctx.font = "800 15px " + MONO;
        ctx.textAlign = "center";
        ctx.fillText(String(entries[i].id), boxX + 153, by + 22);

        ctx.fillStyle = isHit ? "#b45309" : "#94a3b8";
        ctx.font = "700 11.5px " + MONO;
        ctx.textAlign = "right";
        ctx.fillText(isHit ? "TRÚNG ĐÍCH!" : entries[i].hash, boxX + boxW - 14, by + 22);
      }

      // Instant Lightning Beam from Hash Prism directly to target bucket
      var targetY = 26 + activeIdx * (boxH + gap) + boxH / 2;
      var endX = api.lerp(414, boxX - 4, api.easeOutCubic(subP));
      var endY = api.lerp(152, targetY, api.easeOutCubic(subP));
      ctx.save();
      ctx.strokeStyle = C.accent;
      ctx.shadowColor = C.accent;
      ctx.shadowBlur = 12;
      ctx.lineWidth = 3.5;
      ctx.beginPath();
      ctx.moveTo(414, 152);
      var midX = (414 + endX) / 2;
      var midY = (152 + endY) / 2 - 12;
      ctx.lineTo(midX - 10, midY);
      ctx.lineTo(midX + 10, midY + 14);
      ctx.lineTo(endX, endY);
      ctx.stroke();
      ctx.restore();

      if (subP > 0.85) {
        drawArrow(ctx, endX - 12, endY - (endY - 152) * 0.08, boxX - 2, targetY, C.accent, 2.8, 9);
      }

      // Comparison badge bottom left
      fillStrokeBox(ctx, 34, 232, 378, 52, 12, "#ecfdf5", C.success, 1.6);
      ctx.fillStyle = "#065f46";
      ctx.font = "800 13px " + FONT;
      ctx.textAlign = "center";
      ctx.fillText("Tốc độ tra cứu Dict = O(1) tức thì!", 223, 250);
      ctx.fillStyle = "#047857";
      ctx.font = "600 12px " + FONT;
      ctx.fillText("126 ký tự hay 1 triệu từ vẫn nhảy thẳng tới đúng ô nhớ", 223, 270);

      api.setStepLabel("Dict tra cứu " + item.key + " → ID " + item.id + " (1 bước O(1))");
      api.setCaption("<code>dict</code> băm khóa <code>" + item.key + "</code> để phóng tia nhảy thẳng tới giá trị <code>" + item.id + "</code> mà không cần duyệt vòng lặp.");
    }

    return {
      init: function () {
        cvsObj = api.hiDpiCanvas(W, H);
        ctx = cvsObj.ctx;
        for (var i = 0; i < entries.length; i++) {
          (function (idx) {
            var b = makeBtn(api, entries[idx].key, false);
            b.addEventListener("click", function (e) {
              e.stopPropagation();
              autoCycle = false;
              selectedIdx = idx;
              for (var j = 0; j < keyBtns.length; j++) keyBtns[j].classList.toggle("active", j === idx);
              render(t);
            });
            api.addControl(b);
            keyBtns.push(b);
          })(i);
        }
        render(0);
      },
      tick: function (dt) { t += dt; render(t); },
      onBeat: function (b) {
        autoCycle = false;
        selectedIdx = b % entries.length;
        for (var j = 0; j < keyBtns.length; j++) keyBtns[j].classList.toggle("active", j === selectedIdx);
        render(t);
      },
      replay: function () {
        t = 0; autoCycle = true;
        for (var j = 0; j < keyBtns.length; j++) keyBtns[j].classList.remove("active");
        render(0);
      },
      setPaused: function () {},
      renderStatic: function () { autoCycle = false; selectedIdx = 4; render(1.5); }
    };
  });

  // =========================================================================
  // 8. L01_10: for Loop & if Gate Flow
  // =========================================================================
  S.register("L01_10", function (_stage, api) {
    var C = api.C;
    var cvsObj, ctx;
    var t = 0;
    var chars = ["T", "r", "ă", "m", " ", "n", "ă", "m", " ", "ô"];
    var vowels = "ăâêô";

    function isMatch(ch) {
      return vowels.indexOf(ch) >= 0;
    }

    function render(elapsed) {
      drawCanvasBg(ctx, true);
      var itemPeriod = 1.25;
      var totalT = chars.length * itemPeriod + 1.2;
      var cyc = elapsed % totalT;
      var curIdx = Math.min(chars.length - 1, Math.floor(cyc / itemPeriod));
      var subT = (cyc % itemPeriod) / itemPeriod;

      // Input token stream queue (top left)
      fillStrokeBox(ctx, 24, 24, 310, 62, 12, "#f8fafc", "#cbd5e1", 1.5);
      ctx.fillStyle = C.muted;
      ctx.font = "800 11.5px " + FONT;
      ctx.textAlign = "left";
      ctx.textBaseline = "middle";
      ctx.fillText("VÒNG LẶP: for ch in text:", 38, 42);

      for (var i = 0; i < chars.length; i++) {
        var tx = 38 + i * 28;
        var done = i < curIdx;
        var cur = i === curIdx && cyc < chars.length * itemPeriod;
        fillStrokeBox(ctx, tx, 54, 24, 24, 6,
          cur ? C.primary : (done ? "#e2e8f0" : "#ffffff"),
          cur ? C.primary : "#cbd5e1", 1.4);
        ctx.fillStyle = cur ? "#ffffff" : (done ? "#94a3b8" : C.dark);
        ctx.font = "700 13px " + MONO;
        ctx.textAlign = "center";
        ctx.fillText(chars[i] === " " ? "␣" : chars[i], tx + 12, 66);
      }

      // Track into diamond gate
      drawArrow(ctx, 180, 90, 290, 150, C.primary, 2.5, 8);

      // Diamond Decision Gate
      var gx = 370, gy = 155;
      ctx.save();
      ctx.beginPath();
      ctx.moveTo(gx, gy - 54);
      ctx.lineTo(gx + 98, gy);
      ctx.lineTo(gx, gy + 54);
      ctx.lineTo(gx - 98, gy);
      ctx.closePath();
      ctx.fillStyle = "#fffbeb";
      ctx.fill();
      ctx.strokeStyle = C.accent;
      ctx.lineWidth = 2.6;
      ctx.stroke();
      ctx.restore();

      ctx.fillStyle = "#92400e";
      ctx.font = "800 13px " + MONO;
      ctx.textAlign = "center";
      ctx.fillText('if ch in "ăâêô"', gx, gy - 8);
      ctx.fillStyle = "#b45309";
      ctx.font = "700 11.5px " + FONT;
      ctx.fillText("Kiểm tra điều kiện", gx, gy + 12);

      // True branch (top right -> green counter++)
      drawArrow(ctx, 468, 155, 588, 92, C.success, 2.8, 8);
      ctx.fillStyle = "#047857";
      ctx.font = "800 12px " + MONO;
      ctx.fillText("True ✓", 522, 108);

      // False branch (bottom right -> grey skip)
      drawArrow(ctx, 468, 155, 588, 224, "#94a3b8", 2.4, 8);
      ctx.fillStyle = C.muted;
      ctx.font = "800 12px " + MONO;
      ctx.fillText("False ✗", 522, 206);

      // Count matched so far
      var matchedCount = 0;
      var matchedList = [];
      for (var m = 0; m < curIdx; m++) {
        if (isMatch(chars[m])) {
          matchedCount++;
          matchedList.push(chars[m]);
        }
      }
      var curCh = chars[curIdx];
      var curHit = isMatch(curCh);
      if (subT > 0.65 && curHit) {
        matchedCount++;
        matchedList.push(curCh);
      }

      // True Counter Box
      fillStrokeBox(ctx, 594, 48, 236, 92, 14, "#ecfdf5", C.success, 2.2);
      ctx.fillStyle = "#065f46";
      ctx.font = "800 13px " + FONT;
      ctx.textAlign = "center";
      ctx.fillText("BIẾN ĐẾM: count += 1", 712, 70);
      ctx.fillStyle = "#047857";
      ctx.font = "800 32px " + MONO;
      ctx.fillText("count = " + matchedCount, 712, 102);
      ctx.fillStyle = "#059669";
      ctx.font = "700 12px " + MONO;
      ctx.fillText("Đã bắt: [" + matchedList.join(", ") + "]", 712, 126);

      // False Skip Box
      fillStrokeBox(ctx, 594, 184, 236, 76, 14, "#f1f5f9", "#cbd5e1", 1.8);
      ctx.fillStyle = C.slate;
      ctx.font = "800 13px " + FONT;
      ctx.fillText("BỎ QUA (Skip)", 712, 210);
      ctx.fillStyle = C.muted;
      ctx.font = "600 12px " + FONT;
      ctx.fillText("Không tăng biến đếm", 712, 234);

      // Moving character token along track
      if (cyc < chars.length * itemPeriod) {
        var txPos, tyPos;
        if (subT < 0.4) {
          var u1 = api.easeInOutQuad(subT / 0.4);
          txPos = api.lerp(180, gx, u1);
          tyPos = api.lerp(90, gy, u1);
        } else {
          var u2 = api.easeOutCubic((subT - 0.4) / 0.6);
          txPos = api.lerp(gx, 610, u2);
          tyPos = api.lerp(gy, curHit ? 94 : 222, u2);
        }
        var tokCol = subT < 0.4 ? C.primary : (curHit ? C.success : "#64748b");
        fillStrokeBox(ctx, txPos - 18, tyPos - 18, 36, 36, 9, tokCol, "#ffffff", 2);
        ctx.fillStyle = "#ffffff";
        ctx.font = "800 17px " + MONO;
        ctx.fillText(curCh === " " ? "␣" : curCh, txPos, tyPos);
      }

      api.setStepLabel("Đang xét ch = '" + (curCh === " " ? " " : curCh) + "' → " + (curHit ? "True (count++)" : "False (bỏ qua)"));
      api.setCaption("<code>for</code> đẩy từng ký tự qua cổng lọc <code>if</code>: khớp nguyên âm có mũ thì rẽ xanh tăng <code>count</code>.");
    }

    return {
      init: function () {
        cvsObj = api.hiDpiCanvas(W, H);
        ctx = cvsObj.ctx;
        render(0);
      },
      tick: function (dt) { t += dt; render(t); },
      onBeat: function (b) { t = (b % chars.length) * 1.25 + 0.7; render(t); },
      replay: function () { t = 0; render(0); },
      setPaused: function () {},
      renderStatic: function () { render(8.3); }
    };
  });

  // =========================================================================
  // 9. L01_12: Function def encode(text): Factory Machine
  // =========================================================================
  S.register("L01_12", function (_stage, api) {
    var C = api.C;
    var cvsObj, ctx;
    var t = 0;
    var pairs = [
      { ch: "T", id: 24 },
      { ch: "r", id: 44 },
      { ch: "ă", id: 75 },
      { ch: "m", id: 39 }
    ];

    function render(elapsed) {
      drawCanvasBg(ctx, true);
      var cyc = (elapsed % 5.6) / 5.6;

      // Top title
      fillStrokeBox(ctx, 26, 16, 808, 38, 10, "#0f172a", null);
      ctx.fillStyle = "#c084fc";
      ctx.font = "800 15px " + MONO;
      ctx.textAlign = "left";
      ctx.textBaseline = "middle";
      ctx.fillText("def ", 46, 35);
      ctx.fillStyle = "#38bdf8";
      ctx.fillText("encode", 84, 35);
      ctx.fillStyle = "#e2e8f0";
      ctx.fillText('(text):   return [stoi[c] for c in text]', 142, 35);

      // Left Funnel (Input parameter text)
      ctx.save();
      ctx.beginPath();
      ctx.moveTo(46, 86);
      ctx.lineTo(194, 86);
      ctx.lineTo(160, 158);
      ctx.lineTo(80, 158);
      ctx.closePath();
      ctx.fillStyle = "#eef2ff";
      ctx.fill();
      ctx.strokeStyle = C.primary;
      ctx.lineWidth = 2.2;
      ctx.stroke();
      ctx.restore();
      ctx.fillStyle = "#312e81";
      ctx.font = "800 12px " + FONT;
      ctx.textAlign = "center";
      ctx.fillText("ĐẦU VÀO (text)", 120, 75);
      ctx.font = "800 16px " + MONO;
      ctx.fillText('"Trăm"', 120, 114);

      drawArrow(ctx, 162, 140, 268, 140, C.primary, 2.5, 8);

      // Factory Machine Body
      fillStrokeBox(ctx, 272, 76, 260, 154, 16, "#1e1b4b", C.primary, 2.6);
      ctx.fillStyle = "#a5b4fc";
      ctx.font = "800 13px " + FONT;
      ctx.fillText("NHÀ MÁY HÀM encode()", 402, 98);

      // Two interlocking spinning gears inside machine
      var gearCenters = [
        { x: 356, y: 152, r: 28, dir: 1, col: "#38bdf8" },
        { x: 422, y: 162, r: 22, dir: -1.27, col: "#fbbf24" }
      ];
      for (var g = 0; g < gearCenters.length; g++) {
        var gr = gearCenters[g];
        ctx.save();
        ctx.translate(gr.x, gr.y);
        ctx.rotate(elapsed * 2.2 * gr.dir);
        ctx.strokeStyle = gr.col;
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.arc(0, 0, gr.r - 5, 0, Math.PI * 2);
        ctx.stroke();
        for (var k = 0; k < 8; k++) {
          var ang = (k * Math.PI) / 4;
          ctx.beginPath();
          ctx.moveTo(Math.cos(ang) * (gr.r - 5), Math.sin(ang) * (gr.r - 5));
          ctx.lineTo(Math.cos(ang) * (gr.r + 3), Math.sin(ang) * (gr.r + 3));
          ctx.stroke();
        }
        ctx.restore();
      }
      fillStrokeBox(ctx, 294, 198, 216, 22, 6, "rgba(255,255,255,0.1)", null);
      ctx.fillStyle = "#e2e8f0";
      ctx.font = "700 12px " + MONO;
      ctx.fillText("stoi['T']=24, stoi['r']=44...", 402, 209);

      // Output conveyor belt (return)
      drawArrow(ctx, 536, 152, 588, 152, C.success, 2.5, 8);
      fillStrokeBox(ctx, 588, 92, 246, 122, 14, "#ecfdf5", C.success, 2.2);
      ctx.fillStyle = "#065f46";
      ctx.font = "800 12.5px " + MONO;
      ctx.fillText("return [24, 44, 75, 39]", 711, 114);

      // Tokens popping out one by one
      var outProgress = cyc * 4.5;
      for (var p = 0; p < pairs.length; p++) {
        var pop = api.easeOutBack(api.clamp(outProgress - p * 0.8, 0, 1));
        var bx = 604 + p * 56;
        ctx.save();
        ctx.globalAlpha = pop;
        fillStrokeBox(ctx, bx, 138 + (1 - pop) * 16, 48, 52, 9, "#ffffff", C.success, 1.8);
        ctx.fillStyle = "#047857";
        ctx.font = "800 18px " + MONO;
        ctx.fillText(String(pairs[p].id), bx + 24, 158 + (1 - pop) * 16);
        ctx.fillStyle = C.muted;
        ctx.font = "700 11px " + MONO;
        ctx.fillText("'" + pairs[p].ch + "'", bx + 24, 178 + (1 - pop) * 16);
        ctx.restore();
      }

      // Travelling input char into funnel
      var curP = Math.min(3, Math.floor(cyc * 4));
      var localU = (cyc * 4) % 1;
      var flyX = api.lerp(150, 310, api.easeInOutQuad(localU));
      var flyY = api.lerp(136, 150, localU);
      fillStrokeBox(ctx, flyX - 16, flyY - 14, 32, 28, 7, C.primary, "#ffffff", 1.8);
      ctx.fillStyle = "#ffffff";
      ctx.font = "800 14px " + MONO;
      ctx.fillText(pairs[curP].ch, flyX, flyY);

      ctx.fillStyle = C.slate;
      ctx.font = "700 13px " + FONT;
      ctx.fillText("Đóng gói quy trình lặp lại vào 1 hàm: đưa chữ vào phễu → nhận list số trả về!", 430, 268);

      api.setStepLabel("Đang mã hóa '" + pairs[curP].ch + "' → " + pairs[curP].id);
      api.setCaption("Hàm <code>def encode(text):</code> biến đổi chuỗi ký tự thô thành danh sách số sạch qua từ khóa <code>return</code>.");
    }

    return {
      init: function () {
        cvsObj = api.hiDpiCanvas(W, H);
        ctx = cvsObj.ctx;
        render(0);
      },
      tick: function (dt) { t += dt; render(t); },
      onBeat: function (b) { t = (b % 4) * 1.4 + 0.5; render(t); },
      replay: function () { t = 0; render(0); },
      setPaused: function () {},
      renderStatic: function () { render(4.9); }
    };
  });

  // =========================================================================
  // 10. L02_02: Machine Vision vs Human Reading (Matrix & Binary Weights)
  // =========================================================================
  S.register("L02_02", function (_stage, api) {
    var C = api.C;
    var cvsObj, ctx;
    var t = 0;
    var textChars = ["T", "r", "ă", "m", " ", "n", "ă", "m"];
    var ids = [24, 44, 75, 39, 1, 40, 75, 39];

    function render(elapsed) {
      drawCanvasBg(ctx, true);
      var scanP = (elapsed % 5.0) / 5.0;
      var scanX = api.lerp(60, 250, api.easeInOutQuad(scanP < 0.5 ? scanP * 2 : (1 - scanP) * 2));

      // Left: Human View
      fillStrokeBox(ctx, 24, 24, 248, 256, 14, "#fffbeb", C.accent, 2);
      ctx.fillStyle = "#92400e";
      ctx.font = "800 13px " + FONT;
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText("CON NGƯỜI ĐỌC", 148, 48);

      fillStrokeBox(ctx, 44, 76, 208, 74, 12, "#ffffff", "#fcd34d", 1.6);
      ctx.fillStyle = C.dark;
      ctx.font = "800 26px " + FONT;
      ctx.fillText("Trăm năm", 148, 113);

      // Scanner laser line across text
      ctx.save();
      ctx.strokeStyle = C.danger;
      ctx.lineWidth = 2.5;
      ctx.shadowColor = C.danger;
      ctx.shadowBlur = 8;
      ctx.beginPath();
      ctx.moveTo(scanX, 72);
      ctx.lineTo(scanX, 154);
      ctx.stroke();
      ctx.restore();

      ctx.fillStyle = "#78350f";
      ctx.font = "600 12.5px " + FONT;
      ctx.fillText("Hiểu ý nghĩa thơ ca,", 148, 190);
      ctx.fillText("cảm xúc & ngữ điệu", 148, 210);
      ctx.fillStyle = "#b45309";
      ctx.font = "700 12px " + MONO;
      ctx.fillText("str: 8 ký tự Unicode", 148, 245);

      // Center Scanner Arrow
      drawArrow(ctx, 280, 152, 342, 152, C.primary, 3, 9);
      fillStrokeBox(ctx, 286, 110, 52, 26, 8, "#eef2ff", C.primary, 1.4);
      ctx.fillStyle = "#312e81";
      ctx.font = "800 11px " + MONO;
      ctx.fillText("SCAN", 312, 123);

      // Right: Machine CPU Core (Matrix of numbers & weights)
      fillStrokeBox(ctx, 350, 24, 486, 256, 14, "#0f172a", C.secondary, 2.2);
      ctx.fillStyle = "#38bdf8";
      ctx.font = "800 13px " + FONT;
      ctx.fillText("MÁY TÍNH CHỈ NHÌN THẤY CON SỐ & MA TRẬN", 593, 48);

      // Token ID array
      for (var i = 0; i < ids.length; i++) {
        var bx = 372 + i * 56;
        var lit = Math.abs(scanX - (65 + i * 24)) < 25;
        fillStrokeBox(ctx, bx, 72, 48, 44, 8,
          lit ? "#1e40af" : "#1e293b",
          lit ? "#38bdf8" : "#334155", 1.6);
        ctx.fillStyle = "#fde047";
        ctx.font = "800 15px " + MONO;
        ctx.fillText(String(ids[i]), bx + 24, 88);
        ctx.fillStyle = "#94a3b8";
        ctx.font = "600 10.5px " + MONO;
        ctx.fillText("'" + (textChars[i] === " " ? "␣" : textChars[i]) + "'", bx + 24, 105);
      }

      // Binary & Float Weight Matrix inside CPU
      fillStrokeBox(ctx, 372, 132, 442, 128, 10, "#020617", "#334155", 1.4);
      ctx.fillStyle = "#64748b";
      ctx.font = "700 11px " + MONO;
      ctx.textAlign = "left";
      ctx.fillText("CPU Tensor Matrix (Float32 / Binary):", 386, 150);

      var rows = [
        [0.14, -0.82, 0.45, 0.91, -0.23, 0.67],
        [-0.51, 0.39, 0.88, -0.12, 0.74, 0.05],
        [0.62, 0.19, -0.77, 0.34, 0.56, -0.41]
      ];
      for (var r = 0; r < rows.length; r++) {
        for (var c = 0; c < rows[r].length; c++) {
          var vx = 388 + c * 69;
          var vy = 166 + r * 28;
          var activeCell = ((r * 6 + c + Math.floor(elapsed * 5)) % 7) === 0;
          ctx.fillStyle = activeCell ? "#34d399" : (rows[r][c] >= 0 ? "#93c5fd" : "#fca5a5");
          ctx.font = "700 12.5px " + MONO;
          ctx.fillText((rows[r][c] >= 0 ? " " : "") + rows[r][c].toFixed(2), vx, vy + 10);
        }
      }

      api.setStepLabel("Máy tính không đọc mặt chữ — chỉ nhân ma trận số!");
      api.setCaption("Để AI hiểu <code>\"Trăm năm\"</code>, mọi ký tự phải đổi thành ID số rồi đưa vào ma trận trọng số.");
    }

    return {
      init: function () {
        cvsObj = api.hiDpiCanvas(W, H);
        ctx = cvsObj.ctx;
        render(0);
      },
      tick: function (dt) { t += dt; render(t); },
      onBeat: function (b) { t = b * 1.2; render(t); },
      replay: function () { t = 0; render(0); },
      setPaused: function () {},
      renderStatic: function () { render(1.4); }
    };
  });

  // =========================================================================
  // 11. L02_04: Unicode NFC Vietnamese Normalization
  // =========================================================================
  S.register("L02_04", function (_stage, api) {
    var C = api.C;
    var cvsObj, ctx;
    var t = 0;
    var mode = "auto"; // "auto" | "nfc" | "nfd"
    var btnPress, btnSplit;

    function render(elapsed) {
      drawCanvasBg(ctx, true);
      var p;
      if (mode === "nfc") p = 1;
      else if (mode === "nfd") p = 0;
      else {
        var cyc = (elapsed % 5.2) / 5.2;
        if (cyc < 0.35) p = 0;
        else if (cyc < 0.65) p = api.easeInOutQuad((cyc - 0.35) / 0.3);
        else p = 1;
      }

      // Header comparison banner
      fillStrokeBox(ctx, 28, 16, 804, 42, 10, "#f8fafc", "#cbd5e1", 1.5);
      ctx.fillStyle = C.dark;
      ctx.font = "800 14px " + FONT;
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText('Chuẩn hóa Unicode tiếng Việt: unicodedata.normalize("NFC", text)', 430, 37);

      // Left NFD box
      fillStrokeBox(ctx, 36, 76, 240, 174, 14, "#fef2f2", C.danger, 2);
      ctx.fillStyle = "#b91c1c";
      ctx.font = "800 13px " + FONT;
      ctx.fillText("TRẠNG THÁI NFD (TÁCH RỜI)", 156, 98);
      ctx.fillStyle = C.dark;
      ctx.font = "800 22px " + MONO;
      ctx.fillText("'a' + '˘'", 156, 136);
      fillStrokeBox(ctx, 76, 162, 160, 30, 8, "#ffffff", "#fca5a5", 1.4);
      ctx.fillStyle = "#b91c1c";
      ctx.font = "800 13.5px " + MONO;
      ctx.fillText("len = 2  (Lỗi ghép!)", 156, 177);
      ctx.fillStyle = C.slate;
      ctx.font = "600 12px " + FONT;
      ctx.fillText("U+0061 + U+0306", 156, 218);

      // Center Steam Press / Fusion Zone
      var pressY = api.lerp(76, 106, p);
      fillStrokeBox(ctx, 336, 74, 188, 176, 16, "#eef2ff", C.primary, 2);
      // Piston press top
      fillStrokeBox(ctx, 360, pressY, 140, 26, 8, "#312e81", null);
      ctx.fillStyle = "#fde047";
      ctx.font = "800 11.5px " + FONT;
      ctx.fillText("MÁY ÉP NFC", 430, pressY + 13);

      // Base anvil
      fillStrokeBox(ctx, 360, 212, 140, 22, 6, "#334155", null);

      // Flying atoms fusing together
      var aX = api.lerp(386, 430, p);
      var bX = api.lerp(474, 430, p);
      var bY = api.lerp(172, 152, p);

      if (p < 0.92) {
        fillStrokeBox(ctx, aX - 24, 148, 48, 48, 10, "#ffffff", C.danger, 2);
        ctx.fillStyle = C.dark;
        ctx.font = "800 28px " + MONO;
        ctx.fillText("a", aX, 172);

        fillStrokeBox(ctx, bX - 24, bY - 24, 48, 48, 10, "#fffbeb", C.accent, 2);
        ctx.fillStyle = "#b45309";
        ctx.font = "800 28px " + MONO;
        ctx.fillText("˘", bX, bY);
      } else {
        fillStrokeBox(ctx, 396, 142, 68, 56, 12, "#ecfdf5", C.success, 2.8);
        ctx.fillStyle = "#065f46";
        ctx.font = "800 32px " + MONO;
        ctx.fillText("ă", 430, 170);
      }

      // Arrows
      drawArrow(ctx, 282, 162, 330, 162, C.danger, 2.4, 7);
      drawArrow(ctx, 530, 162, 578, 162, C.success, 2.4, 7);

      // Right NFC box
      fillStrokeBox(ctx, 584, 76, 240, 174, 14, "#ecfdf5", C.success, 2.2);
      ctx.fillStyle = "#065f46";
      ctx.font = "800 13px " + FONT;
      ctx.fillText("SAU KHI ÉP NFC (GỘP NHẤT)", 704, 98);
      ctx.fillStyle = "#047857";
      ctx.font = "800 34px " + MONO;
      ctx.fillText("'ă'", 704, 138);
      fillStrokeBox(ctx, 624, 166, 160, 30, 8, "#ffffff", "#6ee7b7", 1.5);
      ctx.fillStyle = "#065f46";
      ctx.font = "800 13.5px " + MONO;
      ctx.fillText("len = 1  (U+0103)", 704, 181);
      ctx.fillStyle = "#047857";
      ctx.font = "800 13px " + MONO;
      ctx.fillText("vocab_size = 126", 704, 218);

      // Bottom note
      ctx.fillStyle = C.slate;
      ctx.font = "700 13px " + FONT;
      ctx.fillText("Gộp dấu rời NFD → NFC giúp bộ từ vựng gọn sạch, không trùng lặp 'ă' 2 kiểu!", 430, 278);

      if (p < 0.2) {
        api.setStepLabel("NFD: 'a' + dấu '˘' rời nhau (len = 2)");
        api.setCaption("Văn bản copy từ PDF/Web hay bị tách dấu NFD khiến <code>len(\"ă\") == 2</code>.");
      } else if (p < 0.9) {
        api.setStepLabel("Đang ép chuẩn hóa Unicode NFC...");
        api.setCaption("Hàm <code>unicodedata.normalize(\"NFC\")</code> ép 2 mảnh ghép thành 1 nguyên tử duy nhất.");
      } else {
        api.setStepLabel("NFC: 1 ký tự 'ă' duy nhất (vocab_size = 126)");
        api.setCaption("Sau NFC, toàn bộ <i>Truyện Kiều</i> chỉ cần đúng <code>vocab_size = 126</code> ký tự!");
      }
    }

    return {
      init: function () {
        cvsObj = api.hiDpiCanvas(W, H);
        ctx = cvsObj.ctx;
        btnPress = makeBtn(api, "Ép NFC", false);
        btnSplit = makeBtn(api, "Tách NFD", false);
        btnPress.addEventListener("click", function (e) {
          e.stopPropagation();
          mode = mode === "nfc" ? "auto" : "nfc";
          btnPress.classList.toggle("active", mode === "nfc");
          btnSplit.classList.remove("active");
          render(t);
        });
        btnSplit.addEventListener("click", function (e) {
          e.stopPropagation();
          mode = mode === "nfd" ? "auto" : "nfd";
          btnSplit.classList.toggle("active", mode === "nfd");
          btnPress.classList.remove("active");
          render(t);
        });
        api.addControl(btnPress);
        api.addControl(btnSplit);
        render(0);
      },
      tick: function (dt) { t += dt; render(t); },
      onBeat: function (b) { mode = "auto"; t = (b % 2) * 2.6 + 1.8; render(t); },
      replay: function () {
        t = 0; mode = "auto";
        btnPress.classList.remove("active");
        btnSplit.classList.remove("active");
        render(0);
      },
      setPaused: function () {},
      renderStatic: function () { mode = "nfc"; render(4.0); }
    };
  });

  // =========================================================================
  // 12. L02_08: Dual Parallel Lookup Books stoi & itos Roundtrip
  // =========================================================================
  S.register("L02_08", function (_stage, api) {
    var C = api.C;
    var cvsObj, ctx;
    var t = 0;
    var chars = ["T", "r", "ă", "m", " ", "n", "ă", "m"];
    var ids   = [24,  44,  75,  39,  1,   40,  75,  39];

    function render(elapsed) {
      drawCanvasBg(ctx, false);
      var cyc = (elapsed % 6.4) / 6.4;
      var activeSlot = Math.min(7, Math.floor((cyc * 2) % 8));
      var phaseDecode = cyc >= 0.5;

      // Top Track: Encode stoi (char -> ID)
      fillStrokeBox(ctx, 24, 16, 812, 118, 14, "#eef2ff", C.primary, 1.8);
      ctx.fillStyle = "#312e81";
      ctx.font = "800 13px " + FONT;
      ctx.textAlign = "left";
      ctx.textBaseline = "middle";
      ctx.fillText("1. SỔ MÃ HÓA  stoi[ch]  (Chữ → Số ID)", 42, 36);

      // Bottom Track: Decode itos (ID -> char)
      fillStrokeBox(ctx, 24, 174, 812, 118, 14, "#ecfdf5", C.success, 1.8);
      ctx.fillStyle = "#065f46";
      ctx.font = "800 13px " + FONT;
      ctx.fillText("2. SỔ GIẢI MÃ  itos[id]  (Số ID → Chữ)", 42, 194);

      var startX = 48, colW = 88, gap = 8;
      for (var i = 0; i < chars.length; i++) {
        var cx = startX + i * (colW + gap);
        var encodeDone = phaseDecode || i <= activeSlot;
        var decodeDone = phaseDecode && i <= activeSlot;
        var isCurEncode = !phaseDecode && i === activeSlot;
        var isCurDecode = phaseDecode && i === activeSlot;

        // Top row boxes (stoi)
        fillStrokeBox(ctx, cx, 52, colW, 30, 7,
          isCurEncode ? C.primary : "#ffffff",
          isCurEncode ? C.primary : "#a5b4fc", 1.5);
        ctx.fillStyle = isCurEncode ? "#ffffff" : C.dark;
        ctx.font = "800 15px " + MONO;
        ctx.textAlign = "center";
        ctx.fillText(chars[i] === " " ? "'␣'" : "'" + chars[i] + "'", cx + colW / 2, 67);

        fillStrokeBox(ctx, cx, 92, colW, 30, 7,
          encodeDone ? (isCurEncode ? "#fde047" : "#dbeafe") : "#f1f5f9",
          encodeDone ? C.primary : "#cbd5e1", 1.5);
        ctx.fillStyle = encodeDone ? "#1e1b4b" : "#94a3b8";
        ctx.font = "800 15px " + MONO;
        ctx.fillText(encodeDone ? String(ids[i]) : "?", cx + colW / 2, 107);

        // Bottom row boxes (itos)
        fillStrokeBox(ctx, cx, 210, colW, 30, 7,
          isCurDecode ? C.success : "#ffffff",
          isCurDecode ? C.success : "#6ee7b7", 1.5);
        ctx.fillStyle = isCurDecode ? "#ffffff" : C.dark;
        ctx.font = "800 15px " + MONO;
        ctx.fillText(String(ids[i]), cx + colW / 2, 225);

        fillStrokeBox(ctx, cx, 250, colW, 30, 7,
          decodeDone ? (isCurDecode ? "#bbf7d0" : "#d1fae5") : "#f1f5f9",
          decodeDone ? C.success : "#cbd5e1", 1.5);
        ctx.fillStyle = decodeDone ? "#065f46" : "#94a3b8";
        ctx.font = "800 15px " + MONO;
        ctx.fillText(decodeDone ? (chars[i] === " " ? "'␣'" : "'" + chars[i] + "'") : "?", cx + colW / 2, 265);
      }

      // Middle Roundtrip Link Banner
      fillStrokeBox(ctx, 180, 140, 500, 28, 999, "#0f172a", null);
      ctx.fillStyle = "#fde047";
      ctx.font = "800 12.5px " + MONO;
      ctx.textAlign = "center";
      ctx.fillText(
        phaseDecode
          ? 'decode([24, 44, 75, 39, 1, 40, 75, 39]) → "Trăm năm"'
          : 'encode("Trăm năm") → [24, 44, 75, 39, 1, 40, 75, 39]',
        430, 154
      );

      if (!phaseDecode) {
        api.setStepLabel("Chiều đi: encode() tra stoi['" + (chars[activeSlot] === " " ? " " : chars[activeSlot]) + "'] = " + ids[activeSlot]);
        api.setCaption("<b>Encode:</b> Đổi từng ký tự trong <code>\"Trăm năm\"</code> thành dãy ID số nguyên.");
      } else {
        api.setStepLabel("Chiều về: decode() tra itos[" + ids[activeSlot] + "] = '" + (chars[activeSlot] === " " ? " " : chars[activeSlot]) + "'");
        api.setCaption("<b>Decode:</b> Hoàn nguyên 100% dãy số về đúng chuỗi <code>\"Trăm năm\"</code> ban đầu!");
      }
    }

    return {
      init: function () {
        cvsObj = api.hiDpiCanvas(W, H);
        ctx = cvsObj.ctx;
        render(0);
      },
      tick: function (dt) { t += dt; render(t); },
      onBeat: function (b) { t = (b % 2) * 3.2 + 2.4; render(t); },
      replay: function () { t = 0; render(0); },
      setPaused: function () {},
      renderStatic: function () { render(6.1); }
    };
  });

  // =========================================================================
  // 13. L02_11: BPE Subword Merging Animation (Interactive Next Step / Auto)
  // =========================================================================
  S.register("L02_11", function (_stage, api) {
    var C = api.C;
    var cvsObj, ctx;
    var t = 0;
    var step = 0;
    var autoPlay = true;
    var stepTimer = 0;
    var btnNext, btnAuto;

    var stages = [
      {
        tokens: ["n", "g", "ư", "ờ", "i"],
        pair: [0, 1],
        pairLabel: "'n' + 'g' (tần suất 14.2k)",
        note: "Khởi đầu tách thành 5 ký tự đơn lẻ"
      },
      {
        tokens: ["ng", "ư", "ờ", "i"],
        pair: [1, 2],
        pairLabel: "'ư' + 'ờ' (tần suất 9.8k)",
        note: "Gộp cặp hay đi cùng nhất: 'n' + 'g' → 'ng'"
      },
      {
        tokens: ["ng", "ườ", "i"],
        pair: [0, 1],
        pairLabel: "'ng' + 'ườ' (tần suất 7.1k)",
        note: "Gộp tiếp cặp phổ biến: 'ư' + 'ờ' → 'ườ'"
      },
      {
        tokens: ["ngườ", "i"],
        pair: [0, 1],
        pairLabel: "'ngườ' + 'i' (tần suất 6.9k)",
        note: "Chỉ còn 2 mảnh con: 'ngườ' và 'i'"
      },
      {
        tokens: ["người"],
        pair: null,
        pairLabel: "Hoàn thành 1 Subword token!",
        note: "Từ 5 ký tự → nén gọn thành 1 token 'người'!"
      }
    ];

    function syncBtns() {
      if (btnAuto) btnAuto.classList.toggle("active", autoPlay);
    }

    function render() {
      drawCanvasBg(ctx, true);
      var st = stages[step];

      // Step counter badge & formula
      fillStrokeBox(ctx, 28, 16, 804, 44, 12, "#0f172a", null);
      ctx.fillStyle = "#fde047";
      ctx.font = "800 14px " + MONO;
      ctx.textAlign = "left";
      ctx.textBaseline = "middle";
      ctx.fillText("BƯỚC BPE " + step + " / 4", 48, 38);
      ctx.fillStyle = "#e2e8f0";
      ctx.font = "700 14px " + FONT;
      ctx.fillText("Số lượng token: " + st.tokens.length + " mảnh   |   " + st.pairLabel, 210, 38);

      // Render active tokens centered
      var tokW = 94, gap = 18;
      var totalW = st.tokens.length * tokW + (st.tokens.length - 1) * gap;
      var startX = (W - totalW) / 2;

      for (var i = 0; i < st.tokens.length; i++) {
        var tx = startX + i * (tokW + gap);
        var isPair = st.pair && (i === st.pair[0] || i === st.pair[1]);
        var isFinal = step === 4;
        fillStrokeBox(ctx, tx, 106, tokW, 66, 14,
          isFinal ? "#ecfdf5" : (isPair ? "#fffbeb" : "#eef2ff"),
          isFinal ? C.success : (isPair ? C.accent : C.primary),
          isPair || isFinal ? 2.8 : 1.8);
        ctx.fillStyle = isFinal ? "#065f46" : (isPair ? "#92400e" : "#312e81");
        ctx.font = "800 24px " + MONO;
        ctx.textAlign = "center";
        ctx.fillText('"' + st.tokens[i] + '"', tx + tokW / 2, 139);
      }

      // Merge bracket under the winning pair
      if (st.pair) {
        var x1 = startX + st.pair[0] * (tokW + gap) + tokW / 2;
        var x2 = startX + st.pair[1] * (tokW + gap) + tokW / 2;
        ctx.save();
        ctx.strokeStyle = C.accent;
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.moveTo(x1, 178);
        ctx.lineTo(x1, 198);
        ctx.lineTo(x2, 198);
        ctx.lineTo(x2, 178);
        ctx.stroke();
        ctx.restore();

        var midX = (x1 + x2) / 2;
        drawArrow(ctx, midX, 198, midX, 224, C.accent, 2.5, 7);
        fillStrokeBox(ctx, midX - 110, 228, 220, 32, 999, "#fffbeb", C.accent, 1.8);
        ctx.fillStyle = "#92400e";
        ctx.font = "800 13px " + FONT;
        ctx.fillText("Gộp cặp hay đi cạnh nhau nhất!", midX, 244);
      } else {
        fillStrokeBox(ctx, 250, 198, 360, 44, 12, "#ecfdf5", C.success, 2);
        ctx.fillStyle = "#065f46";
        ctx.font = "800 14px " + FONT;
        ctx.fillText("Từ 'người' nay chỉ tốn đúng 1 token!", 430, 220);
      }

      ctx.fillStyle = C.slate;
      ctx.font = "700 13px " + FONT;
      ctx.fillText(st.note, 430, 286);

      api.setStepLabel("BPE Bước " + step + "/4 (" + st.tokens.length + " token)");
      api.setCaption("<b>BPE (Byte-Pair Encoding):</b> Tự động gộp cặp mảnh ghép xuất hiện nhiều nhất thành từ nguyên vẹn.");
    }

    return {
      init: function () {
        cvsObj = api.hiDpiCanvas(W, H);
        ctx = cvsObj.ctx;
        btnNext = makeBtn(api, "Bước tiếp ▸", false);
        btnAuto = makeBtn(api, "Tự động", true);
        btnNext.addEventListener("click", function (e) {
          e.stopPropagation();
          autoPlay = false;
          step = (step + 1) % stages.length;
          syncBtns();
          render();
        });
        btnAuto.addEventListener("click", function (e) {
          e.stopPropagation();
          autoPlay = !autoPlay;
          syncBtns();
        });
        api.addControl(btnNext);
        api.addControl(btnAuto);
        render();
      },
      tick: function (dt) {
        t += dt;
        if (autoPlay) {
          stepTimer += dt;
          if (stepTimer >= 1.7) {
            stepTimer = 0;
            step = (step + 1) % stages.length;
            render();
          }
        }
      },
      onBeat: function (b) {
        step = b % stages.length;
        render();
      },
      replay: function () {
        t = 0; step = 0; stepTimer = 0; autoPlay = true;
        syncBtns();
        render();
      },
      setPaused: function () {},
      renderStatic: function () {
        step = 2;
        render();
      }
    };
  });

  // =========================================================================
  // 14. L02_15: Sliding block_size=8 Window producing 8 (x, y) Pairs
  // =========================================================================
  S.register("L02_15", function (_stage, api) {
    var C = api.C;
    var cvsObj, ctx;
    var t = 0;
    var tokens = [
      { ch: "T", id: 24 }, { ch: "r", id: 44 }, { ch: "ă", id: 75 },
      { ch: "m", id: 39 }, { ch: " ", id: 1 },  { ch: "n", id: 40 },
      { ch: "ă", id: 75 }, { ch: "m", id: 39 }, { ch: " ", id: 1 }
    ];

    function render(elapsed) {
      drawCanvasBg(ctx, false);
      var k = Math.floor((elapsed / 1.15) % 8) + 1; // 1..8

      // Sequence strip at top
      fillStrokeBox(ctx, 24, 16, 812, 82, 12, "#f8fafc", "#cbd5e1", 1.5);
      ctx.fillStyle = C.muted;
      ctx.font = "800 11.5px " + FONT;
      ctx.textAlign = "left";
      ctx.textBaseline = "middle";
      ctx.fillText("CỬA SỔ block_size = 8 (9 token liên tiếp tạo ra 8 bài tập x → y):", 40, 32);

      var cellW = 78, gap = 8, sx = 46;
      for (var i = 0; i < tokens.length; i++) {
        var cx = sx + i * (cellW + gap);
        var isX = i < k;
        var isY = i === k;
        fillStrokeBox(ctx, cx, 46, cellW, 42, 8,
          isX ? "#eef2ff" : (isY ? "#fffbeb" : "#ffffff"),
          isX ? C.primary : (isY ? C.accent : "#cbd5e1"),
          isX || isY ? 2.4 : 1.2);
        ctx.fillStyle = isX ? "#312e81" : (isY ? "#92400e" : "#94a3b8");
        ctx.font = "800 15px " + MONO;
        ctx.textAlign = "center";
        ctx.fillText(String(tokens[i].id) + " '" + (tokens[i].ch === " " ? "␣" : tokens[i].ch) + "'", cx + cellW / 2, 67);
      }

      // Live active pair card
      var xSlice = tokens.slice(0, k).map(function (o) { return o.id; });
      var yTarget = tokens[k];
      fillStrokeBox(ctx, 24, 110, 812, 54, 12, "#0f172a", null);
      ctx.fillStyle = "#93c5fd";
      ctx.font = "800 14.5px " + MONO;
      ctx.textAlign = "left";
      ctx.fillText("Ngữ cảnh x = [" + xSlice.join(", ") + "]", 42, 137);
      ctx.fillStyle = "#fde047";
      ctx.textAlign = "right";
      ctx.fillText("→ Đáp án y = " + yTarget.id + " ('" + (yTarget.ch === " " ? "␣" : yTarget.ch) + "')", 814, 137);

      // 8 quiz pair rows in 2 columns (4x2)
      for (var q = 1; q <= 8; q++) {
        var col = q <= 4 ? 0 : 1;
        var row = (q - 1) % 4;
        var qx = 24 + col * 412;
        var qy = 176 + row * 31;
        var active = q === k;
        var seen = q <= k;
        fillStrokeBox(ctx, qx, qy, 400, 26, 7,
          active ? "#eef2ff" : (seen ? "#f8fafc" : "#ffffff"),
          active ? C.primary : "#e2e8f0",
          active ? 2 : 1);
        var xArr = tokens.slice(0, q).map(function (o) { return o.id; }).join(",");
        ctx.fillStyle = active ? "#312e81" : (seen ? C.slate : "#94a3b8");
        ctx.font = "700 12px " + MONO;
        ctx.textAlign = "left";
        ctx.fillText("#" + q + "  x=[" + xArr + "]", qx + 12, qy + 13);
        ctx.fillStyle = active ? "#b45309" : (seen ? "#047857" : "#94a3b8");
        ctx.textAlign = "right";
        ctx.fillText("→ y=" + tokens[q].id, qx + 388, qy + 13);
      }

      api.setStepLabel("Bài tập " + k + "/8: Từ " + k + " token x đoán token y");
      api.setCaption("Chỉ 1 đoạn văn dài <code>block_size + 1</code> tự động đẻ ra <b>8 bài tập</b> học nhiều độ dài ngữ cảnh cùng lúc!");
    }

    return {
      init: function () {
        cvsObj = api.hiDpiCanvas(W, H);
        ctx = cvsObj.ctx;
        render(0);
      },
      tick: function (dt) { t += dt; render(t); },
      onBeat: function (b) { t = (b % 8) * 1.15 + 0.3; render(t); },
      replay: function () { t = 0; render(0); },
      setPaused: function () {},
      renderStatic: function () { render(5.0); }
    };
  });

  // =========================================================================
  // 15. L03_02: Bigram Goldfish Memory Tunnel
  // =========================================================================
  S.register("L03_02", function (_stage, api) {
    var C = api.C;
    var cvsObj, ctx;
    var t = 0;
    var sentence = ["T", "r", "ă", "m", " ", "n", "ă", "m", " ", "t", "r", "o", "n", "g"];

    function render(elapsed) {
      drawCanvasBg(ctx, false);
      // Spotlight sweeps or locks on a character (default index 9 't', cycles 7..12)
      var spotIdx = 5 + Math.floor((elapsed / 1.8) % 6);

      // Dark mist tunnel background
      fillStrokeBox(ctx, 24, 24, 812, 166, 16, "#0f172a", "#334155", 2);
      ctx.fillStyle = "#94a3b8";
      ctx.font = "800 12.5px " + FONT;
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText("ĐƯỜNG HẦM TRÍ NHỚ BIGRAM (CHỈ NHÌN ĐÚNG 1 KÝ TỰ ĐỨNG LIỀN TRƯỚC)", 430, 46);

      var cellW = 48, gap = 6, startX = 56;
      var spotX = startX + spotIdx * (cellW + gap) + cellW / 2;

      // Spotlight cone
      var grad = ctx.createRadialGradient(spotX, 114, 10, spotX, 114, 72);
      grad.addColorStop(0, "rgba(245, 158, 11, 0.45)");
      grad.addColorStop(1, "rgba(245, 158, 11, 0)");
      ctx.fillStyle = grad;
      ctx.fillRect(28, 60, 804, 124);

      for (var i = 0; i < sentence.length; i++) {
        var cx = startX + i * (cellW + gap);
        var isPrev = i === spotIdx;
        var isNext = i === spotIdx + 1;
        var alpha = isPrev ? 1 : (isNext ? 0.9 : 0.14);
        ctx.save();
        ctx.globalAlpha = alpha;
        fillStrokeBox(ctx, cx, 84, cellW, 56, 10,
          isPrev ? "#fef3c7" : (isNext ? "#ecfdf5" : "#1e293b"),
          isPrev ? C.accent : (isNext ? C.success : "#475569"),
          isPrev || isNext ? 2.6 : 1);
        ctx.fillStyle = isPrev ? "#78350f" : (isNext ? "#065f46" : "#94a3b8");
        ctx.font = "800 22px " + MONO;
        ctx.fillText(sentence[i] === " " ? "␣" : sentence[i], cx + cellW / 2, 112);
        ctx.restore();

        if (isPrev) {
          ctx.fillStyle = "#fde047";
          ctx.font = "800 11px " + FONT;
          ctx.fillText("NHỚ ĐÚNG", cx + cellW / 2, 156);
        } else if (isNext) {
          ctx.fillStyle = "#34d399";
          ctx.font = "800 11px " + FONT;
          ctx.fillText("ĐOÁN", cx + cellW / 2, 156);
        }
      }

      // Foggy memory explanation cards at bottom
      fillStrokeBox(ctx, 24, 206, 396, 84, 12, "#fef2f2", C.danger, 1.8);
      ctx.fillStyle = "#b91c1c";
      ctx.font = "800 13.5px " + FONT;
      ctx.fillText("TRÍ NHỚ CÁ VÀNG (QUÊN SẠCH PHÍA TRƯỚC)", 222, 230);
      ctx.fillStyle = C.slate;
      ctx.font = "600 12.5px " + FONT;
      ctx.fillText("Các chữ trước đó bị sương mù che kín hoàn toàn!", 222, 254);
      ctx.fillText("Không biết câu đang nói về người hay vật.", 222, 273);

      fillStrokeBox(ctx, 440, 206, 396, 84, 12, "#fffbeb", C.accent, 1.8);
      ctx.fillStyle = "#92400e";
      ctx.font = "800 13.5px " + FONT;
      ctx.fillText("QUY TẮC BIGRAM: P(next | chỉ 1 chữ trước)", 638, 230);
      ctx.fillStyle = "#78350f";
      ctx.font = "700 13.5px " + MONO;
      var curCh = sentence[spotIdx] === " " ? "␣" : sentence[spotIdx];
      var nxtCh = sentence[spotIdx + 1] === " " ? "␣" : sentence[spotIdx + 1];
      ctx.fillText("Thấy '" + curCh + "'  →  đoán '" + nxtCh + "'", 638, 258);

      api.setStepLabel("Bigram chỉ thấy 1 chữ '" + curCh + "' để đoán '" + nxtCh + "'");
      api.setCaption("Bigram mắc bệnh <b>trí nhớ cá vàng</b>: chữ trước nữa dù quan trọng đến mấy cũng chìm vào màn sương.");
    }

    return {
      init: function () {
        cvsObj = api.hiDpiCanvas(W, H);
        ctx = cvsObj.ctx;
        render(0);
      },
      tick: function (dt) { t += dt; render(t); },
      onBeat: function (b) { t = b * 1.8 + 0.5; render(t); },
      replay: function () { t = 0; render(0); },
      setPaused: function () {},
      renderStatic: function () { render(7.5); }
    };
  });

  // =========================================================================
  // 16. L03_09: Probabilistic Roulette Wheel (torch.multinomial)
  // =========================================================================
  S.register("L03_09", function (_stage, api) {
    var C = api.C;
    var cvsObj, ctx;
    var slices = [
      { label: "'t ' (30%)",   tok: "t ", pct: 0.30,  color: C.primary },
      { label: "'th' (27%)",   tok: "th", pct: 0.27,  color: C.secondary },
      { label: "'tr' (16.5%)", tok: "tr", pct: 0.165, color: C.accent },
      { label: "Khác (26.5%)", tok: "tư", pct: 0.265, color: C.success }
    ];
    var angle = 0;
    var vel = 0;
    var spinning = false;
    var autoSpinTimer = 0;
    var history = ["th", "t ", "tr"];
    var spinBtn;

    function getWinner(rotAngle) {
      // Pointer is at -PI/2 (top)
      var norm = ((-Math.PI / 2 - rotAngle) % (Math.PI * 2) + Math.PI * 2) % (Math.PI * 2);
      var acc = 0;
      for (var i = 0; i < slices.length; i++) {
        acc += slices[i].pct * Math.PI * 2;
        if (norm <= acc) return slices[i];
      }
      return slices[0];
    }

    function triggerSpin() {
      vel = 11 + Math.random() * 8;
      spinning = true;
      autoSpinTimer = 0;
    }

    function render() {
      drawCanvasBg(ctx, false);

      var cx = 230, cy = 158, r = 112;
      // Wheel shadow
      ctx.save();
      ctx.beginPath();
      ctx.arc(cx, cy + 4, r + 4, 0, Math.PI * 2);
      ctx.fillStyle = "rgba(15, 23, 42, 0.12)";
      ctx.fill();
      ctx.restore();

      // Wheel segments
      var curA = angle;
      for (var i = 0; i < slices.length; i++) {
        var span = slices[i].pct * Math.PI * 2;
        ctx.beginPath();
        ctx.moveTo(cx, cy);
        ctx.arc(cx, cy, r, curA, curA + span);
        ctx.closePath();
        ctx.fillStyle = slices[i].color;
        ctx.fill();
        ctx.strokeStyle = "#ffffff";
        ctx.lineWidth = 2.5;
        ctx.stroke();

        // Label inside slice
        var midA = curA + span / 2;
        var lx = cx + Math.cos(midA) * (r * 0.62);
        var ly = cy + Math.sin(midA) * (r * 0.62);
        ctx.fillStyle = "#ffffff";
        ctx.font = "800 13px " + MONO;
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText(slices[i].tok === "t " ? "'t '" : "'" + slices[i].tok + "'", lx, ly);
        curA += span;
      }

      // Center hub
      ctx.beginPath();
      ctx.arc(cx, cy, 20, 0, Math.PI * 2);
      ctx.fillStyle = "#0f172a";
      ctx.fill();
      ctx.strokeStyle = "#ffffff";
      ctx.lineWidth = 3;
      ctx.stroke();

      // Pointer needle at top
      ctx.beginPath();
      ctx.moveTo(cx, cy - r + 10);
      ctx.lineTo(cx - 12, cy - r - 14);
      ctx.lineTo(cx + 12, cy - r - 14);
      ctx.closePath();
      ctx.fillStyle = C.danger;
      ctx.fill();
      ctx.strokeStyle = "#ffffff";
      ctx.lineWidth = 2;
      ctx.stroke();

      var win = getWinner(angle);

      // Right Panel: Probabilities + Winner + History Log
      fillStrokeBox(ctx, 410, 22, 424, 134, 14, "#f8fafc", "#cbd5e1", 1.6);
      ctx.fillStyle = C.dark;
      ctx.font = "800 13.5px " + FONT;
      ctx.textAlign = "left";
      ctx.textBaseline = "middle";
      ctx.fillText("TỈ LỆ Ô QUAY: torch.multinomial(probs)", 430, 44);

      for (var k = 0; k < slices.length; k++) {
        var rowY = 68 + k * 21;
        fillStrokeBox(ctx, 430, rowY - 6, 12, 12, 3, slices[k].color, null);
        ctx.fillStyle = win === slices[k] ? C.dark : C.slate;
        ctx.font = (win === slices[k] ? "800 " : "600 ") + "12.5px " + MONO;
        ctx.fillText(slices[k].label, 452, rowY);
        if (win === slices[k]) {
          ctx.fillStyle = C.danger;
          ctx.fillText("◀ KIM CHỈ", 615, rowY);
        }
      }

      // History log panel
      fillStrokeBox(ctx, 410, 170, 424, 118, 14, "#0f172a", C.primary, 2);
      ctx.fillStyle = "#38bdf8";
      ctx.font = "800 12.5px " + FONT;
      ctx.fillText("NHẬT KÝ KÝ TỰ ĐÃ SINH (" + history.length + " lần quay):", 430, 194);

      var shown = history.slice(-6);
      for (var h = 0; h < shown.length; h++) {
        var hx = 430 + h * 64;
        var isLatest = h === shown.length - 1;
        fillStrokeBox(ctx, hx, 214, 54, 34, 8,
          isLatest ? "#ecfdf5" : "#1e293b",
          isLatest ? C.success : "#475569", 1.6);
        ctx.fillStyle = isLatest ? "#065f46" : "#e2e8f0";
        ctx.font = "800 14px " + MONO;
        ctx.textAlign = "center";
        ctx.fillText("'" + shown[h] + "'", hx + 27, 231);
      }

      ctx.fillStyle = "#94a3b8";
      ctx.font = "600 11.5px " + FONT;
      ctx.textAlign = "left";
      ctx.fillText("Cung càng rộng xác suất trúng càng cao, nhưng chữ hiếm vẫn có cơ hội!", 430, 268);

      api.setStepLabel(spinning ? "Đang quay bánh xe multinomial..." : "Kim dừng tại " + win.label);
      api.setCaption("<code>torch.multinomial()</code> quay bánh xe theo tỉ lệ xác suất để chọn chữ vừa tự nhiên vừa sáng tạo.");
    }

    return {
      init: function () {
        cvsObj = api.hiDpiCanvas(W, H);
        ctx = cvsObj.ctx;
        spinBtn = makeBtn(api, "Quay chọn chữ!", true);
        spinBtn.addEventListener("click", function (e) {
          e.stopPropagation();
          triggerSpin();
          render();
        });
        api.addControl(spinBtn);
        render();
      },
      tick: function (dt) {
        if (spinning) {
          angle += vel * dt;
          vel *= Math.pow(0.18, dt);
          if (vel < 0.15) {
            vel = 0;
            spinning = false;
            var w = getWinner(angle);
            history.push(w.tok);
            if (history.length > 12) history.shift();
          }
          render();
        } else {
          autoSpinTimer += dt;
          if (autoSpinTimer > 3.2) {
            triggerSpin();
          }
        }
      },
      onBeat: function () { triggerSpin(); render(); },
      replay: function () {
        angle = 0;
        history = ["th", "t ", "tr"];
        triggerSpin();
        render();
      },
      setPaused: function () {},
      renderStatic: function () {
        spinning = false;
        vel = 0;
        angle = 0.5;
        render();
      }
    };
  });

  // =========================================================================
  // 17. L03_15: Curse of Dimensionality Explosion vs Neural Net Constant Budget
  // =========================================================================
  S.register("L03_15", function (_stage, api) {
    var C = api.C;
    var cvsObj, ctx;
    var t = 0;
    var bars = [
      { n: 1, title: "1 chữ", formula: "126^1 = 126", ram: "64 KB", h: 18, col: C.primary },
      { n: 2, title: "2 chữ", formula: "126^2 = 15.8K", ram: "8 MB", h: 48, col: C.secondary },
      { n: 3, title: "3 chữ", formula: "126^3 = 2.0M", ram: "1 GB", h: 112, col: C.accent },
      { n: 8, title: "8 chữ", formula: "126^8 = 6.3e16", ram: "NỔ RAM!", h: 205, col: C.danger }
    ];

    function render(elapsed) {
      drawCanvasBg(ctx, true);
      var cyc = (elapsed % 5.6) / 5.6;
      var grow = api.easeOutCubic(api.clamp(cyc / 0.72, 0, 1));

      // Left: Exponential Lookup Table Monoliths
      fillStrokeBox(ctx, 20, 16, 560, 276, 14, "#f8fafc", "#cbd5e1", 1.6);
      ctx.fillStyle = C.dark;
      ctx.font = "800 13.5px " + FONT;
      ctx.textAlign = "left";
      ctx.textBaseline = "middle";
      ctx.fillText("LỜI NGUYỀN CHIỀU DỮ LIỆU (LƯU BẢNG ĐẾM N-GRAM):", 38, 38);

      var baseY = 256;
      for (var i = 0; i < bars.length; i++) {
        var b = bars[i];
        var bx = 48 + i * 130;
        var stageP = api.clamp(grow * 4 - i * 0.7, 0, 1);
        var curH = Math.max(6, b.h * stageP);

        fillStrokeBox(ctx, bx, baseY - curH, 92, curH, 8, b.col, null);

        // Formula above bar
        ctx.fillStyle = b.n === 8 ? C.danger : C.dark;
        ctx.font = "800 12px " + MONO;
        ctx.textAlign = "center";
        if (stageP > 0.2) {
          ctx.fillText(b.ram, bx + 46, baseY - curH - 12);
        }
        ctx.fillStyle = C.slate;
        ctx.font = "700 11.5px " + MONO;
        ctx.fillText(b.formula, bx + 46, baseY + 14);
      }

      // Explosion warning badge if bar 4 peaked
      if (grow > 0.85) {
        fillStrokeBox(ctx, 416, 58, 138, 28, 999, C.danger, null);
        ctx.fillStyle = "#ffffff";
        ctx.font = "800 11.5px " + FONT;
        ctx.textAlign = "center";
        ctx.fillText("63 triệu tỷ dòng!", 485, 72);
      }

      // Right: Neural Network Constant Budget
      fillStrokeBox(ctx, 598, 16, 242, 276, 14, "#ecfdf5", C.success, 2.2);
      ctx.fillStyle = "#065f46";
      ctx.font = "800 13.5px " + FONT;
      ctx.textAlign = "center";
      ctx.fillText("MẠNG NEURAL (GPTMini)", 719, 40);

      // Compact constant bar
      var nnH = 42;
      fillStrokeBox(ctx, 669, baseY - nnH, 100, nnH, 10, C.success, null);
      ctx.fillStyle = "#ffffff";
      ctx.font = "800 13px " + MONO;
      ctx.fillText("1.85M", 719, baseY - nnH / 2);

      // Neural nodes illustration above compact bar
      var pts = [
        [664, 110], [664, 150],
        [719, 100], [719, 130], [719, 160],
        [774, 130]
      ];
      ctx.strokeStyle = "rgba(16, 185, 129, 0.5)";
      ctx.lineWidth = 1.6;
      for (var p1 = 0; p1 < 2; p1++) {
        for (var p2 = 2; p2 < 5; p2++) {
          ctx.beginPath();
          ctx.moveTo(pts[p1][0], pts[p1][1]);
          ctx.lineTo(pts[p2][0], pts[p2][1]);
          ctx.stroke();
        }
      }
      for (var p3 = 2; p3 < 5; p3++) {
        ctx.beginPath();
        ctx.moveTo(pts[p3][0], pts[p3][1]);
        ctx.lineTo(pts[5][0], pts[5][1]);
        ctx.stroke();
      }
      for (var n = 0; n < pts.length; n++) {
        ctx.beginPath();
        ctx.arc(pts[n][0], pts[n][1], 7, 0, Math.PI * 2);
        ctx.fillStyle = "#ffffff";
        ctx.fill();
        ctx.strokeStyle = C.success;
        ctx.lineWidth = 2.2;
        ctx.stroke();
      }

      ctx.fillStyle = "#047857";
      ctx.font = "800 12.5px " + FONT;
      ctx.fillText("Bộ nhớ KHÔNG ĐỔI (~7 MB)", 719, 192);
      ctx.fillStyle = C.slate;
      ctx.font = "600 11.5px " + FONT;
      ctx.fillText("Học công thức nén thay vì", 719, 272);

      api.setStepLabel("Bảng đếm 8 chữ = 126^8 (Nổ RAM) vs Neural Net (~7 MB)");
      api.setCaption("<b>Lời nguyền chiều dữ liệu:</b> Bảng tra tăng theo hàm mũ <code>126^N</code>; Mạng Neural dùng hàm toán học gọn nhẹ!");
    }

    return {
      init: function () {
        cvsObj = api.hiDpiCanvas(W, H);
        ctx = cvsObj.ctx;
        render(0);
      },
      tick: function (dt) { t += dt; render(t); },
      onBeat: function (b) { t = (b % 2) * 2.5 + 2.0; render(t); },
      replay: function () { t = 0; render(0); },
      setPaused: function () {},
      renderStatic: function () { render(4.5); }
    };
  });

  // =========================================================================
  // 18. L04_02: Paradigm Shift Bridge (Manual Counting Wall vs Neural Net Loss Drop)
  // =========================================================================
  S.register("L04_02", function (_stage, api) {
    var C = api.C;
    var cvsObj, ctx;
    var t = 0;

    function render(elapsed) {
      drawCanvasBg(ctx, false);
      var cyc = (elapsed % 5.5) / 5.5;
      var trainP = api.easeOutCubic(api.clamp(cyc / 0.78, 0, 1));
      var lossVal = api.lerp(4.84, 2.31, trainP);

      // Left Panel: Manual Counting hitting Complexity Wall
      fillStrokeBox(ctx, 24, 20, 360, 268, 14, "#fef2f2", C.danger, 2);
      ctx.fillStyle = "#b91c1c";
      ctx.font = "800 13.5px " + FONT;
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText("CÁCH CŨ: ĐẾM TẦN SUẤT THỦ CÔNG", 204, 46);

      // Stalled gears hitting brick wall
      ctx.save();
      ctx.translate(120, 142);
      ctx.rotate(Math.sin(elapsed * 8) * 0.08);
      ctx.strokeStyle = "#64748b";
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.arc(0, 0, 30, 0, Math.PI * 2);
      ctx.stroke();
      for (var g = 0; g < 8; g++) {
        var a = (g * Math.PI) / 4;
        ctx.beginPath();
        ctx.moveTo(Math.cos(a) * 30, Math.sin(a) * 30);
        ctx.lineTo(Math.cos(a) * 38, Math.sin(a) * 38);
        ctx.stroke();
      }
      ctx.restore();
      ctx.fillStyle = "#64748b";
      ctx.font = "800 11px " + MONO;
      ctx.fillText("KẸT!", 120, 142);

      // Brick Wall
      fillStrokeBox(ctx, 246, 86, 108, 118, 8, "#fee2e2", C.danger, 2.2);
      ctx.fillStyle = "#991b1b";
      ctx.font = "800 13px " + FONT;
      ctx.fillText("BỨC TƯỜNG", 300, 126);
      ctx.fillText("ĐỘ PHỨC TẠP", 300, 146);
      ctx.font = "700 11.5px " + MONO;
      ctx.fillText("126^8 ô nhớ", 300, 174);

      ctx.fillStyle = "#b91c1c";
      ctx.font = "700 12.5px " + FONT;
      ctx.fillText("Không thể học ngữ cảnh dài bằng cách đếm tay", 204, 244);

      // Center Bridge Arrow
      drawArrow(ctx, 392, 152, 462, 152, C.primary, 3.2, 10);
      fillStrokeBox(ctx, 392, 112, 68, 24, 999, C.primary, null);
      ctx.fillStyle = "#ffffff";
      ctx.font = "800 11px " + FONT;
      ctx.fillText("ĐỔI HƯỚNG", 426, 124);

      // Right Panel: Neural Net Auto-tuning Knobs (grad) + Loss Gauge
      fillStrokeBox(ctx, 470, 20, 366, 268, 14, "#ecfdf5", C.success, 2.2);
      ctx.fillStyle = "#065f46";
      ctx.font = "800 13.5px " + FONT;
      ctx.fillText("CÁCH MỚI: MẠNG NEURAL TỰ XOAY NÚM", 653, 46);

      // 3 Rotating Parameter Knobs
      var knobX = [545, 653, 761];
      for (var k = 0; k < 3; k++) {
        var kx = knobX[k], ky = 114;
        ctx.beginPath();
        ctx.arc(kx, ky, 26, 0, Math.PI * 2);
        ctx.fillStyle = "#ffffff";
        ctx.fill();
        ctx.strokeStyle = C.primary;
        ctx.lineWidth = 2.6;
        ctx.stroke();

        var ang = -2.2 + trainP * (2.6 + k * 0.7);
        ctx.beginPath();
        ctx.moveTo(kx, ky);
        ctx.lineTo(kx + Math.cos(ang) * 20, ky + Math.sin(ang) * 20);
        ctx.strokeStyle = C.accent;
        ctx.lineWidth = 3.2;
        ctx.stroke();

        ctx.fillStyle = "#312e81";
        ctx.font = "800 11.5px " + MONO;
        ctx.fillText("w" + (k + 1) + " (grad)", kx, ky + 38);
      }

      // Live Loss Drop Bar
      fillStrokeBox(ctx, 496, 178, 314, 86, 12, "#0f172a", null);
      ctx.fillStyle = "#94a3b8";
      ctx.font = "700 12px " + FONT;
      ctx.textAlign = "left";
      ctx.fillText("SAI SỐ (LOSS) TỰ ĐỘNG GIẢM DẦN:", 514, 198);

      ctx.fillStyle = trainP > 0.75 ? "#34d399" : "#fbbf24";
      ctx.font = "800 22px " + MONO;
      ctx.fillText("Loss: 4.84  →  " + lossVal.toFixed(2), 514, 224);

      fillStrokeBox(ctx, 514, 242, 276, 10, 999, "#1e293b", null);
      fillStrokeBox(ctx, 514, 242, Math.max(12, 276 * (1 - trainP * 0.62)), 10, 999,
        trainP > 0.7 ? C.success : C.accent, null);

      api.setStepLabel("Đổi sang Neural Net: Loss giảm 4.84 → " + lossVal.toFixed(2));
      api.setCaption("Thay vì lập bảng đếm cứng nhắc, Mạng Neural tự vặn hàng triệu núm trọng số theo tín hiệu <code>grad</code> để giảm Loss.");
    }

    return {
      init: function () {
        cvsObj = api.hiDpiCanvas(W, H);
        ctx = cvsObj.ctx;
        render(0);
      },
      tick: function (dt) { t += dt; render(t); },
      onBeat: function (b) { t = (b % 2) * 2.5 + 2.2; render(t); },
      replay: function () { t = 0; render(0); },
      setPaused: function () {},
      renderStatic: function () { render(4.6); }
    };
  });

  // =========================================================================
  // 19. L04_07: Gradient Descent 2D Valley (Canvas)
  // =========================================================================
  S.register("L04_07", function (_stage, api) {
    var C = api.C;
    var cvsObj, ctx;
    var t = 0;
    // L(w) = 0.25 * (w - 3)^2 + 1.0
    function lossFn(w) {
      return 0.25 * (w - 3) * (w - 3) + 1.0;
    }
    function gradFn(w) {
      return 0.5 * (w - 3);
    }

    // Precompute smooth GD trajectory from w0 = -1.8, lr = 0.45
    var lr = 0.45;
    var steps = [];
    (function buildSteps() {
      var w = -1.8;
      for (var i = 0; i <= 14; i++) {
        steps.push({ w: w, l: lossFn(w), g: gradFn(w) });
        w = w - lr * gradFn(w);
      }
    })();

    function mapX(w) { return api.lerp(70, 510, (w + 2.5) / 8.5); }
    function mapY(l) { return api.lerp(264, 42, (l - 0.5) / 6.5); }

    function render(elapsed) {
      drawCanvasBg(ctx, true);

      // Axes
      ctx.strokeStyle = "#94a3b8";
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.moveTo(62, 34);
      ctx.lineTo(62, 268);
      ctx.lineTo(524, 268);
      ctx.stroke();

      ctx.fillStyle = C.muted;
      ctx.font = "700 12px " + MONO;
      ctx.textAlign = "left";
      ctx.textBaseline = "middle";
      ctx.fillText("Loss L(w)", 68, 36);
      ctx.fillText("Trọng số w", 460, 284);

      // Parabolic valley curve
      ctx.save();
      ctx.strokeStyle = C.primary;
      ctx.lineWidth = 3.2;
      ctx.beginPath();
      for (var w = -2.3; w <= 5.8; w += 0.1) {
        var px = mapX(w), py = mapY(lossFn(w));
        if (w === -2.3) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.stroke();
      ctx.restore();

      // Minimum target marker
      var minX = mapX(3), minY = mapY(1.0);
      ctx.save();
      ctx.setLineDash([4, 4]);
      ctx.strokeStyle = C.success;
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.moveTo(minX, minY);
      ctx.lineTo(minX, 268);
      ctx.stroke();
      ctx.restore();
      ctx.fillStyle = C.success;
      ctx.font = "800 11.5px " + MONO;
      ctx.textAlign = "center";
      ctx.fillText("Đáy (w=3.0, L=1.0)", minX, 284);

      // Animated position along GD steps
      var cyc = (elapsed % 6.0) / 6.0;
      var fIdx = api.clamp(cyc * (steps.length - 1), 0, steps.length - 1);
      var i0 = Math.floor(fIdx);
      var i1 = Math.min(steps.length - 1, i0 + 1);
      var frac = fIdx - i0;
      var curW = api.lerp(steps[i0].w, steps[i1].w, frac);
      var curL = lossFn(curW);
      var curG = gradFn(curW);

      // Step trail dots
      for (var k = 0; k <= i0; k++) {
        ctx.beginPath();
        ctx.arc(mapX(steps[k].w), mapY(steps[k].l), 4.2, 0, Math.PI * 2);
        ctx.fillStyle = "rgba(245, 158, 11, 0.55)";
        ctx.fill();
      }

      var bx = mapX(curW), by = mapY(curL);

      // Tangent slope line at ball
      var dw = 1.1;
      var lLeft = curL - curG * dw;
      var lRight = curL + curG * dw;
      ctx.save();
      ctx.strokeStyle = C.danger;
      ctx.lineWidth = 2.4;
      ctx.beginPath();
      ctx.moveTo(mapX(curW - dw), mapY(lLeft));
      ctx.lineTo(mapX(curW + dw), mapY(lRight));
      ctx.stroke();
      ctx.restore();

      // Step direction arrow
      if (Math.abs(curG) > 0.08) {
        drawArrow(ctx, bx, by + 16, bx + 42, by + 16, C.accent, 2.5, 7);
      }

      // Glowing ball
      ctx.save();
      ctx.fillStyle = C.accent;
      ctx.shadowColor = C.accent;
      ctx.shadowBlur = 12;
      ctx.beginPath();
      ctx.arc(bx, by, 9.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = "#ffffff";
      ctx.lineWidth = 2.4;
      ctx.stroke();
      ctx.restore();

      // Right Info Readout Card
      fillStrokeBox(ctx, 548, 22, 288, 266, 14, "#0f172a", C.primary, 2);
      ctx.fillStyle = "#38bdf8";
      ctx.font = "800 13px " + FONT;
      ctx.textAlign = "left";
      ctx.fillText("BẢNG ĐỌC GRADIENT DESCENT", 568, 48);

      fillStrokeBox(ctx, 568, 70, 248, 56, 10, "#1e293b", null);
      ctx.fillStyle = "#94a3b8";
      ctx.font = "700 11.5px " + MONO;
      ctx.fillText("Bước #" + i0 + "  |  lr = " + lr, 582, 88);
      ctx.fillStyle = "#fde047";
      ctx.font = "800 15px " + MONO;
      ctx.fillText("w = " + curW.toFixed(2) + "   Loss = " + curL.toFixed(2), 582, 110);

      fillStrokeBox(ctx, 568, 138, 248, 54, 10, "#1e293b", null);
      ctx.fillStyle = "#fca5a5";
      ctx.font = "800 13.5px " + MONO;
      ctx.fillText("Độ dốc grad = " + curG.toFixed(2), 582, 156);
      ctx.fillStyle = "#cbd5e1";
      ctx.font = "600 11.5px " + FONT;
      ctx.fillText(curG < -0.05 ? "Dốc âm → đẩy w tăng sang phải" : "Đã chạm đáy thung lũng!", 582, 177);

      fillStrokeBox(ctx, 568, 204, 248, 66, 10, "#1e1b4b", "#6366f1", 1.5);
      ctx.fillStyle = "#a5b4fc";
      ctx.font = "700 12px " + FONT;
      ctx.fillText("Công thức cập nhật:", 582, 224);
      ctx.fillStyle = "#34d399";
      ctx.font = "800 14px " + MONO;
      ctx.fillText("w_new = w - lr * grad", 582, 248);

      api.setStepLabel("Bước " + i0 + ": w = " + curW.toFixed(2) + ", grad = " + curG.toFixed(2));
      api.setCaption("Bóng lăn xuống thung lũng theo hướng ngược dấu độ dốc <code>grad</code> cho tới khi <code>Loss</code> chạm đáy.");
    }

    return {
      init: function () {
        cvsObj = api.hiDpiCanvas(W, H);
        ctx = cvsObj.ctx;
        render(0);
      },
      tick: function (dt) { t += dt; render(t); },
      onBeat: function (b) { t = (b % 4) * 1.4 + 0.8; render(t); },
      replay: function () { t = 0; render(0); },
      setPaused: function () {},
      renderStatic: function () { render(3.2); }
    };
  });

  // =========================================================================
  // 20. L04_09: Learning Rate (lr) 3-Track Live Race
  // =========================================================================
  S.register("L04_09", function (_stage, api) {
    var C = api.C;
    var cvsObj, ctx;
    var t = 0;
    var raceBtn;

    // Valley L(x) = x^2 on [-1.5, 1.5], minimum at x=0
    function buildTraj(lr, maxSteps) {
      var arr = [-1.25];
      var x = -1.25;
      for (var i = 0; i < maxSteps; i++) {
        x = x - lr * (2 * x);
        arr.push(x);
      }
      return arr;
    }

    var tracks = [
      {
        title: "lr QUÁ NHỎ (0.001)",
        sub: "Nhích từng milimet — mất cả ngày!",
        color: C.secondary,
        bg: "#ecfeff",
        traj: buildTraj(0.015, 24), // visual slow crawl
        status: "Chưa tới đáy..."
      },
      {
        title: "lr VỪA ĐẸP (0.01)",
        sub: "Lướt êm về đúng đáy thung lũng!",
        color: C.success,
        bg: "#ecfdf5",
        traj: buildTraj(0.18, 24),
        status: "Đạt đáy chuẩn!"
      },
      {
        title: "lr QUÁ LỚN (1.5)",
        sub: "Nhảy vọt quá đà — văng khỏi bát!",
        color: C.danger,
        bg: "#fef2f2",
        traj: buildTraj(1.06, 12), // diverges > 1.0
        status: "Nổ văng ra ngoài!"
      }
    ];

    function render(elapsed) {
      drawCanvasBg(ctx, false);
      var cyc = api.clamp(elapsed / 4.8, 0, 1);

      var cardW = 262, gap = 16, startX = 21;
      for (var i = 0; i < 3; i++) {
        var tr = tracks[i];
        var cx = startX + i * (cardW + gap);
        fillStrokeBox(ctx, cx, 16, cardW, 276, 14, tr.bg, tr.color, 2);

        ctx.fillStyle = C.dark;
        ctx.font = "800 13.5px " + FONT;
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText(tr.title, cx + cardW / 2, 38);

        // Draw parabolic bowl inside card
        var bx0 = cx + 22, bx1 = cx + cardW - 22;
        var midX = (bx0 + bx1) / 2;
        var baseY = 210;

        function bowlX(u) { return midX + u * 72; }
        function bowlY(u) { return baseY - u * u * 54; }

        ctx.save();
        ctx.beginPath();
        ctx.rect(cx + 8, 54, cardW - 16, 180);
        ctx.clip();

        ctx.strokeStyle = "#94a3b8";
        ctx.lineWidth = 2.6;
        ctx.beginPath();
        for (var u = -1.45; u <= 1.45; u += 0.08) {
          var px = bowlX(u), py = bowlY(u);
          if (u === -1.45) ctx.moveTo(px, py);
          else ctx.lineTo(px, py);
        }
        ctx.stroke();

        // Target dot at bottom
        ctx.beginPath();
        ctx.arc(midX, baseY, 4, 0, Math.PI * 2);
        ctx.fillStyle = C.success;
        ctx.fill();

        // Current ball position from trajectory
        var idxF = cyc * (tr.traj.length - 1);
        var i0 = Math.floor(idxF);
        var i1 = Math.min(tr.traj.length - 1, i0 + 1);
        var curU = api.lerp(tr.traj[i0], tr.traj[i1], idxF - i0);

        // Trail
        ctx.strokeStyle = tr.color;
        ctx.lineWidth = 1.8;
        ctx.setLineDash([3, 3]);
        ctx.beginPath();
        for (var k = 0; k <= i0; k++) {
          var tx = bowlX(tr.traj[k]), ty = bowlY(tr.traj[k]);
          if (k === 0) ctx.moveTo(tx, ty);
          else ctx.lineTo(tx, ty);
        }
        ctx.stroke();
        ctx.setLineDash([]);

        // Ball
        var ballX = bowlX(curU);
        var ballY = bowlY(curU);
        ctx.beginPath();
        ctx.arc(ballX, ballY, 8.5, 0, Math.PI * 2);
        ctx.fillStyle = tr.color;
        ctx.fill();
        ctx.strokeStyle = "#ffffff";
        ctx.lineWidth = 2;
        ctx.stroke();
        ctx.restore();

        // Status pill
        fillStrokeBox(ctx, cx + 22, 228, cardW - 44, 24, 999, "#ffffff", tr.color, 1.4);
        ctx.fillStyle = tr.color;
        ctx.font = "800 12px " + FONT;
        ctx.fillText(cyc > 0.85 ? tr.status : "Đang chạy...", cx + cardW / 2, 240);

        ctx.fillStyle = C.slate;
        ctx.font = "600 11.5px " + FONT;
        ctx.fillText(tr.sub, cx + cardW / 2, 272);
      }

      api.setStepLabel(cyc < 0.9 ? "Cuộc đua Learning Rate đang diễn ra..." : "Kết quả: lr = 0.01 về đích chuẩn nhất!");
      api.setCaption("Chọn <code>lr</code> quá nhỏ thì ì ạch, quá lớn thì văng khỏi quỹ đạo — <code>lr</code> vừa phải giúp hội tụ êm đẹp.");
    }

    return {
      init: function () {
        cvsObj = api.hiDpiCanvas(W, H);
        ctx = cvsObj.ctx;
        raceBtn = makeBtn(api, "Chạy lại cuộc đua", true);
        raceBtn.addEventListener("click", function (e) {
          e.stopPropagation();
          t = 0;
          render(0);
        });
        api.addControl(raceBtn);
        render(0);
      },
      tick: function (dt) {
        t += dt;
        if (t > 6.4) t = 0; // loop smoothly after pause at finish
        render(t);
      },
      onBeat: function () { t = 0; render(0); },
      replay: function () { t = 0; render(0); },
      setPaused: function () {},
      renderStatic: function () { render(4.5); }
    };
  });

  // =========================================================================
  // 21. L04_10: 3-Step Math Pipeline: Logits -> Softmax -> Cross-Entropy Loss
  // =========================================================================
  S.register("L04_10", function (_stage, api) {
    var C = api.C;
    var cvsObj, ctx;
    var t = 0;

    var logits = [2.0, 1.0, 0.1];
    var probs  = [0.659, 0.242, 0.099];
    var labels = ['"ta" (Đích)', '"đời"', '"này"'];

    function render(elapsed) {
      drawCanvasBg(ctx, true);
      var cyc = (elapsed % 6.3) / 6.3;
      var stage = cyc < 0.33 ? 1 : (cyc < 0.66 ? 2 : 3);
      var s2P = api.easeOutCubic(api.clamp((cyc - 0.22) / 0.24, 0, 1));
      var s3P = api.easeOutCubic(api.clamp((cyc - 0.56) / 0.24, 0, 1));

      // Stage 1: Raw Logits
      fillStrokeBox(ctx, 20, 20, 240, 268, 14, "#eef2ff", C.primary, stage === 1 ? 2.8 : 1.6);
      ctx.fillStyle = "#312e81";
      ctx.font = "800 13.5px " + FONT;
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText("1. ĐIỂM THÔ (LOGITS)", 140, 44);

      for (var i = 0; i < 3; i++) {
        var bx = 46 + i * 66;
        var h1 = (logits[i] / 2.2) * 115;
        fillStrokeBox(ctx, bx, 206 - h1, 46, h1, 7, i === 0 ? C.primary : "#818cf8", null);
        ctx.fillStyle = C.dark;
        ctx.font = "800 13px " + MONO;
        ctx.fillText(logits[i].toFixed(1), bx + 23, 206 - h1 - 12);
        ctx.fillStyle = C.slate;
        ctx.font = "700 11px " + FONT;
        ctx.fillText(i === 0 ? '"ta"' : (i === 1 ? '"đời"' : '"này"'), bx + 23, 224);
      }
      ctx.fillStyle = "#4338ca";
      ctx.font = "700 12px " + MONO;
      ctx.fillText("[2.0, 1.0, 0.1]", 140, 262);

      // Arrow 1 -> 2
      drawArrow(ctx, 264, 152, 306, 152, C.secondary, 2.8, 8);
      fillStrokeBox(ctx, 256, 108, 58, 24, 999, "#ecfeff", C.secondary, 1.4);
      ctx.fillStyle = "#0e7490";
      ctx.font = "800 11px " + MONO;
      ctx.fillText("exp()", 285, 120);

      // Stage 2: Softmax Normalization
      fillStrokeBox(ctx, 310, 20, 250, 268, 14, "#ecfeff", C.secondary, stage === 2 ? 2.8 : 1.6);
      ctx.fillStyle = "#0e7490";
      ctx.font = "800 13.5px " + FONT;
      ctx.fillText("2. SOFTMAX (TỔNG = 100%)", 435, 44);

      for (var j = 0; j < 3; j++) {
        var sx = 340 + j * 68;
        var targetH = probs[j] * 175;
        var curH = Math.max(8, targetH * s2P);
        var isTarget = j === 0;
        fillStrokeBox(ctx, sx, 206 - curH, 48, curH, 7,
          isTarget ? C.success : C.secondary,
          isTarget ? "#047857" : null, 2);

        if (isTarget && s2P > 0.5) {
          fillStrokeBox(ctx, sx - 6, 206 - curH - 26, 60, 20, 6, "#ecfdf5", C.success, 1.4);
        }
        ctx.fillStyle = isTarget ? "#065f46" : C.dark;
        ctx.font = "800 12.5px " + MONO;
        ctx.fillText((probs[j] * s2P).toFixed(3), sx + 24, 206 - curH - 16);
        ctx.fillStyle = isTarget ? "#047857" : C.slate;
        ctx.font = "700 11px " + FONT;
        ctx.fillText(labels[j], sx + 24, 224);
      }
      ctx.fillStyle = "#0e7490";
      ctx.font = "700 11.5px " + MONO;
      ctx.fillText("[0.659, 0.242, 0.099]", 435, 262);

      // Arrow 2 -> 3
      drawArrow(ctx, 564, 152, 606, 152, C.accent, 2.8, 8);
      fillStrokeBox(ctx, 556, 108, 58, 24, 999, "#fffbeb", C.accent, 1.4);
      ctx.fillStyle = "#b45309";
      ctx.font = "800 11px " + MONO;
      ctx.fillText("-ln(p)", 585, 120);

      // Stage 3: Cross-Entropy Loss
      fillStrokeBox(ctx, 610, 20, 230, 268, 14, "#0f172a", C.accent, stage === 3 ? 2.8 : 1.6);
      ctx.fillStyle = "#fde047";
      ctx.font = "800 13.5px " + FONT;
      ctx.fillText("3. CROSS-ENTROPY LOSS", 725, 44);

      fillStrokeBox(ctx, 632, 74, 186, 60, 10, "#1e293b", "#34d399", 1.5);
      ctx.fillStyle = "#94a3b8";
      ctx.font = "700 11.5px " + FONT;
      ctx.fillText("Xác suất ô Đáp Án Đúng:", 725, 92);
      ctx.fillStyle = "#34d399";
      ctx.font = "800 17px " + MONO;
      ctx.fillText('p("ta") = 0.659', 725, 116);

      var lossShown = (0.417 * s3P).toFixed(3);
      fillStrokeBox(ctx, 632, 152, 186, 76, 12, "#1e1b4b", C.accent, 2);
      ctx.fillStyle = "#fde68a";
      ctx.font = "700 12.5px " + MONO;
      ctx.fillText("Loss = -ln(0.659)", 725, 174);
      ctx.fillStyle = "#ffffff";
      ctx.font = "800 26px " + MONO;
      ctx.fillText("= " + lossShown, 725, 204);

      ctx.fillStyle = "#94a3b8";
      ctx.font = "600 11.5px " + FONT;
      ctx.fillText("p càng gần 1.0 → Loss càng về 0!", 725, 258);

      if (stage === 1) {
        api.setStepLabel("Bước 1/3: Điểm thô Logits [2.0, 1.0, 0.1]");
        api.setCaption("Mạng xuất ra điểm thô <code>Logits</code> bất kỳ (có thể âm hoặc dương).");
      } else if (stage === 2) {
        api.setStepLabel("Bước 2/3: Softmax quy về xác suất 65.9%");
        api.setCaption("<code>Softmax</code> lấy <code>e^x</code> rồi chia tổng để biến thành xác suất cộng lại bằng 100%.");
      } else {
        api.setStepLabel("Bước 3/3: Cross-Entropy Loss = -ln(0.659) = 0.417");
        api.setCaption("<code>Loss = -ln(p_đúng)</code> phạt nặng khi mô hình đoán sai và tiến về 0 khi đoán chắc 100%!");
      }
    }

    return {
      init: function () {
        cvsObj = api.hiDpiCanvas(W, H);
        ctx = cvsObj.ctx;
        render(0);
      },
      tick: function (dt) { t += dt; render(t); },
      onBeat: function (b) { t = (b % 3) * 2.1 + 1.2; render(t); },
      replay: function () { t = 0; render(0); },
      setPaused: function () {},
      renderStatic: function () { render(5.5); }
    };
  });
})(window.ANIM_STUDIO);
