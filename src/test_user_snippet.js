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

const text = `Tanta'ninoommo qoqqowi mootimma seeru aliidimmanna gobboomu mittimma aana rumuxxitino garinni mittimmanke kaajjinshe uminke umonke gashshate, ayimmanke xawisate, afoonke, budenkenna balchoomanke boowirsi'rate hattono daganke latishshu horaameeyye assate hexxo gafa gantannohu mannihiimmittenna dimokiraasitte qoosso butukkukkinni loosu aana hossanno gede qoqqowu mootimma bisubbahu biilloonyu beehaachi xawadonna xa'mamooshshu nooha hattono dagate ollokkino lopho buuxisiisannoha asse uurrisannohu Bayriidi Seeri hee'rinkero ikkinota huwatatenni;`;

mockEl.value = text;
const issues = analyzeText();
console.log('TOTAL ISSUES FOUND:', issues.length);
issues.forEach((iss, i) => {
  console.log(`[${i+1}] Word: "${iss.original}" | Type: ${iss.isGrammar ? 'Grammar' : 'Spelling'} | Suggestions: ${iss.suggestions.map(s => s.word).join(', ')}`);
});
