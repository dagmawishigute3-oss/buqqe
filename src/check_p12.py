path = r'C:\Users\HP\.gemini\antigravity\scratch\afii-grammarly\web\app.js'
with open(path, 'r', encoding='utf-8') as f:
    text = f.read()

words = ['gordaamo', 'shaaladu', 'shaalado', 'balaxa', 'heewisa', 'bakkalcho', 'bakkalchi']
for w in words:
    print(w, 'in app.js:', f'"{w}"' in text)
