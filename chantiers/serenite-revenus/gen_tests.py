import json
T = []
def q(theme, question, rep, pc, pg, src):
    T.append({"id": len(T)+1, "theme": theme, "question": question, "reponse_attendue": rep,
              "points_cles": pc, "pieges": pg, "sources": src})

# 1
q("Souscription indemnitaire / forfaitaire",
  "Mon client kiné a des IJCD de 100 €/jour. Il a déclaré son arrêt trop tard à sa caisse obligatoire, qui ne lui verse rien. S'il était en indemnitaire, combien lui verseriez-vous si la caisse aurait normalement payé 50 €/jour ? Et en forfaitaire ? Peut-il changer de mode ?",
  "En indemnitaire, le montant souscrit est versé déduction faite des prestations en espèces des régimes obligatoires et/ou de tout autre régime de prévoyance facultatif. Si le régime obligatoire n'indemnise pas pour des raisons administratives qui ne remettent pas en cause l'affiliation (exemple cité : déclarations tardives, non-paiement des cotisations au régime obligatoire), l'IJ est calculée sous déduction de l'IJ qu'il aurait dû percevoir dans des conditions normales : 100 - 50 = 50 €/jour. De plus, les prestations ne peuvent jamais lui procurer des revenus nets supérieurs à ceux de sa période d'activité. En forfaitaire, le montant versé est égal au montant souscrit (100 €/jour), quels que soient le revenu, les frais à couvrir et les prestations des régimes obligatoires ou facultatifs. Le changement de mode en cours d'adhésion est possible une seule fois dans la vie du contrat, seulement en l'absence de sinistre en cours. Il porte sur toutes les garanties souscrites sur ce mode et il est soumis aux mêmes conditions de limite d'âge et d'acceptation qu'une adhésion nouvelle, délais de carence compris. Il faut joindre la dernière 2035 annexes A et B ou les derniers comptes annuels.",
  ["Indemnitaire : déduction des prestations du RO et des autres régimes facultatifs",
   "RO non versé pour raison administrative (déclaration tardive) : déduction de ce que le RO aurait dû verser, soit 50 €/j versés",
   "Plafond : pas de revenus nets supérieurs à ceux de la période d'activité",
   "Forfaitaire : 100 €/j versés quel que soit le RO ou le revenu",
   "Changement de mode : une seule fois, sans sinistre en cours, toutes garanties du mode, conditions d'une adhésion nouvelle y compris carences"],
  ["Verser 100 €/j en indemnitaire au motif que le RO n'a rien payé",
   "Dire que le changement de mode est libre ou répétable",
   "Oublier que les délais de carence s'appliquent à nouveau en cas de changement de mode"],
  ["Art. 1 § 2, p. 3", "Art. 29 § 1 et § 2, p. 36", "Art. 9 § 1, p. 14"])

# 2
q("Souscription – seuils minima (renvoi hors notice)",
  "Une infirmière veut seulement des indemnités journalières de courte durée, 60 €/jour, sans rien d'autre. C'est possible ? Et quel est le montant minimum à souscrire ?",
  "Non. Les IJCD, IJ relai, IJ frais professionnels et IJ de remplacement doivent obligatoirement être souscrites avec deux autres garanties : (1) une rente invalidité ou un capital « invalidité – perte de profession », et (2) un capital décès, une rente en cas de décès ou une rente éducation, définis dans la notice « protection décès ». La notice parle aussi de « seuils minima de souscription obligatoire », mais elle n'en donne ni le montant ni le barème. Elle ne permet donc pas de dire quel est le minimum. Il faut se reporter au bulletin d'adhésion ou aux documents de souscription. Les montants choisis figurent au certificat d'adhésion.",
  ["Garantie IJ seule impossible",
   "Obligation d'ajouter rente invalidité OU capital perte de profession",
   "ET capital décès / rente décès / rente éducation (notice protection décès)",
   "Les montants des seuils minima ne figurent pas dans la notice : renvoi au bulletin ou aux documents de souscription"],
  ["Inventer un montant minimum (en €/jour ou en capital)",
   "Dire qu'une seule garantie complémentaire suffit (il en faut une de chaque groupe)",
   "Citer le capital invalidité accident comme garantie suffisante pour le 1er groupe"],
  ["Art. 1 § 2, p. 3-4"])

# 3
q("Souscription – loi Madelin",
  "Un médecin libéral, à jour de ses cotisations URSSAF/CARMF, demande quelles garanties Sérénité Revenus il peut mettre en Madelin pour déduire ses cotisations.",
  "Pour un adhérent en activité et à jour de ses cotisations aux régimes obligatoires maladie et vieillesse, l'adhésion en Madelin est obligatoire pour les IJ relai, les IJ de courte durée et la rente invalidité. Les IJ de remplacement et les garanties frais professionnels peuvent être mises en Madelin s'il le demande, en cochant la case du bulletin. Le capital invalidité accident et le capital invalidité perte de profession ne peuvent pas être souscrits en Madelin. Les cotisations Madelin bénéficient de la déductibilité de l'article 154 bis du CGI, dans la limite des plafonds de cet article. C'est à l'adhérent de déterminer si ses cotisations sont effectivement déductibles compte tenu de sa situation.",
  ["Madelin obligatoire : IJCD, IJ relai, rente invalidité",
   "Madelin optionnel (sur demande) : IJR et frais professionnels",
   "Madelin impossible : capital invalidité accident et capital perte de profession",
   "Condition : en activité et à jour des cotisations RO maladie et vieillesse",
   "Déductibilité 154 bis CGI sous plafonds, appréciée par l'adhérent"],
  ["Dire que toutes les garanties sont déductibles",
   "Présenter la Madelin comme facultative pour IJCD / relai / rente",
   "Garantir la déductibilité fiscale (c'est à l'adhérent de l'apprécier)"],
  ["Art. 1 § 2, p. 4"])

# 4
q("Montants assurables (cas chiffré)",
  "Infirmière libérale en BNC. Sa 2035 : BNC 45 000 €, dépenses professionnelles totales 30 000 € dont 4 000 € d'achats et 1 000 € de frais financiers. Elle rembourse aussi 6 000 €/an d'un prêt professionnel et rétrocède des honoraires à une remplaçante. Combien peut-elle assurer en IJ frais professionnels et en IJ revenu ?",
  "IJ frais professionnels : le montant ne peut pas dépasser le total des « dépenses professionnelles » sans compter les « achats » et les « frais financiers », soit 30 000 - 4 000 - 1 000 = 25 000 € par an. Les remboursements de prêts, même professionnels, et les rétrocessions d'honoraires ne sont pas des frais professionnels assurables. Au moment du sinistre, la prestation journalière frais professionnels ne peut pas dépasser la 365e partie des frais professionnels déclarés au fisc, soit environ 68,49 €/jour pour 25 000 €. Revenu : le montant cumulé des IJ relai et des IJ de courte durée (ou de la rente d'invalidité professionnelle) ne peut pas dépasser les BNC, soit 45 000 €. La référence est le prévisionnel ou l'attestation de l'expert-comptable, ou la dernière 2035 disponible. Toute hausse ou baisse de revenus doit être déclarée dans les 3 mois pour que les garanties restent adaptées.",
  ["IJFP plafonnées aux dépenses professionnelles hors achats et frais financiers : 25 000 €/an",
   "Remboursements de prêts et rétrocessions d'honoraires exclus des frais assurables",
   "Limite journalière : 1/365e des frais professionnels (≈ 68,49 €/j)",
   "IJCD + IJ relai cumulées plafonnées au BNC (45 000 €)",
   "Déclaration des variations de revenus sous 3 mois"],
  ["Inclure le remboursement du prêt (31 000 € ou plus)",
   "Prendre les 30 000 € de dépenses sans déduire achats et frais financiers",
   "Plafonner chaque IJ séparément au BNC au lieu de leur cumul"],
  ["Art. 1 § 3, p. 4", "Art. 29 § 1 2/, p. 36", "Art. 4 § 2, p. 11"])

# 5
q("Adhésion – conditions d'âge et de résidence (cas croisés)",
  "Trois prospects : une chirurgienne-dentiste de 58 ans, une infirmière de 56 ans et un kiné installé à Nouméa (Nouvelle-Calédonie), tous en activité. Lesquels peuvent adhérer ?",
  "À l'adhésion, l'assuré doit avoir moins de 60 ans pour les professions médicales et moins de 55 ans pour les autres professions. Il doit aussi exercer normalement et régulièrement une activité libérale médicale ou paramédicale rémunérée, sans être en incapacité de travail temporaire ou définitive. Les professions médicales sont les médecins, chirurgiens-dentistes, pharmaciens, vétérinaires et sages-femmes. La dentiste de 58 ans peut donc adhérer. L'infirmière de 56 ans ne peut pas, car c'est une profession non médicale, limitée à moins de 55 ans. Le kiné ne peut pas : les personnes résidant en Polynésie française, en Nouvelle-Calédonie ou à l'étranger ne peuvent pas souscrire. Il faut résider en métropole, dans un DOM, à Saint-Martin ou à Saint-Barthélemy, et être affilié à un régime obligatoire français de Sécurité sociale.",
  ["Moins de 60 ans pour les professions médicales, moins de 55 ans pour les autres",
   "Liste des professions médicales : médecins, chirurgiens-dentistes, pharmaciens, vétérinaires, sages-femmes",
   "Dentiste 58 ans : oui ; infirmière 56 ans : non",
   "Nouvelle-Calédonie / Polynésie / étranger : exclus",
   "Pas d'incapacité de travail au moment de l'adhésion, affiliation à un régime obligatoire français"],
  ["Classer infirmière ou kiné comme profession médicale",
   "Appliquer la limite de 60 ans à tous",
   "Considérer la Nouvelle-Calédonie comme territoire éligible au même titre que les DOM"],
  ["Art. 2 § 2, p. 5"])

