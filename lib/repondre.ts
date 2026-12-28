// Recherche « en un appel » : découpe les notes en sections (titres Markdown ;
// dans un texte intégral, une section = une page) et renvoie directement les
// sections les plus pertinentes pour une question en langage naturel.
// Évite à Claude d'enchaîner chercher → lister → lire → relire.
import { stripAccents, parseProps, splitFrontmatter } from "./markdown.js";

const MOTS_VIDES = new Set(
  (
    "les des une est que qui quoi pour par sur dans avec sans aux ces ses son sa leur leurs mon ma mes ton ta tes nos vos " +
    "elle il ils elles on nous vous je tu ce cet cette cela ca comment quel quelle quels quelles quand combien " +
    "pas plus moins tres tout tous toute toutes etre avoir fait faire peut peux veut est-ce qu'est-ce " +
    "dit dire alors donc mais car ou et ni si oui non entre chez apres avant pendant depuis comme meme aussi " +
    "c'est d'un d'une l'on qu'on quoi y-a-t-il a-t-il ya il-y-a la le du de un au en ne se"
  ).split(" "),
);

/** Mots significatifs de la question (sans accents, minuscules), avec une forme courte pour les pluriels. */
export function termes(question: string): string[] {
  const out = new Set<string>();
  for (const brut of stripAccents(question).split(/[^a-z0-9%]+/)) {
    if (!brut || MOTS_VIDES.has(brut)) continue;
    if (brut.length < 3 && !/^\d+$/.test(brut)) continue;
    out.add(brut.length > 4 ? brut.replace(/(s|x)$/, "") : brut);
  }
  return [...out];
}

/** Transcriptions brutes de formations : de l'oral, long et approximatif. */
export const estTranscription = (chemin: string) => /\/Formations enregistrées\/Transcriptions\//i.test(chemin.normalize("NFC"));
/** Tout ce qui vient d'une formation orale (synthèses comprises). */
const estOral = (chemin: string) => /\/Formations enregistrées\//i.test(chemin.normalize("NFC"));
/** « RCP » dans la question retrouve aussi les fiches nommées « RC Pro ». */
const contient = (norm: string, t: string) => norm.includes(t) || (t === "rcp" && norm.includes("rc pro"));
/** La question porte sur ce qui a été dit en formation : les transcriptions passent alors au premier plan. */
const VEUT_ORAL = /\b(transcriptions?|enregistrements?|enregistree?s?|formateurs?|formatrices?|granola|formations?)\b/;

export type Doc = { chemin: string; texte: string };
export type Section = {
  chemin: string;
  titre: string;
  page?: number;
  maturite?: string;
  score: number;
  texte: string;
};

