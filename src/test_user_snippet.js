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

const text = `Rosu mittu mittunku manchira ikkito woyyeessatenna mannihimmate qoossubba hattono dammatte wolapho ayirrinye boowirsate hosannnoha ikka noosi. Hattono babbaxxino sirchi woy amma’no noosa daga mereero sumuu yaa, dandee hee’ranna halamate ayyaana kaajjishannohanna halantino mootimma uurrinsha keere agarate loossanno loossa hala’litanno gede assannonna jawaachishannoha ikka noosi.`;

mockEl.value = text;
const issues = analyzeText();
console.log('TOTAL ISSUES FOUND:', issues.length);
issues.forEach((iss, i) => {
  console.log(`[${i+1}] Word: "${iss.original}" | Type: ${iss.isGrammar ? 'Grammar' : 'Spelling'} | Suggestions: ${iss.suggestions.map(s => s.word).join(', ')}`);
});