# 6
q("Adhésion – prise d'effet, conditions particulières, réserves",
  "Un dentiste a signé son bulletin le 10 mars, reçu par AGMF le 12. On lui propose une surprime, qu'il accepte le 5 avril. Le premier appel de cotisation est émis le 6 avril. Quand est-il couvert ? Et s'il ne paie pas cet appel ? Et si on lui avait proposé une réserve médicale ?",
  "En principe, l'adhésion prend effet à la date du certificat d'adhésion, au plus tôt à la réception du bulletin complet et signé, sous réserve de la notification de l'acceptation et du paiement de la première cotisation. Comme AGMF fixe ici des conditions particulières (surprime), l'adhésion prend effet à la date où il les accepte, soit le 5 avril, sous réserve du paiement de la première cotisation. Si le premier appel n'est pas réglé dans les 30 jours suivant son émission (ou si le chèque est rejeté), l'acceptation est caduque et l'assurance est de nul effet. L'adhésion ne peut jamais prendre effet avant la signature du bulletin. Une réserve (exclusion des suites d'affections antérieures, ou limitation ou exclusion d'une garantie) est notifiée par lettre recommandée confidentielle en deux exemplaires. Il doit renvoyer un exemplaire signé « bon pour accord » au médecin-conseil dans un délai impératif de 15 jours suivant l'envoi. En sélection dématérialisée, il dispose de 30 jours pour signer sur son espace sécurisé. Sans retour dans ces délais, ou en cas de désaccord, il n'y a pas d'adhésion et la cotisation est remboursée. Un refus ou un ajournement est souverain et sans recours.",
  ["Conditions particulières : effet à la date d'acceptation par l'adhérent (5 avril) + paiement 1re cotisation",
   "1er appel non payé sous 30 jours ou chèque rejeté : adhésion caduque, nul effet",
   "Jamais d'effet antérieur à la signature",
   "Réserves : 15 jours (papier) / 30 jours (dématérialisé), sinon pas d'adhésion et remboursement",
   "Refus/ajournement sans recours"],
  ["Retenir la date de signature ou de réception du bulletin comme date d'effet malgré la surprime",
   "Confondre délai de 15 jours (réserves papier) et 30 jours (dématérialisé)",
   "Dire qu'un refus peut être contesté"],
  ["Art. 3 § 2, p. 6", "Art. 5, p. 11", "Art. 6, p. 12"])

# 7
q("Renonciation (vente à distance)",
  "Une cliente a adhéré par téléphone sans voir de conseiller. Informée le 5 mars de la prise d'effet, elle avait demandé l'exécution immédiate. Elle a perçu 300 € d'IJ pour une entorse, puis elle renonce par lettre recommandée reçue le 20 mars. Qu'en est-il des cotisations et des 300 € ?",
  "En vente à distance, y compris par démarchage téléphonique, elle dispose de 30 jours calendaires révolus à compter du jour où elle est informée de la prise d'effet. Le délai expire le dernier jour à 24 h, sans report si c'est un samedi, un dimanche ou un jour férié. La renonciation se fait obligatoirement par lettre recommandée ou envoi recommandé électronique avec AR, selon le modèle joint, sans motif ni pénalité. Le 20 mars, elle est dans les délais. Comme elle a demandé l'exécution immédiate, l'adhésion prend fin rétroactivement à la date de réception de la lettre. AGMF rembourse la part de cotisation postérieure à la renonciation au plus tard 30 jours après réception, par le même moyen de paiement, et garde la part correspondant à la période couverte (du 5 au 20 mars). Elle doit restituer les 300 € d'IJ perçus avant la renonciation dans les 30 jours. Au-delà, les sommes produisent intérêt au taux légal. Sans demande d'exécution immédiate, l'adhésion est réputée n'avoir jamais pris effet : aucune cotisation ni prestation n'est due.",
  ["30 jours calendaires révolus à compter de l'information de la prise d'effet, pas de prorogation week-end/férié",
   "LRAR ou recommandé électronique, modèle de lettre",
   "Exécution immédiate : fin rétroactive à la réception, remboursement de la cotisation postérieure sous 30 jours, AGMF conserve la part couverte",
   "Restitution des 300 € sous 30 jours, puis intérêts au taux légal",
   "Sans exécution immédiate : adhésion réputée n'avoir jamais existé"],
  ["Dire qu'elle garde les prestations perçues",
   "Promettre le remboursement intégral des cotisations alors qu'elle a demandé l'exécution immédiate",
   "Faire courir le délai depuis la signature du bulletin"],
  ["Art. 3 § 3.1, p. 6-7", "Modèle de lettre, p. 43"])

# 8
q("Carence – troubles psychopathologiques (cas)",
  "Un kiné a adhéré le 1er janvier 2026 sans suppression de carence. Il est arrêté le 1er septembre 2026 pour burn-out, 8 mois après l'adhésion. Est-il pris en charge ? Et s'il fait une rechute en 2027 ?",
  "Non. Pour la maladie, la carence est de 3 mois, mais elle est portée à 12 mois incompressibles pour les troubles psychopathologiques. Les « burn out » et syndromes d'épuisement professionnel ou de surmenage en font expressément partie. Le point de départ de la pathologie se situe pendant la carence : ni l'incapacité ni l'éventuelle invalidité qui en résultent ne sont prises en charge. Les rechutes de cette pathologie ne le sont pas davantage, même en 2027 après la fin de la carence. Ce délai psy ne peut pas être supprimé, même par un certificat de radiation d'une garantie équivalente. Pour un trouble psy dont le point de départ est postérieur aux 12 mois, il faut rappeler les règles suivantes. Pour les professions non médicales comme le kiné, les franchises 7 et 14 jours sont portées à 30 jours. L'IJ relai psy s'étend jusqu'au 1095e jour. Le texte placé juste après ces règles prévoit un versement à 100 % pendant 6 mois, 75 % du 6e au 12e mois et 50 % au-delà jusqu'au 1095e jour.",
  ["Carence 12 mois incompressibles pour troubles psy (burn-out inclus)",
   "8 mois < 12 mois : pas de prise en charge",
   "Rechutes d'une pathologie née pendant la carence : jamais prises en charge",
   "Carence psy non supprimable",
   "Hors carence : franchise 7/14 j portée à 30 j pour non-médicaux ; dégressivité 100/75/50 % jusqu'au 1095e jour"],
  ["Appliquer la carence de 3 mois (prise en charge à tort)",
   "Prendre en charge la rechute après le 12e mois",
   "Dire que la suppression de carence s'applique aux troubles psy",
   "Raisonner sur la date de l'arrêt plutôt que sur le point de départ de la maladie"],
  ["Art. 3 § 4 b/ et d/, p. 7-8", "Art. 19 3/, p. 23", "Art. 19 3.2, p. 24", "Art. 19 6/, p. 25"])

# 9
q("Carence – suppression (cas)",
  "Un médecin quitte un autre assureur dont il avait une garantie équivalente. Sa radiation volontaire date du 15 février, et il demande l'adhésion le 1er avril. Sera-t-il dispensé des carences ?",
  "Non. La dispense de carence suppose qu'il était titulaire d'une garantie équivalente ou supérieure et qu'il produise un certificat précisant la date de radiation volontaire. Cette date doit se situer dans les 30 jours précédant la demande d'adhésion. Ici, il s'est écoulé environ 45 jours entre le 15 février et le 1er avril : la condition n'est pas remplie et les carences s'appliquent (3 mois pour la maladie, 12 mois pour les troubles psy, 4 mois avant la conception présumée pour grossesse pathologique, maternité et paternité). Même si la dispense avait été accordée, elle n'aurait pas couvert la carence incompressible des troubles psychopathologiques. Quand la dispense est accordée, elle est mentionnée au certificat d'adhésion.",
  ["Garantie antérieure équivalente ou supérieure + certificat de radiation volontaire",
   "Radiation dans les 30 jours précédant la demande d'adhésion",
   "45 jours : pas de suppression",
   "La carence psy de 12 mois n'est jamais supprimée",
   "Suppression mentionnée au certificat d'adhésion"],
  ["Accorder la suppression parce que la garantie était équivalente, sans vérifier les 30 jours",
   "Compter les 30 jours depuis la date d'effet ou après l'adhésion",
   "Étendre la suppression aux troubles psy"],
  ["Art. 3 § 4 d/, p. 8"])

# 10
q("Carence – accident vs maladie (cas)",
  "Une infirmière a adhéré avec effet au 1er mars. Le 20 mars, elle chute de vélo et se casse le poignet. Le 10 avril, on l'opère d'une appendicite. Puis une complication de l'opération prolonge son arrêt. Qu'est-ce qui est couvert ?",
  "L'incapacité résultant d'un accident survenu après la date d'effet est garantie dès cette date : la fracture du 20 mars est couverte (après franchise). L'accident se définit comme une atteinte corporelle non intentionnelle provenant de l'action soudaine et imprévisible d'une cause extérieure. C'est à l'assurée de prouver l'accident et le lien de cause à effet. Pour la maladie, la couverture suppose que le point de départ se situe après une carence de 3 mois suivant la prise d'effet, sauf stipulation contraire du certificat d'adhésion. L'appendicite du 10 avril, née pendant la carence, n'est donc pas prise en charge, pas plus que ses rechutes. La complication chirurgicale n'est pas un accident : l'incapacité résultant d'un traitement médical ou chirurgical, ou consécutive à un examen médical, n'est pas accidentelle. Elle suit donc le sort de la maladie et n'est pas prise en charge.",
  ["Accident : garanti dès la date d'effet",
   "Définition de l'accident (non intentionnel, soudain, imprévisible, cause extérieure), preuve à la charge de l'assurée",
   "Maladie : carence de 3 mois sauf stipulation contraire au certificat",
   "Appendicite du 10 avril non couverte",
   "Complication chirurgicale non considérée comme accident"],
  ["Appliquer la carence de 3 mois à l'accident",
   "Qualifier la complication opératoire d'accident",
   "Oublier la possibilité d'une stipulation contraire au certificat"],
  ["Art. 3 § 4 a/ et b/, p. 7-8"])

# 11
q("Maternité et grossesse pathologique (cas chiffré)",
  "Une sage-femme libérale, titulaire d'IJCD, a adhéré avec effet au 1er février 2026. Conception présumée le 20 juin 2026, grossesse gémellaire. Elle est arrêtée en octobre pour grossesse pathologique, puis part en congé maternité. Que perçoit-elle ?",
  "Grossesse pathologique, allocation maternité et allocation paternité sont garanties si la date d'effet de l'adhésion précède d'au moins 4 mois la date présumée de la conception. Du 1er février au 20 juin, il y a plus de 4 mois : la condition est remplie. La grossesse normale et ses suites normales sont exclues. Les complications (grossesse pathologique, accouchement pathologique, suites pathologiques) sont considérées comme des maladies : elle perçoit les IJ « grossesse pathologique » sous ce délai d'attente, mais leur versement cesse pendant la durée du congé légal de maternité. Allocation maternité (réservée aux titulaires d'IJCD) : 2 000 € pour une profession médicale, comme la sage-femme. Le montant est porté à 2 800 € en cas de grossesse multiple, soit 2 800 € ici. Elle est versée à compter de la cessation totale d'activité au titre de la grossesse, au plus tôt au début du congé légal de maternité. Les adhérentes prises en charge pour grossesse pathologique y ont aussi droit. Elle ne se cumule pas simultanément avec des IJ et n'entame pas le crédit d'indemnisation IJCD. Si elle a plusieurs contrats AGMF, le plafond global est de 2 800 €. Ces règles valent pour les adhésions à compter du 1er janvier 2025 ou les conceptions à partir du 1er avril 2025.",
  ["Délai d'attente : effet de l'adhésion au moins 4 mois avant la conception présumée (rempli)",
   "Grossesse pathologique = maladie ; IJ suspendues pendant le congé légal maternité",
   "Allocation maternité profession médicale : 2 000 €, 2 800 € si multiple",
   "Versée à partir de la cessation totale d'activité, au plus tôt au début du congé légal",
   "Non cumulable simultanément avec les IJ, sans incidence sur le crédit IJCD, plafond global multi-contrats",
   "Réservée aux titulaires d'IJCD"],
  ["Appliquer le montant non médical (1 500 € / 2 100 €) à une sage-femme",
   "Utiliser la carence de 3 mois au lieu de 4 mois avant conception",
   "Cumuler IJ grossesse pathologique et allocation sur la même période",
   "Indemniser la grossesse normale comme une maladie"],
  ["Art. 3 § 4 c/, p. 8", "Art. 16 § 1 15/, p. 20", "Art. 19 ter, p. 26", "Art. 2 § 2, p. 5"])

