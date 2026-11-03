/**
 * Afii-Grammarly Frontend Engine
 * Implements client-side Cushitic Levenshtein distance,
 * live text backdrop highlighting, and one-click replacement.
 */

// Embed baseline high-frequency Sidaamu Afoo dictionary & morphology
let SIDAAMU_DICTIONARY = new Set([
  // School, literature & language
  "rosu", "fooliishshuwatenniiti", "qinaawinoho", "mitte", "mittenti", "fooliishsho",
  "dirimu", "garinni", "mitto", "guulchonna", "tonaa", "sette", "woy", "lame", "roso",
  "amaddino", "nabbambanninna", "macciishshinanni", "niwaawe", "shiqqino", "tenne",
  "ummano", "fooliishshote", "guulchinni", "sirtinote", "shiqqinoti", "qaranna",
  "cinaancho", "amado", "rosaanonnita", "sidaamu", "afii", "dandoo", "afuullaanchonna",
  "borreessammite", "egenno", "dhaabbachishshannote", "kuri", "aana", "xawinonekkiri",
  "heerirowoy", "oosichone", "woy", "rosiisaanonsa", "hattono", "irkisa",
  "dandiitinanni", "gara", "xama", "maxaafa", "borro", "qajeelfama", "rosaano",
  "nabbamba", "nabbawanno", "macciisha", "macciishsha", "borreessa", "borreessanno",
  
  // Numbers
  "mite", "lame", "sase", "shole", "onte", "lee", "lamala", "sette", "honse", "tonne",
  
  // Verbs & common vocabulary
  "heedhanno", "heera", "daanna", "maranno", "danno", "iti", "agura", "afanno",
  "afaa", "lao", "laea", "haadho", "haadha", "assa", "assanno", "kullanni", "kula",
  "keere", "keereho", "keerunni", "faaro", "ficho", "ficheechambalaalla", "luwa",
  "woma", "motichoha", "ama", "anna", "rodoo", "beetto", "beetti", "ooso", "mancho",
  "manna", "mannu", "barra", "hashsha", "soodo", "hawaro", "saate", "buna", "hawaassa"
]);

// Automatically generate case-inflected forms (Hawassa University agglutinative morphology)
const SUFFIXES = ["ho", "te", "nni", "tenni", "ra", "wa", "nna", "ti", "hono", "teno"];
const baseWords = Array.from(SIDAAMU_DICTIONARY);
baseWords.forEach(w => {
  SUFFIXES.forEach(suf => {
    if (!w.endsWith(suf)) {
      SIDAAMU_DICTIONARY.add(w + suf);
    }
  });
});

// Try to fetch expanded external lexicon if present
fetch('../data/sidaamu_lexicon.json')
  .then(res => res.json())
  .then(data => {
    Object.keys(data).forEach(w => SIDAAMU_DICTIONARY.add(w.toLowerCase()));
    document.getElementById('status-text').textContent = `Qixxaawino • ${SIDAAMU_DICTIONARY.size.toLocaleString()}+ qaale noo`;
  })
  .catch(() => {
    // Uses pre-loaded embedded dictionary
    document.getElementById('status-text').textContent = `Qixxaawino • ${SIDAAMU_DICTIONARY.size.toLocaleString()}+ qaale noo`;
  });

// DOM Elements
const editor = document.getElementById('editor');
const backdrop = document.getElementById('backdrop');
const highlights = document.getElementById('highlights');
const suggestionsList = document.getElementById('suggestions-list');
const emptyState = document.getElementById('empty-state');
const issueBadge = document.getElementById('issue-badge');
const statWords = document.getElementById('stat-words');
const statIssues = document.getElementById('stat-issues');
const autocompleteBar = document.getElementById('autocomplete-bar');
const autocompleteChips = document.getElementById('autocomplete-chips');

// In-memory N-Gram transitions
let NGRAM_BIGRAMS = {};
let currentSuggestions = [];

// Fetch pre-computed N-Gram model
fetch('../data/sidaamu_ngram.json')
  .then(res => res.json())
  .then(model => {
    NGRAM_BIGRAMS = model.bigrams || {};
  })
  .catch(() => {});

