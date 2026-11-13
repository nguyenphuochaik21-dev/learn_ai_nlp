const fs = require('fs');
const path = require('path');

const part1 = require('./code_lectures_part1.js');
const part2 = require('./code_lectures_part2.js');
const ALL_LECTURES = Object.assign({}, part1, part2);

function escAttr(s) {
  return String(s || '')
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

let updatedSlidesCount = 0;
let updatedLinesCount = 0;

for (let i = 0; i <= 8; i++) {
  const num = String(i).padStart(2, '0');
  const htmlPath = path.join(__dirname, '..', 'slides', `lesson${num}.html`);
  const narPath = path.join(__dirname, '..', 'narration', `lesson${num}.js`);

  let html = fs.readFileSync(htmlPath, 'utf8');
  const narRaw = fs.readFileSync(narPath, 'utf8');
  const window = {};
  eval(narRaw);
  const narObj = window.NARRATION;

  // Split HTML by <section class="slide
  const parts = html.split(/(?=<section class="slide)/);
  const headerPart = parts[0];
  const slideParts = parts.slice(1);

  if (slideParts.length !== 18 || narObj.slides.length !== 18) {
    throw new Error(`Lesson ${num} mismatch: html=${slideParts.length}, nar=${narObj.slides.length}`);
  }

  const newSlideParts = slideParts.map((slHtml, sIdx) => {
    const slideNum = sIdx + 1;
    const key = `${num}_${slideNum}`;
    const lec = ALL_LECTURES[key];
    if (!lec) {
      if (slHtml.includes('class="code-walk"')) {
        throw new Error(`Missing lecture data for code-walk at ${key}`);
      }
      return slHtml;
    }

    updatedSlidesCount++;

    // Add data-analogy and data-intro to .code-walk
    slHtml = slHtml.replace(
      /<div class="code-walk"[^>]*>/,
      `<div class="code-walk" data-analogy="${escAttr(lec.analogy)}" data-intro="${escAttr(lec.introText)}" data-intro-spoken="${escAttr(lec.introSpoken)}">`
    );

    // Replace each code-line's attributes with rich data-exp, data-spoken, data-sim-in, data-sim-op, data-sim-out
    let lineIdx = 0;
    slHtml = slHtml.replace(
      /<(span|div) class="code-line"\s+data-exp="([^"]*)"\s+data-vars="([^"]*)"[^>]*>/g,
      (fullMatch, tag, oldExp, oldVars) => {
        const lData = lec.lines[lineIdx];
        if (!lData) {
          throw new Error(`Missing line ${lineIdx + 1} in lecture data for ${key}`);
        }
        lineIdx++;
        updatedLinesCount++;
        const cleanVars = oldVars.replace(/</g, '&lt;').replace(/>/g, '&gt;');
        return `<${tag} class="code-line" data-exp="${escAttr(lData.exp)}" data-spoken="${escAttr(lData.spoken)}" data-sim-in="${escAttr(lData.simIn)}" data-sim-op="${escAttr(lData.simOp)}" data-sim-out="${escAttr(lData.simOut)}" data-vars="${cleanVars}">`;
      }
    );

    if (lineIdx !== lec.lines.length) {
      throw new Error(`Line count mismatch at ${key}: replaced=${lineIdx}, expected=${lec.lines.length}`);
    }

    // Update narration object so text and spoken match 1-to-1 with intro + each line
    narObj.slides[sIdx].text = [lec.introText, ...lec.lines.map(l => l.exp)].join(' ');
    narObj.slides[sIdx].spoken = [lec.introSpoken, ...lec.lines.map(l => l.spoken)].join(' ');

    return slHtml;
  });

  let finalHtml = headerPart + newSlideParts.join('');

  // Add cache-busting ?v=4 to CSS and JS references
  finalHtml = finalHtml
    .replace(/href="assets\/engine\.css(?:\?v=\d+)?"/g, 'href="assets/engine.css?v=4"')
    .replace(/src="assets\/engine\.js(?:\?v=\d+)?"/g, 'src="assets/engine.js?v=4"')
    .replace(new RegExp(`src="\\.\\.\\/narration\\/lesson${num}\\.js(?:\\?v=\\d+)?"`, 'g'), `src="../narration/lesson${num}.js?v=4"`);

  fs.writeFileSync(htmlPath, finalHtml, 'utf8');

  // Write updated narration file
  const narOut = `window.NARRATION = ${JSON.stringify(narObj, null, 2)};\n`;
  fs.writeFileSync(narPath, narOut, 'utf8');
}

console.log(`Successfully updated ${updatedSlidesCount} code-walk slides and ${updatedLinesCount} code lines across all 9 lessons!`);