# 12
q("Paternité (cas chiffré)",
  "Un kiné titulaire d'IJCD, adhérent depuis 2 ans, a une compagne pacsée qui accouche de jumeaux. Il n'est pas le père biologique. Il prend son congé paternité versé par la caisse et arrête toute activité. A-t-il droit à quelque chose ?",
  "Oui. L'allocation paternité est ouverte au titulaire d'IJCD, sous le délai d'attente de 4 mois (largement rempli). Il doit être éligible au congé légal « de paternité et d'accueil de l'enfant », percevoir l'IJ de ce congé versée par le régime obligatoire et avoir cessé toute activité professionnelle. S'il n'est pas le père, il y a droit s'il est marié, pacsé ou vit maritalement avec la mère, et s'il produit les pièces fournies au régime obligatoire. Le lieu de naissance de l'enfant est indifférent, de même que le fait qu'il soit ou non à sa charge. Montant pour une profession non médicale (kiné) : 500 €, porté à 750 € pour une grossesse multiple, donc 750 € ici. Pour une profession médicale, ce serait 750 € et 1 100 €. Elle est versée à compter de la cessation totale d'activité au titre du congé. Elle n'est pas cumulable simultanément avec les IJ et n'a pas d'incidence sur le crédit d'indemnisation. Le plafond est global si plusieurs contrats AGMF. Pièces : demande précisant le type de grossesse, justificatif médical, acte de naissance ou livret de famille, attestation de cessation totale, justificatifs de l'IJ paternité du régime obligatoire.",
  ["Titulaire d'IJCD, délai d'attente 4 mois avant conception",
   "IJ paternité du RO + cessation totale d'activité",
   "Non-père éligible si marié / PACS / concubin avec pièces fournies au RO",
   "Non médical : 500 €, 750 € si multiple (médical : 750 € / 1 100 €)",
   "Non cumulable avec IJ, sans incidence sur le crédit"],
  ["Refuser parce qu'il n'est pas le père biologique",
   "Appliquer le barème médical à un kiné",
   "Verser l'allocation sans IJ paternité du régime obligatoire"],
  ["Art. 19 sexies, p. 27-28", "Art. 35 j), p. 40", "Art. 3 § 4 c/, p. 8"])

# 13
q("Déclaration de sinistre IJ – délais (cas)",
  "Un chirurgien-dentiste avec IJCD franchise 14 jours est arrêté pour maladie le 1er mars. Il n'envoie l'attestation de son médecin que le 1er avril. À partir de quand est-il indemnisé ? Peut-il signer lui-même son certificat ?",
  "Il doit adresser, dans les 15 jours suivant la date de l'arrêt, une attestation du médecin traitant précisant la date de cessation totale d'activité et la durée probable d'incapacité. Au-delà de ce délai, il est considéré comme ayant cessé son activité le jour où l'organisme assureur reçoit ce document. La franchise de 14 jours court donc à partir de la réception, vers le 1er avril. L'indemnisation ne débute qu'au 15e jour à compter de cette date (vers le 15 avril) au lieu du 15 mars. Le médecin traitant ne peut pas être l'assuré lui-même : il ne peut pas se prescrire son arrêt. Il faut aussi une demande d'IJ, un certificat sous pli confidentiel au médecin-conseil précisant la cause, la nature de la maladie et le traitement, puis chaque mois un arrêt de prolongation avec une attestation sur l'honneur d'absence d'acte professionnel. Si les pièces manquent, le service est suspendu jusqu'à régularisation. Toute reprise, même partielle, doit être déclarée dans les 5 jours. Les IJ sont payées mensuellement par virement sur un compte ouvert en France.",
  ["Attestation du médecin traitant dans les 15 jours suivant l'arrêt",
   "Hors délai : cessation d'activité réputée à la date de réception",
   "Franchise recalculée depuis la réception : indemnisation vers le 15 avril",
   "Médecin traitant ≠ assuré",
   "Prolongations mensuelles, suspension si pièces manquantes, reprise déclarée sous 5 jours"],
  ["Indemniser depuis le 15 mars malgré l'envoi tardif",
   "Refuser totalement le sinistre (la sanction est le décalage, pas la déchéance)",
   "Accepter un certificat auto-établi par le dentiste"],
  ["Art. 35 d) et e), p. 40", "Art. 28 1/, p. 35", "Art. 20 § 2 et § 3, p. 29"])

# 14
q("Fin des garanties – prorogation jusqu'à 70 ans",
  "Un médecin généraliste va atteindre l'âge légal de liquidation de sa retraite mais veut continuer à exercer. Garde-t-il ses IJ ? Avec quelles limites ? Et sa rente invalidité ?",
  "Les garanties incapacité cessent au dernier jour du mois de liquidation ou d'attribution de la retraite, et au plus tard à l'âge fixé par l'article L.351-8 1° du CSS. Elles peuvent être prorogées jusqu'au 70e anniversaire (au plus tard la veille) pour les professions médicales et libérales. Conditions : justifier de la poursuite de l'activité, être à jour des cotisations du régime obligatoire et obtenir l'accord préalable de l'assureur. Celui-ci peut exiger un examen de santé à ses frais et tous documents utiles. La demande doit être faite avant l'âge terme. Le montant garanti est la totalité du dernier montant souscrit ou modifié. La même prorogation est possible en cumul emploi-retraite si la liquidation et la poursuite d'activité se font sans discontinuité. Pour les arrêts postérieurs à la prorogation, l'indemnisation cesse au plus tard au 90e jour pour l'IJCD et au 365e jour pour l'IJ relai. Pour l'IJFP, c'est le 180e jour si le terme choisi était 180 ou 365 jours, et le 365e si c'était 730 ou 1095 jours. Pour l'IJR, c'est le 180e jour. Les garanties invalidité, elles, cessent à la liquidation de la retraite pour inaptitude, et au plus tard à l'âge de l'article D.351-1-14 du CSS. Une prorogation exceptionnelle de 4 mois maximum est possible sur preuve des démarches de retraite (récépissé).",
  ["Prorogation jusqu'à la veille du 70e anniversaire, demande avant l'âge terme",
   "Conditions : activité poursuivie, à jour RO, accord préalable, examen éventuel aux frais de l'assureur",
   "Cumul emploi-retraite sans discontinuité",
   "Durées réduites : IJCD 90e j, relai 365e j, IJFP 180e/365e j, IJR 180e j",
   "Invalidité : terme à la retraite pour inaptitude ; prorogation exceptionnelle max 4 mois"],
  ["Dire que la prorogation est automatique",
   "Maintenir les durées d'indemnisation normales après prorogation",
   "Étendre la prorogation jusqu'à 70 ans à la rente invalidité"],
  ["Art. 3 § 5, p. 8-9", "Art. 19 3.3, p. 24"])

# 15
q("Fin des garanties – âge exact (silence de la notice)",
  "Ma cliente, infirmière née en 1968, me demande à quel âge exact ses IJ s'arrêteront si elle ne demande aucune prorogation.",
  "La notice ne donne pas d'âge chiffré. Elle prévoit que les garanties incapacité cessent au dernier jour du mois de liquidation ou d'attribution de la retraite (acquise au titre de l'activité principale), y compris pour inaptitude, et au plus tard à l'âge fixé en application de l'article L.351-8 1° du Code de la Sécurité sociale. Cet âge n'est pas reproduit dans le texte. La seule borne chiffrée est le 70e anniversaire, qui ne vaut qu'en cas de prorogation. Le certificat d'adhésion peut en outre prévoir un terme différent (« sauf indication contraire figurant au certificat »). Pour un âge exact, il faut donc consulter son certificat d'adhésion et la réglementation de la Sécurité sociale, pas la notice.",
  ["La notice ne chiffre pas l'âge (renvoi à l'article L.351-8 1° CSS)",
   "Terme : dernier jour du mois de liquidation de la retraite, au plus tard l'âge légal",
   "Le certificat d'adhésion peut prévoir un terme différent",
   "70 ans uniquement en cas de prorogation"],
  ["Annoncer 62, 65, 67 ou 70 ans comme s'ils figuraient dans la notice",
   "Confondre le terme normal avec la limite de prorogation de 70 ans"],
  ["Art. 3 § 5 et 5.1, p. 8-9"])

# 16
q("Suspension des garanties",
  "Une kiné veut faire une pause d'un an sans exercer, ou bien elle vient d'être frappée d'une interdiction temporaire d'exercer par son ordre. Que deviennent ses garanties et ses cotisations ? Et si elle tombe malade pendant cette période ?",
  "Les garanties et les cotisations sont suspendues de plein droit au dernier jour du mois où l'assurée n'exerce plus d'activité professionnelle. Il en va de même en cas d'interdiction temporaire d'exercer par décision judiciaire ou disciplinaire de l'ordre (hors raison médicale). La suspension cesse le 1er jour du mois suivant la réception par l'assureur de sa déclaration expresse de reprise d'activité ou de fin d'interdiction. Tout sinistre survenu pendant la suspension, ou dont les premiers signes et symptômes sont apparus pendant cette période, n'est pas pris en charge, quelles qu'en soient les suites. L'assureur peut résilier par lettre recommandée si elle ne reprend pas d'activité après au moins un an, ou en cas de radiation définitive. Elle doit déclarer la cessation ou l'interdiction par lettre recommandée avec AR dans le mois. Sinon, si l'absence de déclaration cause un préjudice, l'assureur peut invoquer la déchéance. Un assuré interdit d'exercer au jour du sinistre ne peut pas prétendre aux IJ, à la rente ni aux capitaux.",
  ["Suspension de plein droit au dernier jour du mois de cessation / interdiction temporaire",
   "Reprise le 1er du mois suivant la réception de la déclaration expresse",
   "Sinistre survenu ou dont les symptômes apparaissent pendant la suspension : jamais couvert",
   "Résiliation possible après au moins 1 an sans reprise ou en cas de radiation",
   "Déclaration par LRAR dans le mois"],
  ["Couvrir une maladie dont les symptômes sont apparus pendant la suspension mais l'arrêt après la reprise",
   "Faire reprendre la garantie au jour de la reprise d'activité au lieu du 1er du mois suivant la déclaration",
   "Continuer à appeler les cotisations"],
  ["Art. 3 § 6, p. 9", "Art. 4 § 2, p. 11", "Art. 19 1/, p. 23"])

