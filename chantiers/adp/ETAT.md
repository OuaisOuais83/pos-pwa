# Chantier Couverture de prêt (A.EMP26.1) — même méthode que SR / CPH
PDF : docs/CG Couverture de prêt 2026 (A.EMP26.1).pdf, empreinte e50dbfee89f806ea, notice p. 1-25 (p. 26-52 statuts, hors périmètre).
Coffre : PDF + texte intégral importés dans CRM GPM/Métier/Produits GPM/Documents (2026-12-07).
Fiches : CRM GPM/Métier/Produits GPM/Fiches CG/Couverture de prêt/Couverture de prêt <slug>.md
Découpage : A fiches 1-2 (Art 1-6, p.1-8) ; B fiches 3-4 (Art 7-15, p.8-13) ; C fiches 5-8 (Art 16-25, p.13-20) ; D fiches 9-11 (Art 26-35, p.20-25).
Étapes : 1 rédaction → 2 check → 3 relecture sens → 4 corrections → 5 tests aveugles → 6 corrections/retest → 7 import Validé + index → 8 rapport.
- 2026-12-07 : outils prêts, rédacteurs lancés.
- B fait : fiches 3-4, 84 citations, 2/2. Ambigus clés : délai 30 j vs 40 j (Art. 14), base cotisation, prescription invalidité/PTIA.
- D fait : fiches 9-11, 75 citations, 3/3. Ambigus : renvoi circulaire délai déclaration décès (Art 29/9), franchise psy médecin franchise 30 j, TGI/tribunal d'instance.
- A fait : fiches 1-2, 95 citations, 2/2. Ambigus : Décès+ITT sans IPT (Non), IPP 50% vs option 25/33%, âge 67→75 'peut', conjoint caution sans emploi, plafonds 7500/800000.
- C fait : fiches 5-8, 126 citations. Étape 1-2 : check w_all fait. Étape 3 relecture lancée.
- Tests prêts : tests.json (30), questions_1/2. Références non relues (le noteur tranchera, le texte prime).
- Relecture : R1 2 bloq/17 min, R2 3/14, R3 3/16. Corrections envoyées à A, B, C, D.
- C corrigé (fiches 5-8, 145 citations, 4/4).
- B corrigé (fiches 3-4, 93 citations, 2/2).
- A corrigé (fiches 1-2, 2/2).
- D corrigé (9-11, 94). Étape 4 faite. Tests lancés sur adp/test_fiches (copie figée).
- Notation lot 1 : 10 J, 3 I (q4,q7,q8 cause a), 2 F (q1,q6 cause b). Lot 2 : 10 J, 4 I (Q20 b, Q21 a, Q26 a, Q29 a), 1 F (Q23 b). Corrections envoyées A (1-2), B (3-4), C (7), D (9).
- Corrections tests faites (A,B,C,D). Retest 1,4,6,7,8,20,21,23,26,29 sur test_fiches2.
- Retest : 8 J, q1 I (fiche 6 PTIA retraite), q7 F (fiche 9 qualification psy). Corrections envoyées C et D, puis retest q1,q7.
- q1 I (cause b), q7 J. Paraphrases 'retraite' remplacées par 'entrée en jouissance de la pension'. Étape 6 faite → import.
- Étape 7 faite : 11 fiches + index importés « Fiches CG/Couverture de prêt/ », verifier prod 11/11, 450 citations, 0 avertissement, Validé. imports/ vidé. CHANTIER TERMINÉ.
