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

const words = [
  "Tanta'ninoommo", "qoqqowi", "mootimma", "seeru", "aliidimmanna",
  "gobboomu", "mittimma", "aana", "rumuxxitino", "garinni",
  "mittimmanke", "kaajjinshe", "uminke", "umonke", "gashshate",
  "ayimmanke", "xawisate", "afoonke", "budenkenna", "balchoomanke",
  "boowirsi'rate", "hattono", "daganke", "latishshu", "horaameeyye",
  "assate", "hexxo", "gafa", "gantannohu", "mannihiimmittenna",
  "dimokiraasitte", "qoosso", "butukkukkinni", "loosu", "hossanno",
  "gede", "qoqqowu", "mootimma", "bisubbahu", "biilloonyu",
  "beehaachi", "xawadonna", "xa'mamooshshu", "nooha", "hattono",
  "dagate", "ollokkino", "lopho", "buuxisiisannoha", "asse",
  "uurrisannohu", "Bayriidi", "Seeri", "hee'rinkero", "ikkinota", "huwatatenni"
];

console.log('Testing words one by one with timing...\n');
for (const word of words) {
  const t0 = Date.now();
  const normalized = word.replace(/[''`]/g, "'");
  const lower = normalized.toLowerCase();
  const valid = isValidAgglutinativeWord(lower);
  const t1 = Date.now();
  if (!valid || (t1 - t0) > 100) {
    console.log(`"${word}" => valid=${valid}, time=${t1-t0}ms`);
  } else {
    console.log(`"${word}" => OK (${t1-t0}ms)`);
  }
}
console.log('\nDone.');
