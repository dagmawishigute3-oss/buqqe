import re

# 1. Update web/index.html
with open('web/index.html', 'r', encoding='utf-8') as f:
    html = f.read()

html = html.replace('Afii-Grammarly — Sidaamu Afoo Writing & Orthography Assistant', 'Buqqe — Sidaamu Afoo Writing & Orthography Assistant')
html = html.replace('<div class="logo-badge">AF</div>', '<div class="logo-badge">BQ</div>')
html = html.replace('<h1>Afii-Grammarly</h1>', '<h1>Buqqe</h1>')

with open('web/index.html', 'w', encoding='utf-8') as f:
    f.write(html)

# 2. Update web/app.js
with open('web/app.js', 'r', encoding='utf-8') as f:
    app_js = f.read()

app_js = app_js.replace('* Afii-Grammarly Frontend Engine', '* Buqqe Frontend Engine')

with open('web/app.js', 'w', encoding='utf-8') as f:
    f.write(app_js)

# 3. Update README.md
with open('README.md', 'r', encoding='utf-8') as f:
    readme = f.read()

readme = readme.replace('# Afii-Grammarly: Production Orthography & Grammar Concord Assistant for Sidaamu Afoo', '# Buqqe: Production Orthography & Grammar Concord Assistant for Sidaamu Afoo')
readme = readme.replace('> **Afii-Grammarly** is the first production-grade', '> **Buqqe** is the first production-grade')
readme = readme.replace('**Afii-Grammarly** translates these academic principles', '**Buqqe** translates these academic principles')
readme = readme.replace('Afii-Grammarly detects and enforces', 'Buqqe detects and enforces')
readme = readme.replace('afii-grammarly/', 'buqqe/')

with open('README.md', 'w', encoding='utf-8') as f:
    f.write(readme)

print("Successfully rebranded to Buqqe across web/index.html, web/app.js, and README.md")