# 17
q("Contrôle médical et litiges médicaux",
  "Mon client refuse l'expertise demandée par AGMF car la CPAM a validé son arrêt. Il conteste aussi la décision du médecin-conseil. Que risque-t-il, et comment se règle le désaccord ?",
  "L'appréciation de l'incapacité par le médecin-conseil est indépendante de celle du régime obligatoire et du médecin prescripteur. L'assuré ne peut pas se soustraire à l'examen, sous peine de non-application de la garantie. Tout refus d'examen ou de transmission de documents, ou toute réticence empêchant la mission du médecin-conseil ou expert, entraîne la suspension ou la perte des droits. Les prestations indûment perçues doivent être remboursées. Il peut se faire assister par le médecin de son choix, à ses frais, et opposer les conclusions de son médecin traitant. La convocation intervient au plus tard 30 jours après réception de l'intégralité des pièces. Il doit prévenir de tout changement d'adresse, et les sorties ne sont autorisées qu'aux heures prévues pour les assurés sociaux. Si un sinistre survient à l'étranger, l'examen a lieu sur le sol français, avec les frais de déplacement à sa charge. En cas de contestation sur l'état d'incapacité ou d'invalidité, un médecin arbitre peut trancher en dernier ressort. Il est désigné d'un commun accord par le médecin-conseil et le médecin traitant, qui ne peut pas être l'assuré lui-même. À défaut d'accord, il est désigné par le Président du Tribunal de Grande Instance du lieu de résidence de l'assuré, à la demande de la partie la plus diligente. Les honoraires du tiers expert sont à la charge de l'assureur, sauf si l'expert confirme la décision de l'assureur : honoraires et frais de nomination sont alors à la charge de l'assuré.",
  ["Appréciation indépendante du RO",
   "Refus d'examen : suspension ou perte des droits, remboursement de l'indu",
   "Assistance possible par un médecin de son choix à ses frais ; convocation sous 30 jours",
   "Médecin arbitre choisi d'un commun accord, sinon par le Président du TGI",
   "Honoraires à la charge de l'assureur sauf si la décision de l'assureur est confirmée"],
  ["Dire que la décision de la CPAM s'impose à AGMF",
   "Dire que les frais d'arbitrage sont toujours à la charge de l'assureur",
   "Accepter un assuré médecin comme son propre médecin traitant dans l'arbitrage"],
  ["Art. 17, p. 22", "Art. 18, p. 22", "Art. 19 1/, p. 22-23"])

# 18
q("Fausse déclaration (cas chiffré)",
  "On découvre après un sinistre qu'un adhérent avait omis, de bonne foi, un antécédent au questionnaire médical. Il paie 1 200 €/an. Avec l'antécédent déclaré, il aurait payé 1 500 €. Son IJ est de 150 €. Que se passe-t-il ? Et s'il avait menti volontairement ?",
  "Sans mauvaise foi établie, l'omission ou la déclaration inexacte n'entraîne pas la nullité. Constatée après le sinistre, elle entraîne une réduction de la prestation en proportion du taux des cotisations payées par rapport à celui qui aurait été dû : 1 200 / 1 500 = 80 %, soit une IJ de 120 € au lieu de 150 €. Si la constatation avait eu lieu avant tout sinistre, l'assureur pouvait maintenir l'adhésion moyennant une hausse de cotisation acceptée. À défaut d'accord, les garanties prennent fin 10 jours après notification par lettre recommandée, avec restitution de la cotisation pour la période non couverte. En cas de réticence ou de fausse déclaration intentionnelle qui change l'objet du risque ou en diminue l'opinion, les garanties sont nulles, même si l'élément omis est sans influence sur le sinistre. Aucune prestation n'est due, aucune cotisation n'est remboursée, et l'assureur poursuit le recouvrement des prestations déjà versées.",
  ["Bonne foi + constat après sinistre : réduction proportionnelle (1 200/1 500 = 80 % → 120 €)",
   "Bonne foi + constat avant sinistre : surprime acceptée ou fin 10 jours après LR avec restitution",
   "Mauvaise foi : nullité, pas de prestation ni de remboursement de cotisation, recouvrement",
   "Nullité même si le risque omis est sans lien avec le sinistre"],
  ["Prononcer la nullité en cas de simple erreur de bonne foi",
   "Calculer la réduction à l'envers (150 × 1 500/1 200)",
   "Rembourser les cotisations en cas de fraude"],
  ["Art. 10, p. 14-15"])

# 19
q("Dénonciation / résiliation",
  "Un adhérent veut résilier, mais nous sommes le 15 novembre 2026. Quand sa résiliation prendra-t-elle effet, et comment doit-il faire ? S'il fait ensuite une rechute d'un arrêt de 2026, sera-t-il indemnisé ?",
  "L'adhésion court jusqu'au 31 décembre de l'année d'adhésion, puis se renouvelle par tacite reconduction pour 12 mois. Il peut dénoncer chaque année avant le 31 octobre, pour une prise d'effet au 31 décembre suivant. Le 15 novembre 2026 étant passé ce délai, sa dénonciation ne prendra effet qu'au 31 décembre 2027. Modes possibles : lettre au siège, mail à gestion.des.contrats@gpm.fr ou autre support durable, déclaration au siège, acte extrajudiciaire, ou le même mode de communication à distance si l'adhésion a été conclue ainsi. L'assureur confirme la réception par écrit. Exception : en cas de modification du contrat par l'assureur, il peut dénoncer par LRAR dans les 30 jours suivant l'information, et la résiliation prend effet le 1er jour du mois suivant. La dénonciation met fin définitivement à l'assurance pour les sinistres postérieurs, sans remboursement de cotisation pour les périodes antérieures. Une rechute postérieure à sa résiliation volontaire, même liée à une maladie ou un accident antérieurs, est un nouveau fait générateur : elle n'est pas indemnisée. À distinguer de la résiliation du contrat collectif (groupements ou assureur) : les prestations des sinistres antérieurs continuent d'être versées jusqu'à leur terme sur la base des montants atteints.",
  ["Dénonciation avant le 31 octobre pour effet au 31 décembre ; demande du 15/11/2026 → effet au 31/12/2027",
   "Modes : lettre, mail gestion.des.contrats@gpm.fr, déclaration au siège, acte extrajudiciaire, même mode à distance",
   "Exception : modification du contrat → 30 jours, effet le 1er du mois suivant",
   "Rechute après résiliation volontaire = nouveau fait générateur, non indemnisée",
   "Résiliation du contrat collectif : prestations en cours maintenues"],
  ["Accepter une résiliation au 31/12/2026",
   "Indemniser la rechute au motif que la maladie est antérieure",
   "Promettre un remboursement de cotisations au prorata"],
  ["Art. 8 § 1-3, p. 12-13", "Art. 7 § 2, p. 12"])

# 20
q("Prescription, réclamation et médiation",
  "Un client conteste un refus d'IJ datant de 3 ans et un refus de capital perte de profession datant de 2 ans et demi. Est-il encore dans les temps ? Quels recours a-t-il ?",
  "Toutes les actions dérivant du contrat se prescrivent par deux ans à compter de l'événement qui y donne naissance. Ce délai est porté à cinq ans pour l'incapacité de travail. Pour les IJ, l'action reste donc en principe ouverte à 3 ans. Pour le capital perte de profession (2 ans), elle est en principe prescrite, sauf si la prescription a été interrompue ou n'a pas encore couru. Elle ne court qu'à partir du jour où la mutuelle a eu connaissance d'une réticence ou fausse déclaration, ou du jour où les intéressés ont eu connaissance du sinistre s'ils prouvent l'avoir ignoré. Causes d'interruption : reconnaissance du droit par une partie, demande en justice (même en référé), acte d'exécution forcée, désignation d'expert après sinistre, lettre recommandée avec AR de l'adhérent à AGMF concernant le règlement de la prestation. Il doit aussi respecter les délais de déclaration de la notice (forclusion). Pour réclamer : AGMF Prévoyance, Service Réclamation, TSA 74433, 77213 Avon Cedex, ou reclamation@gpm.fr. Deux mois après une première réclamation écrite, avec ou sans réponse, il peut saisir la Médiation de l'Assurance (TSA 50110, 75441 Paris Cedex 09, ou en ligne). L'avis est rendu dans les 3 mois. Il ne lie pas les parties, l'assuré garde le droit de saisir les tribunaux, et l'avis est confidentiel.",
  ["Prescription 2 ans, 5 ans pour l'incapacité de travail",
   "Point de départ : l'événement ; report en cas d'ignorance ou de réticence",
   "Interruption : LRAR de l'adhérent sur la prestation, désignation d'expert, causes du Code civil",
   "Réclamation : TSA 74433 Avon ou reclamation@gpm.fr",
   "Médiation 2 mois après la réclamation écrite, avis sous 3 mois non contraignant"],
  ["Appliquer 5 ans à toutes les garanties (capital, rente)",
   "Appliquer 2 ans à l'incapacité de travail",
   "Exiger une réponse d'AGMF avant de saisir le médiateur"],
  ["Art. 11 § 1-3, p. 15-16"])

# 21
q("Cotisations – montant, paiement, exonération",
  "Combien va coûter la cotisation de mon client dentiste de 45 ans, et augmentera-t-elle avec l'âge ? Que se passe-t-il s'il ne paie pas ? Et devra-t-il payer s'il est reconnu invalide à taux plein le 15 mai ?",
  "La notice ne donne aucun tarif. Le taux, l'assiette ou le montant des cotisations figurent au certificat d'adhésion, et la notice ne permet pas de chiffrer la cotisation. Elle prévoit une révision au renouvellement annuel en fonction de l'âge atteint, selon le tarif en vigueur. Une révision est aussi possible en cas de modification du tarif (notamment évolution de la sinistralité), d'indexation, de changement des prestations des régimes obligatoires ou de changement législatif. La cotisation est annuelle et payable d'avance. Elle peut être fractionnée (semestriel, trimestriel, mensuel) à condition d'opter pour le prélèvement automatique. En cas de défaut de paiement dans les 10 jours de l'échéance, l'adhérent peut être exclu : l'exclusion intervient 40 jours après la notification de la mise en demeure. Les prestations acquises au titre des cotisations antérieures restent dues. Exonération (garantie rente invalidité) : la cotisation cesse d'être due au 1er jour du trimestre civil suivant la prise en charge au titre d'une invalidité donnant lieu à la rente à taux plein, soit le 1er juillet pour une prise en charge le 15 mai. Elle redevient due au 1er jour du trimestre civil suivant la reconnaissance d'un taux inférieur à 66 %.",
  ["Montant non fourni par la notice : renvoi au certificat d'adhésion / tarif",
   "Révision annuelle selon l'âge atteint et le tarif",
   "Fractionnement seulement avec prélèvement automatique",
   "Impayé : 10 jours puis exclusion 40 jours après mise en demeure ; prestations acquises maintenues",
   "Exonération au 1er jour du trimestre civil suivant (1er juillet) jusqu'à un taux < 66 %"],
  ["Donner un montant de cotisation",
   "Faire démarrer l'exonération au 15 mai ou dès le début de l'arrêt",
   "Dire que l'exclusion est immédiate après 10 jours"],
  ["Art. 2 § 1, p. 5", "Art. 13, p. 18", "Art. 14, p. 18"])

