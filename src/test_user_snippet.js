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

// Test 1: The original with the 2 genuine typos (Fichee-Chambalaallu and bursame)
const textWithTypos = `Fichee-Chambalaallu Sidaamu dagata haaro diri ayyaanaati. Kuni ayyaani bayriidi budenna seeru aana uurrinoha ikkanna, ayyaantu doogo la'e diru yanna xawisanno yannara, Sidaamu manni baalunku mini giddo bursame qixxeessiranno. Luwu sirchi giddo geerri songote aana seera kaajjishe mittimma uurrisanno. Oosonna meentu labballu ledo karsame sirba sirbanni, geerru maassi'ranno gede huuccatto assitanno. Kuni budi Sidaamu ayimma albillichora sa'anno gede kaajjado damatte ikkino.`;

mockEl.value = textWithTypos;
let issues = analyzeText();
console.log('--- TEST WITH 2 TYPOS (Fichee-Chambalaallu & bursame) ---');
console.log('ISSUES FOUND:', issues.length);
issues.forEach((iss, i) => {
  console.log(`[${i+1}] Word: "${iss.original}" | Suggestions: ${iss.suggestions.map(s => s.word).join(', ')}`);
});

// Test 2: The canonical corrected passage
const textCorrected = `Fichee-Chambalaalla Sidaamu dagata haaro diri ayyaanaati. Kuni ayyaani bayriidi budenna seeru aana uurrinoha ikkanna, ayyaantu doogo la'e diru yanna xawisanno yannara, Sidaamu manni baalunku mini giddo burisame qixxeessiranno. Luwu sirchi giddo geerri songote aana seera kaajjishe mittimma uurrisanno. Oosonna meentu labballu ledo karsame sirba sirbanni, geerru maassi'ranno gede huuccatto assitanno. Kuni budi Sidaamu ayimma albillichora sa'anno gede kaajjado damatte ikkino.`;

mockEl.value = textCorrected;
issues = analyzeText();
console.log('\n--- TEST WITH CORRECTED CANONICAL TEXT ---');
console.log('ISSUES FOUND:', issues.length);
issues.forEach((iss, i) => {
  console.log(`[${i+1}] Word: "${iss.original}" | Suggestions: ${iss.suggestions.map(s => s.word).join(', ')}`);
});
