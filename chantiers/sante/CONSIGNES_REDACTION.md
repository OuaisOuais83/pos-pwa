# Consignes de rédaction — fiches CG AGMF/GPM Santé Nouvelle Offre (complémentaire santé, notice « Madelin »)

Contexte : Stive est conseiller GPM / AGMF Prévoyance (métier réglementé). Ces fiches servent à répondre à des
adhérents et prospects (médecins, internes, étudiants en santé, kinés, dentistes, pharmaciens…). Une erreur sur
un remboursement ou une condition est grave. Zéro approximation, zéro connaissance extérieure (pas de règle
Sécurité sociale, 100 % Santé, contrat responsable, loi Madelin… qui ne soit pas écrite dans le PDF).

Sources (et seulement elles) :
- Notice d'information « Madelin » Nouvelle Offre A.NOSM26.2 : PDF pages 1 à 54 dans le périmètre
  (notice p. 1-16 ; annexe Nouvelle Offre + tableau des garanties p. 17-28 ; règlement prévention p. 29-31 ;
  assistance Filassistance p. 32-47 ; protection juridique vie privée p. 48-54). Pages 55-69 (statuts, règlement
  intérieur, association) HORS périmètre.
- Tableau des garanties GPM Étudiants 04/26 (2 pages) : formules Référence / Variance / Variance+ Étudiants.

## Fichiers et outils (tout est dans /tmp/claude-0/-home-user-pos-pwa/2d7b6115-90f7-5ebc-92ca-cfc68c6d06e9/scratchpad/sante)
- `python3 pages.py A B` : texte des pages A à B de la notice, TEL QUE LE VOIT LE CONTRÔLE (cg_v.txt).
  `python3 pages.py 1 2 etu` : idem pour le tableau Étudiants (etu_v.txt). COPIE TES CITATIONS DEPUIS CE TEXTE.
  LIS INTÉGRALEMENT toutes tes pages avant d'écrire.
- cg_layout.txt / etu_layout.txt : mise en page conservée (colonnes alignées), utile pour comprendre les tableaux.
- `python3 ../ctx.py cg_v.txt "regex@N"` : retrouve un passage avec sa page.
- `./page.sh N` (ou `./page.sh N etu`) : image PNG de la page. OBLIGATOIRE pour toute page avec tableau : ouvre
  l'image avec Read et vérifie quelle valeur va dans quelle colonne (formule). L'extraction texte met souvent les
  valeurs d'une ligne à la suite (« - 40 € 60 € 75 € 120 € ») : l'ordre des colonnes est celui de l'en-tête
  (notice : RÉFÉRENCE, VARIANCE, VARIANCE+, EXCELLENCE, EXCELLENCE+ ; Étudiants : RÉFÉRENCE, VARIANCE,
  VARIANCE+ ÉTUDIANTS), mais des cellules fusionnées ou des « - » peuvent décaler : vérifie toujours sur l'image.
- `./check.sh w_X spec_X.py` : génère tes fiches et lance le contrôle mécanique (le même que `verifier`).
  Objectif : « N/N conformes sans avertissement ». Ne t'arrête pas avant.

## Format du spec (Python) — exemple complet : ../av/spec.py (autre produit, même format)
F = []
def fiche(**k): F.append(k)
fiche(slug="13 Hospitalisation et maternité", titre="Santé Nouvelle Offre : hospitalisation et maternité",
  questions=[...vraies questions de conseiller/adhérent, 5 à 12...],
  items=[ ("Affirmation en français simple.", PAGE, "Annexe art. 3 III, p. 25", "citation EXACTE"),
          ("Affirmation tirée du tableau Étudiants.", 1, "Tableau Étudiants, p. 1", "citation EXACTE", "etu"), ... ],
  ambigu=[...], nondit=[...], ademander=[...])
Le 5e élément "etu" n'est à mettre QUE pour une citation du tableau Étudiants. Le fichier produit s'appelle
« Santé <slug>.md ».

## Règles de fond (non négociables)
1. Exhaustif sur tes pages : chaque garantie, condition, durée, montant, plafond, période (année civile, 2 ans…),
   limite (nombre de séances, de jours…), exception, « sauf », « sous réserve », « à défaut », « dans la limite de »,
   renvoi au certificat. Mieux vaut 50 items justes que 20 qui oublient une exception.
2. Une affirmation = une citation qui la prouve ENTIÈREMENT. Si l'affirmation contient une condition ou une formule
   (Référence, Variance…), la citation doit la contenir. Pour un tableau : la citation reprend le libellé de la
   ligne ET les valeurs ; l'affirmation dit clairement quelle valeur va à quelle formule (vérifié sur image).
3. Citation mot pour mot (apostrophes typographiques ’ comprises, telles que dans cg_v.txt). Coupure autorisée avec
   « […] » à l'intérieur d'une citation. Une citation ne peut pas enjamber deux pages : fais deux items.
4. Tout chiffre écrit N'IMPORTE OÙ dans la fiche (affirmation, questions, ambigus, non-dits, à demander) doit
   figurer dans une citation de la fiche, sinon avertissement. Écris les nombres comme le PDF. Pour renvoyer à une
   autre fiche, écris son titre en mots, sans son numéro.
5. Label : « Art. X § Y, p. N », « Annexe art. 3 I, p. 19 », « Tableau des garanties, p. 25 », « Assistance art. …,
   p. 34 », « PJ vie privée art. 4, p. 49 », « Règlement prévention art. 5, p. 30 », « Tableau Étudiants, p. 1 ».
   Page = numéro de page du PDF.
6. « Points ambigus » : tout ce qui est flou, contradictoire, ou qui dépend d'une interprétation (ex. libellés de
   tableau mal coupés, cellule vide vs « - », écart entre notice et tableau). Ne jamais trancher.
7. « Ce que les CG ne disent pas » : questions évidentes d'un conseiller sans réponse dans le texte (tarif, montant
   exact d'un remboursement qui dépend de la BRSS, etc.). Ne rien inventer.
8. « À demander à l'adhérent » : informations à collecter pour appliquer la fiche (formule, renforts, statut,
   dates, ayants droit…).
9. MONTANTS : aucun calcul ni exemple chiffré qui ne soit pas dans le PDF. « 200 % BRSS » se rapporte à la base de
   remboursement Sécurité sociale, remboursement SS inclus (l'en-tête du tableau le dit : cite-le là où c'est utile).
10. Ton : phrases courtes, concrètes, vocabulaire de conseiller. Pas d'emoji.
11. Ne touche à AUCUN autre fichier que ton spec et ton dossier w_X. N'écris rien dans le coffre Obsidian.

## Rendu
Quand check.sh donne N/N sans avertissement : réponds avec (a) le résultat du check, (b) le nombre d'items par fiche,
(c) les tableaux vérifiés sur image, (d) tes points ambigus les plus importants, (e) tout doute restant.
