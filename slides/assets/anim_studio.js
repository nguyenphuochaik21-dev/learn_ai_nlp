/**
 * anim_studio.js — Interactive 60fps Video-Style Animation Runtime
 * Works 100% offline (file://) via classic script tag attaching window.ANIM_STUDIO.
 * Only the currently active .slide runs requestAnimationFrame; hidden tabs & ?render=1 freeze cleanly.
 */
(function (global) {
  "use strict";

  var registry = Object.create(null);
  var mounted = []; // { slideEl, stageEl, sceneId, instance, controlsReady, speed }
  var activeEntry = null;
  var rafId = null;
  var lastTs = 0;
  var globalPaused = false;
  var isStaticRender = /[?&]render=1/.test(global.location.search || "");

  var COLORS = {
    primary: "#6366f1",
    primaryLight: "#eef2ff",
    secondary: "#06b6d4",
    secondaryLight: "#ecfeff",
    accent: "#f59e0b",
    accentLight: "#fffbeb",
    success: "#10b981",
    successLight: "#ecfdf5",
    danger: "#ef4444",
    dangerLight: "#fef2f2",
    dark: "#0f172a",
    slate: "#334155",
    muted: "#64748b",
    border: "#cbd5e1",
    surface: "#ffffff",
    bgSoft: "#f8fafc"
  };

  function clamp(v, lo, hi) {
    return v < lo ? lo : v > hi ? hi : v;
  }

  function lerp(a, b, t) {
    return a + (b - a) * t;
  }

  function easeOutCubic(t) {
    t = clamp(t, 0, 1);
    return 1 - Math.pow(1 - t, 3);
  }

  function easeInOutQuad(t) {
    t = clamp(t, 0, 1);
    return t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
  }

  function easeOutBack(t) {
    t = clamp(t, 0, 1);
    var c1 = 1.70158;
    var c3 = c1 + 1;
    return 1 + c3 * Math.pow(t - 1, 3) + c1 * Math.pow(t - 1, 2);
  }

  function svgEl(tag, attrs, textContent) {
    var node = document.createElementNS("http://www.w3.org/2000/svg", tag);
    if (attrs) {
      for (var k in attrs) {
        if (Object.prototype.hasOwnProperty.call(attrs, k) && attrs[k] !== undefined && attrs[k] !== null) {
          node.setAttribute(k, String(attrs[k]));
        }
      }
    }
    if (textContent !== undefined && textContent !== null) {
      node.textContent = String(textContent);
    }
    return node;
  }

  function domEl(tag, className, html) {
    var node = document.createElement(tag);
    if (className) node.className = className;
    if (html !== undefined && html !== null) node.innerHTML = html;
    return node;
  }

  function buildStageApi(entry) {
    var stage = entry.stageEl;
    stage.innerHTML = "";
    stage.classList.add("as-stage");

    var body = domEl("div", "as-canvas");
    var caption = domEl("div", "as-caption");
    var bar = domEl("div", "as-bar");

    var leftGroup = domEl("div", "as-bar-left");
    var stepBadge = domEl("span", "as-step-label", "Đang chuẩn bị...");
    leftGroup.appendChild(stepBadge);

    var ctrlGroup = domEl("div", "as-bar-controls");
    var playBtn = domEl("button", "as-btn as-play-btn", "⏸ Tạm dừng");
    playBtn.type = "button";
    playBtn.title = "Tạm dừng / Chạy tiếp hoạt cảnh";

    var replayBtn = domEl("button", "as-btn as-replay-btn", "↻ Phát lại");
    replayBtn.type = "button";
    replayBtn.title = "Chạy lại hoạt cảnh từ đầu";

    var speedBtn = domEl("button", "as-btn as-speed-btn", "1×");
    speedBtn.type = "button";
    speedBtn.title = "Tốc độ hoạt cảnh";

    ctrlGroup.appendChild(playBtn);
    ctrlGroup.appendChild(replayBtn);
    ctrlGroup.appendChild(speedBtn);

    bar.appendChild(leftGroup);
    bar.appendChild(ctrlGroup);

    stage.appendChild(body);
    stage.appendChild(caption);
    stage.appendChild(bar);

    entry.localPaused = false;
    entry.speed = 1;
    entry.playBtn = playBtn;

    function syncPlayBtn() {
      var paused = entry.localPaused || globalPaused;
      playBtn.textContent = paused ? "▶ Chạy tiếp" : "⏸ Tạm dừng";
      playBtn.classList.toggle("paused", paused);
    }

    playBtn.addEventListener("click", function (e) {
      e.stopPropagation();
      entry.localPaused = !entry.localPaused;
      if (entry.instance && typeof entry.instance.setPaused === "function") {
        entry.instance.setPaused(entry.localPaused || globalPaused);
      }
      syncPlayBtn();
      if (!entry.localPaused && !globalPaused && entry === activeEntry && !rafId && !isStaticRender) {
        startLoop();
      }
    });

    replayBtn.addEventListener("click", function (e) {
      e.stopPropagation();
      entry.localPaused = false;
      entry.elapsed = 0;
      if (entry.instance && typeof entry.instance.replay === "function") {
        entry.instance.replay();
      }
      syncPlayBtn();
      if (entry === activeEntry && !rafId && !isStaticRender) {
        startLoop();
      }
    });

    var speeds = [1, 1.5, 0.6];
    var speedIdx = 0;
    speedBtn.addEventListener("click", function (e) {
      e.stopPropagation();
      speedIdx = (speedIdx + 1) % speeds.length;
      entry.speed = speeds[speedIdx];
      speedBtn.textContent = entry.speed + "×";
    });

    return {
      C: COLORS,
      stageEl: stage,
      canvasWrap: body,
      captionEl: caption,
      barEl: bar,
      lerp: lerp,
      clamp: clamp,
      easeOutCubic: easeOutCubic,
      easeInOutQuad: easeInOutQuad,
      easeOutBack: easeOutBack,
      svgEl: svgEl,
      el: domEl,
      setStepLabel: function (txt) {
        stepBadge.textContent = txt || "";
      },
      setCaption: function (html) {
        if (!html) {
          caption.style.display = "none";
          caption.innerHTML = "";
        } else {
          caption.style.display = "block";
          caption.innerHTML = html;
        }
      },
      addControl: function (node) {
        if (node) {
          ctrlGroup.insertBefore(node, playBtn);
        }
        return node;
      },
      createSvg: function (vbWidth, vbHeight, cls) {
        var s = svgEl("svg", {
          viewBox: "0 0 " + vbWidth + " " + vbHeight,
          class: "as-svg" + (cls ? " " + cls : ""),
          preserveAspectRatio: "xMidYMid meet"
        });
        body.appendChild(s);
        return s;
      },
      hiDpiCanvas: function (w, h) {
        var dpr = Math.min(global.devicePixelRatio || 1, 2);
        var cvs = document.createElement("canvas");
        cvs.width = Math.round(w * dpr);
        cvs.height = Math.round(h * dpr);
        cvs.className = "as-cvs";
        cvs.style.aspectRatio = w + " / " + h;
        var ctx = cvs.getContext("2d");
        ctx.scale(dpr, dpr);
        body.appendChild(cvs);
        return { canvas: cvs, ctx: ctx, width: w, height: h };
      }
    };
  }

  function ensureInstance(entry) {
    if (entry.instance) return entry.instance;
    var factory = registry[entry.sceneId];
    if (typeof factory !== "function") {
      entry.stageEl.innerHTML =
        '<div class="as-fallback">Hoạt cảnh <code>' + entry.sceneId + "</code> đang tải...</div>";
      return null;
    }
    var api = buildStageApi(entry);
    entry.api = api;
    try {
      var inst = factory(entry.stageEl, api) || {};
      entry.instance = inst;
      if (typeof inst.init === "function") inst.init();
      return inst;
    } catch (err) {
      entry.stageEl.innerHTML =
        '<div class="as-fallback">Không thể khởi chạy hoạt cảnh <code>' +
        entry.sceneId +
        "</code>: " +
        String(err && err.message ? err.message : err) +
        "</div>";
      return null;
    }
  }

  function stopLoop() {
    if (rafId !== null) {
      global.cancelAnimationFrame(rafId);
      rafId = null;
    }
    lastTs = 0;
  }

  function frameStep(ts) {
    rafId = null;
    if (!activeEntry || isStaticRender || document.hidden) return;
    if (globalPaused || activeEntry.localPaused) return;

    if (!lastTs) lastTs = ts;
    var rawDt = Math.min((ts - lastTs) / 1000, 0.08);
    lastTs = ts;

    var dt = rawDt * (activeEntry.speed || 1);
    activeEntry.elapsed = (activeEntry.elapsed || 0) + dt;

    var inst = activeEntry.instance;
    if (inst && typeof inst.tick === "function") {
      try {
        inst.tick(dt, activeEntry.elapsed);
      } catch (e) {
        /* keep loop alive across edge cases */
      }
    }

    if (activeEntry && !globalPaused && !activeEntry.localPaused && !document.hidden) {
      rafId = global.requestAnimationFrame(frameStep);
    }
  }

  function startLoop() {
    if (rafId !== null || isStaticRender || document.hidden) return;
    if (!activeEntry || globalPaused || activeEntry.localPaused) return;
    lastTs = 0;
    rafId = global.requestAnimationFrame(frameStep);
  }

  document.addEventListener("visibilitychange", function () {
    if (document.hidden) {
      stopLoop();
    } else if (activeEntry && !globalPaused && !activeEntry.localPaused && !isStaticRender) {
      startLoop();
    }
  });

  function findEntriesForSlide(slideEl) {
    if (!slideEl) return [];
    var out = [];
    for (var i = 0; i < mounted.length; i++) {
      if (mounted[i].slideEl === slideEl) out.push(mounted[i]);
    }
    return out;
  }

  global.ANIM_STUDIO = {
    register: function (id, factory) {
      if (!id || typeof factory !== "function") return;
      registry[id] = factory;
    },

    listRegistered: function () {
      return Object.keys(registry);
    },

    mountAll: function (deckRoot) {
      var root = deckRoot || document;
      var stages = root.querySelectorAll(".anim-stage[data-scene]");
      for (var i = 0; i < stages.length; i++) {
        var stageEl = stages[i];
        if (stageEl.dataset.asMounted === "1") continue;
        stageEl.dataset.asMounted = "1";
        var slideEl = stageEl.closest(".slide");
        mounted.push({
          slideEl: slideEl,
          stageEl: stageEl,
          sceneId: stageEl.getAttribute("data-scene"),
          instance: null,
          elapsed: 0,
          localPaused: false,
          speed: 1
        });
      }
      if (isStaticRender) {
        for (var j = 0; j < mounted.length; j++) {
          var inst = ensureInstance(mounted[j]);
          if (inst && typeof inst.renderStatic === "function") inst.renderStatic();
          else if (inst && typeof inst.tick === "function") inst.tick(1.2, 1.2);
        }
      }
    },

    onSlideEnter: function (slideEl, opts) {
      var staticMode = (opts && opts.isRender) || isStaticRender;
      var entries = findEntriesForSlide(slideEl);
      if (!entries.length) {
        activeEntry = null;
        stopLoop();
        return;
      }
      var entry = entries[0];
      activeEntry = entry;
      entry.localPaused = false;
      var inst = ensureInstance(entry);
      if (!inst) return;

      if (staticMode) {
        if (typeof inst.renderStatic === "function") inst.renderStatic();
        else if (typeof inst.tick === "function") inst.tick(1.5, 1.5);
        stopLoop();
        return;
      }

      entry.elapsed = 0;
      if (typeof inst.replay === "function") inst.replay();
      if (entry.playBtn) {
        entry.playBtn.textContent = globalPaused ? "▶ Chạy tiếp" : "⏸ Tạm dừng";
        entry.playBtn.classList.toggle("paused", globalPaused);
      }
      if (!globalPaused) startLoop();
    },

    onSlideLeave: function (slideEl) {
      stopLoop();
      var entries = findEntriesForSlide(slideEl);
      for (var i = 0; i < entries.length; i++) {
        if (entries[i] === activeEntry) activeEntry = null;
        var inst = entries[i].instance;
        if (inst && typeof inst.setPaused === "function") inst.setPaused(true);
      }
    },

    onBeat: function (slideEl, beatIdx, totalBeats) {
      var entries = findEntriesForSlide(slideEl);
      for (var i = 0; i < entries.length; i++) {
        var inst = entries[i].instance;
        if (inst && typeof inst.onBeat === "function") {
          try {
            inst.onBeat(beatIdx, totalBeats);
          } catch (e) {
            /* ignore */
          }
        }
      }
    },

    setPaused: function (paused) {
      globalPaused = !!paused;
      if (activeEntry && activeEntry.instance && typeof activeEntry.instance.setPaused === "function") {
        activeEntry.instance.setPaused(globalPaused || activeEntry.localPaused);
      }
      if (activeEntry && activeEntry.playBtn) {
        var eff = globalPaused || activeEntry.localPaused;
        activeEntry.playBtn.textContent = eff ? "▶ Chạy tiếp" : "⏸ Tạm dừng";
        activeEntry.playBtn.classList.toggle("paused", eff);
      }
      if (globalPaused) {
        stopLoop();
      } else if (activeEntry && !activeEntry.localPaused && !isStaticRender) {
        startLoop();
      }
    },

    replay: function (slideEl) {
      var entries = findEntriesForSlide(slideEl);
      for (var i = 0; i < entries.length; i++) {
        entries[i].elapsed = 0;
        entries[i].localPaused = false;
        if (entries[i].instance && typeof entries[i].instance.replay === "function") {
          entries[i].instance.replay();
        }
      }
      if (activeEntry && !globalPaused && !isStaticRender) startLoop();
    }
  };
})(window);
