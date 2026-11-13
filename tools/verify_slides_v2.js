const fs = require('fs');

for (let i = 0; i <= 8; i++) {
  const num = String(i).padStart(2, '0');
  const html = fs.readFileSync('slides/lesson' + num + '.html', 'utf8');
  const slideCount = (html.match(/<section\s+class="slide/g) || []).length;
  const codeWalkCount = (html.match(/class="code-walk"/g) || []).length;
  const handCalcCount = (html.match(/class="hand-calc"/g) || []).length;

  const narRaw = fs.readFileSync('narration/lesson' + num + '.js', 'utf8').trim();
  const jsonStr = narRaw.replace(/^window\.NARRATION\s*=\s*/, '').replace(/;\s*$/, '');
  const nar = JSON.parse(jsonStr);

  let missingSpoken = 0;
  nar.slides.forEach(s => {
    if (!s.spoken || !s.text) missingSpoken++;
  });

  console.log(
    `Bài ${num}: ${slideCount} slides | Narration: ${nar.slides.length} ` +
    `(${slideCount === nar.slides.length ? 'KHỚP 100%' : 'LỆCH!'}) | ` +
    `CodeStepper: ${codeWalkCount} | HandCalc: ${handCalcCount} | MissingSpoken: ${missingSpoken}`
  );
}
