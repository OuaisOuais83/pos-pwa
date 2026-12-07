# usage: python3 gen.py <sortie> <spec1.py> [spec2.py ...]
# Écrit les fiches Couverture de prêt dans <sortie>/vault/... + _liste.json, pour check.sh.
import os, sys, json, importlib.util
PDF = "CG Couverture de prêt 2026 (A.EMP26.1).pdf"
EMP = "e50dbfee89f806ea"
BASE = "CRM GPM/Métier/Produits GPM/Fiches CG/Couverture de prêt"
OUT = os.path.join(sys.argv[1], "vault")
F = []
for sp in sys.argv[2:]:
    spec = importlib.util.spec_from_file_location(os.path.basename(sp)[:-3], sp)
    m = importlib.util.module_from_spec(spec); spec.loader.exec_module(m); F += m.F
F.sort(key=lambda f: int(f["slug"].split()[0]))
files = {}
for f in F:
    L = ["---","type: Fiche CG","theme: Prévoyance",'produit: ["AGMF Couverture de prêt"]','contrat: "Notice d\'information AGMF Couverture de prêt - Nouvelle offre (A.EMP26.1), contrat collectif souscrit par A.L.I.P.E.R"',
         f'source: "[[{PDF}]]"','edition: "A.EMP26.1, applicable à compter du 1er janvier 2026"',"statut: brouillon","empreintes:",f'  "{PDF}": {EMP}',
         "date: 2026-12-07","maturite: Brouillon","tags:","  - savoir","  - fiche-cg","---",f"# {f['titre']}","",
         "> Fiche tirée de la seule notice d'information d'AGMF Couverture de prêt (pages 1 à 25 du PDF). Toujours consulter le certificat d'adhésion et le tableau d'amortissement de l'adhérent : ils fixent les garanties choisies, les quotités, les franchises, les montants et d'éventuelles réserves. Chaque affirmation est suivie du texte exact ; en cas de doute, ouvrir le lien.","",
         "## Questions couvertes"] + [f"- {q}" for q in f["questions"]] + ["","## Ce que disent les CG",""]
    for (t, page, label, quote) in f["items"]:
        L += [t,"",f"> [!quote] [[{PDF}#page={page}|{label}]]",f"> {quote}",""]
    if f.get("ambigu"): L += ["## Points ambigus (ne pas trancher seul)"] + [f"- {a}" for a in f["ambigu"]] + [""]
    if f.get("nondit"): L += ["## Ce que les CG ne disent pas"] + [f"- {a}" for a in f["nondit"]] + [""]
    L += ["## À demander à l'adhérent"] + [f"- {a}" for a in f["ademander"]] + [""]
    files[f"{BASE}/Couverture de prêt {f['slug']}.md"] = "\n".join(L)
for p, c in files.items():
    d = os.path.join(OUT, p); os.makedirs(os.path.dirname(d), exist_ok=True); open(d, "w").write(c)
json.dump(list(files), open(os.path.join(OUT, "_liste.json"), "w"), ensure_ascii=False)
print(len(files), "fiches,", sum(len(f["items"]) for f in F), "citations")
