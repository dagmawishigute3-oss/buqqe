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
  "Ama'ya dikkotenni coommado buuro hidhite daggino.",
  "Geerru coyidhdha geeshsha isi halaale di'afinonkkanni.",
  "Afoonke budinkeranna ayimmankera kaajjado xintote.",
  "Keerancho dagooma kalaqannohu halaaleho.",
  "Rosiisaanchu maxaafa seekkite nabbabbino rosaano galatino.",
  "Ama weese hogge ka'e waasa balete giddo wortino.",
  "Allaalaanchu saada waa agganno gede waayi eela haare hari.",
  "Sagale iibbado ikkitino daafira ooso dittino.",
  "Insa hawarro sayisate Hawaasi baariwa hadhino.",
  "Dagoomu geerru fushshanno seera harunsannonna ayirrisanno."
];

console.log('Testing 10 sentences (111-120)...\n');
sentences.forEach((s, idx) => {
  mockEl.value = s;
  const issues = analyzeText();
  if (issues.length === 0) {
    console.log(`[#${111 + idx}] ✅ CLEAN: "${s}"`);
  } else {
    console.log(`[#${111 + idx}] ❌ ISSUES (${issues.length}): "${s}"`);
    issues.forEach(iss => console.log(`   -> Word: "${iss.original}" (${iss.isGrammar ? 'Grammar' : 'Spelling'}) | Suggestions: ${iss.suggestions.map(x=>x.word).join(', ')}`));
  }
});
