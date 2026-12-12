# Notation des tests d'usage — Santé Nouvelle Offre

Tu es correcteur. Un assistant a répondu à des questions de conseiller en s'appuyant UNIQUEMENT sur des fiches.
Tu disposes : des questions et réponses de référence (sante/tests.json), des réponses données (sante/reponses_X.json),
des fiches (sante/test_fiches/), et de la source qui fait foi : sante/cg_v.txt (ou etu_v.txt) (`python3 sante/pages.py A B`, tableau Étudiants `python3 sante/pages.py 1 2 etu`), images
`./sante/page.sh N` (à ouvrir avec Read).

Pour chaque question de ton lot :
1. Compare la réponse donnée à la référence ET au texte de la notice (la référence peut elle-même se tromper :
   la notice tranche).
2. Note : JUSTE (complète et exacte), INCOMPLETE (exacte mais un élément utile manque), FAUSSE (une affirmation
   inexacte, une condition/exception manquante qui change la conclusion, ou une certitude là où la notice est
   ambiguë / muette).
3. Si INCOMPLETE ou FAUSSE : la cause est-elle (a) LA FICHE (info absente, fausse, mal formulée, mal rangée,
   ambiguïté non signalée), (b) l'assistant (l'info était dans les fiches), ou (c) la référence (la réponse donnée
   est en fait conforme à la notice) ?
4. Si cause (a) : correction précise de la fiche : numéro de fiche, item à ajouter/modifier, citation EXACTE de
   cg_v.txt (ou etu_v.txt) avec page et article.

Écris sante/notation_X.json : liste de {"id","note","cause","explication","correction_fiche":{...} ou null}.
Puis réponds : nombre de JUSTE / INCOMPLETE / FAUSSE, nombre de défauts imputables aux fiches, et la liste des
corrections de fiches par numéro de fiche (une ligne chacune). Ne modifie aucun autre fichier.
