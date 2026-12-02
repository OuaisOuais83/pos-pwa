# usage: python3 gen.py <sortie> <spec1.py> [spec2.py ...]
# Écrit les fiches Sérénité revenus dans <sortie>/vault/... + _liste.json, pour check.sh.
import os, sys, json, importlib.util
PDF = "CG Sérénité revenus et Protection décès 2026 (A.SR26.1 - A.SRM26.1).pdf"
EMP = "519075d9db20054b"
BASE = "CRM GPM/Métier/Produits GPM/Fiches CG/Sérénité revenus"
OUT = os.path.join(sys.argv[1], "vault")
F = []
for sp in sys.argv[2:]:
    spec = importlib.util.spec_from_file_location(os.path.basename(sp)[:-3], sp)
    m = importlib.util.module_from_spec(spec); spec.loader.exec_module(m); F += m.F
F.sort(key=lambda f: int(f["slug"].split()[0]))
files = {}
for f in F:
    L = ["---","type: Fiche CG","theme: Prévoyance",'produit: ["GPM Sérénité revenus"]','contrat: "Notice d\'information GPM Sérénité Revenus (A.SR26.1 / A.SRM26.1)"',
         f'source: "[[{PDF}]]"','edition: "A.SR26.1 / A.SRM26.1, applicable à compter du 1er janvier 2026"',"statut: brouillon","empreintes:",f'  "{PDF}": {EMP}',
         "date: 2026-12-03","maturite: Brouillon","tags:","  - savoir","  - fiche-cg","---",f"# {f['titre']}","",
         "> Fiche tirée de la seule notice d'information Sérénité revenus (pages 1 à 44 du PDF). Toujours consulter le certificat d'adhésion de l'adhérent : il fixe les garanties souscrites, les montants, les franchises, le mode indemnitaire ou forfaitaire et d'éventuelles dérogations. Chaque affirmation est suivie du texte exact ; en cas de doute, ouvrir le lien.","",
         "## Questions couvertes"] + [f"- {q}" for q in f["questions"]] + ["","## Ce que disent les CG",""]
    for (t, page, label, quote) in f["items"]:
        L += [t,"",f"> [!quote] [[{PDF}#page={page}|{label}]]",f"> {quote}",""]
    if f.get("ambigu"): L += ["## Points ambigus (ne pas trancher seul)"] + [f"- {a}" for a in f["ambigu"]] + [""]
    if f.get("nondit"): L += ["## Ce que les CG ne disent pas"] + [f"- {a}" for a in f["nondit"]] + [""]
    L += ["## À demander à l'adhérent"] + [f"- {a}" for a in f["ademander"]] + [""]
    files[f"{BASE}/Sérénité revenus {f['slug']}.md"] = "\n".join(L)
for p, c in files.items():
    d = os.path.join(OUT, p); os.makedirs(os.path.dirname(d), exist_ok=True); open(d, "w").write(c)
json.dump(list(files), open(os.path.join(OUT, "_liste.json"), "w"), ensure_ascii=False)
print(len(files), "fiches,", sum(len(f["items"]) for f in F), "citations")
