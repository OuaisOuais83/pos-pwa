# Chantier Santé Nouvelle Offre Madelin (A.NOSM26.2) + tableau Étudiants 04/26 — même méthode que SR / CPH / ADP
PDF : docs/CG Santé Nouvelle Offre Madelin 2026 (A.NOSM26.2).pdf, empreinte 7a2884a95a5713fb, périmètre p. 1-54 (p. 55-69 statuts hors périmètre).
PDF 2 : docs/Tableau des garanties GPM Étudiants 04-26.pdf, empreinte 7d9b66c22ca3fd5f (items 5e élément "etu").
Déjà dans le coffre (Documents + Textes intégraux). Citations depuis cg_v.txt / etu_v.txt (extraction du contrôle).
Fiches : CRM GPM/Métier/Produits GPM/Fiches CG/Santé/Santé <slug>.md
Découpage : A fiches 1-5 (notice art 1-10, p.1-11) ; B fiches 6-9 (art 11-21 p.11-16 + annexe art prélim, 1, 2, 4 p.17-18 et 28) ;
C fiches 10-12 (annexe art 3 I-II, p.18-24) ; D fiches 13-17 (tableau p.25-27 + tableau Étudiants) ; E fiches 18-21 (prévention p.29-31, assistance p.32-47, PJ vie privée p.48-54).
Étapes : 1 rédaction → 2 check → 3 relecture sens → 4 corrections → 5 tests aveugles → 6 corrections/retest → 7 import Validé + index → 8 rapport.
- 2026-12-12 : outils prêts (gen.py multi-PDF testé conforme), rédacteurs A-E lancés + jeu de tests.
- B fait : fiches 6-9, 109 citations, 4/4. Ambigus : ** tableau vs article préliminaire (participations forfaitaires, franchises), réduction 3e enfant, impayé 10/40 j 'peut', 67 ans Excellence conjoint ?, 48 h télétransmis. Note : citations sur une ligne (pas de \n).
- A fait : fiches 1-5, 125 citations, 5/5. Ambigus : résiliation infra-annuelle (changement formule ?), 31 octobre vs 1 mois, vente à distance suspendue, suppression carence 'peut', ayants droit 'à défaut', résidence fiscale. Délais de carence chiffrés : à vérifier côté annexe (C).
- C fait : fiches 10-12, 114 citations, 3/3. Carences 3.2 couvertes (fiche 10). Ambigus : 'deux renforts' vs 4 postes, diminution 1er janv vs 31 déc, hébergement 21 vs 6 nuitées, 90 j chambre, forfait maladie grave point départ, cure ALD ayants droit.
- D fait : fiches 13-17, 163 citations, 5/5. Ambigus : lentilles cellule fusionnée, Renfort 1/2 colonnes, aide auditive classe II Étudiants 400/500/600 vs notice, lignes absentes Étudiants.
- Tests prêts : tests.json (30, 226 citations vérifiées), questions_1/2. Pièges : 3, 6, 10, 23. Ambigus assistance : secours montagne exclu p35 vs 160 € p47 ; tableau p38 vs détail (transfert, 250 €, 30 j ouvrés).
- E fait : fiches 18-21, 258 citations, 4/4. PJ : bénéficiaires 'contrat complémentaire santé ou prévoyance AGMF', concubin non. Étape 1-2 : w_all. Relecture lancée (R1 1-9, R2 10-12, R3 13-17, R4 18-21).
- Relecture : R1 (1-9) 4 bloq/17 min, R2 (10-12) 5/17, R3 (13-17) 3/14, R4 (18-21) 2/11. Renforts tranchés (2 niveaux/poste = formule directement supérieure, pas de cumul). Corrections envoyées A, B, C, D, E.
- D corrigé (13-17, 182 cit., 5/5) ; gen.py accepte contrat/bandeau par fiche (fiche 17 rattachée au tableau Étudiants). E corrigé (18-21, 278 cit., 4/4). Attente A, B, C.
- A corrigé (1-5, 138 cit., 5/5). Attente B, C.
- B corrigé (6-9, 128 cit., 4/4). Pharmacie Référence autres taux : ambigu (tableau muet). Attente C.
- C corrigé (10-12, 151 cit.). Étape 4 faite : w_all 21/21. Tests lancés sur test_fiches (copie figée).
- Notation lot 1 : 13 J, 1 I (Q15 cause b), 1 F (Q5 cause a fiche 7 âge ayants droit). Corrections envoyées B (fiche 7) et A (fiche 4 renvois).
- Notation lot 2 : 14 J, 1 I (Q30 cause b), 0 F. Q24 : délai optique tranché (dernière facturation, p. 22) → correction fiche 12 envoyée à C. Puis retest Q5, Q15, Q24, Q30.
- Retest : Q5 J, Q24 J, Q15 I (a → fiche 4 forfait prévention art. 4/6 ajouté, fait), Q30 I (b). Étape 6 faite → import.
- Étape 7 faite : 21 fiches + index importés « Fiches CG/Santé/ », verifier prod 21/21 conformes, 884 citations, 0 avertissement, Validé. imports/ vidé. CHANTIER TERMINÉ.
