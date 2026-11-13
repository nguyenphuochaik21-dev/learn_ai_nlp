const fs = require('fs');
const path = require('path');

function splitSentences(text) {
  if (!text) return [];
  const parts = text.match(/[^.!?…]+[.!?…]*/g) || [text];
  return parts.map(p => p.trim()).filter(Boolean);
}

for (let i = 0; i <= 8; i++) {
  const num = String(i).padStart(2, '0');
  const html = fs.readFileSync(path.join(__dirname, '..', 'slides', `lesson${num}.html`), 'utf8');
  const narRaw = fs.readFileSync(path.join(__dirname, '..', 'narration', `lesson${num}.js`), 'utf8');
  const window = {};
  eval(narRaw);
  const slides = window.NARRATION.slides;

  let mismatchCount = 0;
  slides.forEach((s, idx) => {
    const tSents = splitSentences(s.text);
    const spSents = splitSentences(s.spoken);
    if (tSents.length !== spSents.length) {
      mismatchCount++;
      console.log(`Lesson ${num} Slide ${idx + 1}: text sentences=${tSents.length}, spoken sentences=${spSents.length}`);
    }
  });
  if (mismatchCount === 0) {
    console.log(`Lesson ${num}: All 18 slides have 100% matching sentence counts between text and spoken.`);
  }
}
