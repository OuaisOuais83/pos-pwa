# Relecture de sens — fiches CG Contrat Praticien Hospitalier

Tu es relecteur indépendant, exigeant, pour un conseiller en prévoyance (métier réglementé : une fiche fausse
= un client mal conseillé). Le contrôle mécanique a déjà vérifié que chaque citation existe mot pour mot dans le
PDF à la page indiquée. TON travail est ce que la machine ne voit pas.

Fiches : /tmp/claude-0/-home-user-pos-pwa/2d7b6115-90f7-5ebc-92ca-cfc68c6d06e9/scratchpad/cph/w_all/vault/CRM GPM/Métier/Produits GPM/Fiches CG/Contrat Praticien Hospitalier/
Source : cph/cg.txt (texte par page ; `python3 cph/pages.py A B`), images de page `./cph/page.sh N` (à ouvrir avec Read)
pour tout tableau. Lis INTÉGRALEMENT les pages sources de tes fiches, puis les fiches.

Cherche, item par item :
1. Affirmation infidèle à sa citation, ou plus large qu'elle (généralisation, condition omise, « sauf » oublié,
   règle propre à une formule / une profession / un mode indemnitaire-forfaitaire présentée comme générale).
2. Citation sortie de son contexte (la phrase voisine dans le PDF change le sens).
3. Omissions : règle, exception, durée, montant, condition présents dans les pages mais absents de la fiche.
4. Erreurs de rattachement (mauvais article, mauvaise garantie, mauvaise page).
5. « Points ambigus » qui sont en fait clairs dans le texte (ou l'inverse : un point présenté comme certain alors
   que le texte est ambigu).
6. Formulations qui induiraient un conseiller en erreur en situation réelle.

Classe chaque défaut : BLOQUANT (une réponse fausse ou dangereuse en découlerait) ou MINEUR.
Pour chaque défaut, donne : fiche, item (début du texte), problème, citation(s) exacte(s) du PDF avec page,
correction proposée (texte de remplacement précis, et si besoin la nouvelle citation exacte).
N'écris RIEN d'autre que ton rapport : fichier cph/relecture_<X>.md (X donné dans ta mission). Ne modifie ni
les specs ni les fiches.
Réponds à la fin par : nombre de bloquants, nombre de mineurs, et les 5 défauts les plus graves en une ligne chacun.
