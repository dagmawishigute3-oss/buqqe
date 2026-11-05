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

const text = `Itophiyaho mereerimunni Tiraafikete danonni barrunni 14 manni lubbo sa'annotanna 31 manni geeshshira qole ayirritino bisu muso iillitannota doogote tiraafike keeraanchimma biironni afi'noonni taje xawissanno.
Gobbate deerrinni xaaddanno tiraafikete dano 70% ikkanno manni injiitino woy kolishsho doogora iillitanno dano ikkitino gede mashalaqqe qummissanno.
Iillitanno dano mereerinni 85 anga aliiditi oofaanote soronni iillitanno dano ikkitinotanna gattino anga hodhisaanote tekinikete ikkadimma xe'nenninna lekkaasinu doogo taysate korinni ikkinota EBC duddubbino.`;

mockEl.value = text;
const issues = analyzeText();
console.log('TOTAL ISSUES FOUND:', issues.length);
issues.forEach((iss, i) => {
  console.log(`[${i+1}] Word: "${iss.original}" | Type: ${iss.isGrammar ? 'Grammar' : 'Spelling'} | Suggestions: ${iss.suggestions.map(s => s.word).join(', ')}`);
});
