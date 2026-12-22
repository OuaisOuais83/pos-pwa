// Questions de vente : circuit séparé de la recherche produit.
// Le livre (fiches « Vendeur d'élite ») sert de base au raisonnement et arrive en fiches
// entières ; le Playbook apporte la matière GPM ; les notes du Copilote (phrases courtes
// pour l'appel en direct) ne sortent que si on les demande.
import { splitFrontmatter, stripAccents } from "./markdown.js";
import { classer, termes, type Doc } from "./repondre.js";

export const DOSSIER_LIVRE = "CRM GPM/Formation/Vendeur d'élite";
export const DOSSIER_PLAYBOOK = "CRM GPM/Playbook";
export const DOSSIER_COPILOTE = "CRM GPM/Playbook/Copilote";
/** Pense-bête personnel de Stive, hors des dossiers partagés aux collègues. */
export const NOTE_RDV = "CRM GPM/À dire en rendez-vous.md";
export const USAGES = ["auto", "produit", "vente", "copilote"] as const;
export type Usage = (typeof USAGES)[number];

const VENTE =
  /\b(objection|signa(l|ux) d'achat|rebond|closing|conclure (la|une|ma) vente|la decouverte|ma decouverte|decouverte (des|client)|questions? de decouverte|methode (deposer|sacre)|phoning|pitch|recommandations?\b(?! (avec|postal))|argumenter|argumentaire|vendre|vendeur|aguilar|trop cher|negoci|prise de rdv|(rdv|rendez-vous) de vente|preparer (mon|un|le|ce) (rdv|rendez-vous)|accroche|barrage|secretariat|prospect|(client|medecin|praticien|adherent|dentiste|infirmiere?|kine|il|elle) (me |m'a |m')?(dit|repond|hesite)|va reflechir|vais reflechir|veut reflechir|veut attendre|relancer? (un|le|la|mon|ma|ce)? ?(client|prospect|medecin|praticien)|comment (je )?(le |la )?relancer?|(peur du|apres un) (rejet|refus))/;

/** Vocabulaire de contrat : une phrase rapportée du client qui en parle est une question de garantie, pas de vente. */
const CONTRAT = /\b(cg|conditions generales|notice|garanties?|franchise|carence|exclu(s|sion|sions)|plafond|rembours\w*|sinistre|indemnis\w*|que prevoi\w*|couvert par)\b/;
const VENTE_EXPLICITE = /\b(objection|vendre|vente|vendeur|aguilar|closing|argument\w*|trop cher|negoci\w*|repondre a|que (lui )?repondre|je reponds quoi)\b/;

/** Situations dites sans le mot du livre (« en parler à sa femme » = une objection) → fiches à remonter. */
const SITUATIONS: [RegExp, string[]][] = [
  [/\b(objection|(me|m'a|il|elle|client|medecin|praticien|adherent|prospect) (dit|repond|sort)|deja (assure|couvert|equipe|un contrat)|reflechir|hesite|attendre|relance|(sa femme|son mari|conjoint|associe|comptable)|pas (interesse|besoin|confiance)|mefian\w*)/, ["2.7"]],
  [/\b(pas le temps|rappele[zr]|(un|une|la|par) (doc|documentation|mail)|deja (assure|couvert)|pas interesse|au telephone|en phoning|raccroche)/, ["1.5"]],
  [/\b(accroche|phoning|appel a froid|debut d'appel|me presenter)/, ["1.3", "1.4"]],
  [/\b(trop cher|moins cher|budget)/, ["3.2"]],
  [/\b(annoncer|presenter|donner) (le|mon|un) (prix|tarif)/, ["2.6"]],
];

/** Usage réel quand Claude laisse « auto ». */
export function deviner(question: string): Exclude<Usage, "auto"> {
  const q = stripAccents(question).replace(/’/g, "'");
  if (/\bcopilote\b/.test(q)) return "copilote";
  // DÉPOSER et SACRÉ en capitales sont les méthodes ; « déposer une réclamation » n'en est pas une.
  if (CONTRAT.test(q) && !VENTE_EXPLICITE.test(q)) return "produit";
  if (VENTE.test(q) || /\b(D[ÉE]POSER|SACR[ÉE])(?![A-Za-zÀ-ÿ])/.test(question)) return "vente";
  return "produit";
}

const nomDe = (chemin: string) => chemin.split("/").pop()!.replace(/\.md$/, "");

/** Sections « ## » d'une note. */
function sections(texte: string): { titre: string; texte: string }[] {
  return splitFrontmatter(texte)
    .body.split(/^## /m)
    .slice(1)
    .map((s) => {
      const i = s.indexOf("\n");
      return { titre: (i < 0 ? s : s.slice(0, i)).trim(), texte: i < 0 ? "" : s.slice(i + 1).trim() };
    });
}

/** Mots de la question qui n'indiquent aucune étape de la vente (« que répondre » n'est pas « Répondre à c'est trop cher »). */
const BANALS = new Set(["trop", "repondre", "reponds", "client", "dit", "objection"]);

/** Fiches du livre de la plus à la moins pertinente. Titre et « Questions auxquelles répond cette fiche » pèsent plus que le corps. */
export function classerLivre(docs: Doc[], question: string): { doc: Doc; score: number }[] {
  const fiches = docs
    .filter((d) => !/\(index\)/.test(d.chemin))
    .map((doc) => {
      const s = sections(doc.texte);
      const q = s.find((x) => x.titre.startsWith("Questions"))?.texte ?? "";
      const phrase = s.find((x) => x.titre.startsWith("En une phrase"))?.texte ?? "";
      return { doc, titre: stripAccents(nomDe(doc.chemin).replace(/^Vendeur d'élite /, "")), questions: stripAccents(q + " " + phrase), corps: stripAccents(doc.texte) };
    });
  const ts = termes(question).filter((x) => !BANALS.has(x));
  const q = stripAccents(question).replace(/’/g, "'");
  const remontees = SITUATIONS.filter(([re]) => re.test(q)).flatMap(([, n]) => n);
  return fiches
    .map((f) => {
      let score = 0;
      for (const t of ts) {
        const poids = Math.log(1 + fiches.length / (1 + fiches.filter((x) => x.corps.includes(t)).length));
        score += poids * ((f.titre.includes(t) ? 3 : 0) + (f.questions.includes(t) ? 2 : 0) + (f.corps.includes(t) ? 1 : 0));
      }
      score += 8 * remontees.filter((n) => f.titre.startsWith(n + " ")).length;
      return { doc: f.doc, score: Math.round(score * 100) / 100 };
    })
    .sort((a, b) => b.score - a.score);
}

/** Fiche sans ses parties utiles seulement à l'app (« À retenir pour le copilote ») ou à la recherche (« Questions… »). */
function ficheLisible(doc: Doc): string {
  const corps = sections(doc.texte)
    .filter((s) => !/^(Questions auxquelles|À retenir pour le copilote)/.test(s.titre))
    .map((s) => `**${s.titre}**\n${s.texte}`)
    .join("\n\n")
    // Renvois aux fichiers de l'app, sans intérêt ici.
    .replace(/^.*copilote-ch\d.*\n?/gm, "")
    // Les liens PDF répétés à chaque ligne deviennent « (p. N) ».
    .replace(/\[\[[^\]|]*\.pdf#page=\d+\|(p\. [^\]]+)\]\]/g, "($1)");
  return `### ${doc.chemin}\n${corps}`;
}

export function repondreVente(livre: Doc[], playbook: Doc[], question: string, noteRdv?: Doc): string {
  const rang = classerLivre(livre, question);
  const retenues = rang.filter((r, i) => i < 2 && r.score > 0);
  // Les rebonds (quel signal ouvre quel produit) n'existent que dans les notes du Copilote : seulement si on en parle.
  const rebond = /\b(rebond|signa(l|ux))/.test(stripAccents(question));
  const terrain = playbook.filter((d) => !d.chemin.startsWith(DOSSIER_COPILOTE) || (rebond && /Rebonds produit/.test(d.chemin)));
  const matiere = classer(terrain, question, 2, 3_500).sections;
  const pris = new Set(retenues.map((r) => r.doc.chemin));
  const plan = livre
    .filter((d) => !pris.has(d.chemin) && !/\(index\)/.test(d.chemin))
    .map((d) => nomDe(d.chemin).replace(/^Vendeur d'élite /, ""))
    .sort((a, b) => a.localeCompare(b, "fr", { numeric: true }));

  // La logique d'ensemble du livre part avec chaque réponse : deux fiches isolées ne disent pas où la vente a coincé.
  const index = livre.find((d) => /\(index\)/.test(d.chemin));
  const logique = index && sections(index.texte).find((s) => s.titre.startsWith("La logique d'Aguilar"))?.texte;

  const blocs = [
    ...(logique ? [`## La logique d'ensemble (${index!.chemin})\n${logique}`] : []),
    "## 1. Le livre (Vendeur d'élite, M. Aguilar) : base du raisonnement",
    retenues.length ? retenues.map((r) => ficheLisible(r.doc)).join("\n\n") : "Aucune fiche ne ressort : choisir dans la liste ci-dessous et l'ouvrir avec `lire`.",
    `Autres fiches du livre, à ouvrir avec \`lire\` si la situation relève d'une autre étape de la vente (« ${DOSSIER_LIVRE}/Vendeur d'élite <titre>.md ») : ${plan.join(" ; ")}`,
  ];
  if (matiere.length)
    blocs.push(
      "## 2. Matière GPM (Playbook) : pour adapter au métier, sans remplacer le raisonnement",
      ...matiere.map((s) => `### ${s.chemin} › ${s.titre}\n${s.texte}`),
    );
  // Entière pour préparer un rendez-vous ou parler du prix (seule situation qu'elle couvre au départ) ; sinon signalée.
  const q = stripAccents(question);
  if (noteRdv) {
    const utile = (/\b(rdv|rendez-vous)\b/.test(q) && !/prise de (rdv|rendez-vous)/.test(q)) || /\b(trop cher|paie trop|prix|budget)/.test(q);
    blocs.push(
      utile
        ? `## 3. Ce que Stive veut penser à dire (${NOTE_RDV})\n${splitFrontmatter(noteRdv.texte).body.trim()}`
        : `Pense-bête de Stive pour ses rendez-vous : « ${NOTE_RDV} ».`,
    );
  }
  blocs.push(
    "Non inclus : les phrases courtes du Copilote (`repondre` avec usage « copilote ») et les faits de contrat ou de caisse (usage « produit »).",
  );
  return blocs.join("\n\n");
}
