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
  getElementById: (id) => {
    if (id === 'editor') return mockEditor;
    return {
      value: '',
      addEventListener: () => {},
      innerHTML: '',
      textContent: '',
      style: {},
      appendChild: () => {},
      querySelector: () => ({ textContent: '' })
    };
  }
};
global.fetch = () => Promise.reject("no network");

// Load bundle and app
eval(fs.readFileSync('web/lexicon_bundle.js', 'utf8'));
eval(fs.readFileSync('web/app.js', 'utf8'));

const testCases = [
  {
    name: "UDHR Formal Preamble",
    text: "Baalanku mannu sirchiha kalaqamu ayirrinye hattono hoollannikkinna taalo ikkitino qoossubba ayirrisanna afamooshshe aa kalqete keerira, farcotenna wolaphote damatte ikkasenni;",
    expectedIssues: 0
  },
  {
    name: "Gender Concord Mismatch: tee hiikka haritto",
    text: "tee hiikka haritto",
    expectedIssues: 1
  },
  {
    name: "Valid Masculine Greeting: koo mama hositto",
    text: "koo mama hositto",
    expectedIssues: 0
  },
  {
    name: "Intentional Typo: harita (missing gemination)",
    text: "harita",
    expectedIssues: 1
  },
  {
    name: "Phonotactic Violation: hossootoooooooooooooooo",
    text: "hossootoooooooooooooooo",
    expectedIssues: 1
  },
  {
    name: "Kawachi §4.1 Abstract Noun + Case + Conjunction: Amimmatenna (for motherhood and)",
    text: "Amimmatenna",
    expectedIssues: 0
  }
];

console.log("==================================================");
console.log("RUNNING COMPREHENSIVE LINGUISTIC SUITE");
console.log("==================================================");

let failed = 0;
for (const tc of testCases) {
  mockEditor.value = tc.text;
  const issues = analyzeText();
  const pass = issues.length === tc.expectedIssues;
  console.log(`\nTest: ${tc.name}`);
  console.log(`  Input: "${tc.text}"`);
  console.log(`  Issues count: ${issues.length} (Expected: ${tc.expectedIssues}) -> ${pass ? '✅ PASS' : '❌ FAIL'}`);
  if (issues.length > 0) {
    issues.forEach((iss, i) => {
      console.log(`    Issue #${i+1}: "${iss.original}" (isGrammar: ${iss.isGrammar})`);
      console.log(`      Suggestions:`, iss.suggestions.map(s => `${s.word} (${s.reason})`));
    });
  }
  if (!pass) failed++;
}

console.log(`\n==================================================`);
console.log(`RESULTS: ${testCases.length - failed}/${testCases.length} Passed`);
console.log("==================================================");
