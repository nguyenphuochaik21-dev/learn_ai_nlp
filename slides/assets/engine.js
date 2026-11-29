(function () {
  "use strict";

  var W = 1280, H = 720;
  var deck = document.querySelector(".deck");
  if (!deck) return;

  var slides = Array.prototype.slice.call(deck.querySelectorAll(".slide"));
  var count = slides.length;
  if (!count) return;

  var lesson = deck.getAttribute("data-lesson") || "";
  var params = new URLSearchParams(window.location.search);
  var isRender = params.get("render") === "1";

  if (isRender) {
    document.documentElement.classList.add("render");
  }

  function escapeHtml(str) {
    return String(str == null ? "" : str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function highlightPythonHtml(lineStr) {
    var tokens = [];
    var s = String(lineStr || "");
    var re = /(#.*$)|("""[\s\S]*?"""|'''[\s\S]*?'''|f?"(?:\\.|[^"\\])*"|f?'(?:\\.|[^'\\])*')|\b(def|class|return|import|from|as|for|in|if|elif|else|with|try|except|raise|while|break|continue|pass|True|False|None|and|or|not|is|lambda|yield|async|await)\b|\b(print|len|range|enumerate|zip|sorted|set|list|dict|tuple|int|float|str|bool|open|max|min|sum|round|abs|isinstance|super|type)\b|\b(\d+(?:\.\d+)?)\b/gm;
    var out = "";
    var last = 0;
    var m;
    while ((m = re.exec(s)) !== null) {
      if (m.index > last) out += escapeHtml(s.slice(last, m.index));
      if (m[1]) out += '<span class="py-com">' + escapeHtml(m[1]) + "</span>";
      else if (m[2]) out += '<span class="py-str">' + escapeHtml(m[2]) + "</span>";
      else if (m[3]) out += '<span class="py-kw">' + escapeHtml(m[3]) + "</span>";
      else if (m[4]) out += '<span class="py-fn">' + escapeHtml(m[4]) + "</span>";
      else if (m[5]) out += '<span class="py-num">' + escapeHtml(m[5]) + "</span>";
      last = m.index + m[0].length;
    }
    if (last < s.length) out += escapeHtml(s.slice(last));
    return out;
  }

  function getRealExampleForLine(slideIdx, lineIdx) {
    var store = window.CODE_REAL_EXAMPLES;
    if (!store) return null;
    var key = (lesson || "00") + "_" + (slideIdx + 1);
    var arr = store[key];
    return (arr && arr[lineIdx]) ? arr[lineIdx] : null;
  }

  // Callout icon check & footer injection
  var emojiRe = /^[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}]/u;
  slides.forEach(function (sl, i) {
    sl.querySelectorAll(".analogy, .warning, .tip, .curious").forEach(function (box) {
      var txt = (box.textContent || "").trim();
      if (emojiRe.test(txt)) box.classList.add("no-icon");
    });

    if (!sl.querySelector(".slide-footer")) {
      var ft = document.createElement("div");
      ft.className = "slide-footer";
      var brand = document.createElement("span");
      brand.className = "sf-brand";
      brand.textContent = "Tự tay train GPT mini" + (lesson ? " · Bài " + lesson : "");
      var pg = document.createElement("span");
      pg.textContent = (i + 1) + " / " + count;
      ft.appendChild(brand);
      ft.appendChild(pg);
      sl.appendChild(ft);
    }

    if (!isRender && !sl.querySelector(".deep-btn")) {
      var dbtn = document.createElement("button");
      dbtn.type = "button";
      dbtn.className = "deep-btn";
      dbtn.innerHTML = "🔬 Đào sâu bản chất";
      dbtn.addEventListener("click", function (e) {
        e.stopPropagation();
        openDeepDive(i);
      });
      sl.appendChild(dbtn);
    }

    // Quiz interaction
    sl.querySelectorAll(".quiz").forEach(function (qz) {
      var items = qz.querySelectorAll("ol > li");
      items.forEach(function (li) {
        li.addEventListener("click", function (e) {
          e.stopPropagation();
          qz.classList.add("answered");
          if (!li.hasAttribute("data-correct")) {
            li.classList.add("picked-wrong");
          }
        });
      });
    });

    // Reveal setup
    sl.querySelectorAll(".reveal").forEach(function (rv) {
      Array.prototype.slice.call(rv.children).forEach(function (ch) {
        if (!isRender) ch.classList.add("rv-hide");
      });
    });
  });

  // Bộ giải nghĩa từ khóa & ký hiệu code sang Tiếng Việt đời thường cho người Non-IT
  var NON_IT_KEYWORD_DICT = [
    { test: /^#/, code: "#", desc: "Ghi chú cho người đọc (máy bỏ qua)" },
    { test: /\bprint\s*\(/, code: "print(...)", desc: "In kết quả trong ngoặc ra màn hình" },
    { test: /\bf["']/, code: "f\"...{biến}...\"", desc: "Tự động lấy giá trị trong hộp { } điền vào câu" },
    { test: /\bimport\b/, code: "import", desc: "Mở kho nạp bộ công cụ vào máy" },
    { test: /\bfor\b.*\bin\b/, code: "for ... in ...", desc: "Vòng lặp tự động bốc từng phần tử ra xử lý" },
    { test: /\brange\s*\(/, code: "range(N)", desc: "Tạo N bước lặp liên tiếp (từ 0 đến N-1)" },
    { test: /\bdef\s+/, code: "def tên_hàm():", desc: "Đóng gói công thức thành cỗ máy hàm" },
    { test: /\breturn\b/, code: "return", desc: "Đẩy thành phẩm từ trong hàm ra ngoài" },
    { test: /\bclass\s+/, code: "class", desc: "Bản thiết kế khuôn mẫu cho cỗ máy AI" },
    { test: /\bif\b/, code: "if / else", desc: "Rẽ nhánh: Nếu đúng thì làm A, ngược lại làm B" },
    { test: /\blen\s*\(/, code: "len(...)", desc: "Đếm tổng số lượng phần tử" },
    { test: /\b\.append\s*\(/, code: ".append(...)", desc: "Nhét thêm phần tử mới vào cuối khay" },
    { test: /\b\.split\s*\(/, code: ".split()", desc: "Cắt câu văn tại các khoảng trắng" },
    { test: /\b\.join\s*\(/, code: ".join(...)", desc: "Dán liền các chữ rời thành 1 câu" },
    { test: /\bset\s*\(/, code: "set(...)", desc: "Rổ lọc bỏ mọi chữ trùng lặp" },
    { test: /\bsorted\s*\(/, code: "sorted(...)", desc: "Xếp thứ tự ngay ngắn từ nhỏ đến lớn" },
    { test: /\benumerate\s*\(/, code: "enumerate(...)", desc: "Đánh số thứ tự đính kèm (0, 1, 2...)" },
    { test: /\bzip\s*\(/, code: "zip(A, B)", desc: "Ghép đôi từng cặp tương ứng giữa 2 dãy" },
    { test: /\btorch\.tensor\b/, code: "torch.tensor", desc: "Đóng gói khay số siêu tốc chạy trên GPU" },
    { test: /\btorch\.zeros\b/, code: "torch.zeros", desc: "Tạo bảng chứa toàn số 0" },
    { test: /\bkeepdim\s*=\s*True\b/, code: "keepdim=True", desc: "Giữ nguyên dáng cột dọc để chia đúng hàng" },
    { test: /\bmultinomial\b/, code: "multinomial", desc: "Quay vòng quay may mắn theo tỷ lệ %" },
    { test: /\bcross_entropy\b/, code: "cross_entropy", desc: "Hàm chấm điểm phạt Loss so với đáp án thật" },
    { test: /\bzero_grad\b/, code: "zero_grad()", desc: "Xóa sạch độ dốc cũ về 0 trước bước mới" },
    { test: /\bbackward\s*\(/, code: "backward()", desc: "Tự động đo độ dốc (đạo hàm) cho mọi núm vặn" },
    { test: /\bstep\s*\(/, code: "step()", desc: "Đồng loạt vặn nhẹ các núm để giảm điểm phạt" },
    { test: /\bnn\.Embedding\b/, code: "nn.Embedding", desc: "Bảng tra tọa độ (mỗi chữ thành 1 dãy số)" },
    { test: /\.view\s*\(/, code: ".view(...)", desc: "Duỗi phẳng / xếp lại dáng bảng số" },
    { test: /\bnn\.Linear\b/, code: "nn.Linear", desc: "Tầng trộn số học (nhân trọng số + cộng hệ số)" },
    { test: /\btril\b/, code: "tril", desc: "Mặt nạ tam giác dưới (chặn nhìn trộm tương lai)" },
    { test: /\bmasked_fill\b/, code: "masked_fill", desc: "Đóng dấu âm vô cùng (-inf) vào ô bị che" },
    { test: /\bsoftmax\b/, code: "softmax", desc: "Đổi điểm số thô thành tỷ lệ % (tổng = 100%)" },
    { test: /@/, code: "@", desc: "Phép nhân 2 bảng số (nhân ma trận)" },
    { test: /\bLayerNorm\b/, code: "LayerNorm", desc: "Bộ ổn áp giữ các con số luôn cân bằng" },
    { test: /\bDropout\b/, code: "Dropout", desc: "Tắt ngẫu nhiên vài nơ-ron để chống học vẹt" },
    { test: /\bload_state_dict\b/, code: "load_state_dict", desc: "Rót toàn bộ con số ký ức đã học vào mô hình" },
    { test: /\btopk\b/, code: "topk", desc: "Lọc lấy đúng K ứng viên có điểm cao nhất" },
    { test: /\+=/, code: "+=", desc: "Lấy giá trị cũ cộng dồn thêm" },
    { test: /==/, code: "==", desc: "Kiểm tra 2 vế có bằng nhau không" },
    { test: /[^=!<>]=[^=]/, code: "=", desc: "Lấy kết quả bên phải cất vào hộp bên trái" }
  ];

  function decodeKeywordsForNonIT(codeText) {
    var raw = (codeText || "").replace(/^\d+/, "").trim();
    var matched = [];
    for (var i = 0; i < NON_IT_KEYWORD_DICT.length; i++) {
      var item = NON_IT_KEYWORD_DICT[i];
      if (item.test.test(raw)) {
        matched.push('<span class="kw-pill"><code>' + item.code + '</code>: ' + item.desc + '</span>');
        if (matched.length >= 3) break;
      }
    }
    if (!matched.length) return "";
    return '<div class="kw-decoder"><span class="kw-lbl">🔑 Giải nghĩa ký hiệu:</span>' + matched.join("") + '</div>';
  }

  // Hàm tạo Sơ đồ Hình ảnh sống động 3 bước (Đầu vào -> Máy thao tác -> Kết quả) + Micro-Visualizer
  function buildVisualStageHtml(activeEl, codeText, varsText, lineIdx, extraEx) {
    var simIn = activeEl ? activeEl.getAttribute("data-sim-in") : "";
    var simOp = activeEl ? activeEl.getAttribute("data-sim-op") : "";
    var simOut = activeEl ? activeEl.getAttribute("data-sim-out") : "";
    var microHtml = "";
    if (extraEx && extraEx.micro) {
      microHtml = '<div class="tv-micro">' + extraEx.micro + "</div>";
    }
    var conn = '<span class="tv-connector" aria-hidden="true"><span class="tv-pkt"></span></span>';

    if (simIn && simOp && simOut) {
      return '<div class="tv-title">🎬 Mô phỏng Dòng ' + (lineIdx + 1) + ' đang chạy trong RAM</div>' +
             '<div class="tv-stage">' +
               '<div class="tv-box in"><span class="tv-step-tag">1. Đầu vào</span>' + simIn + '</div>' +
               conn +
               '<div class="tv-box op"><span class="tv-step-tag">2. Máy xử lý</span>' + simOp + '</div>' +
               conn +
               '<div class="tv-box out"><span class="tv-step-tag">3. Kết quả</span>' + simOut + '</div>' +
             '</div>' + microHtml;
    }

    var rawCode = (codeText || "").replace(/^\d+/, "").trim();
    var vLines = (varsText || "").split(/\n/).filter(Boolean);
    var firstVar = vLines[0] || "Hoàn tất bước " + (lineIdx + 1);
    var lastVar = vLines[vLines.length - 1] || firstVar;
    return '<div class="tv-title">🎬 Mô phỏng Dòng ' + (lineIdx + 1) + ' đang chạy trong RAM</div>' +
           '<div class="tv-stage">' +
             '<div class="tv-box in"><span class="tv-step-tag">1. Lệnh đưa vào</span><code>' + escapeHtml(rawCode.slice(0, 28)) + '</code></div>' +
             conn +
             '<div class="tv-box op"><span class="tv-step-tag">2. Máy xử lý</span>Thực thi lệnh Python</div>' +
             conn +
             '<div class="tv-box out"><span class="tv-step-tag">3. Kết quả</span>' + lastVar + '</div>' +
           '</div>' + microHtml;
  }

  // Khởi tạo tương tác Code Stepper v2 (.code-walk) trên từng slide
  slides.forEach(function (sl, slideIdx) {
    sl.querySelectorAll(".code-walk").forEach(function (cw) {
      var lines = Array.prototype.slice.call(cw.querySelectorAll(".code-line"));
      var panel = cw.querySelector(".trace-panel");
      var header = cw.querySelector(".trace-header");
      var expEl = cw.querySelector(".trace-explain");
      var varEl = cw.querySelector(".trace-vars");
      if (!lines.length || !panel) return;

      // Tô màu cú pháp Python cho từng dòng code và lưu nguyên bản text để Deep Dive đọc sạch
      lines.forEach(function (ln, idxLn) {
        var lnNumEl = ln.querySelector(".ln-num");
        var clone = ln.cloneNode(true);
        var rmNum = clone.querySelector(".ln-num");
        if (rmNum) rmNum.remove();
        var rawOnly = (clone.textContent || "").replace(/^\s*\n/, "");
        if (!ln.getAttribute("data-raw-code")) {
          ln.setAttribute("data-raw-code", rawOnly.trim());
        }
        var numTxt = lnNumEl ? lnNumEl.textContent : String(idxLn + 1);
        ln.innerHTML = '<span class="ln-num">' + escapeHtml(numTxt) + "</span>" + highlightPythonHtml(rawOnly);
      });

      // Tạo khung Ví dụ Đời Thực song song dòng code (ngay dưới Giải thích)
      var rwEl = cw.querySelector(".trace-realworld");
      if (!rwEl) {
        rwEl = document.createElement("div");
        rwEl.className = "trace-realworld";
        rwEl.style.display = "none";
        if (expEl && expEl.nextSibling) {
          panel.insertBefore(rwEl, expEl.nextSibling);
        } else {
          panel.appendChild(rwEl);
        }
      }

      // Tạo khung Visual Stage sống động chèn trước Bộ nhớ
      var visEl = cw.querySelector(".trace-visual");
      if (!visEl) {
        visEl = document.createElement("div");
        visEl.className = "trace-visual";
        panel.insertBefore(visEl, varEl);
      }

      // Thêm bộ 4 nút tương tác trực quan trên thanh tiêu đề của Code Stepper
      var btnStep = cw.querySelector(".trace-step-btn");
      var btnAuto = cw.querySelector(".trace-auto-btn");
      if (header && btnStep && !btnAuto) {
        var btnWrap = document.createElement("div");
        btnWrap.className = "trace-btns";

        var btnSpeakLine = document.createElement("button");
        btnSpeakLine.type = "button";
        btnSpeakLine.className = "trace-speak-btn";
        btnSpeakLine.textContent = "🔊 Nghe dòng này";
        btnSpeakLine.title = "Nghe giáo viên giảng chi tiết dòng code đang chọn";

        btnAuto = document.createElement("button");
        btnAuto.type = "button";
        btnAuto.className = "trace-auto-btn";
        btnAuto.textContent = "⚡ Chạy mô phỏng";
        btnAuto.title = "Tự động chạy mô phỏng lần lượt từ Dòng 1 đến hết";

        var btnLec = document.createElement("button");
        btnLec.type = "button";
        btnLec.className = "trace-lec-btn";
        btnLec.textContent = "🎓 Bài giảng Code";
        btnLec.title = "Mở Bài giảng giải phẫu toàn bộ đoạn code & bảng mô phỏng chi tiết cho người Non-IT";

        btnWrap.appendChild(btnSpeakLine);
        btnWrap.appendChild(btnAuto);
        btnWrap.appendChild(btnStep);
        btnWrap.appendChild(btnLec);
        header.appendChild(btnWrap);

        btnSpeakLine.addEventListener("click", function (e) {
          e.stopPropagation();
          stopSim();
          var active = lines[curLine];
          if (!active) return;
          var expTxt = active.getAttribute("data-exp") || "";
          var spkTxt = active.getAttribute("data-spoken") || expTxt;
          speakSingleLineText(expTxt, spkTxt);
        });

        btnLec.addEventListener("click", function (e) {
          e.stopPropagation();
          stopSim();
          openDeepDive(slideIdx);
        });
      }

      var curLine = 0;
      var simTimer = null;

      function stopSim() {
        if (simTimer) {
          clearInterval(simTimer);
          simTimer = null;
        }
        if (btnAuto) btnAuto.textContent = "⚡ Chạy mô phỏng";
      }

      function activateLine(k, fromUser) {
        curLine = ((k % lines.length) + lines.length) % lines.length;
        lines.forEach(function (ln, idxLn) {
          ln.classList.toggle("active-line", idxLn === curLine);
          ln.classList.toggle("executed-line", idxLn < curLine);
        });
        var active = lines[curLine];
        var expTxt = active.getAttribute("data-exp") || "";
        var varsTxt = active.getAttribute("data-vars") || "";
        var codeTxt = active.getAttribute("data-raw-code") || active.textContent || "";
        var extraEx = getRealExampleForLine(slideIdx, curLine);

        if (expEl) {
          expEl.innerHTML =
            "<div>👉 <b>Bài giảng Dòng " + (curLine + 1) + " / " + lines.length + ":</b> " + expTxt + "</div>" +
            decodeKeywordsForNonIT(codeTxt);
        }
        if (rwEl) {
          if (extraEx && extraEx.realLife) {
            rwEl.style.display = "block";
            rwEl.innerHTML = '<span class="rw-tag">🌍 Ví dụ đời thực song song Dòng ' + (curLine + 1) + "</span>" + extraEx.realLife;
          } else {
            rwEl.style.display = "none";
            rwEl.innerHTML = "";
          }
        }
        if (visEl) {
          visEl.innerHTML = buildVisualStageHtml(active, codeTxt, varsTxt, curLine, extraEx);
        }
        if (varEl) {
          var liveHtml = (extraEx && extraEx.liveRun)
            ? '<div class="trace-live-run">▶ <b>Chạy thật với Truyện Kiều:</b> ' + extraEx.liveRun + "</div>"
            : "";
          varEl.innerHTML =
            '<span class="v-label">📦 Bộ nhớ RAM / Màn hình Colab sau Dòng ' + (curLine + 1) + ":</span>" +
            varsTxt +
            liveHtml;
          varEl.classList.remove("var-flash");
          void varEl.offsetWidth;
          varEl.classList.add("var-flash");
        }

        // Nếu người dùng chủ động bấm vào dòng code khi đang bật Đọc thuyết minh, đồng bộ giọng đọc nhảy ngay tới dòng đó!
        if (fromUser && playing && idx === slideIdx) {
          jumpSpeechToCodeLine(curLine);
        }
      }

      lines.forEach(function (ln, idxLn) {
        ln.addEventListener("click", function (e) {
          e.stopPropagation();
          stopSim();
          activateLine(idxLn, true);
        });
      });

      if (btnStep) {
        btnStep.addEventListener("click", function (e) {
          e.stopPropagation();
          stopSim();
          activateLine(curLine + 1, true);
        });
      }

      if (btnAuto) {
        btnAuto.addEventListener("click", function (e) {
          e.stopPropagation();
          if (simTimer) {
            stopSim();
            return;
          }
          activateLine(0, false);
          btnAuto.textContent = "⏹ Dừng mô phỏng";
          simTimer = setInterval(function () {
            if (curLine < lines.length - 1) {
              activateLine(curLine + 1, false);
            } else {
              stopSim();
            }
          }, 2600);
        });
      }

      cw._activateLine = activateLine;
      cw._stopSim = stopSim;
      cw._lineCount = lines.length;
      activateLine(0, false);
    });
  });

  // Tự động nạp course_bundle.js và gắn nút Tải Colab Notebook + Làm Quiz ở slide cuối
  var bundleLoaded = false;
  function ensureBundle(cb) {
    if (window.COURSE_BUNDLE) { cb(); return; }
    if (bundleLoaded) { setTimeout(cb, 250); return; }
    bundleLoaded = true;
    var s = document.createElement("script");
    s.src = "assets/course_bundle.js";
    s.onload = cb;
    s.onerror = cb;
    document.head.appendChild(s);
  }

  slides.forEach(function (sl) {
    sl.querySelectorAll(".tip, .notebook-link").forEach(function (box) {
      var codeEl = box.querySelector("code");
      if (!codeEl) return;
      var txt = (codeEl.textContent || "").trim();
      var m = txt.match(/(lesson\d+_[a-z0-9_]+\.ipynb)/i);
      if (!m) return;
      var nbName = m[1];
      var lessonNum = (nbName.match(/^lesson(\d+)/i) || ["", lesson || "00"])[1];
      var btnWrap = document.createElement("div");
      btnWrap.style.cssText = "margin-top:12px;display:flex;gap:12px;flex-wrap:wrap;align-items:center;";
      btnWrap.innerHTML =
        '<button type="button" class="sl-dl-btn" style="padding:10px 18px;border-radius:10px;border:none;background:#4f46e5;color:#fff;font-size:20px;font-weight:700;cursor:pointer;box-shadow:0 4px 12px rgba(79,70,229,.3);">⬇️ Tải file ' + nbName + '</button>' +
        '<button type="button" class="sl-diag-btn" style="padding:10px 16px;border-radius:10px;border:2px solid #d97706;background:#fffbeb;color:#b45309;font-size:19px;font-weight:700;cursor:pointer;">🗺️ Sơ đồ &amp; Note Bài ' + lessonNum + '</button>' +
        '<a href="../exercises/lesson' + lessonNum + '_quiz.html" style="padding:10px 18px;border-radius:10px;border:2px solid #0e7490;background:#ecfeff;color:#0e7490;font-size:20px;font-weight:700;text-decoration:none;">📝 Làm Bài tập Quiz Bài ' + lessonNum + '</a>' +
        '<a href="../index.html" style="padding:10px 16px;border-radius:10px;border:2px solid #cbd5e1;background:#fff;color:#334155;font-size:19px;font-weight:600;text-decoration:none;">🏠 Trang chủ</a>';
      box.appendChild(btnWrap);
      var diagQuickBtn = btnWrap.querySelector(".sl-diag-btn");
      if (diagQuickBtn) {
        diagQuickBtn.addEventListener("click", function (e) {
          e.stopPropagation();
          openLessonDiagram();
        });
      }
      var dlBtn = btnWrap.querySelector(".sl-dl-btn");
      dlBtn.addEventListener("click", function (e) {
        e.stopPropagation();
        ensureBundle(function () {
          var b = window.COURSE_BUNDLE && window.COURSE_BUNDLE.notebooks;
          if (b && b[nbName]) {
            var blob = new Blob([b[nbName]], { type: "application/x-ipynb+json;charset=utf-8" });
            var a = document.createElement("a");
            a.href = URL.createObjectURL(blob);
            a.download = nbName;
            document.body.appendChild(a);
            a.click();
            setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 300);
          } else {
            window.location.href = "../notebooks/" + nbName;
          }
        });
      });
    });
  });

  // Stage container (hỗ trợ xoay ngang 90° mượt mà trên điện thoại ngay cả khi khóa xoay màn hình)
  var stage = document.createElement("div");
  stage.id = "eng-stage";
  if (!isRender && deck.parentNode) {
    deck.parentNode.insertBefore(stage, deck);
    stage.appendChild(deck);
  }
  var uiRoot = (!isRender && stage.parentNode) ? stage : document.body;

  // Progress bar & subtitle inside stage
  var progWrap = document.createElement("div");
  progWrap.className = "deck-progress";
  var progBar = document.createElement("div");
  progWrap.appendChild(progBar);
  deck.appendChild(progWrap);

  var subBox = document.createElement("div");
  subBox.className = "deck-subtitle";
  uiRoot.appendChild(subBox);

  // Thanh nút nổi góc trên (chuyên dụng cho Mobile / Màn hình ngang / Ẩn thanh công cụ / Toàn màn hình)
  var mobileBar = document.createElement("div");
  mobileBar.className = "eng-mobile-bar";
  mobileBar.innerHTML =
    '<button type="button" class="primary-pill" data-act="rotate-pill" title="Chuyển đổi chế độ Màn hình Ngang / Dọc">🔄 Xoay ngang</button>' +
    '<button type="button" data-act="toggle-tb" title="Ẩn/Hiện thanh điều khiển bên dưới để mở rộng tối đa slide">👁️ Ẩn thanh dưới</button>' +
    '<button type="button" data-act="fs-pill" title="Bật/Tắt chế độ Toàn màn hình">⛶ Toàn màn hình</button>';
  uiRoot.appendChild(mobileBar);

  // Hai nút điều hướng nhanh bên mép trái/phải khi xem trên mobile hoặc khi ẩn thanh công cụ
  var edgePrev = document.createElement("button");
  edgePrev.type = "button";
  edgePrev.className = "eng-edge-nav prev";
  edgePrev.title = "Slide trước";
  edgePrev.textContent = "‹";
  uiRoot.appendChild(edgePrev);

  var edgeNext = document.createElement("button");
  edgeNext.type = "button";
  edgeNext.className = "eng-edge-nav next";
  edgeNext.title = "Slide tiếp";
  edgeNext.textContent = "›";
  uiRoot.appendChild(edgeNext);

  // UI elements outside deck: Thanh Video Chapter Timeline (18 chương) + Toolbar
  var timelineEl = document.createElement("div");
  timelineEl.className = "eng-timeline";
  timelineEl.setAttribute("aria-label", "Thanh tiến trình video bài học");
  var chapterEls = [];
  for (var ci = 0; ci < count; ci++) {
    (function (chapIdx) {
      var seg = document.createElement("button");
      seg.type = "button";
      seg.className = "eng-chap";
      seg.innerHTML = "<i></i>";
      var narItem = (window.NARRATION && window.NARRATION[chapIdx]) || null;
      seg.title = "Chương " + (chapIdx + 1) + (narItem && narItem.title ? ": " + narItem.title : "");
      seg.addEventListener("click", function () {
        goTo(chapIdx, true);
        if (playing) speakCurrentSlide();
      });
      timelineEl.appendChild(seg);
      chapterEls.push(seg);
    })(ci);
  }
  uiRoot.appendChild(timelineEl);

  var toolbar = document.createElement("div");
  toolbar.className = "eng-toolbar";
  toolbar.innerHTML =
    '<button class="nav" data-act="prev" title="Slide trước (←)">‹</button>' +
    '<span class="counter" data-role="counter">1 / ' + count + '</span>' +
    '<button class="nav" data-act="next" title="Slide tiếp (→)">›</button>' +
    '<span class="sep"></span>' +
    '<button class="play" data-act="play" title="Phát toàn bài giảng như Video tự động">▶ Xem như Video</button>' +
    '<button class="ctl-video" data-act="pause" title="Tạm dừng / Tiếp tục">⏸ Tạm dừng</button>' +
    '<button class="ctl-video" data-act="stop" title="Dừng phát video">⏹ Dừng</button>' +
    '<button data-act="replay" title="Chạy lại hoạt cảnh slide hiện tại">↻ Phát lại cảnh</button>' +
    '<span class="eng-wave" data-role="wave" title="Nhịp giảng AI"><span></span><span></span><span></span><span></span><span></span></span>' +
    '<select class="ctl-video" data-act="rate" title="Tốc độ đọc">' +
      '<option value="0.85">0.85×</option>' +
      '<option value="1" selected>1.0×</option>' +
      '<option value="1.15">1.15×</option>' +
      '<option value="1.35">1.35×</option>' +
    '</select>' +
    '<select class="ctl-video" data-act="voice" title="Chọn giọng đọc"></select>' +
    '<button class="ctl-video on" data-act="cc" title="Bật/tắt phụ đề (CC)">💬 Phụ đề</button>' +
    '<span class="sep"></span>' +
    '<button data-act="diagram" title="Mở Sơ đồ Quy trình cô đọng & Bản Note của bài học">🗺️ Sơ đồ bài</button>' +
    '<button data-act="deep" title="Xem giải thích chuyên sâu, ví dụ con số & liên hệ ChatGPT thực tế">🔬 Đào sâu</button>' +
    '<button data-act="notes" title="Bật/tắt ghi chú thuyết minh">📝 Ghi chú</button>' +
    '<button data-act="rotate" title="Xoay ngang / dọc màn hình cho điện thoại">🔄 Xoay ngang</button>';
  uiRoot.appendChild(toolbar);

  var notesPanel = document.createElement("div");
  notesPanel.className = "eng-notes";
  uiRoot.appendChild(notesPanel);

  var deepModal = document.createElement("div");
  deepModal.className = "eng-deep-modal";
  deepModal.innerHTML =
    '<div class="eng-deep-card">' +
      '<h3><span data-role="deep-title">🔬 Đào sâu bản chất</span><button type="button" class="close-deep">✕ Đóng (Esc)</button></h3>' +
      '<div data-role="deep-body"></div>' +
    '</div>';
  uiRoot.appendChild(deepModal);
  deepModal.addEventListener("click", function (e) {
    if (e.target === deepModal || e.target.classList.contains("close-deep")) {
      deepModal.classList.remove("show");
    }
  });

  var diagModal = document.createElement("div");
  diagModal.className = "eng-diag-modal";
  diagModal.innerHTML =
    '<div class="eng-diag-card">' +
      '<div class="eng-diag-head">' +
        '<div><span class="eng-diag-badge" data-role="diag-stage"></span><h3 style="display:inline;" data-role="diag-title">🗺️ Sơ đồ quy trình bài học</h3></div>' +
        '<button type="button" class="close-diag">✕ Đóng (Esc)</button>' +
      '</div>' +
      '<div data-role="diag-body"></div>' +
    '</div>';
  uiRoot.appendChild(diagModal);
  diagModal.addEventListener("click", function (e) {
    if (e.target === diagModal || e.target.classList.contains("close-diag")) {
      diagModal.classList.remove("show");
    }
  });

  function copyTextSafe(txt, okMsg) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(txt).then(function () {
        showToast(okMsg, 3200);
      }, function () {
        fallbackCopy(txt, okMsg);
      });
    } else {
      fallbackCopy(txt, okMsg);
    }
  }

  function fallbackCopy(txt, okMsg) {
    var ta = document.createElement("textarea");
    ta.value = txt;
    ta.style.cssText = "position:fixed;left:-9999px;top:0;";
    document.body.appendChild(ta);
    ta.select();
    try { document.execCommand("copy"); showToast(okMsg, 3200); } catch (e) {}
    ta.remove();
  }

  function openLessonDiagram() {
    var key = (lesson || "00").padStart ? (lesson || "00").padStart(2, "0") : (lesson || "00");
    var data = window.LESSON_DIAGRAMS && (window.LESSON_DIAGRAMS[key] || window.LESSON_DIAGRAMS[lesson]);
    if (!data) {
      showToast("Đang nạp sơ đồ quy trình Bài " + key + "...", 2500);
      return;
    }
    diagModal.querySelector('[data-role="diag-stage"]').textContent = data.stage || ("Bài " + key);
    diagModal.querySelector('[data-role="diag-title"]').textContent = data.title;
    var stepsHtml = (data.steps || []).map(function (st) {
      return (
        '<div class="diag-step-card">' +
          '<div class="ds-num">Bước ' + escapeHtml(st.num) + '</div>' +
          '<div class="ds-title">' + escapeHtml(st.title) + '</div>' +
          '<code>' + escapeHtml(st.formula) + '</code>' +
          '<div>' + escapeHtml(st.note) + '</div>' +
        '</div>'
      );
    }).join("");

    var body = diagModal.querySelector('[data-role="diag-body"]');
    body.innerHTML =
      '<p style="margin:0 0 10px;color:#475569;font-size:14.5px;"><b>Tóm gọn 1 câu:</b> ' + escapeHtml(data.summary) + '</p>' +
      '<div class="diag-svg-box">' + data.svg + '</div>' +
      '<div class="diag-steps-grid">' + stepsHtml + '</div>' +
      '<div class="diag-note-actions">' +
        '<span>📝 Muốn chép lại để ôn nhanh vào Notion / Obsidian / Vở?</span>' +
        '<div class="diag-btns">' +
          '<button type="button" class="diag-copy-btn" data-act="copy-md">📋 Copy ghi chú (Markdown)</button>' +
          '<button type="button" class="diag-dl-btn" data-act="dl-drawio">⬇️ Tải toàn bộ 11 sơ đồ (.drawio)</button>' +
        '</div>' +
      '</div>';

    var copyBtn = body.querySelector('[data-act="copy-md"]');
    if (copyBtn) {
      copyBtn.addEventListener("click", function () {
        copyTextSafe(data.markdownNote || "", "✅ Đã copy bản Note Markdown của Bài " + key + "!");
      });
    }
    var dlDrawio = body.querySelector('[data-act="dl-drawio"]');
    if (dlDrawio) {
      dlDrawio.addEventListener("click", function () {
        ensureBundle(function () {
          var d = window.COURSE_BUNDLE && window.COURSE_BUNDLE.diagrams;
          var xml = d && d["gpt_mini_quy_trinh_tong_the.drawio"];
          if (xml) {
            var blob = new Blob([xml], { type: "application/xml;charset=utf-8" });
            var a = document.createElement("a");
            a.href = URL.createObjectURL(blob);
            a.download = "gpt_mini_quy_trinh_tong_the.drawio";
            document.body.appendChild(a);
            a.click();
            setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 300);
          } else {
            window.location.href = "../diagrams/gpt_mini_quy_trinh_tong_the.drawio";
          }
        });
      });
    }
    diagModal.classList.add("show");
  }

  var toastEl = document.createElement("div");
  toastEl.className = "eng-toast";
  uiRoot.appendChild(toastEl);

  var btnPrev = toolbar.querySelector('[data-act="prev"]');
  var btnNext = toolbar.querySelector('[data-act="next"]');
  var btnPlay = toolbar.querySelector('[data-act="play"]');
  var btnPause = toolbar.querySelector('[data-act="pause"]');
  var btnStop = toolbar.querySelector('[data-act="stop"]');
  var btnReplay = toolbar.querySelector('[data-act="replay"]');
  var waveEl = toolbar.querySelector('[data-role="wave"]');
  var selRate = toolbar.querySelector('[data-act="rate"]');
  var selVoice = toolbar.querySelector('[data-act="voice"]');
  var btnCC = toolbar.querySelector('[data-act="cc"]');
  var btnDiag = toolbar.querySelector('[data-act="diagram"]');
  var btnDeep = toolbar.querySelector('[data-act="deep"]');
  var btnNotes = toolbar.querySelector('[data-act="notes"]');
  var btnRotate = toolbar.querySelector('[data-act="rotate"]');
  var counterEl = toolbar.querySelector('[data-role="counter"]');

  var btnRotatePill = mobileBar.querySelector('[data-act="rotate-pill"]');
  var btnToggleTb = mobileBar.querySelector('[data-act="toggle-tb"]');
  var btnFsPill = mobileBar.querySelector('[data-act="fs-pill"]');

  var idx = 0;
  var playing = false;
  var paused = false;
  var toastTimer = null;
  var fallbackTimer = null;
  var utterQueue = [];
  var utterIdx = 0;
  var speakSessionId = 0;
  var currentUtterance = null;
  var voices = [];
  var warnedNoVi = false;
  var tbMinimized = false;

  // Tự động phát hiện thiết bị di động để bật sẵn chế độ Màn hình ngang (Landscape) tối ưu
  var isMobileDevice = Math.min(window.innerWidth || 1024, window.innerHeight || 768) <= 600 || /Android|iPhone|iPad|iPod|Mobile/i.test(navigator.userAgent || "");
  var savedOrient = "";
  try { savedOrient = sessionStorage.getItem("gpt_mobile_orient") || ""; } catch (e) {}
  var forceLandscape = savedOrient ? (savedOrient === "landscape") : isMobileDevice;
  var isRotated90 = false;

  function showToast(msg, ms) {
    toastEl.textContent = msg;
    toastEl.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      toastEl.classList.remove("show");
    }, ms || 4000);
  }

  function updateOrientationButtons() {
    var rawW = window.innerWidth;
    var rawH = window.innerHeight;
    var inLandscapeView = (rawW >= rawH) || forceLandscape;
    var lbl = inLandscapeView ? "📱 Xem dọc" : "🔄 Xoay ngang";
    if (btnRotatePill) {
      btnRotatePill.textContent = lbl;
      btnRotatePill.classList.toggle("primary-pill", !inLandscapeView);
    }
    if (btnRotate) {
      btnRotate.textContent = lbl;
      btnRotate.classList.toggle("on", forceLandscape);
    }
  }

  function toggleLandscapeMode() {
    var rawW = window.innerWidth;
    var rawH = window.innerHeight;
    if (rawW >= rawH && screen.orientation && screen.orientation.unlock) {
      try { screen.orientation.unlock(); } catch (e) {}
    }
    forceLandscape = !forceLandscape;
    try { sessionStorage.setItem("gpt_mobile_orient", forceLandscape ? "landscape" : "portrait"); } catch (e) {}
    if (forceLandscape && rawW < rawH && screen.orientation && screen.orientation.lock) {
      // Thử khóa xoay ngang phần cứng nếu đang ở chế độ Fullscreen trên Android
      try { screen.orientation.lock("landscape").catch(function () {}); } catch (e) {}
    }
    layout();
    showToast(
      forceLandscape
        ? "🔄 Đã bật chế độ Màn hình ngang! Hãy cầm ngang điện thoại để xem slide rộng toàn màn hình."
        : "📱 Đã chuyển về chế độ Màn hình dọc.",
      3200
    );
  }

  function toggleFullscreen() {
    var docEl = document.documentElement;
    var isFs = document.fullscreenElement || document.webkitFullscreenElement;
    if (!isFs) {
      var req = docEl.requestFullscreen || docEl.webkitRequestFullscreen;
      if (req) {
        try {
          var p = req.call(docEl);
          if (p && p.then) {
            p.then(function () {
              if (forceLandscape && screen.orientation && screen.orientation.lock) {
                try { screen.orientation.lock("landscape").catch(function () {}); } catch (e) {}
              }
              setTimeout(layout, 120);
            }).catch(function () {});
          }
        } catch (e) {}
      } else {
        // Trên iOS Safari không hỗ trợ Fullscreen API cho div: bật xoay ngang + thu gọn thanh dưới để tối đa không gian
        if (!forceLandscape) forceLandscape = true;
        tbMinimized = true;
        document.body.classList.add("tb-minimized");
        if (btnToggleTb) btnToggleTb.textContent = "👁️ Hiện thanh dưới";
        layout();
        showToast("📱 Đã mở rộng tối đa khung Slide cho màn hình điện thoại!", 2800);
      }
    } else {
      var exit = document.exitFullscreen || document.webkitExitFullscreen;
      if (exit) {
        try { exit.call(document); } catch (e) {}
      }
      setTimeout(layout, 120);
    }
  }

  function layout() {
    if (isRender) return;
    var vv = window.visualViewport;
    var rawW = vv && vv.width ? Math.round(vv.width) : window.innerWidth;
    var rawH = vv && vv.height ? Math.round(vv.height) : window.innerHeight;

    // Nếu người dùng bật forceLandscape mà điện thoại đang cầm dọc (rawW < rawH),
    // ta xoay toàn bộ khung #eng-stage 90 độ để biến chiều dài điện thoại thành chiều ngang của slide!
    isRotated90 = forceLandscape && (rawW < rawH);
    document.body.classList.toggle("force-landscape", isRotated90);

    var vw = isRotated90 ? rawH : rawW;
    var vh = isRotated90 ? rawW : rawH;

    if (isRotated90) {
      stage.style.width = vw + "px";
      stage.style.height = vh + "px";
    } else {
      stage.style.width = "";
      stage.style.height = "";
    }

    var isCompactLandscape = vh <= 540;
    var isCompactPortrait = !isRotated90 && vw <= 640;
    document.body.classList.toggle("mobile-landscape", isCompactLandscape);
    document.body.classList.toggle("mobile-portrait", isCompactPortrait);

    var padX = 24, padTop = 14, padBot = 68;
    var subVisible = playing && !document.body.classList.contains("sub-off");

    if (isCompactLandscape) {
      padX = 6;
      padTop = 4;
      padBot = tbMinimized ? 6 : 44;
    } else if (isCompactPortrait) {
      padX = 6;
      padTop = 44;
      padBot = tbMinimized ? (subVisible ? 48 : 12) : (subVisible ? 96 : 52);
    } else {
      padX = 24;
      padTop = 14;
      padBot = tbMinimized ? (subVisible ? 52 : 14) : (subVisible ? 108 : 68);
    }

    var availW = Math.max(220, vw - padX * 2);
    var availH = Math.max(150, vh - padTop - padBot);
    var scale = Math.min(availW / W, availH / H);
    var left = Math.round((vw - W * scale) / 2);
    var top = Math.round(padTop + (availH - H * scale) / 2);
    deck.style.transform = "scale(" + scale.toFixed(4) + ")";
    deck.style.left = left + "px";
    deck.style.top = top + "px";
    updateOrientationButtons();
  }

  function getNarration(i) {
    var nar = window.NARRATION;
    if (!nar || !Array.isArray(nar.slides) || !nar.slides[i]) return null;
    return nar.slides[i];
  }

  var LESSON_DEEP_KNOWLEDGE = {
    "00": {
      why: "Mọi mô hình ngôn ngữ lớn (GPT-4, Gemini, Claude) đều quy mọi tác vụ trí tuệ (dịch thuật, viết code, làm thơ, suy luận) về bài toán xác suất có điều kiện: <code>P(chữ_tiếp_theo | các_chữ_trước)</code>.",
      example: "Khi đầu vào là <code>\"Trăm năm trong cõi\"</code>, mô hình tính điểm cho toàn bộ từ điển: <code>P(\"người\") = 0.72</code>, <code>P(\"đời\") = 0.15</code>, <code>P(\"nhân\") = 0.08</code>... rồi lấy mẫu chữ tiếp theo và nối tiếp vào đầu vào.",
      real: "Trong ChatGPT thực tế, mô hình sinh khoảng 40–80 token mỗi giây trên cụm GPU H100 nhờ kỹ thuật lưu bộ nhớ đệm <b>KV-Cache</b> để không phải tính lại các chữ đã đọc."
    },
    "01": {
      why: "Trong AI, dữ liệu văn bản thô phải đi qua chuỗi biến đổi cấu trúc: <code>str</code> (văn bản) → <code>list</code> (danh sách ký tự) → <code>dict</code> (ánh xạ sang mã số) → <code>Tensor</code> (mảng số học nhiều chiều trên GPU).",
      example: "Với câu <code>s = \"Trăm năm\"</code>, lệnh <code>[stoi[c] for c in s]</code> duyệt qua từng ký tự và tra cứu trong thời gian <code>O(1)</code> (tức thì) nhờ bảng băm của <code>dict</code>.",
      real: "Các hệ thống huấn luyện LLM thực tế xử lý hàng tỷ câu văn mỗi giờ nhưng vẫn dùng đúng tư duy ánh xạ <code>dict</code> và vòng lặp xử lý theo lô (batch) mà bạn học ở bài này."
    },
    "02": {
      why: "Mạng nơ-ron chỉ thực hiện được phép nhân ma trận và cộng véc-tơ. Tokenization là chiếc cầu bắt buộc chuyển miền ký hiệu rời rạc (chữ viết) sang miền số nguyên liên tục.",
      example: "Character-level (126 ký tự): từ <code>\"người\"</code> tốn 5 token <code>[78, 71, 110, 119, 73]</code>. Còn Subword BPE của GPT-4 gộp cả cụm thành 1 token duy nhất <code>[54821]</code>, giúp nén độ dài câu ngắn lại 4–5 lần.",
      real: "Tại sao chia 90% Train / 10% Val? Vì mô hình có hàng triệu tham số rất dễ 'nhớ mặt thuộc lòng' văn bản tập Train. Tập Val đóng vai trò đề thi kín để phát hiện ngay khi mô hình bắt đầu học vẹt."
    },
    "03": {
      why: "Bigram là mô hình Markov bậc 1: giả định chữ tiếp theo chỉ phụ thuộc vào đúng 1 chữ liền trước <code>P(x_t | x_{t-1})</code>. Đây là cột mốc nền tảng để đo đạc bất kỳ mô hình phức tạp nào sau này.",
      example: "Nếu chữ trước là <code>'t'</code> xuất hiện 3.919 lần trong tập huấn luyện Truyện Kiều, trong đó cặp <code>'th'</code> xuất hiện 1.060 lần (và cặp <code>'t '</code> dấu cách 1.175 lần), thì xác suất <code>P('h' | 't') ≈ 27%</code>. Điểm phạt (Loss) cho dự đoán này là <code>-ln(0.27) = 1.31</code>, và trung bình toàn tập kiểm tra đạt <code>Loss ≈ 2.27</code>.",
      real: "Tại sao không mở rộng bảng đếm lên 10 chữ (10-gram)? Vì với 126 ký tự, bảng đếm cần <code>126^10 ≈ 10^21</code> ô nhớ (lớn hơn mọi ổ cứng trên Trái Đất) — gọi là 'Lời nguyền số chiều' (Curse of Dimensionality)."
    },
    "04": {
      why: "Thay vì đếm thủ công, mạng nơ-ron khởi tạo bảng trọng số <code>W</code> ngẫu nhiên rồi dùng đạo hàm (Gradient) của hàm mất mát <code>Cross-Entropy</code> để tự động tinh chỉnh các con số sau mỗi bước.",
      example: "Giả sử chữ đúng là <code>'m'</code> nhưng mô hình chỉ đoán <code>p = 0.05</code> → Điểm phạt <code>Loss = -ln(0.05) = 3.0</code>. Thuật toán <code>loss.backward()</code> tính độ dốc và tăng trọng số của <code>'m'</code> lên theo công thức: <code>w_mới = w_cũ - lr * độ_dốc</code>.",
      real: "Hàm tối ưu <b>AdamW</b> mà bạn chạy trong Colab chính là thuật toán tiêu chuẩn đang dùng để huấn luyện GPT-4, LLaMA và Claude hiện nay."
    },
    "05": {
      why: "Nếu chỉ dùng mã số nguyên (ví dụ <code>a=12, ă=45</code>), khoảng cách số học không phản ánh sự giống nhau về ngữ âm/ngữ nghĩa. Embedding biến mỗi token thành một véc-tơ <code>d</code> chiều học được.",
      example: "Khi biểu diễn mỗi ký tự bằng véc-tơ 24 chiều, tích vô hướng <code>dot(v_a, v_ă)</code> sẽ lớn (gần nhau trên bản đồ), giúp mạng MLP dễ dàng suy luận: nếu câu thơ hợp với nguyên âm <code>a</code> thì cũng có thể hợp với <code>ă</code>.",
      real: "Trong GPTMini của ta, <code>n_embd = 192</code> chiều. Trong GPT-3, mỗi token được biểu diễn bởi một véc-tơ <code>12.288</code> chiều chứa đựng cả sắc thái ngữ pháp, ngữ nghĩa và ngữ cảnh văn hóa."
    },
    "06": {
      why: "Mạng MLP ghép cứng các vị trí nên không biết chọn lọc thông tin ở xa. Cơ chế <b>Scaled Dot-Product Attention</b> cho phép mỗi vị trí tự động tìm kiếm và gom thông tin từ bất kỳ vị trí nào trước đó.",
      example: "Công thức cốt lõi: <code>Attention(Q,K,V) = softmax((Q @ K^T) / sqrt(d_k) + Mask) @ V</code>. Chia cho <code>sqrt(d_k)</code> giúp điểm số không bị quá lớn làm hàm <code>softmax</code> bị bão hòa (mất đạo hàm).",
      real: "Nhờ chạy nhiều đầu (Multi-Head) song song, một đầu Attention có thể học luật hiệp vần chữ thứ 6 câu lục với chữ thứ 6 câu bát, trong khi đầu khác học quy tắc thanh bằng – trắc!"
    },
    "07": {
      why: "Khi xếp chồng nhiều tầng Attention + FeedForward, đạo hàm dễ bị triệt tiêu (Vanishing Gradient). Hai phát minh cứu cánh là <b>Residual Connection</b> (cộng tắt <code>x + f(x)</code>) và <b>Pre-LayerNorm</b>.",
      example: "Tổng số tham số của GPTMini (~1.8M) gồm: Bảng Embedding <code>126×192</code> + 4 tầng Transformer Block (mỗi tầng có Q,K,V projection <code>192×192×3</code>, Output <code>192×192</code>, và MLP mở rộng gấp 4 lần <code>192→768→192</code>).",
      real: "Kiến trúc <code>Block</code> bạn vừa code trong Bài 07 giống 95% kiến trúc lõi của GPT-2/GPT-3. Khác biệt chỉ là các hãng công nghệ tăng <code>n_layer</code> lên 96 tầng và huấn luyện trên hàng nghìn GPU."
    },
    "08": {
      why: "Mô hình sau khi học văn bản thô (Pre-training) chỉ là 'cỗ máy viết tiếp văn bản' (Document Completer). Muốn biến nó thành trợ lý biết vâng lời và an toàn, phải qua <b>SFT</b> và <b>RLHF</b>.",
      example: "Khi sinh chữ với <code>Temperature = T</code>, ta tính <code>softmax(logits / T)</code>. Nếu <code>T = 0.2</code>, đỉnh xác suất nhọn hoắt (an toàn nhưng lặp); nếu <code>T = 1.5</code>, phân phối phẳng ra (sáng tạo nhưng dễ sai luật).",
      real: "Hiện tượng <b>Hallucination</b> (AI bịa chuyện) xảy ra vì hàm mục tiêu của LLM là tối đa hóa độ hợp lý về mặt ngôn ngữ (plausibility) chứ không có cơ chế kiểm chứng sự thật (fact-checking) nội tại."
    }
  };

  function openDeepDive(slideIndex) {
    var item = getNarration(slideIndex);
    var title = item && item.title ? item.title : "Slide " + (slideIndex + 1);
    var text = item && item.text ? item.text : "";
    var linfo = LESSON_DEEP_KNOWLEDGE[lesson] || LESSON_DEEP_KNOWLEDGE["00"];
    var sl = slides[slideIndex];
    var codeSample = "";
    var cwEl = null;
    if (sl) {
      cwEl = sl.querySelector(".code-walk");
      var pre = sl.querySelector("pre.code, code");
      if (pre) codeSample = (pre.textContent || "").trim();
    }

    var titleEl = deepModal.querySelector('[data-role="deep-title"]');
    var bodyEl = deepModal.querySelector('[data-role="deep-body"]');
    titleEl.textContent = (cwEl ? "🎓 Bài giảng Giải phẫu Code & Đào sâu · Bài " : "🔬 Đào sâu bản chất · Bài ") + (lesson || "00") + " – " + title;

    var codeLectureHtml = "";
    if (cwEl) {
      var cwLines = Array.prototype.slice.call(cwEl.querySelectorAll(".code-line"));
      var analogyText = cwEl.getAttribute("data-analogy") || "";
      var introText = cwEl.getAttribute("data-intro") || "";
      codeLectureHtml +=
        '<div class="deep-sec" style="border-left-color:#10b981;background:rgba(16,185,129,0.09);">' +
          '<strong>🎓 BÀI GIẢNG GIẢI PHẪU CODE &amp; MÔ PHỎNG CHẠY THỰC TẾ (Dành cho người mới bắt đầu / Non-IT):</strong>' +
          (analogyText ? '<div style="margin:6px 0 8px;padding:8px 12px;background:rgba(56,189,248,0.12);border-radius:8px;color:#e0f2fe;"><b>💡 Ví dụ đời thường dễ hiểu:</b> ' + analogyText + '</div>' : '') +
          (introText ? '<div style="margin-bottom:10px;color:#cbd5e1;">' + introText + '</div>' : '');

      cwLines.forEach(function (ln, idxLn) {
        var cRaw = (ln.getAttribute("data-raw-code") || ln.textContent || "").trim();
        var exp = ln.getAttribute("data-exp") || "";
        var spk = ln.getAttribute("data-spoken") || exp;
        var vars = (ln.getAttribute("data-vars") || "").trim();
        var simIn = ln.getAttribute("data-sim-in") || "";
        var simOp = ln.getAttribute("data-sim-op") || "";
        var simOut = ln.getAttribute("data-sim-out") || "";
        var kwHtml = decodeKeywordsForNonIT(cRaw);
        var extraEx = getRealExampleForLine(slideIdx, idxLn);

        codeLectureHtml +=
          '<div class="lec-step-card">' +
            '<div class="lec-code-chip">' +
              '<div><span style="color:#fbbf24;font-weight:800;margin-right:8px;">Bước ' + (idxLn + 1) + ':</span><code>' + escapeHtml(cRaw) + '</code></div>' +
              '<button type="button" class="lec-speak-line" data-line-idx="' + idxLn + '">🔊 Nghe giảng dòng ' + (idxLn + 1) + '</button>' +
            '</div>' +
            '<div style="color:#f8fafc;margin-bottom:6px;line-height:1.55;">' + exp + '</div>' +
            (extraEx && extraEx.realLife
              ? '<div style="margin-bottom:6px;padding:6px 10px;background:rgba(245,158,11,0.14);border-left:3px solid #fbbf24;border-radius:6px;color:#fde68a;font-size:13.5px;"><b>🌍 Ví dụ đời thực:</b> ' + extraEx.realLife + '</div>'
              : '') +
            (kwHtml ? '<div class="kw-decoder" style="margin-bottom:8px;">' + kwHtml + '</div>' : '') +
            (simIn || simOp || simOut
              ? '<div class="lec-flow-row">' +
                  '<div class="lec-flow-box"><b>📥 1. Nguyên liệu đầu vào</b>' + simIn + '</div>' +
                  '<div class="lec-flow-box"><b>⚙️ 2. Máy tính thao tác</b>' + simOp + '</div>' +
                  '<div class="lec-flow-box"><b>📤 3. Kết quả tạo ra</b>' + simOut + '</div>' +
                '</div>'
              : '') +
            (extraEx && extraEx.liveRun
              ? '<div style="margin-top:6px;font-family:monospace;font-size:12.5px;color:#fde68a;background:#0f172a;padding:5px 10px;border-radius:6px;">▶ Chạy thật Truyện Kiều: ' + extraEx.liveRun + '</div>'
              : '') +
            (vars ? '<div style="margin-top:6px;font-family:monospace;font-size:12.5px;color:#6ee7b7;background:#090d16;padding:6px 10px;border-radius:6px;">📦 Bộ nhớ RAM sau bước ' + (idxLn + 1) + ': ' + escapeHtml(vars.replace(/\n+/g, "  |  ")) + '</div>' : '') +
          '</div>';
      });
      codeLectureHtml += '</div>';
    }

    var html =
      codeLectureHtml +
      '<div class="deep-sec">' +
        '<strong>1. Tổng hợp thuyết minh chi tiết của Slide này:</strong>' +
        '<div>' + (text || "Hãy xem sơ đồ trực quan trên slide.") + '</div>' +
      '</div>' +
      '<div class="deep-sec math">' +
        '<strong>2. Cơ chế Toán học &amp; Kỹ thuật bên dưới (Dành cho người muốn hiểu sâu):</strong>' +
        '<div>' + linfo.why + '</div>' +
        '<div style="margin-top:8px;"><b>Ví dụ định lượng cụ thể:</b> ' + linfo.example + '</div>' +
        (codeSample ? '<div style="margin-top:8px;"><b>Liên hệ biểu thức trong Slide:</b> <code>' + codeSample.slice(0, 140).replace(/</g, "&lt;") + '</code></div>' : '') +
      '</div>' +
      '<div class="deep-sec real">' +
        '<strong>3. Liên hệ thực tế trong ChatGPT / Gemini / Claude:</strong>' +
        '<div>' + linfo.real + '</div>' +
      '</div>';

    bodyEl.innerHTML = html;
    if (cwEl) {
      var cwLinesList = Array.prototype.slice.call(cwEl.querySelectorAll(".code-line"));
      bodyEl.querySelectorAll(".lec-speak-line").forEach(function (btn) {
        btn.addEventListener("click", function () {
          var k = parseInt(btn.getAttribute("data-line-idx"), 10) || 0;
          if (cwEl._activateLine) cwEl._activateLine(k, false);
          var lnEl = cwLinesList[k];
          if (lnEl) {
            speakSingleLineText(lnEl.getAttribute("data-exp") || "", lnEl.getAttribute("data-spoken") || "");
          }
        });
      });
    }
    deepModal.classList.add("show");
  }

  function updateNotes() {
    var item = getNarration(idx);
    var title = item && item.title ? item.title : "Slide " + (idx + 1);
    var text = item && item.text ? item.text : "";
    notesPanel.innerHTML =
      "<h4>📝 Ghi chú · Slide " + (idx + 1) + ": " + title + "</h4>" +
      (text ? "<p>" + text + "</p>" : '<p class="n-empty">Chưa có thuyết minh cho slide này.</p>');
  }

  function syncTimelineProgress(activeSlideIdx, pctWithinSlide) {
    chapterEls.forEach(function (seg, i) {
      seg.classList.toggle("done", i < activeSlideIdx);
      seg.classList.toggle("active", i === activeSlideIdx);
      var fill = seg.querySelector("i");
      if (fill) {
        if (i < activeSlideIdx) fill.style.width = "100%";
        else if (i === activeSlideIdx) fill.style.width = Math.max(8, Math.min(100, pctWithinSlide || 12)) + "%";
        else fill.style.width = "0%";
      }
    });
  }

  function goTo(newIdx, revealAll) {
    var prevSlide = slides[idx];
    var target = Math.max(0, Math.min(count - 1, newIdx));
    if (prevSlide && prevSlide !== slides[target]) {
      prevSlide.classList.remove("video-playing", "has-beat-focus");
      if (window.ANIM_STUDIO) window.ANIM_STUDIO.onSlideLeave(prevSlide);
    }
    idx = target;
    slides.forEach(function (sl, i) {
      sl.classList.toggle("active", i === idx);
      sl.classList.toggle("before", i < idx);
      sl.classList.toggle("video-playing", i === idx && playing && !paused);
      if (i === idx && (revealAll || isRender || playing)) {
        sl.querySelectorAll(".reveal > .rv-hide").forEach(function (el) {
          el.classList.remove("rv-hide");
        });
      }
    });
    counterEl.textContent = (idx + 1) + " / " + count;
    btnPrev.disabled = idx === 0;
    btnNext.disabled = idx === count - 1 && !hasHiddenReveal(slides[idx]);
    if (edgePrev) edgePrev.disabled = btnPrev.disabled;
    if (edgeNext) edgeNext.disabled = btnNext.disabled;
    progBar.style.width = (((idx + 1) / count) * 100).toFixed(2) + "%";
    syncTimelineProgress(idx, playing ? 10 : 100);
    updateNotes();
    if (window.ANIM_STUDIO) {
      window.ANIM_STUDIO.onSlideEnter(slides[idx], { isRender: isRender });
      window.ANIM_STUDIO.setPaused(playing ? paused : false);
    }
    if (!isRender) {
      try {
        history.replaceState(null, "", "#" + (idx + 1));
      } catch (e) {}
    }
  }

  function hasHiddenReveal(sl) {
    return !!sl.querySelector(".reveal > .rv-hide");
  }

  function stepNext() {
    var cur = slides[idx];
    var hidden = cur.querySelector(".reveal > .rv-hide");
    if (hidden && !playing) {
      hidden.classList.remove("rv-hide");
      hidden.classList.add("rv-new");
      btnNext.disabled = idx === count - 1 && !hasHiddenReveal(cur);
      return;
    }
    if (idx < count - 1) {
      if (playing) {
        goTo(idx + 1, true);
        speakCurrentSlide();
      } else {
        goTo(idx + 1, false);
      }
    } else if (playing) {
      stopSpeech();
    }
  }

  function stepPrev() {
    if (idx > 0) {
      if (playing) {
        goTo(idx - 1, true);
        speakCurrentSlide();
      } else {
        goTo(idx - 1, true);
      }
    }
  }

  // Speech synthesis handling + presets
  var VOICE_PRESETS = [
    { id: "female", label: "👩 Giọng Nữ tự nhiên", pitch: 1.08, rateMul: 1.02, prefer: /hoaimy|linh|google|female|nữ/i },
    { id: "male",   label: "👨 Giọng Nam trầm ấm", pitch: 0.84, rateMul: 0.98, prefer: /namminh|an|male|nam/i },
    { id: "fast",   label: "⚡ Giọng Trợ giảng (Nhanh)", pitch: 1.0, rateMul: 1.15, prefer: /natural|online|google/i }
  ];

  function loadVoices() {
    if (!("speechSynthesis" in window)) return;
    var list = window.speechSynthesis.getVoices() || [];
    if (!list.length) return;
    voices = list;
    var prevVal = selVoice.value;
    selVoice.innerHTML = "";
    var viVoices = list.filter(function (v) { return /^vi/i.test(v.lang) || /viet/i.test(v.name); });
    VOICE_PRESETS.forEach(function (p, idxP) {
      var opt = document.createElement("option");
      opt.value = "preset:" + p.id;
      opt.textContent = p.label;
      if (idxP === 0) opt.selected = true;
      selVoice.appendChild(opt);
    });
    viVoices.forEach(function (v) {
      var opt = document.createElement("option");
      opt.value = "voice:" + v.name;
      opt.textContent = "🇻🇳 " + v.name;
      selVoice.appendChild(opt);
    });
    if (prevVal) selVoice.value = prevVal;
  }

  if ("speechSynthesis" in window) {
    loadVoices();
    if (typeof window.speechSynthesis.onvoiceschanged !== "undefined") {
      window.speechSynthesis.onvoiceschanged = loadVoices;
    }
  }

  var VI_PHONETIC_RULES = [
    [/\bAttention Is All You Need\b/gi, "ờ-ten-sừn i-giờ ôn diu nít"],
    [/\bMulti-Head Attention\b/gi, "măn-ti hét ờ-ten-sừn"],
    [/\bSelf-Attention\b/gi, "seo ờ-ten-sừn"],
    [/\bPositional Embedding\b/gi, "pơ-gi-sừn-nồ em-bét-đinh"],
    [/\bToken Embedding\b/gi, "tô-kừn em-bét-đinh"],
    [/\bResidual Connection\b/gi, "ri-gi-đu-ồ cơn-néc-sừn"],
    [/\bTransformer Block\b/gi, "tran-pho-mơ bờ-lốc"],
    [/\bGradient Descent\b/gi, "gờ-ra-đi-ừn đi-xen"],
    [/\bMachine Learning\b/gi, "mờ-sin lơn-ninh"],
    [/\bLearning [Rr]ate\b/g, "lơn-ninh rết"],
    [/\bCross[- ]Entropy\b/gi, "cờ-rót en-trô-pi"],
    [/\bCausal Mask\b/gi, "co-dồ mát"],
    [/\bFeed[- ]Forward\b/gi, "phít pho-guốt"],
    [/\bGoogle Colab\b/gi, "Gu-gồ Cô-láp"],
    [/\bGoogle Drive\b/gi, "Gu-gồ Đờ-rai"],
    [/\bFine[- ]tuning\b/gi, "phai tiu-ninh"],
    [/\bPre[- ]training\b/gi, "pờ-ri trên-ninh"],
    [/\bChange runtime type\b/gi, "chên răn-tham thai"],
    [/\bSave a copy in Drive\b/gi, "sây ờ cóp-pi in Đờ-rai"],
    [/\bblock[ _]size\b/gi, "bờ-lốc sai"],
    [/\bbatch[ _]size\b/gi, "bát sai"],
    [/\bvocab[ _]size\b/gi, "vô-cáp sai"],
    [/\bmax[ _]iters\b/gi, "mắc i-tơ"],
    [/\bn[ _]embd\b/gi, "nờ em-bét"],
    [/\bn[ _]head\b/gi, "nờ hét"],
    [/\bn[ _]layer\b/gi, "nờ lây-ơ"],
    [/\btop[-_ ]k\b/gi, "tóp ca"],
    [/\bChatGPT\b/gi, "Chát Gờ-Pê-Tê"],
    [/\bnanoGPT\b/gi, "na-nô Gờ-Pê-Tê"],
    [/\bGPTMini\b/gi, "Gờ-Pê-Tê mi-ni"],
    [/\bOpenAI\b/gi, "Ô-pừn Ây-Ai"],
    [/\bGPT\b/g, "Gờ-Pê-Tê"],
    [/\bAI\b/g, "Ây-Ai"],
    [/\bML\b/g, "Em-Eo"],
    [/\bNLP\b/g, "En-Eo-Pi"],
    [/\bLLM\b/g, "Eo-Eo-Em"],
    [/\bRLHF\b/g, "A-Eo-Hát-Ép"],
    [/\bSFT\b/g, "Ét-Ép-Tê"],
    [/\bMLP\b/g, "Em-Eo-Pi"],
    [/\bGELU\b/gi, "Gi-Eo-Diu"],
    [/\bBPE\b/g, "Bi-Pi-I"],
    [/\bPCA\b/g, "Pi-Xi-Ây"],
    [/\bGPU\b/g, "Gờ-Pê-U"],
    [/\bCPU\b/g, "Xê-Pê-U"],
    [/\bT4\b/g, "Tê bốn"],
    [/\bColab\b/gi, "Cô-láp"],
    [/\bPython\b/gi, "Pai-thơn"],
    [/\bPyTorch\b/gi, "Pai-tót"],
    [/\bTransformer\b/gi, "Tran-pho-mơ"],
    [/\bAttention\b/gi, "ờ-ten-sừn"],
    [/\bTokenization\b/gi, "tô-kừn-nai-dây-sừn"],
    [/\bTokenizer\b/gi, "tô-kừn-nai-dơ"],
    [/\bTokens\b/gi, "tô-kừn"],
    [/\bToken\b/gi, "tô-kừn"],
    [/\bEmbeddings\b/gi, "em-bét-đinh"],
    [/\bEmbedding\b/gi, "em-bét-đinh"],
    [/\bParameters\b/gi, "pa-ra-mít-tơ"],
    [/\bParameter\b/gi, "pa-ra-mít-tơ"],
    [/\bGradient\b/gi, "gờ-ra-đi-ừn"],
    [/\bLoss\b/gi, "lót"],
    [/\bBigram\b/gi, "bai-gờ-ram"],
    [/\bQuery\b/gi, "que-ri"],
    [/\bKeys\b/gi, "ki"],
    [/\bKey\b/gi, "ki"],
    [/\bValues\b/gi, "va-liu"],
    [/\bValue\b/gi, "va-liu"],
    [/\bSoftmax\b/gi, "sóp-mắc"],
    [/\bLogits\b/gi, "lô-gít"],
    [/\bLayerNorm\b/gi, "lây-ơ nom"],
    [/\bDropout\b/gi, "đờ-róp ao"],
    [/\bResidual\b/gi, "ri-gi-đu-ồ"],
    [/\bLinear\b/gi, "li-ni-ơ"],
    [/\bTemperature\b/gi, "tem-pơ-rơ-chơ"],
    [/\bOverfitting\b/gi, "ô-vơ-phít-tinh"],
    [/\bHallucination\b/gi, "ha-lu-xi-nây-sừn"],
    [/\bAutoregressive\b/gi, "o-tô-ri-gờ-rét-xíp"],
    [/\bAdamW\b/gi, "A-đam đắp-bồ-diu"],
    [/\bOptimizer\b/gi, "óp-ti-mai-dơ"],
    [/\bBackward\b/gi, "bách-guốt"],
    [/\bForward\b/gi, "pho-guốt"],
    [/\bGenerate\b/gi, "gien-nơ-rết"],
    [/\bEncode\b/gi, "en-cốt"],
    [/\bDecode\b/gi, "đi-cốt"],
    [/\bTensor\b/gi, "ten-xơ"],
    [/\bMatrix\b/gi, "mây-trích"],
    [/\bVector\b/gi, "véc-tơ"],
    [/\bHeatmap\b/gi, "hít-máp"],
    [/\bNotebook\b/gi, "nốt-búc"],
    [/\bCheckpoint\b/gi, "chếch-poi"],
    [/\bDataset\b/gi, "đa-ta-sét"],
    [/\bBatch\b/gi, "bát"],
    [/\bContext\b/gi, "con-tếch"],
    [/\bEpoch\b/gi, "ê-pốc"],
    [/\bIteration\b/gi, "i-tơ-rây-sừn"],
    [/\bRuntime\b/gi, "răn-tham"],
    [/\bShift\b/gi, "Síp"],
    [/\bEnter\b/gi, "En-tơ"],
    [/\bSpace\b/gi, "Sờ-pây"],
    [/\bList Comprehension\b/gi, "lít com-pờ-ri-hen-sừn"],
    [/\bString to Integer\b/gi, "sờ-trinh tu in-ti-giơ"],
    [/\bInteger to String\b/gi, "in-ti-giơ tu sờ-trinh"],
    [/\bNegative Log Likelihood\b/gi, "nê-ga-típ lốc lai-li-hút"],
    [/\bScaled Dot-Product\b/gi, "sờ-kêu đót pờ-rô-đắc"],
    [/\bSupervised Fine-Tuning\b/gi, "su-pơ-vai phai tiu-ninh"],
    [/\bReward Model\b/gi, "ri-guốt mô-đồ"],
    [/\bDocument Completer\b/gi, "đốc-kiu-mừn com-pờ-lít-tơ"],
    [/\bScaling Laws\b/gi, "sờ-kêu-linh lo"],
    [/\bNameError\b/gi, "nêm e-rơ"],
    [/\bKeyError\b/gi, "ki e-rơ"],
    [/\bIndexError\b/gi, "in-đếch e-rơ"],
    [/\bSyntaxError\b/gi, "sin-tắc e-rơ"],
    [/\bTypeError\b/gi, "thai e-rơ"],
    [/\btrain_data\b/gi, "trên đa-ta"],
    [/\bval_data\b/gi, "van đa-ta"],
    [/\bget_batch\b/gi, "gét bát"],
    [/\bmasked_fill\b/gi, "mát phiu"],
    [/\bstate_dict\b/gi, "sờ-tết đích"],
    [/\bcross_entropy\b/gi, "cờ-rót en-trô-pi"],
    [/\bzero_grad\b/gi, "di-rô gờ-rát"],
    [/\brequires_grad\b/gi, "ri-quai-ơ gờ-rát"],
    [/\btoken_emb\b/gi, "tô-kừn em-bét"],
    [/\bpos_emb\b/gi, "pốt em-bét"],
    [/\bten_ban\b/gi, "tên bạn"],
    [/\bcau_chao\b/gi, "câu chào"],
    [/\bgoi_y\b/gi, "gợi ý"],
    [/\btu_hien_tai\b/gi, "từ hiện tại"],
    [/\btu_tiep\b/gi, "từ tiếp"],
    [/\bcau_tho\b/gi, "câu thơ"],
    [/\bco_gpu\b/gi, "có Gờ-Pê-U"],
    [/\bds_tu\b/gi, "danh sách từ"],
    [/\bma_chu_T\b/gi, "mã chữ Tê"],
    [/\bma_so_1\b/gi, "mã số 1"],
    [/\bma_so_2\b/gi, "mã số 2"],
    [/\bdem_chu\b/gi, "đếm chữ"],
    [/\bvan_ban\b/gi, "văn bản"],
    [/\bbang_dem\b/gi, "bảng đếm"],
    [/\bket_qua\b/gi, "kết quả"],
    [/\bso_cap_luc_bat\b/gi, "số cặp lục bát"],
    [/\bis_available\b/gi, "i-giờ ơ-vai-lơ-bồ"],
    [/\bget_device_name\b/gi, "gét đi-vai nêm"],
    [/\bregister_buffer\b/gi, "rê-gít-tơ bắp-phơ"],
    [/\bload_state_dict\b/gi, "lốt sờ-tết đích"],
    [/\bestimate_loss\b/gi, "ét-ti-mết lót"],
    [/\bnum_samples\b/gi, "năm sam-pồ"],
    [/\bkeepdim\b/gi, "kíp-đim"],
    [/\btranspose\b/gi, "tran-xờ-pâu"],
    [/\bModuleList\b/gi, "mô-đun lít"],
    [/\bSequential\b/gi, "si-quen-sồ"],
    [/\bReLU\b/gi, "Rê-Lu"],
    [/\bTanh\b/gi, "tanh"],
    [/\bTrue\b/g, "Tru"],
    [/\bFalse\b/g, "Phôn"],
    [/\bcuda\b/gi, "cu-đa"],
    [/\bso_cau\b/gi, "số câu"],
    [/\btac_gia\b/gi, "tác giả"],
    [/\bbang_so\b/gi, "bảng số"],
    [/\bma_hoa\b/gi, "mã hóa"],
    [/\bgiai_ma\b/gi, "giải mã"],
    [/\bvariable\b/gi, "ve-ri-ơ-bồ"],
    [/\bdictionary\b/gi, "đích-sừn-nơ-ri"],
    [/\bfunction\b/gi, "phăng-sừn"],
    [/\bstring\b/gi, "sờ-trinh"],
    [/\binteger\b/gi, "in-ti-giơ"],
    [/\bfloat\b/gi, "phờ-lốt"],
    [/\bappend\b/gi, "ơ-pen"],
    [/\bsorted\b/gi, "sọt-tựt"],
    [/\breturn\b/gi, "ri-tơn"],
    [/\bimport\b/gi, "im-pọt"],
    [/\brange\b/gi, "rên"],
    [/\bshape\b/gi, "sếp"],
    [/\bzeros\b/gi, "di-rô"],
    [/\bones\b/gi, "goăn"],
    [/\brandn\b/gi, "ran-đờn"],
    [/\brandint\b/gi, "ran-in"],
    [/\btril\b/gi, "triu"],
    [/\bsqrt\b/gi, "xờ-que rút"],
    [/\bitem\b/gi, "ai-tầm"],
    [/\bstep\b/gi, "sờ-tép"],
    [/\bsave\b/gi, "sây"],
    [/\bload\b/gi, "lốt"],
    [/\bhead\b/gi, "hét"],
    [/\bheads\b/gi, "hét"],
    [/\bblock\b/gi, "bờ-lốc"],
    [/\bblocks\b/gi, "bờ-lốc"],
    [/\bmodel\b/gi, "mô-đồ"],
    [/\blayer\b/gi, "lây-ơ"],
    [/\bvocab\b/gi, "vô-cáp"],
    [/\bvocabulary\b/gi, "vô-cáp-biu-lơ-ri"],
    [/\bsubword\b/gi, "sắp-guốt"],
    [/\blaplace\b/gi, "la-pờ-lát"],
    [/\bunicode\b/gi, "iu-ni-cốt"],
    [/\bchar\b/gi, "cha"],
    [/\bchars\b/gi, "cha"],
    [/\bcode\b/gi, "cốt"],
    [/\bfile\b/gi, "phai"],
    [/\bmenu\b/gi, "mê-nu"],
    [/\bchip\b/gi, "chíp"],
    [/\bcard\b/gi, "cạc"],
    [/\bweb\b/gi, "guép"],
    [/\bemail\b/gi, "i-meo"],
    [/\binternet\b/gi, "in-tơ-nét"],
    [/\bslide\b/gi, "sờ-lai"],
    [/\bquiz\b/gi, "quýt"],
    [/\bdef\b/gi, "đép"],
    [/\blen\b/gi, "len"],
    [/\bset\b/gi, "sét"],
    [/\bfor\b/gi, "pho"],
    [/\bin\b/gi, "in"],
    [/\bnn\b/gi, "en-en"],
    [/\bpt\b/gi, "pi-ti"],
    [/\blist\b/gi, "lít"],
    [/\bdict\b/gi, "đích"],
    [/\bprint\b/gi, "pờ-rin"],
    [/\btorch\b/gi, "tót"],
    [/\bmultinomial\b/gi, "măn-ti-nô-mi-ồ"],
    [/\bstoi\b/gi, "ét-ti-ô-ai"],
    [/\bitos\b/gi, "ai-ti-ô-ét"]
  ];

  function toVietnamesePhonetic(str) {
    if (!str) return "";
    var out = str
      .replace(/#/g, " dấu thăng ")
      .replace(/\(\.\.\.\)/g, " ")
      .replace(/\(\)/g, " ")
      .replace(/\{ *\}|\[\]/g, " rỗng ")
      .replace(/[{}[\]]/g, " ")
      .replace(/→|➔/g, " suy ra ")
      .replace(/==/g, " bằng ")
      .replace(/!=/g, " khác ")
      .replace(/\+=/g, " cộng thêm ");
    for (var i = 0; i < VI_PHONETIC_RULES.length; i++) {
      out = out.replace(VI_PHONETIC_RULES[i][0], VI_PHONETIC_RULES[i][1]);
    }
    out = out.replace(/_/g, " ");
    return out;
  }

  function splitSentences(text) {
    if (!text) return [];
    // Bảo vệ dấu ba chấm lửng (...) bên trong ngoặc hoặc giữa câu khỏi bị cắt nhầm
    var safe = text.replace(/\.\.\./g, "…");
    var parts = safe.match(/[^.!?]+[.!?]+(?=\s|$)|[^.!?]+$/g) || [text];
    var out = [];
    parts.forEach(function (p) {
      var s = p.trim();
      if (s) out.push(s);
    });
    return out;
  }

  function getSelectedVoiceConfig() {
    if (!voices.length) loadVoices();
    var viVoices = voices.filter(function (v) { return /^vi/i.test(v.lang) || /viet/i.test(v.name); });
    var val = selVoice.value || "preset:female";
    var pitch = 1.0, rateMul = 1.0, chosen = null;

    if (val.indexOf("preset:") === 0) {
      var pid = val.slice(7);
      var preset = VOICE_PRESETS.filter(function (p) { return p.id === pid; })[0] || VOICE_PRESETS[0];
      pitch = preset.pitch;
      rateMul = preset.rateMul;
      for (var i = 0; i < viVoices.length; i++) {
        if (preset.prefer.test(viVoices[i].name)) { chosen = viVoices[i]; break; }
      }
      if (!chosen && viVoices.length) chosen = viVoices[0];
    } else if (val.indexOf("voice:") === 0) {
      var vname = val.slice(6);
      for (var j = 0; j < voices.length; j++) {
        if (voices[j].name === vname) { chosen = voices[j]; break; }
      }
    }
    if (!chosen && viVoices.length) chosen = viVoices[0];
    return { voice: chosen, pitch: pitch, rateMul: rateMul };
  }

  function clearSpeakingFocus() {
    document.querySelectorAll(".speaking-focus").forEach(function (el) {
      el.classList.remove("speaking-focus");
    });
    document.querySelectorAll(".has-beat-focus").forEach(function (el) {
      el.classList.remove("has-beat-focus");
    });
  }

  var VI_WORD_NUM_MAP = {
    "một": 1, "nhất": 1, "đầu": 1,
    "hai": 2,
    "ba": 3,
    "bốn": 4, "tư": 4,
    "năm": 5,
    "sáu": 6,
    "bảy": 7,
    "tám": 8
  };

  function highlightStepForSentence(sentenceIndex, totalSentences, sentenceText) {
    clearSpeakingFocus();
    var sl = slides[idx];
    if (!sl) return;
    var sTxt = sentenceText || "";
    var cw = sl.querySelector(".code-walk");
    if (cw && cw._activateLine && cw._lineCount) {
      var lineMatch = sTxt.match(/(?:dòng|bước)(?:\s+số|\s+lệnh|\s+thứ)?\s*(\d+|một|nhất|hai|ba|bốn|tư|năm|sáu|bảy|tám)/i);
      var lineIdx = -1;
      if (lineMatch) {
        var token = lineMatch[1].toLowerCase();
        var num = VI_WORD_NUM_MAP[token] || parseInt(token, 10) || 1;
        lineIdx = Math.max(0, Math.min(cw._lineCount - 1, num - 1));
      } else if (sentenceIndex === 0) {
        lineIdx = 0;
      } else {
        lineIdx = Math.min(cw._lineCount - 1, Math.max(0, sentenceIndex - 1));
      }
      cw._activateLine(lineIdx, false);
      return;
    }

    var rawTargets = Array.prototype.slice.call(
      sl.querySelectorAll(".flow > .step, .cards > .card, .hc-step, .hand-calc > p, ul.bullets > li, ol.bullets > li, .quiz ol > li, table tbody tr, .two-col > div, .analogy, .tip, .warning, .curious, .hand-calc")
    );
    // Chỉ giữ các phần tử lá (không chứa phần tử con khác trong danh sách) để tránh highlight cả khung lớn làm lệch nhịp câu đọc
    var targets = rawTargets.filter(function (el) {
      return !rawTargets.some(function (other) {
        return other !== el && el.contains(other);
      });
    });
    if (!targets.length) return;

    var matchedTarget = null;
    var stepMatch = sTxt.match(/(?:bước|phương án|ý|cột|hàng|mục)(?:\s+số|\s+thứ)?\s*(\d+|một|nhất|đầu|hai|ba|bốn|tư|năm|sáu|A|B|C|D)\b/i);
    if (stepMatch) {
      var tok = stepMatch[1];
      var stepNum = 0;
      if (/^[ABCD]$/i.test(tok)) {
        stepNum = tok.toUpperCase().charCodeAt(0) - 64;
      } else {
        stepNum = VI_WORD_NUM_MAP[tok.toLowerCase()] || parseInt(tok, 10) || 0;
      }
      if (stepNum >= 1 && stepNum <= targets.length) {
        matchedTarget = targets[stepNum - 1];
      }
    }
    if (!matchedTarget) {
      var targetIdx = Math.min(targets.length - 1, Math.floor((sentenceIndex / Math.max(1, totalSentences)) * targets.length));
      matchedTarget = targets[targetIdx];
    }
    if (matchedTarget) {
      matchedTarget.classList.add("speaking-focus");
      var parentGroup = matchedTarget.closest(".cards, .flow");
      if (parentGroup) parentGroup.classList.add("has-beat-focus");
    }
  }

  function cancelTimersAndSpeech() {
    speakSessionId++;
    clearTimeout(fallbackTimer);
    fallbackTimer = null;
    currentUtterance = null;
    clearSpeakingFocus();
    if ("speechSynthesis" in window) {
      try { window.speechSynthesis.cancel(); } catch (e) {}
    }
  }

  function setSubtitle(txt) {
    if (txt) {
      subBox.textContent = txt;
      subBox.classList.add("show");
    } else {
      subBox.textContent = "";
      subBox.classList.remove("show");
    }
  }

  function speakSingleLineText(displayTxt, spokenTxt) {
    cancelTimersAndSpeech();
    if (!displayTxt) return;
    setSubtitle(displayTxt);
    var mySession = speakSessionId;
    var baseRate = parseFloat(selRate.value) || 1.0;
    var vcfg = getSelectedVoiceConfig();
    var voice = vcfg.voice;
    var rate = Math.min(2.0, Math.max(0.5, baseRate * vcfg.rateMul));
    var pitch = vcfg.pitch;
    var hasVi = voice && (/^vi/i.test(voice.lang) || /viet/i.test(voice.name));
    if (!("speechSynthesis" in window) || !hasVi) return;
    fallbackTimer = setTimeout(function () {
      if (mySession !== speakSessionId) return;
      try {
        var u = new SpeechSynthesisUtterance(toVietnamesePhonetic(spokenTxt || displayTxt));
        currentUtterance = u;
        u.lang = (voice && voice.lang) ? voice.lang : "vi-VN";
        if (voice) u.voice = voice;
        u.rate = rate;
        u.pitch = pitch || 1.0;
        window.speechSynthesis.speak(u);
      } catch (e) {}
    }, 80);
  }

  function jumpSpeechToCodeLine(lineIdx) {
    var sl = slides[idx];
    var cw = sl ? sl.querySelector(".code-walk") : null;
    if (!cw) return;
    var cwLines = Array.prototype.slice.call(cw.querySelectorAll(".code-line"));
    if (!cwLines[lineIdx]) return;
    if (playing && !paused && utterQueue && utterQueue.length) {
      // Nếu đang phát thuyết minh tự động, nhảy ngay hàng đợi đọc tới dòng học viên vừa bấm!
      var targetQueueIdx = -1;
      for (var q = 0; q < utterQueue.length; q++) {
        if (utterQueue[q] && utterQueue[q].lineIdx === lineIdx && q > 0) {
          targetQueueIdx = q;
          break;
        }
      }
      if (targetQueueIdx >= 0) {
        cancelTimersAndSpeech();
        utterIdx = targetQueueIdx;
        var mySession = speakSessionId;
        var baseRate = parseFloat(selRate.value) || 1.0;
        var vcfg = getSelectedVoiceConfig();
        var voice = vcfg.voice;
        var rate = Math.min(2.0, Math.max(0.5, baseRate * vcfg.rateMul));
        var pitch = vcfg.pitch;
        var hasVi = voice && (/^vi/i.test(voice.lang) || /viet/i.test(voice.name));
        if (!("speechSynthesis" in window) || !hasVi) {
          runNextFallbackChunk(rate, mySession);
        } else {
          fallbackTimer = setTimeout(function () {
            if (mySession !== speakSessionId) return;
            runNextSpeechChunk(voice, rate, pitch, mySession);
          }, 90);
        }
      }
    }
  }

  function speakCurrentSlide() {
    cancelTimersAndSpeech();
    if (!playing) return;

    var item = getNarration(idx);
    var sl = slides[idx];
    var cw = sl ? sl.querySelector(".code-walk") : null;

    // ĐỒNG BỘ TUYỆT ĐỐI 100% CHO CÁC SLIDE HƯỚNG DẪN CODE (.code-walk):
    // Câu mở đầu (Intro) + Từng dòng code (Dòng 1 -> Dòng K) khớp 1-1 giữa:
    // (1) Dòng code đang sáng, (2) Khung Giải thích & Sân khấu mô phỏng bên phải, (3) Phụ đề dưới đáy, và (4) Giọng đọc tiếng Việt chuẩn!
    if (cw) {
      var cwLines = Array.prototype.slice.call(cw.querySelectorAll(".code-line"));
      if (cwLines.length) {
        var h2El = sl.querySelector("h2");
        var slideTitle = h2El ? h2El.textContent.trim() : (item && item.title ? item.title : "Hướng dẫn code");
        utterQueue = [];
        var introDisp = (cw.getAttribute("data-intro") || "").trim() || ("🎯 " + slideTitle + " — Chúng ta cùng chạy thử và quan sát từng dòng lệnh hoạt động nhé!");
        var introSpoken = (cw.getAttribute("data-intro-spoken") || "").trim() || toVietnamesePhonetic(introDisp);
        utterQueue.push({
          display: introDisp,
          spoken: introSpoken,
          lineIdx: 0
        });
        cwLines.forEach(function (ln, idxLn) {
          var exp = (ln.getAttribute("data-exp") || "").trim();
          var spk = (ln.getAttribute("data-spoken") || "").trim() || toVietnamesePhonetic(exp);
          utterQueue.push({
            display: exp,
            spoken: spk,
            lineIdx: idxLn
          });
        });
        utterIdx = 0;
        var mySessionCw = speakSessionId;
        var baseRateCw = parseFloat(selRate.value) || 1.0;
        var vcfgCw = getSelectedVoiceConfig();
        var voiceCw = vcfgCw.voice;
        var rateCw = Math.min(2.0, Math.max(0.5, baseRateCw * vcfgCw.rateMul));
        var pitchCw = vcfgCw.pitch;
        var hasViCw = voiceCw && (/^vi/i.test(voiceCw.lang) || /viet/i.test(voiceCw.name));
        if (!("speechSynthesis" in window) || !hasViCw) {
          runNextFallbackChunk(rateCw, mySessionCw);
        } else {
          fallbackTimer = setTimeout(function () {
            if (mySessionCw !== speakSessionId) return;
            runNextSpeechChunk(voiceCw, rateCw, pitchCw, mySessionCw);
          }, 120);
        }
        return;
      }
    }

    var text = item && item.text ? item.text.trim() : "";
    var spokenRaw = item && item.spoken ? item.spoken.trim() : text;
    if (!text) {
      setSubtitle("");
      fallbackTimer = setTimeout(function () {
        if (playing && !paused) advanceAfterSlide();
      }, 2500);
      return;
    }

    var textSentences = splitSentences(text);
    var spokenSentences = splitSentences(spokenRaw);
    utterQueue = textSentences.map(function (tSent, idxS) {
      return {
        display: tSent,
        spoken: spokenSentences[idxS] || toVietnamesePhonetic(tSent)
      };
    });
    utterIdx = 0;
    var mySession = speakSessionId;
    var baseRate = parseFloat(selRate.value) || 1.0;
    var vcfg = getSelectedVoiceConfig();
    var voice = vcfg.voice;
    var rate = Math.min(2.0, Math.max(0.5, baseRate * vcfg.rateMul));
    var pitch = vcfg.pitch;
    var hasViVoice = voice && (/^vi/i.test(voice.lang) || /viet/i.test(voice.name));

    if (!("speechSynthesis" in window) || !hasViVoice) {
      if (!warnedNoVi) {
        warnedNoVi = true;
        showToast("Trình duyệt chưa có giọng đọc tiếng Việt (vi-VN). Đang chạy chế độ phụ đề tự động.", 4500);
      }
      runNextFallbackChunk(rate, mySession);
      return;
    }

    fallbackTimer = setTimeout(function () {
      if (mySession !== speakSessionId) return;
      runNextSpeechChunk(voice, rate, pitch, mySession);
    }, 120);
  }

  function runNextFallbackChunk(rate, mySession) {
    if (!playing || paused || mySession !== speakSessionId) return;
    if (utterIdx >= utterQueue.length) {
      clearSpeakingFocus();
      advanceAfterSlide(mySession);
      return;
    }
    var curSentIdx = utterIdx;
    var pair = utterQueue[utterIdx++];
    var sentence = typeof pair === "object" ? pair.display : pair;
    setSubtitle(sentence);
    syncTimelineProgress(idx, Math.round(((curSentIdx + 1) / Math.max(1, utterQueue.length)) * 100));
    if (window.ANIM_STUDIO && slides[idx]) {
      window.ANIM_STUDIO.onBeat(slides[idx], curSentIdx, utterQueue.length);
    }
    if (typeof pair === "object" && typeof pair.lineIdx === "number") {
      var cwF = slides[idx] && slides[idx].querySelector(".code-walk");
      if (cwF && cwF._activateLine) cwF._activateLine(pair.lineIdx, false);
    } else {
      highlightStepForSentence(curSentIdx, utterQueue.length, sentence);
    }
    var words = sentence.split(/\s+/).filter(Boolean).length;
    var ms = Math.max(2200, Math.round((words / (2.5 * rate)) * 1000));
    fallbackTimer = setTimeout(function () {
      runNextFallbackChunk(rate, mySession);
    }, ms);
  }

  function runNextSpeechChunk(voice, rate, pitch, mySession) {
    if (!playing || paused || mySession !== speakSessionId) return;
    if (utterIdx >= utterQueue.length) {
      clearSpeakingFocus();
      advanceAfterSlide(mySession);
      return;
    }
    var curSentIdx = utterIdx;
    var pair = utterQueue[utterIdx++];
    var sentence = typeof pair === "object" ? pair.display : pair;
    var rawSpoken = typeof pair === "object" ? pair.spoken : pair;
    setSubtitle(sentence);
    syncTimelineProgress(idx, Math.round(((curSentIdx + 1) / Math.max(1, utterQueue.length)) * 100));
    if (window.ANIM_STUDIO && slides[idx]) {
      window.ANIM_STUDIO.onBeat(slides[idx], curSentIdx, utterQueue.length);
    }
    if (typeof pair === "object" && typeof pair.lineIdx === "number") {
      var cwS = slides[idx] && slides[idx].querySelector(".code-walk");
      if (cwS && cwS._activateLine) cwS._activateLine(pair.lineIdx, false);
    } else {
      highlightStepForSentence(curSentIdx, utterQueue.length, sentence);
    }
    try {
      var spokenSentence = toVietnamesePhonetic(rawSpoken);
      var u = new SpeechSynthesisUtterance(spokenSentence);
      currentUtterance = u;
      u.lang = (voice && voice.lang) ? voice.lang : "vi-VN";
      if (voice) u.voice = voice;
      u.rate = rate;
      u.pitch = pitch || 1.0;
      var finished = false;
      var finishSentence = function () {
        if (finished || mySession !== speakSessionId) return;
        finished = true;
        fallbackTimer = setTimeout(function () {
          if (playing && !paused && mySession === speakSessionId) {
            runNextSpeechChunk(voice, rate, pitch, mySession);
          }
        }, 320);
      };
      u.onend = finishSentence;
      u.onerror = function (ev) {
        if (ev && (ev.error === "canceled" || ev.error === "interrupted")) return;
        finishSentence();
      };
      window.speechSynthesis.speak(u);
    } catch (e) {
      runNextFallbackChunk(rate, mySession);
    }
  }

  function advanceAfterSlide(mySession) {
    if (!playing || (mySession && mySession !== speakSessionId)) return;
    if (idx < count - 1) {
      // Nghỉ 1.3 giây sau khi đọc xong câu cuối của slide trước khi sang slide mới
      fallbackTimer = setTimeout(function () {
        if (!playing || paused || (mySession && mySession !== speakSessionId)) return;
        goTo(idx + 1, true);
        speakCurrentSlide();
      }, 1300);
    } else {
      stopSpeech();
      showToast("🎉 Đã hoàn thành thuyết minh toàn bộ bài học!", 3500);
    }
  }

  function startSpeech() {
    playing = true;
    paused = false;
    document.body.classList.add("playing");
    if (waveEl) waveEl.classList.add("live");
    if (window.ANIM_STUDIO) window.ANIM_STUDIO.setPaused(false);
    layout();
    btnPause.textContent = "⏸ Tạm dừng";
    goTo(idx, true);
    speakCurrentSlide();
  }

  function togglePause() {
    if (!playing) return;
    paused = !paused;
    btnPause.textContent = paused ? "▶ Tiếp tục" : "⏸ Tạm dừng";
    if (waveEl) waveEl.classList.toggle("live", !paused);
    if (slides[idx]) slides[idx].classList.toggle("video-playing", !paused);
    if (window.ANIM_STUDIO) window.ANIM_STUDIO.setPaused(paused);
    if (paused) {
      clearTimeout(fallbackTimer);
      if ("speechSynthesis" in window) {
        try { window.speechSynthesis.pause(); } catch (e) {}
      }
    } else {
      if ("speechSynthesis" in window && window.speechSynthesis.paused) {
        try { window.speechSynthesis.resume(); } catch (e) {}
      } else {
        utterIdx = Math.max(0, utterIdx - 1);
        var mySession = speakSessionId;
        var baseRate = parseFloat(selRate.value) || 1.0;
        var vcfg = getSelectedVoiceConfig();
        var voice = vcfg.voice;
        var rate = Math.min(2.0, Math.max(0.5, baseRate * vcfg.rateMul));
        var hasViVoice = voice && (/^vi/i.test(voice.lang) || /viet/i.test(voice.name));
        if (hasViVoice) runNextSpeechChunk(voice, rate, vcfg.pitch, mySession);
        else runNextFallbackChunk(rate, mySession);
      }
    }
  }

  function stopSpeech() {
    playing = false;
    paused = false;
    cancelTimersAndSpeech();
    setSubtitle("");
    if (waveEl) waveEl.classList.remove("live");
    if (slides[idx]) slides[idx].classList.remove("video-playing");
    if (window.ANIM_STUDIO) window.ANIM_STUDIO.setPaused(false);
    syncTimelineProgress(idx, 100);
    document.body.classList.remove("playing");
    layout();
  }

  // Toolbar & Mobile Quick-Bar events
  btnPrev.addEventListener("click", stepPrev);
  btnNext.addEventListener("click", stepNext);
  if (edgePrev) edgePrev.addEventListener("click", stepPrev);
  if (edgeNext) edgeNext.addEventListener("click", stepNext);
  btnPlay.addEventListener("click", startSpeech);
  btnPause.addEventListener("click", togglePause);
  btnStop.addEventListener("click", stopSpeech);
  if (btnReplay) {
    btnReplay.addEventListener("click", function () {
      if (window.ANIM_STUDIO && slides[idx]) {
        window.ANIM_STUDIO.replay(slides[idx]);
      }
      if (playing) {
        goTo(idx, true);
        speakCurrentSlide();
      }
    });
  }
  selRate.addEventListener("change", function () {
    if (playing) speakCurrentSlide();
  });
  selVoice.addEventListener("change", function () {
    if (playing) speakCurrentSlide();
  });
  if (btnCC) {
    btnCC.addEventListener("click", function () {
      var off = document.body.classList.toggle("sub-off");
      btnCC.classList.toggle("on", !off);
      layout();
    });
  }
  if (btnDiag) {
    btnDiag.addEventListener("click", function () {
      openLessonDiagram();
    });
  }
  if (btnDeep) {
    btnDeep.addEventListener("click", function () {
      openDeepDive(idx);
    });
  }
  btnNotes.addEventListener("click", function () {
    var open = notesPanel.classList.toggle("show");
    btnNotes.classList.toggle("on", open);
  });
  if (btnRotate) {
    btnRotate.addEventListener("click", toggleLandscapeMode);
  }
  if (btnRotatePill) {
    btnRotatePill.addEventListener("click", toggleLandscapeMode);
  }
  if (btnToggleTb) {
    btnToggleTb.addEventListener("click", function () {
      tbMinimized = !tbMinimized;
      document.body.classList.toggle("tb-minimized", tbMinimized);
      btnToggleTb.textContent = tbMinimized ? "👁️ Hiện thanh dưới" : "👁️ Ẩn thanh dưới";
      layout();
    });
  }
  if (btnFsPill) {
    btnFsPill.addEventListener("click", toggleFullscreen);
  }

  // Keyboard navigation
  window.addEventListener("keydown", function (e) {
    if (e.target && (e.target.tagName === "INPUT" || e.target.tagName === "SELECT" || e.target.tagName === "TEXTAREA")) return;
    if (e.key === "Escape" && diagModal.classList.contains("show")) {
      diagModal.classList.remove("show");
      return;
    }
    if (e.key === "Escape" && deepModal.classList.contains("show")) {
      deepModal.classList.remove("show");
      return;
    }
    if (e.key === "ArrowRight" || e.key === "PageDown" || e.key === " ") {
      e.preventDefault();
      stepNext();
    } else if (e.key === "ArrowLeft" || e.key === "PageUp") {
      e.preventDefault();
      stepPrev();
    } else if (e.key === "Home") {
      e.preventDefault();
      goTo(0, false);
    } else if (e.key === "End") {
      e.preventDefault();
      goTo(count - 1, true);
    } else if (e.key === "n" || e.key === "N") {
      btnNotes.click();
    } else if (e.key === "Escape" && playing) {
      stopSpeech();
    }
  });

  // Vuốt (Swipe) chuyển slide thông minh: hỗ trợ cả màn hình thường lẫn màn hình xoay ngang 90 độ trên điện thoại
  var touchStartX = null;
  var touchStartY = null;
  deck.addEventListener("touchstart", function (e) {
    if (e.touches && e.touches.length === 1) {
      touchStartX = e.touches[0].clientX;
      touchStartY = e.touches[0].clientY;
    }
  }, { passive: true });
  deck.addEventListener("touchend", function (e) {
    if (touchStartX === null || !e.changedTouches || !e.changedTouches.length) return;
    var dx = e.changedTouches[0].clientX - touchStartX;
    var dy = e.changedTouches[0].clientY - touchStartY;
    touchStartX = null;
    touchStartY = null;
    if (isRotated90) {
      // Khi khung #eng-stage xoay 90° theo chiều kim đồng hồ: vuốt dọc theo thân máy chính là vuốt ngang trên slide
      if (Math.abs(dy) > 42 && Math.abs(dy) > Math.abs(dx)) {
        if (dy < 0) stepNext();
        else stepPrev();
      }
    } else {
      if (Math.abs(dx) > 42 && Math.abs(dx) > Math.abs(dy)) {
        if (dx < 0) stepNext();
        else stepPrev();
      }
    }
  }, { passive: true });

  window.addEventListener("resize", layout);
  window.addEventListener("orientationchange", function () {
    setTimeout(layout, 60);
    setTimeout(layout, 240);
    setTimeout(layout, 500);
  });
  if (window.visualViewport) {
    window.visualViewport.addEventListener("resize", layout);
  }
  window.addEventListener("beforeunload", stopSpeech);

  // Initial slide resolution
  var startSlide = 0;
  if (params.get("slide")) {
    startSlide = Math.max(0, (parseInt(params.get("slide"), 10) || 1) - 1);
  } else if (window.location.hash) {
    var h = parseInt(window.location.hash.replace("#", ""), 10);
    if (!isNaN(h) && h >= 1) startSlide = h - 1;
  }

  deck.classList.add("ready");
  if (window.ANIM_STUDIO) {
    window.ANIM_STUDIO.mountAll(deck);
  }
  layout();
  goTo(startSlide, isRender);

  if (!isRender && isMobileDevice && forceLandscape && window.innerWidth < window.innerHeight) {
    setTimeout(function () {
      showToast("📱 Đã tự động bật Chế độ Màn hình ngang cho điện thoại! Hãy cầm ngang máy (hoặc bấm '📱 Xem dọc' ở góc trên).", 4200);
    }, 400);
  }

  if (isRender) {
    document.body.dataset.ready = "1";
  }

  window.DECK = {
    count: count,
    go: function (n) {
      var target = (typeof n === "number" && n >= 1) ? n - 1 : 0;
      goTo(target, true);
      document.body.dataset.ready = "1";
    }
  };
})();
