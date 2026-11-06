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

const text = `Qoqqowu faarso Sidaamu dagata sharrote dhagge, woga, hattono albillicho heedhanno kaayyonna ajuuja filiqqissannota ikkite Sidaamu daga ayimmanna gobboomu mittimma hanqaffe amaddanno. Tittirsha seerunni murranni.`;

mockEl.value = text;
const issues = analyzeText();
console.log('TOTAL ISSUES FOUND:', issues.length);
issues.forEach((iss, i) => {
  console.log(`[${i+1}] Word: "${iss.original}" | Type: ${iss.isGrammar ? 'Grammar' : 'Spelling'} | Suggestions: ${iss.suggestions.map(s => s.word).join(', ')}`);
});