function decouper(doc: Doc): { titre: string; page?: number; texte: string }[] {
  const { body } = splitFrontmatter(doc.texte);
  const out: { titre: string; page?: number; texte: string }[] = [];
  let titre = "(début)";
  let lignes: string[] = [];
  const pousser = () => {
    const t = lignes.join("\n").trim();
    if (t) {
      const p = titre.match(/^Page (\d+)$/);
      out.push({ titre, page: p ? Number(p[1]) : undefined, texte: t });
    }
  };
  for (const l of body.split("\n")) {
    const h = l.match(/^#{1,6}\s+(.*)$/);
    if (h) {
      pousser();
      titre = h[1].trim();
      lignes = [];
    } else lignes.push(l);
  }
  pousser();
  return out;
}

/**
 * Classe les sections de `docs` pour la question. Score : somme, pour chaque
 * terme présent, d'un poids d'autant plus fort que le terme est rare ; bonus
 * si le terme figure dans le chemin (nom du produit) ou le titre de section,
 * et pour les fiches validées.
 */
type S = Section & { norm: string; normTitre: string; normChemin: string };

/** Sections déjà découpées et normalisées, par note : refaites seulement si la note change. */
const prepare = new Map<string, { texte: string; sections: S[] }>();

function sectionsDe(d: Doc): S[] {
  const c = prepare.get(d.chemin);
  if (c && c.texte === d.texte) return c.sections;
  const props = parseProps(d.texte);
  const maturite = typeof props.maturite === "string" ? props.maturite : undefined;
  const normChemin = stripAccents(d.chemin);
  const sections = decouper(d).map((s) => ({
    chemin: d.chemin, titre: s.titre, page: s.page, maturite, score: 0, texte: s.texte,
    norm: stripAccents(s.texte), normTitre: stripAccents(s.titre), normChemin,
  }));
  prepare.set(d.chemin, { texte: d.texte, sections });
  return sections;
}

/**
 * Section trop longue : passages de ±700 caractères autour de chaque terme
 * trouvé (fusionnés s'ils se chevauchent), au lieu de couper la fin.
 * `norm` a la même longueur que `texte` (accents retirés caractère par caractère) à quelques écarts près.
 */
function extraits(texte: string, norm: string, ts: string[]): string {
  const fenetres: [number, number][] = [];
  for (const t of ts) {
    let i = norm.indexOf(t);
    let n = 0;
    while (i >= 0 && n < 6) {
      fenetres.push([Math.max(0, i - 700), Math.min(texte.length, i + t.length + 700)]);
      i = norm.indexOf(t, i + t.length);
      n++;
    }
  }
  fenetres.sort((a, b) => a[0] - b[0]);
  const fus: [number, number][] = [];
  for (const f of fenetres) {
    const der = fus[fus.length - 1];
    if (der && f[0] <= der[1]) der[1] = Math.max(der[1], f[1]);
    else fus.push([...f]);
  }
  let out = "";
  for (const [a, b] of fus) {
    if (out.length > 5_000) break;
    out += (a > 0 ? "[…] " : "") + texte.slice(a, b) + (b < texte.length ? " […]" : "") + "\n";
  }
  return out.trim();
}

export function classer(docs: Doc[], question: string, max = 6, plafond = 14_000): { termes: string[]; sections: Section[]; autres: string[] } {
  const ts = termes(question);
  if (!ts.length) return { termes: ts, sections: [], autres: [] };
  const toutes: S[] = docs.flatMap((d) => sectionsDe(d).map((s) => ({ ...s, score: 0 })));
  const n = toutes.length || 1;
  const idf = new Map(ts.map((t) => [t, Math.log(1 + n / (1 + toutes.filter((s) => contient(s.norm, t) || contient(s.normChemin, t)).length))]));
  const oral = VEUT_ORAL.test(stripAccents(question).toLowerCase());
  for (const s of toutes) {
    let score = 0;
    let trouves = 0;
    for (const t of ts) {
      const w = idf.get(t)!;
      const dansTexte = contient(s.norm, t);
      if (dansTexte) trouves++;
      score += (dansTexte ? w : 0) + (contient(s.normTitre, t) ? w : 0) + (contient(s.normChemin, t) ? 1.5 * w : 0);
    }
    if (!trouves) {
      s.score = 0;
      continue;
    }
    // Couvrir plusieurs termes compte plus que répéter le même.
    score *= 0.5 + trouves / ts.length;
    if (s.maturite === "Validé") score *= 1.15;
    // Les fiches et synthèses (courtes, déjà sourcées) passent avant les pages brutes des CG.
    if (s.page === undefined && !estTranscription(s.chemin)) score *= 1.3;
    // L'oral ne passe pas devant les fiches, sauf si on le demande.
    if (estTranscription(s.chemin) && !oral) score *= 0.3;
    else if (estOral(s.chemin) && !oral) score *= 0.6;
    s.score = Math.round(score * 100) / 100;
  }
  const tri = toutes.filter((s) => s.score > 0).sort((a, b) => b.score - a.score);
  const sections: Section[] = [];
  let total = 0;
  let transcrits = 0;
  for (const s of tri) {
    if (sections.length >= max) break;
    if (estTranscription(s.chemin) && ++transcrits > (oral ? 3 : 1)) continue;
    const texte = s.texte.length > 5_000 ? extraits(s.texte, s.norm, ts) : s.texte;
    if (total + texte.length > plafond && sections.length) break;
    total += texte.length;
    sections.push({ chemin: s.chemin, titre: s.titre, page: s.page, maturite: s.maturite, score: s.score, texte });
  }
  const pris = new Set(sections.map((s) => s.chemin));
  const autres = [...new Set(tri.map((s) => s.chemin))].filter((c) => !pris.has(c)).slice(0, 10);
  return { termes: ts, sections, autres };
}
