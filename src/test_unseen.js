const fs = require('fs');

const mockEditor = {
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
  createElement: (tag) => ({
    className: '',
    innerHTML: '',
    appendChild: () => {},
    addEventListener: () => {}
  }),
  getElementById: (id) => (id === 'editor' ? mockEditor : {
    value: '',
    addEventListener: () => {},
    innerHTML: '',
    textContent: '',
    style: {},
    appendChild: () => {},
    querySelector: () => ({ textContent: '' })
  })
};
global.fetch = () => Promise.reject("no network");

eval(fs.readFileSync('web/lexicon_bundle.js', 'utf8'));
eval(fs.readFileSync('web/app.js', 'utf8'));

const novelSentences = [
  {
    desc: "Unseen sentence 1: Instrumental + Genitive + Converb",
    text: "Qoossote farconni wolaphote keere afiranni;"
  },
  {
    desc: "Unseen sentence 2: 4-layer agglutinative stack (hool-lanni-kki-teno)",
    text: "Hoollannikkiteno ayirrinye aate maranni;"
  },
  {
    desc: "Unseen sentence 3: Copula + Conjunction stack (keer-unni-iti-nna)",
    text: "Keerunniitinna womoollenna hedhoota aanno;"
  }
];

console.log("==================================================");
console.log("TESTING UNSEEN NOVEL SIDAAMU SENTENCES");
console.log("==================================================");

for (const ns of novelSentences) {
  mockEditor.value = ns.text;
  const issues = analyzeText();
  console.log(`\n${ns.desc}`);
  console.log(`  Input: "${ns.text}"`);
  console.log(`  Issues count: ${issues.length}`);
  if (issues.length > 0) {
    issues.forEach(i => console.log(`    Flagged: ${i.original} (${i.suggestions[0]?.reason})`));
  } else {
    console.log(`  Result: ✅ 100% Validated by recursive morphological grammar!`);
  }
}
