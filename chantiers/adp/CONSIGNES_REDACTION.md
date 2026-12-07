# Consignes de rédaction — fiches CG AGMF Couverture de prêt (assurance emprunteur)

Contexte : Stive est conseiller en prévoyance (GPM / AGMF Prévoyance), métier réglementé. Ces fiches servent à
répondre à des adhérents et prospects (médecins, kinés, dentistes, pharmaciens, vétérinaires…). Une erreur
sur une garantie de prévoyance est grave. Zéro approximation, zéro connaissance extérieure : SEULE la notice
compte (PDF pages 1-25 ; les pages 26-52 (statuts AGMF Prévoyance et de l'association) sont HORS périmètre ; texte par page dans adp/cg.txt).

## Fichiers et outils (tout est dans /tmp/claude-0/-home-user-pos-pwa/2d7b6115-90f7-5ebc-92ca-cfc68c6d06e9/scratchpad/adp)
- `python3 pages.py A B` : texte des pages A à B. LIS INTÉGRALEMENT toutes tes pages avant d'écrire.
- `python3 ../ctx.py cg.txt "regex@N"` : retrouve un passage (N caractères à partir du motif, espaces normalisés) avec sa page.
- `./page.sh N` : image PNG de la page N. OBLIGATOIRE pour toute page contenant un tableau (montants, franchises,
  durées, seuils, formules) : ouvre l'image avec l'outil Read et vérifie chaque chiffre que tu cites, l'extraction
  texte mélange les colonnes.
- `./check.sh w_X spec_X.py` : génère tes fiches et lance le contrôle mécanique (le même que `verifier`).
  Objectif : « N/N conformes sans avertissement ». Ne t'arrête pas avant.

## Format du spec (Python) — voir l'exemple ../av/spec.py
F = []
def fiche(**k): F.append(k)
fiche(slug="2 Date d effet, carences, terme", titre="Couverture de prêt : date d effet, délais de carence et terme",
  questions=[...questions réelles de conseiller/adhérent, 5 à 10...],
  items=[ ("Affirmation en français simple, utile au conseiller.", PAGE, "Art. 3 § 4 b/, p. 7", "citation EXACTE copiée de cg.txt"), ... ],
  ambigu=[...], nondit=[...], ademander=[...])

## Règles de fond (non négociables)
1. Exhaustif sur tes articles : chaque garantie, condition, durée, montant, seuil, franchise, exception, « sauf »,
   « sous réserve », « à défaut », « par dérogation », renvoi au certificat d'adhésion. Mieux vaut 40 items justes que
   15 items qui oublient une exception.
2. Une affirmation = une citation qui la prouve ENTIÈREMENT. Si l'affirmation contient une condition, la citation
   doit contenir la condition. Pas de citation sortie de son contexte (ex. une règle qui ne vaut que pour une
   formule ou une profession : le dire dans l'affirmation ET que la citation le montre).
3. Citation mot pour mot (apostrophes typographiques ’ comprises, telles que dans cg.txt). Coupure autorisée avec
   « […] » à l'intérieur d'une citation. Une citation ne peut pas enjamber deux pages : fais deux items.
4. Tout chiffre écrit N'IMPORTE OÙ dans la fiche (affirmation, questions, points ambigus, non-dits, à demander)
   doit figurer dans une citation de la fiche, sinon avertissement. Écris les nombres comme le PDF (« 90 », « 3 mois »).
5. Label : « Art. X § Y, p. N » (ou « Art. 19 bis, p. 25 », « Annexe, p. 44 »). Page = numéro de page du PDF.
6. « Points ambigus » : tout ce qui est flou, contradictoire, ou qui dépend d'une interprétation. Ne jamais trancher.
7. « Ce que les CG ne disent pas » : les questions évidentes d'un conseiller auxquelles la notice ne répond pas
   (ex. tarif, renvoi au certificat). Ne rien inventer.
8. « À demander à l'adhérent » : les informations à collecter pour appliquer la fiche.
9. Ton : phrases courtes, concrètes, vocabulaire de conseiller. Pas de jargon inutile. Pas d'emoji.
10. Ne touche à AUCUN autre fichier que ton spec et ton dossier w_X. N'écris rien dans le coffre Obsidian.

## Rendu
Quand check.sh donne N/N sans avertissement : réponds avec (a) le résultat du check, (b) le nombre d'items par fiche,
(c) la liste des tableaux vérifiés sur image, (d) tes points ambigus les plus importants, (e) tout doute restant.