// Predictive Autocomplete logic
function updateAutocomplete() {
  const text = editor.value;
  const cursorPos = editor.selectionStart;
  const beforeCursor = text.slice(0, cursorPos);

  // Extract current word prefix being typed
  const match = beforeCursor.match(/([a-zA-Z'’\-]+)$/);
  if (!match) {
    autocompleteBar.style.display = 'none';
    currentSuggestions = [];
    return;
  }

  const prefix = match[1].toLowerCase();
  if (prefix.length < 2) {
    autocompleteBar.style.display = 'none';
    currentSuggestions = [];
    return;
  }

  // Find words in dictionary starting with prefix
  const candidates = [];
  for (const word of SIDAAMU_DICTIONARY) {
    if (word.startsWith(prefix) && word !== prefix) {
      candidates.push(word);
    }
  }

  if (candidates.length === 0) {
    autocompleteBar.style.display = 'none';
    currentSuggestions = [];
    return;
  }

  // Rank by length and bigram probability
  candidates.sort((a, b) => a.length - b.length);
  currentSuggestions = candidates.slice(0, 3);

  // Render chips
  autocompleteChips.innerHTML = currentSuggestions.map((sug, idx) => `
    <button class="chip-suggestion ${idx === 0 ? 'active' : ''}" data-completion="${sug}">
      ${sug} ${idx === 0 ? '<kbd>Tab</kbd>' : ''}
    </button>
  `).join('');

  autocompleteBar.style.display = 'flex';

  // Attach chip click handlers
  autocompleteChips.querySelectorAll('.chip-suggestion').forEach(chip => {
    chip.addEventListener('click', () => {
      applyAutocomplete(chip.getAttribute('data-completion'));
    });
  });
}

function applyAutocomplete(completedWord) {
  const text = editor.value;
  const cursorPos = editor.selectionStart;
  const beforeCursor = text.slice(0, cursorPos);
  const afterCursor = text.slice(cursorPos);

  const match = beforeCursor.match(/([a-zA-Z'’\-]+)$/);
  if (!match) return;

  const prefix = match[1];
  const newBefore = beforeCursor.slice(0, -prefix.length) + completedWord + ' ';
  editor.value = newBefore + afterCursor;
  editor.selectionStart = editor.selectionEnd = newBefore.length;

  autocompleteBar.style.display = 'none';
  currentSuggestions = [];
  analyzeText();
}

// Tab key interceptor for instant Google Docs-style completion
editor.addEventListener('keydown', (e) => {
  if (e.key === 'Tab' && currentSuggestions.length > 0) {
    e.preventDefault();
    applyAutocomplete(currentSuggestions[0]);
  }
});

// Authentic Sidaamu text with realistic typos to demonstrate the tool:
// - "foolisho" -> should be "fooliishsho" (vowel length + gemination)
// - "tonaa sete" -> "sette"
// - "namba" -> should be "nabbamba" (gemination)
// - "dando" -> should be "dandoo" (long vowel)
// - "boressammite" -> should be "borreessammite" (gemination)
const SAMPLE_TEXT = `Rosu foolisho qinaawinoho. Mitte mittenti fooliishsho dirimu garinni mitto guulchonna tonaa sete woy tonaa lame roso amaddino. 
Namba macciishshinanni niwaawe shiqqino. Tenne niwaawe ummano fooliishshote guulchinni sirtinote. 
Shiqqinoti qaranna cinaancho amado rosaanonnita Sidaamu Afii dando, afuullaanchonna boressammite egenno dhaabbachishshannote.`;

// Levenshtein distance with Cushitic weights (vowel length & gemination)
function cushiticDistance(w1, w2) {
  if (w1 === w2) return 0;
  
  // Collapse duplicate letters: if collapsed forms match, it's strictly a vowel length/gemination error!
  const collapse = s => s.replace(/([a-z])\1+/g, '$1');
  if (collapse(w1) === collapse(w2)) {
    return 0.4; // Very low penalty: highly probable intended word!
  }

  const m = w1.length, n = w2.length;
  const dp = Array.from({ length: m + 1 }, () => Array(n + 1).fill(0));
  for (let i = 0; i <= m; i++) dp[i][0] = i;
  for (let j = 0; j <= n; j++) dp[0][j] = j;

  for (let i = 1; i <= m; i++) {
    for (let j = 1; j <= n; j++) {
      const cost = w1[i - 1] === w2[j - 1] ? 0 : 1;
      dp[i][j] = Math.min(
        dp[i - 1][j] + 1,
        dp[i][j - 1] + 1,
        dp[i - 1][j - 1] + cost
      );
    }
  }
  return dp[m][n];
}

// Find closest dictionary suggestions
function getSuggestions(rawWord) {
  const clean = rawWord.toLowerCase();
  let best = [];

  for (const dictWord of SIDAAMU_DICTIONARY) {
    const dist = cushiticDistance(clean, dictWord);
    if (dist <= 1.8) {
      let reason = "Spelling correction";
      const collapse = s => s.replace(/([a-z])\1+/g, '$1');
      if (collapse(clean) === collapse(dictWord)) {
        reason = "Vowel length (aa/a) or consonant doubling (gemination) fix";
      }

      // Preserve casing
      let formatted = dictWord;
      if (rawWord[0] === rawWord[0].toUpperCase() && rawWord.slice(1) === rawWord.slice(1).toLowerCase()) {
        formatted = dictWord[0].toUpperCase() + dictWord.slice(1);
      } else if (rawWord === rawWord.toUpperCase()) {
        formatted = dictWord.toUpperCase();
      }

      best.push({ word: formatted, distance: dist, reason: reason });
    }
  }

  best.sort((a, b) => a.distance - b.distance);
  return best.slice(0, 3);
}

// Analyze current document
function analyzeText() {
  const text = editor.value;
  const wordTokens = [];
  const regex = /\b[a-zA-Z'’\-]+\b/g;
  let match;

  while ((match = regex.exec(text)) !== null) {
    const word = match[0];
    const clean = word.toLowerCase().replace(/['’\-]/g, '');
    
    // Check if word is valid directly or with suffix stripping
    let isValid = SIDAAMU_DICTIONARY.has(clean);
    if (!isValid) {
      for (const suf of SUFFIXES) {
        if (clean.endsWith(suf) && clean.length > suf.length + 2) {
          const stem = clean.slice(0, -suf.length);
          if (SIDAAMU_DICTIONARY.has(stem)) {
            isValid = true;
            break;
          }
        }
      }
    }

    if (!isValid && clean.length > 2) {
      const suggestions = getSuggestions(word);
      if (suggestions.length > 0) {
        wordTokens.push({
          original: word,
          start: match.index,
          end: match.index + word.length,
          suggestions: suggestions
        });
      }
    }
  }

  renderResults(text, wordTokens);
}

// Render UI Highlights and Suggestions
function renderResults(text, issues) {
  // 1. Update stats
  const totalWords = text.trim() ? text.trim().split(/\s+/).length : 0;
  statWords.textContent = `${totalWords.toLocaleString()} qaale`;
  statIssues.textContent = `${issues.length} soro afantino`;
  issueBadge.textContent = `${issues.length} Soro`;

  // 2. Render live backdrop highlights
  if (issues.length === 0) {
    highlights.innerHTML = escapeHtml(text);
    suggestionsList.innerHTML = '';
    suggestionsList.appendChild(emptyState);
    return;
  }

  let highlightedHtml = '';
  let lastIndex = 0;

  issues.forEach(issue => {
    highlightedHtml += escapeHtml(text.substring(lastIndex, issue.start));
    highlightedHtml += `<mark class="typo">${escapeHtml(issue.original)}</mark>`;
    lastIndex = issue.end;
  });
  highlightedHtml += escapeHtml(text.substring(lastIndex));
  highlights.innerHTML = highlightedHtml;

  // 3. Render Suggestion Cards
  suggestionsList.innerHTML = '';
  issues.forEach((issue, idx) => {
    const card = document.createElement('div');
    card.className = 'suggestion-card';

    const topSug = issue.suggestions[0];
    card.innerHTML = `
      <div class="card-header">
        <span class="original-word">${escapeHtml(issue.original)}</span>
        <span class="confidence-tag">${Math.round(Math.max(60, 100 - topSug.distance * 25))}% garaho</span>
      </div>
      <div class="reason-text">${topSug.reason}</div>
      <div class="card-action">
        ${issue.suggestions.map(s => `
          <button class="btn-fix" data-original="${escapeHtml(issue.original)}" data-replacement="${escapeHtml(s.word)}">
            Woyyeessi → <strong>${escapeHtml(s.word)}</strong>
          </button>
        `).join('')}
      </div>
    `;
    suggestionsList.appendChild(card);
  });

  // Attach click-to-fix handlers
  document.querySelectorAll('.btn-fix').forEach(btn => {
    btn.addEventListener('click', (e) => {
      const orig = btn.getAttribute('data-original');
      const repl = btn.getAttribute('data-replacement');
      replaceFirst(orig, repl);
    });
  });
}

// Replace word in editor and re-analyze
function replaceFirst(orig, repl) {
  const currentText = editor.value;
  const regex = new RegExp(`\\b${orig}\\b`);
  editor.value = currentText.replace(regex, repl);
  syncScroll();
  analyzeText();
}

function escapeHtml(str) {
  return str.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

function syncScroll() {
  backdrop.scrollTop = editor.scrollTop;
  backdrop.scrollLeft = editor.scrollLeft;
}

// Event Listeners
editor.addEventListener('input', () => {
  syncScroll();
  analyzeText();
  updateAutocomplete();
});
editor.addEventListener('click', updateAutocomplete);
editor.addEventListener('keyup', (e) => {
  if (['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown'].includes(e.key)) {
    updateAutocomplete();
  }
});
editor.addEventListener('scroll', syncScroll);

document.getElementById('btn-sample').addEventListener('click', () => {
  editor.value = SAMPLE_TEXT;
  syncScroll();
  analyzeText();
});

document.getElementById('btn-clear').addEventListener('click', () => {
  editor.value = '';
  syncScroll();
  analyzeText();
});

document.getElementById('btn-check').addEventListener('click', () => {
  analyzeText();
});

// Run initial check
analyzeText();
