#!/usr/bin/env node
/**
 * Chuyển file nguồn notebook (notebooks_src/*.nb.txt) thành Jupyter/Colab notebook (.ipynb).
 *
 * Định dạng nguồn:
 *   - Dòng đầu (tùy chọn):  %% meta {"gpu": true, "title": "..."}
 *   - Mỗi cell bắt đầu bằng một dòng phân cách đứng riêng:
 *        %% md      -> cell Markdown (nội dung ghi nguyên văn)
 *        %% code    -> cell Python
 *   - Dòng trống đầu/cuối mỗi cell được cắt bỏ.
 *
 * Cách dùng:
 *   node tools/build_notebooks.js                 # build tất cả
 *   node tools/build_notebooks.js lesson05 lesson06   # chỉ build file có tên bắt đầu bằng các tiền tố này
 */
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');

const ROOT = path.resolve(__dirname, '..');
const SRC = path.join(ROOT, 'notebooks_src');
const OUT = path.join(ROOT, 'notebooks');

function toSourceLines(text) {
  const lines = text.split('\n');
  return lines.map((l, i) => (i < lines.length - 1 ? l + '\n' : l));
}

function trimBlank(lines) {
  let s = 0, e = lines.length;
  while (s < e && lines[s].trim() === '') s++;
  while (e > s && lines[e - 1].trim() === '') e--;
  return lines.slice(s, e);
}

function build(file) {
  const raw = fs.readFileSync(path.join(SRC, file), 'utf8').replace(/^\uFEFF/, '').replace(/\r\n/g, '\n');
  const lines = raw.split('\n');
  let meta = {};
  const cells = [];
  let cur = null;
  lines.forEach((line, idx) => {
    const m = line.match(/^%%\s*(md|code|meta)\b\s*(.*)$/);
    if (m) {
      if (m[1] === 'meta') {
        try { meta = JSON.parse(m[2] || '{}'); }
        catch (e) { throw new Error(`${file}:${idx + 1}: meta JSON không hợp lệ: ${e.message}`); }
        return;
      }
      if (cur) cells.push(cur);
      cur = { type: m[1], lines: [] };
      return;
    }
    if (!cur) {
      if (line.trim() !== '') throw new Error(`${file}:${idx + 1}: nội dung nằm ngoài cell (thiếu "%% md" hoặc "%% code")`);
      return;
    }
    cur.lines.push(line);
  });
  if (cur) cells.push(cur);

  const nbCells = cells.map((c, i) => {
    const src = toSourceLines(trimBlank(c.lines).join('\n'));
    const id = crypto.createHash('md5').update(file + ':' + i).digest('hex').slice(0, 8);
    if (c.type === 'md') return { cell_type: 'markdown', id, metadata: {}, source: src };
    return { cell_type: 'code', id, metadata: {}, execution_count: null, outputs: [], source: src };
  });

  const nb = {
    nbformat: 4,
    nbformat_minor: 5,
    metadata: {
      colab: { provenance: [], toc_visible: true, ...(meta.title ? { name: meta.title } : {}) },
      kernelspec: { name: 'python3', display_name: 'Python 3' },
      language_info: { name: 'python' },
      ...(meta.gpu ? { accelerator: 'GPU', gpuClass: 'standard' } : {}),
    },
    cells: nbCells,
  };
  fs.mkdirSync(OUT, { recursive: true });
  const outName = file.replace(/\.nb\.txt$/, '.ipynb');
  fs.writeFileSync(path.join(OUT, outName), JSON.stringify(nb, null, 1) + '\n', 'utf8');
  console.log(`OK  ${outName}  (${nbCells.length} cells: ${cells.filter(c => c.type === 'md').length} md, ${cells.filter(c => c.type === 'code').length} code)`);
}

const filters = process.argv.slice(2);
if (!fs.existsSync(SRC)) { console.error('Không tìm thấy thư mục notebooks_src/'); process.exit(1); }
const files = fs.readdirSync(SRC).filter(f => f.endsWith('.nb.txt'))
  .filter(f => filters.length === 0 || filters.some(p => f.startsWith(p)))
  .sort();
if (files.length === 0) { console.error('Không có file nào để build.'); process.exit(1); }
let failed = 0;
for (const f of files) {
  try { build(f); } catch (e) { failed++; console.error('LỖI', e.message); }
}
process.exit(failed ? 1 : 0);
