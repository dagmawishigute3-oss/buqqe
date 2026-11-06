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

const text = `Qoqqowu baandeerira haanju, waajju, gordaamunna duumu kuuli hee'rannosi. Kuulu ofolla gari aleenni haanja, mereeroho gordaamo, woroonni duumo ikke haanjunna gordaamu qoleno gordaamunna duumu mereero shaaladu waajju kuuli xuruuri hee'ranno. Gordaamu kuuli aana mimmito balaxate heewisantanni leeltannoti sase taalo waajju kuuli beeddahenna hakkuri balaxinohu mittu waajju bakkalchi ofollanno.`;

mockEl.value = text;
const issues = analyzeText();
console.log('TOTAL ISSUES FOUND:', issues.length);
issues.forEach((iss, i) => {
  console.log(`[${i+1}] Word: "${iss.original}" | Type: ${iss.isGrammar ? 'Grammar' : 'Spelling'} | Suggestions: ${iss.suggestions.map(s => s.word).join(', ')}`);
});
