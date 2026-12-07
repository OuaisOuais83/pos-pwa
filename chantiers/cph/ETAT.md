# Chantier Contrat Praticien Hospitalier (A.CPH26.1) — état

Même méthode que Sérénité revenus (voir ../sr/ETAT.md). PDF dans le coffre : « CRM GPM/Métier/Produits GPM/Documents/CG Contrat Praticien Hospitalier 2026 (A.CPH26.1).pdf », texte intégral dans « Textes intégraux ».
Périmètre : notice p. 1-37 + règlement Prévention p. 38-41. Hors périmètre : PJ vie privée p. 42-69.
Outils : cph/cg.txt, pages.py, page.sh, gen.py, check.sh <dossier> <specs...>.

## Étapes
- [x] 0. PDF + texte intégral dans le coffre, outillage
- [ ] 1. Rédaction 11 fiches (A 1-2, B 3-5, C 6-8, D 9-11) + banque de tests (tests.json, 36 questions)
- [ ] 2. check.sh w_all 11/11 sans avertissement
- [ ] 3. Relecture de sens indépendante (3 relecteurs)
- [ ] 4. Corrections
- [ ] 5. Tests d'usage aveugles + notation
- [ ] 6. Corrections + retest
- [ ] 7. Import coffre + verifier prod + Validé + index + synthèse (si besoin)
- [ ] 8. Rapport

## Découpage
1 Objet, garanties, définitions, conditions d'adhésion (Art. 1-2, p. 2-4)
2 Obligations déclaratives, date d'effet, renonciation, carences, terme des garanties (Art. 3-4, p. 4-9)
3 Refus, réserves, information, durée, dénonciation, résiliation, modification, fausse déclaration, forclusion, prescription, subrogation (Art. 5-12, p. 9-15)
4 Cotisations, exonération, non-paiement (Art. 13-14, p. 15-16)
5 Exclusions, territorialité, bases de garantie, revalorisation (Art. 15-17, p. 16-20)
6 Capital décès, PTIA, versement, rente orphelin double effet (Art. 18-20, 30-31, p. 20-23, 32)
7 Rente en cas de décès, rente éducation (Art. 21-22, 29, p. 23-25, 31)
8 Incapacité temporaire totale, indemnités journalières, mi-temps thérapeutique, maternité (Art. 23, p. 25-27)
9 Invalidité, capital perte de profession ou de reconversion, principe indemnitaire, maintien des garanties (Art. 24-27, p. 27-30)
10 Déclaration de sinistre, pièces, service des prestations, contrôle médical, litiges, excédents (Art. 28, 32-36, p. 30-35)
11 Règlement Prévention (p. 38-41)

## Journal
- A terminé : spec_A 2/2 (89 citations). Slug 2 renommé (pas de carence générale dans la notice : seule condition = 1 mois avant conception).
- D terminé : spec_D 3/3 (92 citations). Relecture : vérifier coupures […] des puces et l'exemple T/66 de la fiche 9.
- C terminé : spec_C 3/3 (143 citations). Relecture : coupures […] entre puces fiches 6-7, renvoi art. 29 § 3 inexistant.
- B terminé : spec_B 3/3 (163). Étape 1-2 OK (w_all).
- Étape 3 lancée : relecteurs 1 (fiches 1-4), 2 (5-8), 3 (9-11). Ensuite corrections : A 1-2, B 3-5, C 6-8, D 9-11.
- tests.json prêt (36 questions, 13 muettes/ambiguës). Note : plusieurs articles renvoient à un « délai d'attente » de l'art. 4 § 4 sans durée maladie, à vérifier par relecture 1. Tests lancés APRÈS corrections.
- relecture_2 : 2 bloquants (fiche 8 CDD inter-contrat) + 14 mineurs → C (6-8), B (5 + alignement fiche 3). relecture_3 : 3 bloquants (âge capital PP, exemple T/66, délai 2 ans décès) + 14 mineurs → D. Attente relecture_1.
- B corrigé fiche 5 + fiche 3 CDD (3/3). À vérifier : cohérence fiche 3 / fiche 8 sur CDD inter-contrat (IJ au-delà du 31e jour).
- relecture_1 : 2 bloquants (Évin fiche 3, exclusion à l'expiration des 40 j fiche 4) + 27 mineurs ; renvois « délai d'attente art. 4 § 4 » sans durée → A (1-2), B (3-4). Étape 3 faite, corrections en cours (A, B, C, D).
- D corrigé (fiches 9-11, 102 citations, 3/3).
- C corrigé (fiches 6-8, 159 citations, 3/3). Alignement demandé à B : fiche 3 « maladie sans hospitalisation » en point ambigu comme fiche 8.
- A corrigé (fiches 1-2, 100 citations, 2/2).
- B corrigé (fiches 3-5, 172). Étape 4 faite. Tests lancés sur cph/test_fiches (copie figée).
- réponses 1 et 2 écrites ; notation 1 et 2 en cours.
- notation_1 : 11 JUSTE, 4 INCOMPLETE, 3 FAUSSE ; 6 défauts de fiche (1, 2, 3, 5, 8) → A, B, C. Retest Q1, Q3, Q4, Q6, Q7, Q15 après corrections.
- C (fiche 8) et A (fiches 1-2) corrigés après lot 1.
- B (fiches 3, 5) corrigé après lot 1 (option 60-65 ans ambiguë, base art. 16 § 1, numérotation 8/-14/).
- Notation lot 2 (Q19-36) : 15 JUSTE, 2 INCOMPLETE (Q29, Q34), 1 FAUSSE (Q33). Q23 et Q26 JUSTE.
- Corrections lot 2 envoyées : B fiche 4 (demi-traitement = pas d'exonération) + fiche 3 (pas de franchise chiffrée inter-contrat), C fiche 8 (idem), A fiche 1 (Art. 4 § 5 et 8 § 4).
- A fiche 1 corrigée lot 2 (Art. 4 § 5, 8 § 4), 2/2, 103 citations.
- Lot 2 corrigé partout (A 103, B 176, C 159). check w_all 11/11, 540 citations. Retest Q1,3,4,5,6,7,15,29,33,34 sur test_fiches2.
- Retest : 9 JUSTE, 1 INCOMPLETE (Q7, fiche 5 exclusion rachidienne trop prudente). Correction envoyée à B. Puis retest Q7.
- Fiche 5 renforcée (état antérieur 2 volets), Q7 retest : INCOMPLETE cause b, fiche correcte. check 11/11, 541.
- Étape 7 faite : 11 fiches + index importés dans « CRM GPM/Métier/Produits GPM/Fiches CG/Contrat Praticien Hospitalier/ », verifier prod 11/11 conformes, 0 avertissement, Validé. imports/ vidé. CHANTIER TERMINÉ (reste rapport points ambigus).
