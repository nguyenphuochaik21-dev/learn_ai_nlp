/**
 * tools/generate_bundles_and_quizzes.js
 * 1. Đọc tất cả notebooks/*.ipynb và exercises/*.md, đóng gói vào slides/assets/course_bundle.js
 *    để index.html có thể cho người dùng TẢI XUỐNG TRỰC TIẾP file .ipynb / .md (bằng Blob)
 *    và LÀM BÀI TẬP QUIZ TƯƠNG TÁC ngay trên trang chủ dù mở bằng file://
 * 2. Sinh luôn các trang exercises/lessonXX_quiz.html đẹp mắt, tương tác chấm điểm trực tiếp.
 */
const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..');
const NB_DIR = path.join(ROOT, 'notebooks');
const EX_DIR = path.join(ROOT, 'exercises');
const DIAG_DIR = path.join(ROOT, 'diagrams');
const OUT_JS = path.join(ROOT, 'slides', 'assets', 'course_bundle.js');

const notebooks = {};
for (const f of fs.readdirSync(NB_DIR).filter(x => x.endsWith('.ipynb')).sort()) {
  notebooks[f] = fs.readFileSync(path.join(NB_DIR, f), 'utf8');
}

const quizzes = {};
for (const f of fs.readdirSync(EX_DIR).filter(x => x.endsWith('_quiz.md')).sort()) {
  const raw = fs.readFileSync(path.join(EX_DIR, f), 'utf8').replace(/\r\n/g, '\n');
  quizzes[f] = raw;
}

const diagrams = {};
if (fs.existsSync(DIAG_DIR)) {
  for (const f of fs.readdirSync(DIAG_DIR).filter(x => x.endsWith('.drawio')).sort()) {
    diagrams[f] = fs.readFileSync(path.join(DIAG_DIR, f), 'utf8');
  }
}

const bundleContent =
  "// Tự động sinh bởi tools/generate_bundles_and_quizzes.js\n" +
  "window.COURSE_BUNDLE = " + JSON.stringify({ notebooks, quizzes, diagrams }) + ";\n";

fs.writeFileSync(OUT_JS, bundleContent, 'utf8');
console.log("Đã tạo slides/assets/course_bundle.js (" + Math.round(bundleContent.length / 1024) + " KB)");