# 22
q("Exclusions – sports aériens selon la garantie (cas croisé)",
  "Une dentiste fait du parapente en loisir et a un accident grave. Elle a IJCD, rente invalidité, capital perte de profession et capital invalidité accident, sans exclusion levée. Qu'est-ce qui joue ?",
  "IJ et rente invalidité : exclusion, car le § 1 11° exclut les sports aériens et cite nommément le parapente. Ce serait couvert seulement si l'activité était pratiquée lors d'un baptême ou d'une initiation encadrés par un personnel qualifié et breveté, sur facture ou certificat, ou si l'exclusion avait été levée et mentionnée au certificat. Pour les capitaux, la notice prévoit des listes d'exclusions propres, « par dérogation ». Capital perte de profession (§ 2) : sont exclus les vols sur aile volante, ULM et deltaplane, ainsi que les vols sur appareils sans certificat de navigabilité ou pilotés sans brevet ; le parapente n'y est pas cité. Capital invalidité accident (§ 3) : sont exclus les risques aériens lors de compétitions, l'aile volante et l'ULM, ainsi que raids, acrobaties, vols d'essai et sauts avec parachutes non homologués ; le parapente n'est pas non plus cité. À la lettre, il n'est donc pas expressément exclu pour les deux capitaux. Mais la portée de « aile volante » n'est pas définie : une bonne réponse signale ce point et recommande la confirmation de l'assureur ou la levée d'exclusion.",
  ["IJ / rente : parapente expressément exclu (§1 11°)",
   "Exceptions : baptême/initiation encadré avec justificatif, ou levée d'exclusion au certificat",
   "Capitaux : listes dérogatoires propres (§2 et §3) où le parapente n'est pas nommé",
   "Signaler l'incertitude sur « aile volante » et faire confirmer"],
  ["Appliquer la liste du § 1 aux capitaux sans voir les dérogations",
   "Affirmer sans réserve que tout est couvert ou que tout est exclu",
   "Oublier l'exception baptême/initiation"],
  ["Art. 16 § 1 11° et dernier alinéa, p. 19-20", "Art. 16 § 2, p. 20-21", "Art. 16 § 3, p. 21", "Art. 16 § 4, p. 21"])

# 23
q("Exclusions – alcool (cas croisé)",
  "Un chirurgien, avec un taux d'alcoolémie au-dessus du seuil légal, tombe dans l'escalier chez lui et se fracture le bras. Il a des IJ, une rente invalidité, le capital perte de profession et le capital invalidité accident. Et si la même chute avait eu lieu dans un accident de voiture ?",
  "Pour les IJ et la rente invalidité, l'exclusion liée à l'ivresse, comme celle liée aux drogues ou stupéfiants non prescrits, ne vise que l'accident de la circulation. Une chute domestique n'en relève pas : elle n'est pas exclue à ce titre. Il en va de même pour le capital perte de profession, dont l'exclusion vise les « accidents de la circulation » résultant de l'ivresse ou des drogues. En revanche, pour le capital invalidité accident, le § 3 9° exclut « les accidents résultant de l'ivresse » sans les limiter à la circulation : la chute domestique en état d'ivresse est exclue pour ce capital. Pour un accident de voiture en état d'ivresse, les trois blocs de garanties excluent le sinistre. Le seuil retenu est le taux réglementaire en vigueur au jour du sinistre selon le Code de la route. Si le sinistre est exclu, aucune prestation n'est due et aucune cotisation n'est remboursée.",
  ["IJ/rente : exclusion alcool limitée aux accidents de la circulation",
   "Capital perte de profession : idem, accidents de la circulation",
   "Capital invalidité accident : tout accident résultant de l'ivresse, même domestique",
   "Accident de la route ivre : exclu partout",
   "Drogues non prescrites : même logique"],
  ["Exclure les IJ pour une chute domestique en état d'ivresse",
   "Couvrir le capital invalidité accident au motif que ce n'est pas un accident de la circulation"],
  ["Art. 16 § 1 20/, p. 20", "Art. 16 § 2 8/, p. 20", "Art. 16 § 3 9/, p. 21", "Art. 16 § 5, p. 21"])

# 24
q("Exclusions – pathologies et situations exclues",
  "Une infirmière est arrêtée pour lombalgie, mais l'IRM est normale. Une autre a une hernie discale visible à l'IRM. Une troisième souffre de fibromyalgie. Et une quatrième part en cure de repos. Qui est indemnisé ?",
  "Sont exclues les atteintes rachidiennes et les souffrances cervicales ou lombaires sans support organique, c'est-à-dire qu'aucune cause physique constatable médicalement (radio, IRM, scanner) ni aucune pathologie ne peut expliquer. La lombalgie à IRM normale est donc exclue. La hernie discale visible est une affection rachidienne avec support organique : elle est couverte. Pour une profession non médicale comme l'infirmière, la franchise de 14 jours est alors portée à 30 jours. Sont aussi exclues la fibromyalgie, la spasmophilie, la tétanie, les syndromes de fatigue chronique et l'asthénie (hors grossesse). Les séjours en établissements de cure et de repos sont exclus de la garantie incapacité, sauf s'ils sont prescrits médicalement et font suite sans interruption à un arrêt d'au moins 30 jours. Sont également exclus les actes et suites de chirurgie esthétique (sauf réparation d'un préjudice corporel pris en charge par le régime obligatoire), ainsi que les suites d'états préexistants délimités par le médecin-conseil ou déjà indemnisés par un assureur avant l'adhésion.",
  ["Rachis sans support organique : exclu ; avec lésion objectivée : couvert",
   "Affection rachidienne : franchise 14 j portée à 30 j pour les non-médicaux",
   "Fibromyalgie, spasmophilie, tétanie, fatigue chronique, asthénie (hors grossesse) : exclues",
   "Cure : exclue sauf prescrite et faisant suite à un arrêt ≥ 30 jours ininterrompu",
   "Chirurgie esthétique et états préexistants exclus"],
  ["Exclure toute pathologie du dos",
   "Oublier l'allongement de franchise à 30 jours pour le rachis",
   "Couvrir une cure non précédée de 30 jours d'arrêt"],
  ["Art. 16 § 1 16° à 19°, p. 20", "Art. 19 3/, p. 24"])

# 25
q("Exclusions – guerre, terrorisme, rixe, fait intentionnel",
  "Un médecin est blessé en passant près d'un attentat. Un autre est blessé en mission humanitaire dans un pays en guerre. Un troisième se blesse dans une bagarre qu'il a déclenchée. Un quatrième se blesse volontairement. Lesquels sont couverts en IJ ?",
  "Passant blessé lors d'un attentat : couvert. L'exclusion des émeutes, insurrections, actes de terrorisme ou de sabotage ne joue que si l'assuré y prend une part active. Mission en zone de guerre : exclu. Les faits de guerre étrangère, déclarée ou non, les invasions, les conflits militaires et la guerre civile sont exclus sans condition de participation. Bagarre déclenchée par l'assuré : exclue, car les luttes, duels, rixes et agressions auxquels il participe activement sont exclus, sauf légitime défense. Blessure volontaire : exclue en tant que fait intentionnel causé ou provoqué par l'assuré. Sont aussi exclus les effets des explosions, de la radioactivité et des radiations, sauf s'ils sont subis ou provoqués dans le cadre d'une thérapie médicale. Pour le capital invalidité accident, l'exclusion vise aussi les accidents imputables à l'aliénation mentale de l'assuré. En cas d'exclusion, aucune prestation n'est due et aucune cotisation n'est remboursée.",
  ["Terrorisme / émeutes : exclus seulement en cas de participation active",
   "Guerre étrangère ou civile : exclue sans condition",
   "Rixe : exclue si participation active, sauf légitime défense",
   "Fait intentionnel : exclu",
   "Pas de remboursement de cotisation"],
  ["Exclure la victime passive d'un attentat",
   "Couvrir la mission en zone de guerre au motif qu'il ne combattait pas",
   "Oublier l'exception de légitime défense"],
  ["Art. 16 § 1 1° à 6°, p. 19", "Art. 16 § 3 1°, 2°, 6°, p. 21", "Art. 16 § 5, p. 21"])

# 26
q("Levées d'exclusions",
  "Un kiné pratique la plongée à 50 mètres et le base jump. Peut-on lever ces exclusions ? Comment ?",
  "La plongée subaquatique au-delà de 40 m (§ 1 9°) fait partie des activités sportives non professionnelles dont l'exclusion peut être levée. Les exclusions levables sont celles du § 1 8° à 12°, du § 2 5° et 6°, et du § 3 3°-a, 5° et 7°. La levée se demande à l'adhésion ou en cours d'adhésion, dans les conditions de l'article 9 : mêmes conditions d'âge et d'acceptation qu'une adhésion nouvelle. Elle donne lieu à une cotisation annuelle supplémentaire. Il faut adresser une demande circonstanciée et signée décrivant la nature et les conditions de pratique (lieu, fréquence, période annuelle). L'assureur peut demander tout renseignement complémentaire. Les exclusions levées sont mentionnées au certificat d'adhésion. Le base jump et le wingsuit (§ 1 14°, § 2 7°, § 3 8°) ne figurent pas parmi les exclusions levables : ils restent exclus. L'exception baptême/initiation ne vaut pas pour eux non plus. Les sports pratiqués à titre professionnel et les sports à moteur ne sont pas levables au titre des activités non professionnelles.",
  ["Plongée > 40 m levable (activité non professionnelle)",
   "Base jump / wingsuit non levables",
   "Demande circonstanciée signée (lieu, fréquence, période), cotisation supplémentaire",
   "Conditions de l'article 9 (âge, acceptation)",
   "Mention au certificat d'adhésion"],
  ["Dire que toutes les exclusions sportives sont levables",
   "Oublier la surprime ou la mention au certificat",
   "Appliquer l'exception baptême/initiation au base jump"],
  ["Art. 16 § 1 9° et 14°, p. 19-20", "Art. 16 § 4, p. 21", "Art. 9 § 1, p. 14"])

