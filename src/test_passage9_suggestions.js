const fs = require('fs');
const mockEl = {
  value: '',
  addEventListener: () => {},
  innerHTML: '',
  textContent: '',
  style: {},
  appendChild: () => {},
  querySelector: () => ({ textContent: '' })
};
global.window = {};
global.document = {
  querySelectorAll: () => [],
  createElement: () => ({ className: '', innerHTML: '', appendChild: () => {}, addEventListener: () => {} }),
  getElementById: () => mockEl
};
eval(fs.readFileSync('C:/Users/HP/.gemini/antigravity/scratch/afii-grammarly/web/lexicon_bundle.js', 'utf8'));
eval(fs.readFileSync('C:/Users/HP/.gemini/antigravity/scratch/afii-grammarly/web/app.js', 'utf8'));

const flagged = [
  "Tanta'ninoommo",
  "kaajjinshe",
  "boowirsi'rate",
  "dimokiraasitte",
  "butukkukkinni",
  "biilloonyu",
  "beehaachi",
  "xawadonna",
  "xa'mamooshshu",
  "Bayriidi"
];

console.log('Testing getSuggestions for each flagged word...\n');
for (const word of flagged) {
  const t0 = Date.now();
  const sugg = getSuggestions(word);
  const t1 = Date.now();
  console.log(`"${word}" => ${t1-t0}ms | suggestions: ${sugg.slice(0,3).map(s=>s.word).join(', ')}`);
}
console.log('\nDone.');
