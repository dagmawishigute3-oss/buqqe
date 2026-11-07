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

// Corrected Passage 16 using confirmed Sidaamu vocabulary: 'marfe' (injection/vaccine) & 'hakimootu' (single -k-)
const text = `Dagate fayyimma agadhate heeshshote qorophpho assa lowo geeshsha hasiissannote. Dhibbu taraawannokki gede oosote marfe aanna, xaginaammete buuxo yannatenni assa dhibeeyye keerunni fayyissanno. Mini giddo xalalate xawado seekkine agadhanna keereho ikkino waye aga fayyimmate kaajjado qara ikkinota hakimootu kultanno.`;

mockEl.value = text;
const issues = analyzeText();
console.log('TOTAL ISSUES FOUND:', issues.length);
issues.forEach((iss, i) => {
  console.log(`[${i+1}] Word: "${iss.original}" | Type: ${iss.isGrammar ? 'Grammar' : 'Spelling'} | Suggestions: ${iss.suggestions.map(s => s.word).join(', ')}`);
});
