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

const text = `Kalqete rikerde ama Atileetitte wolqa leddanno xagga korkaatinni yannate geeshsha kiantino.
Atileet Integiriiti Yuniit faajje aassitino garinni Keeniyu Atileetitte Ruut Chipingeetich yannate geeshsha hiittenne heewonnino kiamase faajje assitino.
Maratoonetenni Kalqete Rikerde ama Ruut Chipingeetich Badheessu aganira assinoonni buuxonni Haydirokiloorotiyazaydi yaamamino xagicho afaminoseta faajje assinoonni.
Chipingeetich Itophiyu Atileetitte Tigist Asaffitenni amadante keeshshitino Maraatoonete Kalqete Rikerde 2 saate 9 daqiiqi 56 sekende angasera amadase qaangannite`;

mockEl.value = text;
const issues = analyzeText();
console.log('TOTAL ISSUES FOUND:', issues.length);
issues.forEach((iss, i) => {
  console.log(`[${i+1}] Word: "${iss.original}" | Type: ${iss.isGrammar ? 'Grammar' : 'Spelling'} | Suggestions: ${iss.suggestions.map(s => s.word).join(', ')}`);
});
