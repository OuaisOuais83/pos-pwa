# Chantier Sérénité revenus — état (relu à chaque reprise automatique)

Objectif (demande de Stive, 2026-12-02 au soir) : TOUT faire seul pendant la nuit, sans coupure, pour
le matin : fiches CG sourcées de la notice Sérénité revenus (PDF p. 1-44), verifier 0 avertissement,
relecture de sens indépendante, ~40 tests d'usage, corrections, retest, passage en Validé fiche par
fiche (seulement si tout passe), synthèse « Sérénité revenus.md » réécrite en porte d'entrée sans chiffre
non sourcé, liste des points ambigus pour la gestion GPM. Puis supprimer la tâche planifiée de reprise.

Outils : sr/cg.txt (texte par page), ctx.py, sr/gen.py, sr/check.sh <dossier> <specs...>.
Specs : sr/spec_A.py (fiches 1-3), spec_B.py (4-6), spec_C.py (7-9), spec_D.py (10-12).
Déploiement : bundle dans repo imports/, vercel deploy, modifier ops importer (voir méthode AV/RC).

## Étapes
- [x] 0. 5 notes prévoyance/santé passées « À tester » ; verrou Validé dans modifier (déployé)
- [x] 1. Carte des articles (voir plus bas)
- [x] 2. Rédaction 12 fiches (4 agents rédacteurs)
- [x] 3. check.sh 12/12 sans avertissement
- [x] 4. Relecture de sens indépendante
- [ ] 5. Tests d'usage (~40 questions)
- [ ] 6. Corrections + retest
- [ ] 7. Import dans le coffre + verifier en prod + maturite Validé fiche par fiche + index + synthèse
- [ ] 8. Rapport final pour Stive + suppression de la tâche planifiée

## Découpage
1 Objet, garanties, souscription, montants assurables (Art. 1, p. 3-5)
2 Adhésion, effet, renonciation, terme, suspension (Art. 2, 3 §1-3 §5-7, p. 5-10)
3 Délais de carence (Art. 3 §4, p. 7-8)
4 Déclarations, refus, acceptation sous réserves, fausse déclaration (Art. 4-6, 10, p. 10-12, 14)
5 Vie du contrat : information, durée, dénonciation, résiliation, modification, forclusion, prescription, réclamation, subrogation (Art. 7-9, 11-12, p. 12-17)
6 Cotisations, exonération, non-paiement, indexation (Art. 13-15, p. 18-19)
7 Risques exclus, levées, territorialité (Art. 16, 16 bis, p. 19-22)
8 IJ en ITT : IJCD, IJ relai, IJFP, IJR, franchises, service, terme, revalorisation (Art. 19-22, p. 22-25, 29-30)
9 Prestations annexes : mi-temps thérapeutique, maternité, enfant hospitalisé, oncologie, paternité, aidants (Art. 19 bis-septies, p. 25-29)
10 Invalidité : rente, formules 3/4/5, invalidité professionnelle, indemnitaire/forfaitaire (Art. 23-27, 29, p. 30-36)
11 Capitaux : perte de profession, capital invalidité accident, barèmes (Art. 30-34, annexe p. 44, p. 37-39)
12 Contrôle médical, litiges médicaux, déclaration de sinistre et pièces (Art. 17-18, 28, 35-40, p. 22, 35-36, 39-42)

## Journal
- 2026-12-02 22:10 : étape 0 et 1 faites. 4 rédacteurs lancés (spec_A..D), 1 agent banque de tests (sr/tests.json, sans voir les fiches). Tâche planifiée horaire de reprise créée (trig_015d1BHX2wQcKBZzRLJ5ZXu8).
- Sauvegarde durable : copier sr/*.py, sr/*.sh, sr/*.md, sr/tests.json dans le repo, dossier chantiers/serenite-revenus/, commit + push à chaque étape (le scratchpad peut disparaître si le conteneur est recyclé). Le PDF se retélécharge via la page de partage (/p/<clé Géraldine>/a/pdf?f=Métier/Produits GPM/Documents/<nom>), cg.txt via sr/pages.mts.
- B terminé : spec_B 3/3 (103 citations). check.sh corrigé (chemin absolu).
- A terminé : spec_A 3/3 (122 citations). Tableau p. 8 lu sur image (point ambigu L.351-8).
- C terminé : spec_C 3/3 (163 citations).
- D terminé : spec_D 3/3 (148). Étape 2-3 OK : ensemble w_all.
- 21:16 : étape 4 lancée, 3 relecteurs (relecture_1..3.md). Ensuite : renvoyer chaque rapport au rédacteur (A: 1-3, B: 4-6, C: 7-9, D: 10-12) pour corriger, puis check.sh w_all, puis tests.
- tests.json prêt (40 questions, réponses de référence). Tests lancés APRÈS les corrections de relecture.
- relecture_1 : 1 bloquant (fiche 4 étranger) + 12 mineurs → envoyés à A (1-3) et B (4).
- 21:20 relecture_2 (1 bloquant Évin + 15 mineurs) → B (5,6), C (7,8). relecture_3 (3 bloquants : tête 100 %, oncologie carence, forclusion + 18 mineurs) → C (9), D (10-12). Étape 4 faite, corrections en cours.
- A corrigé (11/11, 135 citations, 3/3).
- B corrigé (fiches 4-6, 115 citations, 3/3, 0 refus).
- C corrigé (fiches 7-9, 176 citations, 3/3).
- D corrigé (fiches 10-12, 155). Étape 6a OK. Tests lancés sur sr/test_fiches (copie figée).
- 21:22 tests lancés (reponses_1/2.json), puis notation (CONSIGNES_NOTATION.md).
- 21:26 réponses 1 et 2 écrites ; notation 1 et 2 en cours.
- notation_1 : 19 JUSTE, 1 INCOMPLETE (Q15, erreur de l'assistant), 0 FAUSSE, 0 défaut de fiche. À clarifier quand même : formulation prorogation fiche 2 (paramédicaux libéraux vs non libéraux), mal lue en Q15.
- notation_2 : 17 JUSTE, 1 INCOMPLETE (Q23, fiche 7 : ambiguïté § 3-9 injustifiée), 2 FAUSSE (Q35, Q39 : montants inventés par l'assistant). Corrigé : spec_C (§ 3-9 hors circulation), spec_A (prorogation paramédicaux libéraux), règle MONTANTS ajoutée aux INSTRUCTIONS des 2 connecteurs. check 12/12 (581).
- Retest Q15/23/35/39 (reponses_3, notation_3) : 2 JUSTE, 2 INCOMPLETE (b, oublis assistant), 0 FAUSSE, 0 défaut de fiche. Étape 6 faite → étape 7 import.
- 22:40 Étape 7 faite : 12 fiches + index importés dans « CRM GPM/Métier/Produits GPM/Fiches CG/Sérénité revenus/ », verifier en prod 12/12 conformes, 0 avertissement, maturite Validé (verrou OK). Synthèse « Sérénité revenus.md » : bandeau « non validée, fiches CG font foi » + point alcool corrigé (reste À tester).
- Étape 8 : tâche planifiée supprimée, imports/ vidé. CHANTIER TERMINÉ.