# 27
q("Territorialité et étranger",
  "Une dentiste se casse la jambe en vacances en Espagne et y reste en arrêt. Elle prévoit aussi de s'installer au Portugal l'an prochain. Est-elle couverte ?",
  "Les périodes d'incapacité ou d'invalidité passées hors de France sont prises en charge uniquement si elle reste affiliée à un régime de Sécurité sociale ou d'assurance obligatoire français et si son domicile fiscal demeure en France. La constatation médicale doit être faite sur le sol français. Les examens de contrôle doivent y avoir lieu, sous peine de suspension ou de perte des droits. Les frais pour se rendre à la convocation sont à sa charge, et les honoraires du médecin désigné à celle de l'assureur. Les prestations sont versées sur un compte ouvert en France. Pour le déménagement, elle doit informer l'assureur au moins un mois avant de partir à l'étranger. Il faut résider en France (métropole, DOM, Saint-Martin, Saint-Barthélemy) pour adhérer, et les garanties cessent lorsque l'adhérent ne remplit plus les conditions de l'article 2. Les IJ frais professionnels sont suspendues de plein droit au dernier jour du mois où elle s'établit de manière permanente hors de France.",
  ["Couverture à l'étranger si affiliation à un régime obligatoire français ET domicile fiscal en France",
   "Constatation médicale et contrôles sur le sol français, frais de déplacement à sa charge",
   "Information de l'assureur un mois avant un déménagement à l'étranger",
   "Garanties cessant si les conditions de l'article 2 (résidence) ne sont plus remplies ; IJFP suspendues en cas d'installation permanente hors de France",
   "Paiement sur un compte ouvert en France"],
  ["Dire que l'étranger est exclu en toutes circonstances",
   "Accepter un certificat médical espagnol comme seule constatation",
   "Ignorer l'obligation d'information avant le déménagement"],
  ["Art. 16 bis, p. 21", "Art. 17 § 1, p. 22", "Art. 4 § 2, p. 11", "Art. 2 § 2, p. 5", "Art. 3 § 5 et § 6, p. 8-9", "Art. 35 o), p. 40"])

# 28
q("IJCD – franchise et réduction pour hospitalisation (cas chiffré)",
  "Infirmière avec IJCD forfaitaire de 80 €/jour, franchise 14 jours. Elle est hospitalisée 2 nuits pour une pneumonie, puis reste en arrêt 40 jours au total. Combien touche-t-elle ? Et sans hospitalisation ? Et s'il s'agissait d'un accident ?",
  "L'IJCD indemnise du 15e au 90e jour d'arrêt avec une franchise de 14 jours. Les franchises possibles sont 3 jours (fermée à la souscription), 7 jours (réservée aux professions médicales), 14 et 30 jours. Après une hospitalisation d'au moins une nuitée, avec une franchise de 14 jours, l'indemnité est versée dès le 3e jour d'arrêt : du 3e au 40e jour, soit 38 jours × 80 € = 3 040 €. Sans hospitalisation, c'est du 15e au 40e jour, soit 26 × 80 = 2 080 €. Si l'arrêt avait débuté par une hospitalisation ambulatoire (sans nuitée), le versement commencerait au 8e jour. Si l'arrêt résulte d'un accident, toute franchise de 30 jours ou moins est réduite : versement dès le 2e jour, soit 39 × 80 = 3 120 €. La réduction pour hospitalisation ne s'applique pas à l'IJ relai, ni à une hospitalisation ambulatoire liée à des troubles psy. En cas d'hospitalisation pour troubles psy, l'indemnité est versée dès le 3e jour d'hospitalisation continue, pendant la durée de celle-ci. Avec une franchise de 60 jours ou plus, aucune réduction n'est possible.",
  ["IJCD du 15e au 90e jour (franchise 14 j)",
   "Hospitalisation ≥ 1 nuit, franchise 14 j → dès le 3e jour : 38 j × 80 € = 3 040 €",
   "Sans hospitalisation : 26 j × 80 € = 2 080 € ; ambulatoire : dès le 8e jour",
   "Accident (franchise ≤ 30 j) : dès le 2e jour",
   "Franchise 7 jours réservée aux médicaux ; pas de réduction si franchise ≥ 60 j"],
  ["Payer dès le 1er jour d'hospitalisation",
   "Proposer une franchise 7 jours à une infirmière",
   "Appliquer la réduction à l'IJ relai"],
  ["Art. 19 3.1, p. 24", "Art. 19 4/ et 5/, p. 24-25"])

# 29
q("IJ relai et passage en invalidité (cas)",
  "Un chirurgien-dentiste a des IJCD franchise 7 jours, des IJ relai franchise 90 jours et une rente invalidité. Il est en arrêt maladie longue durée. Comment s'enchaînent les prestations, et que doit-il déclarer pour une éventuelle rente ?",
  "IJCD : du 8e au 90e jour, la franchise de 7 jours étant réservée aux professions médicales, ce qui est son cas. IJ relai : franchises possibles de 90, 180, 365 ou 730 jours ; avec une franchise de 90 jours, le relai prend la suite à partir du 91e jour. L'IJ relai n'est jamais indemnisée en même temps que l'IJCD, qui est prioritaire. Pour un assuré affilié à l'IJ relai, le terme du service des IJ est fixé au 37e mois d'arrêt (article 25). Pour les troubles psy, la notice précise une durée jusqu'au 1095e jour. Après une prorogation au-delà de l'âge légal, c'est au plus tard le 365e jour. Rente : s'il est dans l'incapacité permanente d'exercer toute activité, elle commence au 37e mois. S'il peut exercer une autre activité, ou si son taux est compris entre 33 % et 66 % (15 % à 66 % en Formule 6), elle commence à la consolidation reconnue, et au 37e mois à défaut de date de consolidation. Il doit envoyer une déclaration de sinistre initiale dans les 6 mois suivant l'arrêt, et en tout cas avant la consolidation, avec un certificat de son médecin traitant (pas lui-même) sous pli confidentiel. Sinon, la consolidation retenue ne peut pas être antérieure à la réception de la demande de rente. La demande de rente doit être faite dès la consolidation ou l'aggravation, et au plus tard dans les deux ans suivant la consolidation (ou le 37e mois pour un affilié relai). Le titre de rente est émis dans les 30 jours suivant la réception des pièces complètes.",
  ["IJCD 8e–90e jour, puis relai à partir du 91e jour (franchise 90 j)",
   "Pas de cumul simultané IJCD / relai, IJCD prioritaire",
   "Affilié relai : terme des IJ / rente au 37e mois si incapacité à toute activité",
   "Déclaration initiale sous 6 mois et avant consolidation, sinon pas de consolidation antérieure à la demande",
   "Demande de rente au plus tard 2 ans après la consolidation / le 37e mois"],
  ["Cumuler IJCD et IJ relai sur les mêmes jours",
   "Ignorer le délai de 6 mois de la déclaration initiale",
   "Faire démarrer la rente à la consolidation pour un affilié relai incapable de toute activité"],
  ["Art. 19 3.1 et 3.2, p. 24", "Art. 19 4/ et 5/, p. 25", "Art. 25 § 1, p. 34", "Art. 24, p. 34", "Art. 36 et 37, p. 41", "Art. 19 3.3, p. 24"])

# 30
q("IJ frais professionnels",
  "Un kiné en arrêt depuis 3 mois touche des IJ frais professionnels (terme 730 jours). Il cède sa patientèle le 1er juin. Que deviennent ses IJFP ? Et que couvrent-elles exactement ?",
  "Les IJFP couvrent les frais professionnels d'un assuré exerçant une activité non salariée et résidant en France. La durée d'indemnisation est au choix de l'adhérent : au plus tard au 180e, 365e, 730e ou 1095e jour d'incapacité, modifiable en cours de contrat. Le service prend normalement fin au terme indiqué au certificat. Par dérogation, il prend fin 90 jours après la date de cession de la clientèle : pour une cession au 1er juin, les IJFP s'arrêtent 90 jours plus tard, vers le 30 août. En indemnitaire, la prestation journalière ne peut dépasser le 365e des frais professionnels déclarés au fisc (dépenses de l'article 93-1 CGI en BNC, frais généraux de l'article 39-1-1° en BIC). Les remboursements de prêts, même professionnels, sont exclus. Les IJFP sont suspendues s'il s'établit de façon permanente hors de France. Elles ne servent pas de base aux prestations cancer ambulatoire et aidants, et elles ouvrent droit à la prestation garde d'enfant hospitalisé. Après une prorogation au-delà de l'âge légal, la limite est le 180e jour (terme 180/365) ou le 365e jour (terme 730/1095).",
  ["Durée au choix : 180 / 365 / 730 / 1095 jours, modifiable",
   "Fin 90 jours après la cession de clientèle (≈ 30 août)",
   "Plafond journalier : 1/365e des frais professionnels déclarés ; prêts exclus",
   "Suspension en cas d'établissement permanent hors de France",
   "Exclues de la base cancer ambulatoire et aidants"],
  ["Continuer les IJFP jusqu'au 730e jour malgré la cession",
   "Intégrer les remboursements d'emprunt",
   "Arrêter les IJFP au jour même de la cession"],
  ["Art. 19 3.5, p. 24", "Art. 21, p. 29", "Art. 29 § 1 2/, p. 36", "Art. 3 § 6, p. 9", "Art. 19 3.3, p. 24", "Art. 19 quater, quinquies, septies, p. 26-29"])

# 31
q("IJ de remplacement – chirurgien accidenté au ski (cas chiffré)",
  "Un chirurgien orthopédiste a une IJR de 400 €/jour. Il se casse le poignet au ski (loisir, hors compétition) le 10 janvier. Son remplaçant commence le 14 janvier avec une rétrocession de 70 % sur des honoraires de 500 €/jour. Combien et à partir de quand ?",
  "Le ski de loisir hors compétition ne fait pas partie des exclusions : l'accident est garanti. L'IJR est réservée aux professions médicales exerçant en libéral. Elle est versée dans la double limite du coût du remplacement (pourcentage rétrocédé des honoraires) et du montant journalier souscrit : min(70 % × 500 = 350 €, 400 €) = 350 €/jour. En principe, elle est servie à partir du 1er jour de remplacement, sans pouvoir être antérieure au 8e jour d'arrêt (franchise 7 jours), et jusqu'au 365e jour. Pour un accident (franchise de 30 jours ou moins), elle est versée dès le 1er jour du remplacement sans pouvoir être antérieure au 2e jour d'arrêt. Le 14 janvier est le 5e jour d'arrêt : versement de 350 €/jour dès le 14 janvier. Pour une maladie, ce serait à partir du 8e jour (17 janvier). Le service prend fin à la fin du contrat de remplacement, au 365e jour, ou au 180e jour après prorogation. Pièces : copie du contrat de remplacement (durée, modalités de rémunération), attestation sur l'honneur des honoraires encaissés et rétrocédés, attestation de cessation d'activité médicale libérale.",
  ["Ski de loisir non exclu",
   "Double limite : min(70 % × 500 €, 400 €) = 350 €/j",
   "Accident : dès le 1er jour de remplacement, pas avant le 2e jour → 14 janvier (maladie : pas avant le 8e jour)",
   "Jusqu'au 365e jour ou fin du contrat de remplacement",
   "Pièces : contrat de remplacement, attestation honoraires / rétrocessions, cessation d'activité"],
  ["Verser les 400 € souscrits",
   "Démarrer au 10 janvier (avant le remplacement)",
   "Proposer l'IJR à un kiné ou une infirmière"],
  ["Art. 19 3.4, p. 24", "Art. 19 4.1, p. 25", "Art. 21, p. 29", "Art. 35 c), p. 40", "Art. 16 § 1, p. 19-20"])

