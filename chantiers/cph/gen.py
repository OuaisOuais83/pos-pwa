# usage: python3 gen.py <sortie> <spec1.py> [spec2.py ...]
# Écrit les fiches CPH dans <sortie>/vault/... + _liste.json, pour check.sh.
import os, sys, json, importlib.util
PDF = "CG Contrat Praticien Hospitalier 2026 (A.CPH26.1).pdf"
EMP = "1dfd86e9f0db9a14"
BASE = "CRM GPM/Métier/Produits GPM/Fiches CG/Contrat Praticien Hospitalier"
OUT = os.path.join(sys.argv[1], "vault")
F = []
for sp in sys.argv[2:]:
    spec = importlib.util.spec_from_file_location(os.path.basename(sp)[:-3], sp)
    m = importlib.util.module_from_spec(spec); spec.loader.exec_module(m); F += m.F
F.sort(key=lambda f: int(f["slug"].split()[0]))
files = {}
for f in F:
    L = ["---","type: Fiche CG","theme: Prévoyance",'produit: ["Contrat Praticien Hospitalier"]','contrat: "Notice d\'information Contrat Praticien Hospitalier (A.CPH26.1), contrat collectif G00975080"',
         f'source: "[[{PDF}]]"','edition: "A.CPH26.1, applicable à compter du 1er janvier 2026"',"statut: brouillon","empreintes:",f'  "{PDF}": {EMP}',
         "date: 2026-12-03","maturite: Brouillon","tags:","  - savoir","  - fiche-cg","---",f"# {f['titre']}","",
         "> Fiche tirée de la seule notice d'information du Contrat Praticien Hospitalier (pages 1 à 41 du PDF). Toujours consulter le certificat d'adhésion de l'adhérent : il fixe les garanties et options souscrites, les montants et d'éventuelles dérogations. Chaque affirmation est suivie du texte exact ; en cas de doute, ouvrir le lien.","",
         "## Questions couvertes"] + [f"- {q}" for q in f["questions"]] + ["","## Ce que disent les CG",""]
    for (t, page, label, quote) in f["items"]:
        L += [t,"",f"> [!quote] [[{PDF}#page={page}|{label}]]",f"> {quote}",""]
    if f.get("ambigu"): L += ["## Points ambigus (ne pas trancher seul)"] + [f"- {a}" for a in f["ambigu"]] + [""]
    if f.get("nondit"): L += ["## Ce que les CG ne disent pas"] + [f"- {a}" for a in f["nondit"]] + [""]
    L += ["## À demander à l'adhérent"] + [f"- {a}" for a in f["ademander"]] + [""]
    files[f"{BASE}/CPH {f['slug']}.md"] = "\n".join(L)
for p, c in files.items():
    d = os.path.join(OUT, p); os.makedirs(os.path.dirname(d), exist_ok=True); open(d, "w").write(c)
json.dump(list(files), open(os.path.join(OUT, "_liste.json"), "w"), ensure_ascii=False)
print(len(files), "fiches,", sum(len(f["items"]) for f in F), "citations")
