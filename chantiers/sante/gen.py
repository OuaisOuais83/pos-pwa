# usage: python3 gen.py <sortie> <spec1.py> [spec2.py ...]
# Écrit les fiches Santé dans <sortie>/vault/... + _liste.json, pour check.sh.
# Item : (affirmation, page, label, citation) → notice Madelin ; 5e élément "etu" → tableau des garanties Étudiants.
import os, sys, json, importlib.util
PDFS = {"cg": ("CG Santé Nouvelle Offre Madelin 2026 (A.NOSM26.2).pdf", "7a2884a95a5713fb"),
        "etu": ("Tableau des garanties GPM Étudiants 04-26.pdf", "7d9b66c22ca3fd5f")}
BASE = "CRM GPM/Métier/Produits GPM/Fiches CG/Santé"
OUT = os.path.join(sys.argv[1], "vault")
F = []
for sp in sys.argv[2:]:
    spec = importlib.util.spec_from_file_location(os.path.basename(sp)[:-3], sp)
    m = importlib.util.module_from_spec(spec); spec.loader.exec_module(m); F += m.F
F.sort(key=lambda f: int(f["slug"].split()[0]))
files = {}
for f in F:
    used = []
    for it in f["items"]:
        k = it[4] if len(it) > 4 else "cg"
        if k not in used: used.append(k)
    src = ", ".join(f'"[[{PDFS[k][0]}]]"' for k in used)
    L = ["---","type: Fiche CG","theme: Santé",'produit: ["AGMF/GPM Santé Nouvelle Offre"]',
         'contrat: "' + f.get("contrat", "Notice d'information AGMF/GPM Santé « Madelin » Nouvelle Offre (A.NOSM26.2), contrat collectif AGMF/GPM SANTÉ souscrit par l'ARPAG").replace('"', "'") + '"',
         f"source: [{src}]",'edition: "A.NOSM26.2, applicable à compter du 1er avril 2026 ; tableau des garanties GPM Étudiants 04/26"',"statut: brouillon","empreintes:"]
    L += [f'  "{PDFS[k][0]}": {PDFS[k][1]}' for k in used]
    L += ["date: 2026-12-12","maturite: Brouillon","tags:","  - savoir","  - fiche-cg","---",f"# {f['titre']}","",
         f.get("bandeau") or "> Fiche tirée de la notice d'information AGMF/GPM Santé « Madelin » Nouvelle Offre (pages 1 à 54 du PDF ; les statuts, p. 55 et suivantes, sont hors périmètre) et, quand c'est indiqué, du tableau des garanties GPM Étudiants. La version non Madelin (règlement mutualiste et annexe Nouvelle Offre) n'a pas été vérifiée : ne pas transposer sans contrôle. Toujours consulter le certificat d'adhésion de l'adhérent : il fixe la formule, les renforts, les ayants droit et la date d'effet. Chaque affirmation est suivie du texte exact ; en cas de doute, ouvrir le lien.","",
         "## Questions couvertes"] + [f"- {q}" for q in f["questions"]] + ["","## Ce que disent les CG",""]
    for it in f["items"]:
        t, page, label, quote = it[:4]; k = it[4] if len(it) > 4 else "cg"
        L += [t,"",f"> [!quote] [[{PDFS[k][0]}#page={page}|{label}]]","> " + quote.replace("\n", "\n> "),""]
    if f.get("ambigu"): L += ["## Points ambigus (ne pas trancher seul)"] + [f"- {a}" for a in f["ambigu"]] + [""]
    if f.get("nondit"): L += ["## Ce que les CG ne disent pas"] + [f"- {a}" for a in f["nondit"]] + [""]
    L += ["## À demander à l'adhérent"] + [f"- {a}" for a in f["ademander"]] + [""]
    files[f"{BASE}/Santé {f['slug']}.md"] = "\n".join(L)
for p, c in files.items():
    d = os.path.join(OUT, p); os.makedirs(os.path.dirname(d), exist_ok=True); open(d, "w").write(c)
json.dump(list(files), open(os.path.join(OUT, "_liste.json"), "w"), ensure_ascii=False)
print(len(files), "fiches,", sum(len(f["items"]) for f in F), "citations")