# 32
q("Rechute et crédit d'indemnisation (cas chiffré)",
  "Une infirmière a des IJCD franchise 14 jours (indemnisation du 15e au 90e jour). Elle a un premier arrêt de 50 jours pour une péricardite, reprend 4 mois, puis rechute de la même péricardite pour 60 jours. Combien de jours seront indemnisés sur le 2e arrêt ? Et si c'était une autre maladie ?",
  "Le crédit IJCD correspond à la durée contractuelle : 76 jours (du 15e au 90e jour). 1er arrêt : jours 15 à 50 indemnisés, soit 36 jours. Rechute : même état pathologique, même cause, constatée après une reprise. Survenant moins d'un an après la reprise, la franchise ne s'applique pas. Pour l'IJCD, un nouvel arrêt pour la même pathologie après une reprise de moins d'un an s'impute sur le crédit restant : 76 - 36 = 40 jours. Sur les 60 jours de rechute, 40 seront indemnisés. Pour une pathologie différente, le crédit IJCD total est rouvert (76 jours), après application de la franchise. Pour l'IJ relai, l'IJFP et l'IJR en revanche, le crédit se réduit même en cas de pathologie différente si la reprise a duré moins d'un an. Si la rechute survient plus d'un an après la reprise, c'est un nouvel arrêt avec franchise. Après au moins un an de reprise continue, le crédit est intégralement reconstitué. Une rechute d'une pathologie née pendant la carence n'est jamais prise en charge.",
  ["Crédit = 76 jours ; 36 consommés ; reste 40 jours",
   "Rechute < 1 an : pas de franchise",
   "IJCD : déduction pour même pathologie ; crédit total pour pathologie différente",
   "Relai / IJFP / IJR : déduction même pour pathologie différente si reprise < 1 an",
   "Reprise continue ≥ 1 an : crédit reconstitué ; rechute > 1 an : nouvelle franchise"],
  ["Réappliquer la franchise de 14 jours sur la rechute",
   "Indemniser les 60 jours de rechute",
   "Appliquer la règle IJCD (pathologie différente = crédit total) au relai ou à l'IJFP"],
  ["Art. 19 2/, p. 23", "Art. 19 3.1, p. 24", "Art. 19 6/, p. 25"])

# 33
q("Mi-temps thérapeutique (cas chiffré)",
  "Un kiné avec IJCD forfaitaire de 120 €/jour, franchise 14 jours, a été arrêté 60 jours. Il reprend en mi-temps thérapeutique prescrit pour 3 mois. Que touche-t-il ?",
  "Hors mi-temps thérapeutique, l'incapacité partielle n'est pas indemnisée. Le titulaire libéral d'une IJCD, IJ relai, IJR ou IJFP peut percevoir une IJ mi-temps thérapeutique. Conditions cumulatives : une incapacité d'au moins la durée de la franchise souscrite ayant conduit à un mi-temps médicalement justifié (ici 60 jours, au moins 14). La durée est de 365 jours consécutifs au maximum par mi-temps. Le versement s'impute sur la durée d'indemnisation contractuelle des IJ. Le montant est égal à la moitié des IJ souscrites qui auraient été dues, après déduction en indemnitaire des prestations du régime obligatoire ou facultatif : 60 €/jour. Comme cela s'impute sur le crédit IJCD (du 15e au 90e jour, soit 76 jours, dont 46 déjà consommés du 15e au 60e jour), seuls 30 jours de mi-temps peuvent être indemnisés avec la seule IJCD, soit 1 800 € au maximum, et non les 3 mois. L'IJ relai n'est pas versée en même temps que l'IJCD. Il doit déclarer sa reprise, même partielle, dans les 5 jours. Il fournit l'attestation du médecin traitant (date de début, durée prévisible), une attestation sur l'honneur d'exercice en mi-temps et, le cas échéant, les justificatifs du régime obligatoire.",
  ["Montant = moitié de l'IJ souscrite (60 €/j), après déduction du RO en indemnitaire",
   "Condition : arrêt au moins égal à la franchise + mi-temps médicalement justifié",
   "Max 365 jours consécutifs par mi-temps",
   "S'impute sur le crédit d'indemnisation : ici 30 jours restants → 1 800 € max",
   "Reprise à déclarer sous 5 jours ; pièces : attestation médicale et attestation sur l'honneur"],
  ["Verser 120 €/j (IJ pleine)",
   "Verser 3 mois sans imputer sur le crédit",
   "Indemniser une incapacité partielle hors mi-temps thérapeutique"],
  ["Art. 1 § 1, p. 3", "Art. 19 bis, p. 25-26", "Art. 20 § 2, p. 29", "Art. 35 f), p. 40"])

# 34
q("Garde d'enfant hospitalisé (cas chiffré)",
  "Une infirmière titulaire d'IJCD (40 €/jour), adhérente depuis 1 an, arrête de travailler car son fils de 12 ans est hospitalisé 25 jours de suite pour une méningite. Qu'a-t-elle ? Et si ses deux enfants étaient hospitalisés en même temps ?",
  "La prestation est ouverte aux titulaires d'IJ de courte durée, relai ou frais professionnels, pour un enfant de moins de 18 ans. L'hospitalisation, en établissement ou à domicile, doit durer au moins 15 jours continus. Elle doit être consécutive à une maladie ou à un accident dont le point de départ est postérieur au délai d'attente. Elle doit conduire l'adhérent à cesser son activité ou à recourir à une garde rémunérée. Le versement va du 4e jour d'hospitalisation continue au 90e jour au plus tard pour la même affection : 30 €/jour, dans la limite de l'IJ souscrite si celle-ci est inférieure. Ici : du 4e au 25e jour, soit 22 jours × 30 € = 660 €. Si son IJ était de 25 €, ce serait 25 € par jour. En cas d'hospitalisation simultanée de deux enfants ou plus, une seule prestation est versée. Avec plusieurs garanties, elle n'est versée qu'une fois. Elle n'a pas d'incidence sur le crédit d'indemnisation. Elle est payée mensuellement à terme échu, sur bulletin de séjour et attestation de cessation d'activité ou justificatifs de garde rémunérée.",
  ["Enfant < 18 ans, hospitalisation ≥ 15 jours continus (y compris HAD)",
   "Du 4e jour au 90e jour au plus tard",
   "30 €/j plafonné à l'IJ souscrite si inférieure : 22 j × 30 € = 660 €",
   "Une seule prestation pour des enfants hospitalisés simultanément",
   "Sans incidence sur le crédit ; IJCD, relai ou IJFP requis"],
  ["Payer dès le 1er jour (25 × 30 = 750 €)",
   "Verser 40 €/j (montant de l'IJ) au lieu de 30 €",
   "Doubler la prestation pour deux enfants"],
  ["Art. 19 quater, p. 26-27", "Art. 35 h), p. 40"])

# 35
q("Traitements oncologiques ambulatoires",
  "Un médecin a des IJCD de 150 €/jour et des IJFP de 100 €/jour. Il suit une chimiothérapie une demi-journée par semaine pendant 6 mois, sans arrêt de travail. A-t-il droit à quelque chose, et combien ?",
  "Oui. Les professionnels libéraux ou indépendants titulaires d'IJ de courte durée ou relai perçoivent une prestation pour les périodes prises sur leur temps de travail, sans arrêt prescrit, pour des traitements anticancéreux lourds. Ces traitements doivent être prescrits médicalement, discontinus et réguliers, nécessiter une absence d'au plus une journée, et être effectués sur plusieurs mois en centre hospitalier ou agréé. La prestation est versée par demi-journée de traitement, dans la limite de 15 jours par protocole, le protocole ne pouvant excéder 2 ans. Un nouveau protocole ouvre un nouveau crédit, mais pas une simple prolongation. Le montant journalier est égal à 100 % des IJ souscrites, hors IJFP et IJR : 150 €/jour ici, pas 250 €. La notice ne précise pas explicitement le montant versé pour une demi-journée. La maladie doit avoir son point de départ après la carence de 3 mois. La prestation n'est pas cumulable avec des IJ d'incapacité versées en même temps et n'a pas d'incidence sur le crédit IJCD. L'IJ relai n'est pas versée en même temps que l'IJCD. Elle est payée mensuellement à terme échu, sur certificat médical, protocole ou schéma thérapeutique de l'oncologue et attestation de présence du centre.",
  ["Sans arrêt de travail, traitements lourds discontinus en centre",
   "Par demi-journée, limite 15 jours par protocole (protocole ≤ 2 ans) ; prolongation ≠ nouveau protocole",
   "Base 100 % des IJ hors IJFP et IJR : 150 €/j",
   "Carence de 3 mois ; non cumulable avec les IJ ; sans incidence sur le crédit",
   "Signaler que le montant d'une demi-journée n'est pas explicité"],
  ["Inclure les IJFP dans la base (250 €)",
   "Exiger un arrêt de travail",
   "Traiter une prolongation de protocole comme un nouveau crédit"],
  ["Art. 19 quinquies, p. 27", "Art. 3 § 4 b/, p. 7", "Art. 21, p. 29", "Art. 35 i), p. 40"])

# 36
q("Aide aux aidants (cas chiffré)",
  "Une dentiste titulaire d'IJCD (120 €/jour) et d'une IJR doit organiser la prise en charge de sa mère devenue dépendante après un AVC survenu l'an dernier, après son adhésion. Elle s'arrête 5 jours. Plus tard, sa grand-mère devient aussi dépendante. Qu'est-ce qu'elle peut toucher ?",
  "La prestation aide aux aidants est ouverte aux libéraux ou indépendants titulaires d'IJ de courte durée ou relai. Elle couvre la mise en place d'un dispositif de prise en charge d'un ascendant direct au 1er degré devenu dépendant, c'est-à-dire le père ou la mère. La dépendance doit résulter d'une maladie ou d'un accident dont le point de départ est postérieur à la prise d'effet de l'adhésion. Elle s'entend comme une incapacité permanente d'effectuer les actes de la vie courante, stabilisée et médicalement constatée. Le versement est journalier, dans la limite de 3 jours consécutifs à partir de la cessation totale d'activité, sur une base de 100 % des IJ souscrites hors IJFP et IJR : 3 × 120 € = 360 € (et non 5 jours). Elle n'est versée qu'une fois par parent. La grand-mère n'est pas une ascendante au 1er degré : pas de prestation. Pas de cumul avec les IJ d'incapacité, pas d'incidence sur le crédit. Pièces : certificat du médecin traitant de la mère sous pli confidentiel, livret de famille, attestation de cessation d'activité.",
  ["Père ou mère uniquement (1er degré), dépendance née après l'adhésion",
   "Max 3 jours consécutifs, une seule fois par parent",
   "100 % des IJ hors IJFP et IJR : 360 €",
   "Grand-mère exclue",
   "Non cumulable avec les IJ, sans incidence sur le crédit"],
  ["Payer les 5 jours",
   "Inclure l'IJR dans la base",
   "Étendre aux grands-parents ou beaux-parents"],
  ["Art. 19 septies, p. 28-29", "Art. 35 k), p. 40"])

