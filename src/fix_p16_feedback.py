path = r'C:\Users\HP\.gemini\antigravity\scratch\afii-grammarly\web\app.js'
with open(path, 'r', encoding='utf-8') as f:
    content = f.read()

# 1. Update doctor lemmas to single 'k' (hakimootu, hakimoota, hakime, hakimcho) per native speaker
old_hakim = '''  // hakkiime / hakkiimootu: "physician / medical practitioners" (hakkiimootu = human nom. pl.)
  "hakkiime", "hakkiimcho", "hakkiimoota", "hakkiimootu", "hakkiimootaho", "hakkiimootara"'''

new_hakim = '''  // hakime / hakimootu: "physician / medical practitioners" (standard single -k- confirmed by native speaker)
  "hakime", "hakimcho", "hakimoota", "hakimootu", "hakimootaho", "hakimootara",
  // marfe: "injection / vaccine / syringe" (standard medical term in everyday use)
  "marfe", "marfete", "marfenni", "marfera"'''

if old_hakim in content:
    content = content.replace(old_hakim, new_hakim)
    print("Updated hakimootu and added marfe")
else:
    print("Could not find old_hakim")

# 2. Remove talaashe (unconfirmed / doubtful borrowing)
old_talaashe = '''  // talaashe: "vaccination / immunization" (health education terminology)
  "talaashe", "talaasho", "talaashenni", "talaashera", "talaashete",\n'''
if old_talaashe in content:
    content = content.replace(old_talaashe, '')
    print("Removed unconfirmed talaashe")
else:
    print("Could not find old_talaashe")

with open(path, 'w', encoding='utf-8') as f:
    f.write(content)
print("Saved web/app.js")
