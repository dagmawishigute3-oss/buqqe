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

const text = `Ayimmanke diwanteenna, afiinke, budinkenna balchoominke bowiranno kaayyo ruukkiteenna, latishshunninna miinju lophonni badhera gatankenni buximate sakaalinni sanaagamme, hattono polotikunna dagoomitte wolapho hoonge tenne rakkonni fulate wirro sharro assa doorshu nookkita ikkase huwatatenni sai bocu boci sani aleenni ikkitanno yannara qoqqowu mootimmanni tantanamme uminke umonke gashshate assinoommo qaraartino sharronni batinye mannu lubbo, bisunna jajju kakkalo baantanni keeshshine Itophiyu Federaalete Dimokiraasete Rippaabilike Bayriidi Seeri fajjanno garinni assinoonni dagate muronni uminketa qoqqowu mootimma tanta'ninoommoha ikkasinni;`;

mockEl.value = text;
const issues = analyzeText();
console.log('TOTAL ISSUES FOUND:', issues.length);
issues.forEach((iss, i) => {
  console.log(`[${i+1}] Word: "${iss.original}" | Type: ${iss.isGrammar ? 'Grammar' : 'Spelling'} | Suggestions: ${iss.suggestions.map(s => s.word).join(', ')}`);
});
