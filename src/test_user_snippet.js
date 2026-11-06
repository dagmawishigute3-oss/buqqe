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

const text = `Ninke Sidaamu daga sai mittu sani aleenni ikkitanno yannara dana soorri're wirro higanni keeshshinoha miicote gashshoote diigate wole Itophiyu daga ledo assinanni keeshshinoommo kaajjado sharronni miicote gashshooti diigaminoha ikkirono, Itophiyu Federaalete Dimokiraasete Rippaabilike giddo sharronke dhagge, ayimmankenna daganke akkimalsha hedote giddo worinokkinna fajjonke gobbaanni tantanamino qoqqowi giddo cifamme uminke qoqqowu mootimmanni tantanamate qoossonke fuganteenna keeshshankenni;`;

mockEl.value = text;
const issues = analyzeText();
console.log('TOTAL ISSUES FOUND:', issues.length);
issues.forEach((iss, i) => {
  console.log(`[${i+1}] Word: "${iss.original}" | Type: ${iss.isGrammar ? 'Grammar' : 'Spelling'} | Suggestions: ${iss.suggestions.map(s => s.word).join(', ')}`);
});
