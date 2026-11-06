const fs = require('fs');
const mockEl = { value: '', addEventListener: () => {}, innerHTML: '', textContent: '', style: {}, appendChild: () => {}, querySelector: () => ({ textContent: '' }) };
global.window = {};
global.document = { querySelectorAll: () => [], createElement: () => ({ className: '', innerHTML: '', appendChild: () => {}, addEventListener: () => {} }), getElementById: () => mockEl };
eval(fs.readFileSync('C:/Users/HP/.gemini/antigravity/scratch/afii-grammarly/web/lexicon_bundle.js', 'utf8'));
eval(fs.readFileSync('C:/Users/HP/.gemini/antigravity/scratch/afii-grammarly/web/app.js', 'utf8'));

// Build a local length map
const lenMap = new Map();
for (const w of SIDAAMU_DICTIONARY) {
  const len = w.length;
  if (!lenMap.has(len)) lenMap.set(len, 0);
  lenMap.set(len, lenMap.get(len) + 1);
}

const words = ["tanta'ninoommo", "kaajjinshe", "dimokiraasitte", "butukkukkinni", "biilloonyu", "beehaachi", "xawadonna", "xa'mamooshshu", "bayriidi"];
for (const w of words) {
  const maxDelta = w.length >= 8 ? 1 : 2;
  let count = 0;
  for (let d = -maxDelta; d <= maxDelta; d++) {
    count += (lenMap.get(w.length + d) || 0);
  }
  console.log(`"${w}" (len=${w.length}, delta=${maxDelta}) => ${count} candidates`);
}