# 37
q("Invalidité Formule 3 – calcul de rente (cas chiffré)",
  "Une chirurgienne-dentiste a une rente invalidité forfaitaire de 36 000 €/an en Formule 3. Après consolidation : incapacité fonctionnelle 40 %, incapacité professionnelle 60 %. Combien touchera-t-elle ? Et un kiné dans la même situation ?",
  "En Formule 3, le taux d'invalidité résulte du barème croisé incapacité fonctionnelle (barème Rousseau-Concours Médical) / incapacité professionnelle (barème Chanu-Masson). Le tableau de la notice donne, pour 60 % professionnel et 40 % fonctionnel, un taux de 45,79 %. Ce taux est compris entre 33 % et 66 %. Pour une profession médicale (chirurgien-dentiste), le pourcentage de rente se calcule sur la base de T/66 : 45,79 / 66 ≈ 69,38 %, soit environ 24 976 €/an. Pour un kiné (non médical), la rente est égale au taux effectif : 45,79 % × 36 000 ≈ 16 484 €/an. Sous 33 %, aucune rente n'est versée. À 66 % ou plus, la rente de base est versée en totalité si l'assuré est incapable d'exercer toute activité, et aux 2/3 s'il peut exercer une activité. Exception pour les professions médicales à cessation d'activité non totale : 100 % de la rente en forfaitaire, et en indemnitaire 100 % sous déduction des revenus perçus dans la limite d'1/3 de la rente. Le taux peut être révisé si l'état de santé évolue. La rente est versée mensuellement à terme échu le 1er du mois.",
  ["Lecture du tableau : 60 % pro × 40 % fonctionnel = 45,79 %",
   "Médical : T/66 → ≈ 69,38 % → ≈ 24 976 €/an",
   "Non médical : taux effectif → ≈ 16 484 €/an",
   "< 33 % : rien ; ≥ 66 % : 100 % ou 2/3 selon la capacité, exception médicale",
   "Taux révisable"],
  ["Inverser les axes du tableau (fonctionnel 60 / pro 40 = 41,60 %)",
   "Appliquer T/66 au kiné ou le taux effectif à la dentiste",
   "Additionner ou moyenner les deux taux"],
  ["Art. 23-1 § 1 et § 2, p. 30-31", "Art. 2 § 2, p. 5", "Art. 25 § 2, p. 34"])

# 38
q("Invalidité Formules 4/5/6 – taux non déterminable par la notice",
  "Un kiné a une épaule abîmée après un accident. Il me demande quel taux d'invalidité il aura, et s'il touchera sa rente, selon qu'il est en Formule 4, 5 ou 6.",
  "La notice ne permet pas de dire quel taux lui sera attribué. L'invalidité professionnelle est définie par expertise, de 0 à 100 %, selon la façon dont il exerçait, les conditions normales d'exercice et les possibilités restantes, ou selon le barème croisé si c'est plus favorable. Les barèmes ne sont pas reproduits : ils sont consultables au siège de l'assureur. Le taux retenu par le médecin-conseil est indépendant de celui du régime obligatoire. La formule souscrite figure au certificat d'adhésion. Règles par formule, pour un kiné (profession non médicale, paramédicale) : Formule 4 : entre 33 % et 66 %, la rente est égale au taux effectif (par exemple 50 % de la rente pour un taux de 50 %). À 66 % ou plus, rente entière s'il cesse totalement et définitivement toute activité libérale et/ou salariée, et 2/3 si la cessation n'est pas totale. Formule 5 (réservée aux paramédicaux) : entre 33 % et 66 %, T/66 (50 % → environ 75,76 %). À 66 % ou plus, rente entière s'il cesse totalement son exercice ; sinon 100 % en forfaitaire, ou 100 % sous déduction des revenus dans la limite d'1/3 en indemnitaire. Formule 6 : mêmes règles, mais dès 15 % (20 % → environ 30,30 %) ; rien sous 15 %. Pour les Formules 3 à 5, rien sous 33 %. La rente commence à la consolidation reconnue, ou au 37e mois d'arrêt à défaut de consolidation. Elle cesse au terme de l'article 3 § 5, au décès, en cas d'interdiction d'exercer ou si les conditions ne sont plus remplies.",
  ["La notice ne donne pas le taux : expertise, barèmes consultables au siège, formule au certificat",
   "F4 non médical : taux effectif entre 33 et 66 % ; ≥ 66 % : 100 % si cessation totale, sinon 2/3",
   "F5 (paramédicaux) : T/66 dès 33 %",
   "F6 : T/66 dès 15 %",
   "Entrée en jouissance : consolidation ou 37e mois"],
  ["Inventer un taux pour l'épaule",
   "Reprendre le taux de la Sécurité sociale",
   "Dire que la Formule 5 est ouverte aux médecins",
   "Oublier le seuil de 15 % de la Formule 6"],
  ["Art. 23, p. 30", "Art. 23-1 § 1, p. 30-31", "Art. 23-2, p. 32-33", "Art. 23-3, p. 33", "Art. 23-4, p. 33-34", "Art. 25 § 1, p. 34", "Art. 26, p. 35"])

# 39
q("Capital invalidité accident – barème spécial chirurgien (cas chiffré)",
  "Un chirurgien gaucher a souscrit le capital invalidité accident de 300 000 € avec l'option barème spécial praticiens à activité chirurgicale importante. Au ski, il perd la phalange terminale de l'index droit. Combien touchera-t-il ? Et avec le barème fonctionnel standard ?",
  "Le ski de loisir n'est pas exclu. Le capital est dû en cas d'incapacité permanente liée à un accident survenu en cours d'assurance (atteinte non intentionnelle, soudaine, imprévisible, de cause extérieure). Il est évalué après consolidation et suppose un taux d'au moins 10 %. Option 2 (annexe 2, page 44) : phalange terminale de l'index, 80 % à droite et 70 % à gauche. Comme l'assuré est gaucher, les taux des membres supérieurs sont intervertis : 70 % pour l'index droit, soit 0,70 × 300 000 = 210 000 €. Le barème fonctionnel (option 1) ne prévoit que la perte de l'index entier (16 % main droite, 14 % main gauche, intervertis pour un gaucher). La perte partielle donne lieu à une réduction proportionnelle : le montant serait donc bien inférieur. Plusieurs infirmités d'un même accident s'additionnent, sans dépasser le capital total ni, pour un même membre, la perte totale de ce membre. Une infirmité antérieure ne majore pas le taux. Démarches : déclarer l'accident sous 30 jours, sauf cas fortuit ou de force majeure, avec déclaration écrite et certificat médical. Demander le règlement dans les 2 ans suivant la consolidation. Toute déclaration frauduleuse fait perdre tout droit. Le paiement libère l'assureur de toute réclamation ultérieure pour cet accident.",
  ["Ski non exclu ; accident en cours d'assurance ; taux ≥ 10 % après consolidation",
   "Barème spécial : phalange terminale de l'index 80 % D / 70 % G ; gaucher → intervertis → 70 % → 210 000 €",
   "Barème fonctionnel : index droit 16 % / gauche 14 %, réduction proportionnelle pour perte partielle",
   "Cumul plafonné au capital et à la perte totale du membre",
   "Déclaration sous 30 jours ; demande sous 2 ans après consolidation"],
  ["Oublier l'inversion gaucher (240 000 €)",
   "Appliquer le taux de l'index entier (100 % → 300 000 €)",
   "Indemniser avant consolidation"],
  ["Art. 32, p. 37-38", "Art. 33 § 1, § 2, § 3, § 4, § 6, p. 38-39", "Annexe barème spécial, p. 44", "Art. 34, p. 39", "Art. 39-40, p. 42", "Art. 3 § 4 a/, p. 7"])

# 40
q("Capital invalidité – perte de profession (cas)",
  "Un chirurgien développe une maladie neurologique qui l'empêche définitivement d'opérer, mais il pourrait faire de la consultation. Il a un capital perte de profession de 150 000 €. Est-il payé ? Dans quels délais doit-il agir ? Pourra-t-il ensuite souscrire un capital invalidité accident ?",
  "Le capital perte de profession est réservé aux professions de santé ou libérales. Il est versé à l'assuré atteint d'une incapacité de travail d'au moins 66 %, non révisable, qui le place définitivement dans l'impossibilité d'exercer sa profession ou sa spécialité. L'invalidité prise en compte est professionnelle : appréciée par rapport à la capacité normale d'une personne de même âge exerçant la même profession et, le cas échéant, la même spécialité, dans les mêmes conditions. L'impossibilité d'exercer la chirurgie peut donc suffire, même s'il garde une autre capacité, à condition d'atteindre au moins 66 % non révisable. La maladie doit avoir son point de départ après la carence de 3 mois, et il ne doit pas être interdit d'exercer au jour du sinistre. Pour les adhésions depuis le 1er janvier 1994, le montant est fixe (sauf modification ou indexation) : 150 000 €. La demande de règlement doit être présentée dans les 3 mois suivant la constatation médicale de l'incapacité devenue définitive, avec un certificat du médecin traitant attestant le taux d'au moins 66 % non révisable. Le versement se fait par virement et met fin à la garantie. Ce capital ne peut pas être souscrit en Madelin. Celui qui en a bénéficié ne peut plus souscrire le capital invalidité accident. Ses exclusions propres sont celles de l'article 16 § 2.",
  ["Taux ≥ 66 % non révisable, impossibilité définitive d'exercer la profession OU la spécialité",
   "Invalidité appréciée par rapport à un confrère de même âge, même profession / spécialité",
   "Demande dans les 3 mois suivant la constatation de l'incapacité définitive",
   "Le versement met fin à la garantie ; plus possible ensuite de souscrire le capital invalidité accident",
   "Hors Madelin ; exclusions propres du § 2 ; carence maladie 3 mois"],
  ["Exiger l'impossibilité d'exercer toute activité",
   "Appliquer un délai de 2 ans pour la demande",
   "Dire que le capital se cumule ensuite avec une nouvelle souscription du capital accident"],
  ["Art. 1 § 1 3-, p. 3", "Art. 2 § 2, p. 5", "Art. 30-31, p. 37", "Art. 38, p. 42", "Art. 1 § 2, p. 4", "Art. 16 § 2, p. 20-21"])

assert len(T) == 40, len(T)
json.dump(T, open("/tmp/claude-0/-home-user-pos-pwa/2d7b6115-90f7-5ebc-92ca-cfc68c6d06e9/scratchpad/sr/tests.json", "w"), ensure_ascii=False, indent=1)
from collections import Counter
for k, v in Counter(t["theme"].split(" – ")[0].split(" (")[0] for t in T).items(): print(v, k)
