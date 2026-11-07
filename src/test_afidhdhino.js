const fs = require('fs');
global.window = {};
const mockEl = { value: '', addEventListener: () => {}, innerHTML: '', textContent: '', style: {}, appendChild: () => {}, querySelector: () => ({ textContent: '' }) };
global.document = { querySelectorAll: () => [], createElement: () => ({ className: '', innerHTML: '', appendChild: () => {}, addEventListener: () => {} }), getElementById: () => mockEl };
eval(fs.readFileSync('C:/Users/HP/.gemini/antigravity/scratch/afii-grammarly/web/lexicon_bundle.js', 'utf8'));
eval(fs.readFileSync('C:/Users/HP/.gemini/antigravity/scratch/afii-grammarly/web/app.js', 'utf8'));

console.log('isValid afidhdhino:', isValidAgglutinativeWord('afidhdhino'));
mockEl.value = 'Ise amase baxillunni hanqaffe maasso afidhdhino.';
const issues = analyzeText();
console.log('Issues found with afidhdhino:', issues.length);
if (issues.length > 0) {
  issues.forEach(iss => console.log('Flagged:', iss.original, 'suggestions:', iss.suggestions));
}
