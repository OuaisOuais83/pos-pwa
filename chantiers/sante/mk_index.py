import importlib.util, os
F=[]
for sp in ["spec_A.py","spec_B.py","spec_C.py","spec_D.py","spec_E.py"]:
    s=importlib.util.spec_from_file_location(sp[:-3],sp); m=importlib.util.module_from_spec(s); s.loader.exec_module(m); F+=m.F
F.sort(key=lambda f:int(f["slug"].split()[0]))
L=["---","type: Index","theme: Santé","tags:","  - savoir","  - fiche-cg","---","# Santé Nouvelle Offre : index des fiches CG","",
"Complémentaire santé AGMF/GPM Nouvelle Offre (formules GPM Référence, Variance, Variance+, Excellence, Excellence+, renforts) et formules GPM Étudiants. Fiches tirées de la notice d'information « Madelin » A.NOSM26.2 (notice, annexe Nouvelle Offre et tableau des garanties, règlement prévention, assistance Filassistance, protection juridique vie privée ; les statuts en fin de PDF ne sont pas couverts) et du tableau des garanties GPM Étudiants. La version non Madelin (règlement mutualiste et annexe Nouvelle Offre non Madelin) n'a pas été vérifiée : ne pas transposer sans contrôle.","",
"Avant de répondre : quelle formule et quels renforts figurent au certificat d'adhésion, quelle date d'adhésion (carences, baisse de garantie), quels ayants droit, quel âge de l'adhérent, médecin OPTAM ou non, acte pris en charge ou non par la Sécurité sociale ?","",
"Règle : ne jamais annoncer un montant qui ne découle pas strictement du texte. Les pourcentages « % BRSS » s'entendent remboursement Sécurité sociale inclus : sans la base de remboursement, ne pas chiffrer en euros. Les sections « Points ambigus » et « Ce que les CG ne disent pas » se signalent, ne se tranchent pas : renvoyer à la gestion GPM.","",
"Sources : [[CG Santé Nouvelle Offre Madelin 2026 (A.NOSM26.2).pdf]], [[Tableau des garanties GPM Étudiants 04-26.pdf]]","","## Fiches",""]
for f in F:
    L+=[f"### [[Santé {f['slug']}]]"]+[f"- {q}" for q in f["questions"]]+[""]
open("index.md","w").write("\n".join(L))
print(len(F))
