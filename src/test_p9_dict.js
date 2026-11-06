const fs = require('fs');
const mockEl = { value: '', addEventListener: () => {}, innerHTML: '', textContent: '', style: {}, appendChild: () => {}, querySelector: () => ({ textContent: '' }) };
global.window = {};
global.document = { querySelectorAll: () => [], createElement: () => ({ className: '', innerHTML: '', appendChild: () => {}, addEventListener: () => {} }), getElementById: () => mockEl };
eval(fs.readFileSync('C:/Users/HP/.gemini/antigravity/scratch/afii-grammarly/web/lexicon_bundle.js', 'utf8'));
eval(fs.readFileSync('C:/Users/HP/.gemini/antigravity/scratch/afii-grammarly/web/app.js', 'utf8'));

// tanta'ninoommo = tanta'na + -ninoommo (1pl past perfective)
// Check suffix stripping manually
const word = "tanta'ninoommo";
console.log('Direct:', isValidAgglutinativeWord(word));
console.log('Without ninoommo:', isValidAgglutinativeWord("tanta'na"));
console.log('Without noommo:', isValidAgglutinativeWord("tanta'nni"));
console.log('Without oommo:', isValidAgglutinativeWord("tanta'ninoo"));

// What does -ninoommo decompose into?
// L5_PASS_VERB has "ninoommo"? Let's check
// ninoommo = -ni- + -noommo (1pl past)
// Our L5 has: "noommo", "ninoommo"?
console.log('\nL5_PASS_VERB includes ninoommo:', typeof L5_PASS_VERB !== 'undefined' ? L5_PASS_VERB.includes('ninoommo') : 'L5 not accessible');
console.log('L5_PASS_VERB includes noommo:', typeof L5_PASS_VERB !== 'undefined' ? L5_PASS_VERB.includes('noommo') : 'L5 not accessible');
