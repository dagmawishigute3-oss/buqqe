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

const sentences = [
  "Baatto loosi'ranohu baatto seekke shuqune dancha guma afiri.",
  "Ooso mine ado aganninna waasa ittanni no.",
  "Ise bu'llanna burisame seekkite qixxeessitino.",
  "Isi rodoosi hagiirrunni hanqafe keere xa'mi.",
  "Ise amase baxillunni hanqaffe maasso afidhdhino.",
  "Hakimichu fayyimmate qoropho assa hasiissannotata kulino.",
  "Techo Sidaamu dagara bayriidi ayyaanati.",
  "Insa dikko gurmunni hadhe saada hidhdhitino.",
  "Geerru haqqichu woro songote aana seera kaajjishe uurrisi.",
  "Baandeeru aana noohu gordaamu kuuli lowo geeshsha biifanno."
];

console.log('Testing 10 Gold Sentences (101-110)...\n');
let allClean = true;
sentences.forEach((s, idx) => {
  mockEl.value = s;
  const issues = analyzeText();
  if (issues.length === 0) {
    console.log(`[#${101 + idx}] ✅ CLEAN: "${s}"`);
  } else {
    allClean = false;
    console.log(`[#${101 + idx}] ❌ ISSUES (${issues.length}): "${s}"`);
    issues.forEach(iss => console.log(`   -> Word: "${iss.original}" (${iss.isGrammar ? 'Grammar' : 'Spelling'}) | Suggestions: ${iss.suggestions.map(x=>x.word).join(', ')}`));
  }
});

console.log('\nResult: ' + (allClean ? 'ALL 10/10 ARE 100% CLEAN!' : 'Some issues remaining.'));
