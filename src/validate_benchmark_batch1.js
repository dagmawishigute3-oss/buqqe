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
global.fetch = () => Promise.reject("no network");

eval(fs.readFileSync('web/lexicon_bundle.js', 'utf8'));
eval(fs.readFileSync('web/app.js', 'utf8'));

const benchmark = JSON.parse(fs.readFileSync('data/gold_standard_benchmark.json', 'utf8'));

console.log("==================================================");
console.log("VALIDATING BATCH 1 GOLD TARGETS IN RULE ENGINE");
console.log("==================================================");

let cleanCount = 0;
benchmark.forEach(item => {
  mockEl.value = item.gold_target;
  const issues = analyzeText();
  const ok = issues.length === 0;
  if (ok) cleanCount++;
  console.log(`\n[#${item.id}] "${item.gold_target}"`);
  console.log(`  Issues: ${issues.length} -> ${ok ? '✅ CLEAN' : '⚠️ ISSUES FLAGGED'}`);
  if (issues.length > 0) {
    issues.forEach(iss => console.log(`    - Flagged: "${iss.original}" (isGrammar: ${iss.isGrammar})`));
  }
});

console.log("\n==================================================");
console.log(`Summary: ${cleanCount}/${benchmark.length} Gold Targets 100% Clean`);
console.log("==================================================");