// Hàm chuyển Markdown Quiz sang trang HTML tương tác độc lập
function buildQuizHtml(mdFile, mdText) {
  const lines = mdText.split('\n');
  const titleLine = lines.find(l => l.startsWith('# ')) || '# Bài tập Quiz';
  const title = titleLine.replace(/^#\s*/, '').trim();

  // Tách phần câu hỏi và phần đáp án
  const parts = mdText.split(/##\s*✅\s*Đáp án/i);
  const bodyMd = parts[0] || mdText;
  const answerMd = parts[1] ? '## ✅ Đáp án' + parts[1] : '';

  // Tìm đáp án đúng của từng câu từ phần Đáp án (ví dụ: 1. **Đáp án đúng: B** hoặc **1. B**)
  const correctMap = {};
  const ansRegex = /(\d+)\.\s*\*\*[^*]*?([A-D])\*\*/g;
  let m;
  while ((m = ansRegex.exec(answerMd)) !== null) {
    correctMap[parseInt(m[1], 10)] = m[2];
  }

  // Parse từng câu trắc nghiệm
  const qBlocks = bodyMd.split(/###\s+Câu\s+(\d+)[\.:]\s*/i);
  let questionsHtml = '';
  for (let i = 1; i < qBlocks.length; i += 2) {
    const qNum = parseInt(qBlocks[i], 10);
    const block = qBlocks[i + 1] || '';
    const bLines = block.split('\n');
    const qTitle = bLines[0].trim();
    const opts = [];
    for (let j = 1; j < bLines.length; j++) {
      const optMatch = bLines[j].match(/^\s*-\s*\*\*([A-D])\.?\*\*\s*(.+)$/);
      if (optMatch) {
        opts.push({ letter: optMatch[1], text: optMatch[2].trim() });
      }
    }
    if (opts.length > 0) {
      const corr = correctMap[qNum] || 'B';
      questionsHtml += `
      <div class="q-card" data-q="${qNum}" data-correct="${corr}">
        <div class="q-title"><span class="q-badge">Câu ${qNum}</span> ${qTitle}</div>
        <div class="q-opts">
          ${opts.map(o => `
            <button type="button" class="q-opt" data-opt="${o.letter}">
              <span class="opt-let">${o.letter}</span>
              <span>${o.text}</span>
            </button>
          `).join('')}
        </div>
        <div class="q-feedback"></div>
      </div>`;
    } else {
      questionsHtml += `
      <div class="q-card essay">
        <div class="q-title"><span class="q-badge essay">Tự luận · Câu ${qNum}</span> ${qTitle}</div>
        <textarea rows="3" placeholder="Gõ câu trả lời ngắn của bạn vào đây để tự suy ngẫm trước khi xem gợi ý..."></textarea>
      </div>`;
    }
  }

  // Format phần giải thích chi tiết
  const explainHtml = answerMd
    .replace(/^##\s*✅.*$/m, '')
    .trim()
    .split(/\n(?=\d+\.\s*\*\*)/)
    .map(item => {
      const clean = item
        .replace(/\*\*([^*]+)\*\*/g, '<b>$1</b>')
        .replace(/\*([^*]+)\*/g, '<i>$1</i>')
        .replace(/`([^`]+)`/g, '<code>$1</code>')
        .replace(/\n\s*-\s*/g, '<br>• ');
      return `<div class="exp-item">${clean}</div>`;
    }).join('');

  return `<!DOCTYPE html>
<html lang="vi">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${title}</title>
  <style>
    :root {
      --primary: #6366f1; --primary-soft: #eef2ff; --success: #10b981; --success-soft: #ecfdf5;
      --danger: #ef4444; --danger-soft: #fef2f2; --bg: #0f172a; --card: #ffffff; --text: #0f172a;
    }
    * { box-sizing: border-box; font-family: "Be Vietnam Pro", "Segoe UI", system-ui, sans-serif; }
    body { margin: 0; background: #f1f5f9; color: var(--text); line-height: 1.6; }
    header { background: linear-gradient(135deg, #0f172a, #1e1b4b); color: #fff; padding: 32px 20px; text-align: center; }
    header h1 { margin: 8px 0; font-size: 1.8rem; }
    header a { color: #a5b4fc; text-decoration: none; font-weight: 600; }
    .wrap { max-width: 860px; margin: 28px auto 60px; padding: 0 18px; }
    .q-card { background: var(--card); border-radius: 16px; padding: 22px 24px; margin-bottom: 18px; box-shadow: 0 4px 16px rgba(15,23,42,.06); border: 1px solid #e2e8f0; }
    .q-title { font-size: 1.1rem; font-weight: 700; margin-bottom: 14px; }
    .q-badge { display: inline-block; background: var(--primary); color: #fff; padding: 3px 10px; border-radius: 99px; font-size: .85rem; margin-right: 6px; }
    .q-badge.essay { background: #f59e0b; }
    .q-opts { display: grid; gap: 10px; }
    .q-opt { display: flex; align-items: center; gap: 12px; width: 100%; text-align: left; padding: 12px 16px; border: 2px solid #e2e8f0; border-radius: 12px; background: #f8fafc; font-size: 1rem; cursor: pointer; transition: all .15s; }
    .q-opt:hover { border-color: #a5b4fc; background: #fff; }
    .opt-let { width: 32px; height: 32px; border-radius: 8px; background: var(--primary-soft); color: var(--primary); font-weight: 800; display: inline-flex; align-items: center; justify-content: center; flex-shrink: 0; }
    .q-opt.correct { background: var(--success-soft); border-color: var(--success); }
    .q-opt.correct .opt-let { background: var(--success); color: #fff; }
    .q-opt.wrong { background: var(--danger-soft); border-color: var(--danger); }
    .q-opt.wrong .opt-let { background: var(--danger); color: #fff; }
    .q-feedback { margin-top: 10px; font-weight: 600; font-size: .95rem; display: none; }
    textarea { width: 100%; padding: 12px; border: 2px solid #cbd5e1; border-radius: 10px; font-size: 1rem; resize: vertical; }
    .actions { display: flex; gap: 12px; flex-wrap: wrap; margin: 24px 0; }
    .btn { padding: 12px 22px; border-radius: 12px; border: none; font-weight: 700; font-size: 1rem; cursor: pointer; text-decoration: none; display: inline-flex; align-items: center; gap: 8px; }
    .btn-primary { background: var(--primary); color: #fff; }
    .btn-outline { background: #fff; color: #334155; border: 2px solid #cbd5e1; }
    .exp-box { background: #fff; border: 2px solid #10b981; border-radius: 16px; padding: 24px; display: none; margin-top: 20px; }
    .exp-box.show { display: block; }
    .exp-item { padding: 12px 0; border-bottom: 1px dashed #e2e8f0; }
    .exp-item:last-child { border-bottom: 0; }
    code { background: #eef2ff; color: #4338ca; padding: 2px 6px; border-radius: 6px; font-family: Consolas, monospace; }
  </style>
</head>
<body>
  <header>
    <div><a href="../index.html">← Quay lại Trang chủ khóa học</a></div>
    <h1>${title}</h1>
    <p>Bấm chọn đáp án trực tiếp để kiểm tra kết quả ngay lập tức!</p>
  </header>
  <div class="wrap">
    ${questionsHtml}
    <div class="actions">
      <button class="btn btn-primary" id="btnShowAns">👁️ Xem toàn bộ Đáp án &amp; Giải thích chi tiết</button>
      <button class="btn btn-outline" id="btnDownloadMd">⬇️ Tải file bài tập (.md)</button>
      <a class="btn btn-outline" href="../index.html">🏠 Về Trang chủ</a>
    </div>
    <div class="exp-box" id="expBox">
      <h3>✅ Đáp án &amp; Giải thích chi tiết</h3>
      ${explainHtml}
    </div>
  </div>
  <script>
    document.querySelectorAll('.q-card[data-correct]').forEach(function(card) {
      var corr = card.getAttribute('data-correct');
      var fb = card.querySelector('.q-feedback');
      card.querySelectorAll('.q-opt').forEach(function(btn) {
        btn.addEventListener('click', function() {
          var pick = btn.getAttribute('data-opt');
          card.querySelectorAll('.q-opt').forEach(function(b) {
            if (b.getAttribute('data-opt') === corr) b.classList.add('correct');
          });
          fb.style.display = 'block';
          if (pick === corr) {
            btn.classList.add('correct');
            fb.style.color = '#047857';
            fb.textContent = '🎉 Chính xác! Đáp án đúng là ' + corr + '.';
          } else {
            btn.classList.add('wrong');
            fb.style.color = '#b91c1c';
            fb.textContent = '💡 Chưa đúng rồi! Đáp án đúng là ' + corr + ' (xem giải thích ở dưới).';
          }
        });
      });
    });
    document.getElementById('btnShowAns').addEventListener('click', function() {
      document.getElementById('expBox').classList.toggle('show');
    });
    var rawMd = ${JSON.stringify(mdText)};
    document.getElementById('btnDownloadMd').addEventListener('click', function() {
      var blob = new Blob([rawMd], {type: 'text/markdown;charset=utf-8'});
      var a = document.createElement('a');
      a.href = URL.createObjectURL(blob);
      a.download = ${JSON.stringify(mdFile)};
      document.body.appendChild(a);
      a.click();
      a.remove();
    });
  </script>
</body>
</html>`;
}

for (const [f, md] of Object.entries(quizzes)) {
  const htmlFile = f.replace(/\.md$/, '.html');
  fs.writeFileSync(path.join(EX_DIR, htmlFile), buildQuizHtml(f, md), 'utf8');
  console.log("Đã tạo exercises/" + htmlFile);
}
