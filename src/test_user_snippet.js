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

const text = `2017 mixote jeefishshi rippoorte 2018 M.D raga kultanno mixonna mixo jeefinsanni baajjeette shiqqeenna kaajjisha amaalete mini amadino hasaawu sinyubba giddo afantannoreeti.
Wole widoonni amaalete mini 2017 M.D qaru Odiitete rippoorte, Xaphoomu Yoo Mini mixote jeefishshi rippoorte shiqqeenna hasaawa lendeenna babbaxxitino lallawubba aanano hasaawanno yine agarranni.`;

mockEl.value = text;
const issues = analyzeText();
console.log('TOTAL ISSUES FOUND:', issues.length);
issues.forEach((iss, i) => {
  console.log(`[${i+1}] Word: "${iss.original}" | Type: ${iss.isGrammar ? 'Grammar' : 'Spelling'} | Suggestions: ${iss.suggestions.map(s => s.word).join(', ')}`);
});
