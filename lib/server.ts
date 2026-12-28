// Définition du serveur MCP « Coffre Obsidian » : les outils que Claude voit.
import { promises as fs, existsSync } from "node:fs";
import path from "node:path";
import { z } from "zod";
import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { exclusive, sync, pret, ageSynchro, rafraichirEnFond, resolveInVault, toRel, walk, readText, writeText, VAULT_DIR } from "./vault.js";
import { parseProps, setProps, appendToSection, renameLinks, stripAccents } from "./markdown.js";
import { isPdf, pdfPages, readPdf } from "./pdf.js";
import { pdfToMarkdown, verifierFiche, estValidee, motifsNonProuvee } from "./fiches.js";
import { etatCrm, todayParis, CRM_ROOT } from "./crm.js";
import { classer } from "./repondre.js";
import { USAGES, deviner, repondreVente, DOSSIER_LIVRE, DOSSIER_PLAYBOOK, DOSSIER_COPILOTE, NOTE_RDV } from "./vente.js";

const INSTRUCTIONS = `Connecteur du coffre Obsidian « Vie » de Stive (synchronisé par Obsidian Sync : ce que tu écris arrive sur son iPhone, son iPad et son Mac).
Deux espaces : « CRM GPM » (CRM commercial prévoyance GPM) et « Garde-robe ».
- Avant d'écrire dans le CRM, appelle \`regles\` (domaine crm) et applique « Règles de traitement » à la lettre : Échange + mise à jour de la fiche Contact + ligne d'Historique + tâches \`- [ ] Action [[Nom]] [due:: AAAA-MM-JJ]\` + Échéances.
- Stive dicte en vrac : tu ranges sans lui reposer de questions, sauf nom ou date ambigus.
- Groupe toutes les modifications d'une dictée dans UN seul appel à \`modifier\`.
- Pour le brief du matin ou une revue : \`etat_crm\`, puis écris la note dans « CRM GPM/Briefs » au format des briefs existants.
- Les documents PDF du coffre se lisent avec \`lire\` (texte extrait, paramètre \`pages\` pour les longs documents) et sont couverts par \`chercher\`. Ils sont en lecture seule.
- RÈGLE ABSOLUE (fiches sourcées : type « Fiche CG » ou note avec citations) : une note n'est « Validé » que si \`verifier\` la donne conforme sans aucun avertissement (chaque affirmation et chaque chiffre appuyés par une citation exacte du PDF source). Sinon « À tester » ou « Brouillon ». \`modifier\` signale toute note validée sans preuve, et \`etat_crm\` liste celles qui le seraient redevenues (\`fiches_validees_sans_preuve\`). Ne jamais répondre sur un point contractuel depuis une note non validée sans le dire et sans citer le PDF. Caisses, profils, fiscalité, gamme et synthèses : « Validé » veut dire relu par Stive ; ce ne sont pas des sources contractuelles, ne pas les signaler comme « validées sans preuve », mais pour un point de contrat répondre depuis les fiches CG. Ne jamais passer toi-même une note en « Validé » : \`modifier\` le refuse sans preuve complète.
- MONTANTS : n'annoncer aucun chiffre (montant, nombre de jours ou de séances, taux, fourchette, « probablement sous le seuil ») qui ne découle pas strictement du texte. Un calcul n'est permis que si chaque élément (base, durée, franchise, taux) est cité. Quand les CG ne fixent pas un mode de calcul (ex. valeur d'une demi-journée, taux d'une lésion non chiffrée au barème), le dire et renvoyer à la gestion GPM, sans estimation, même assortie d'une réserve.
- Fiches sourcées : chaque affirmation s'appuie sur une citation \`> [!quote] [[….pdf#page=N|Art. X, p. N]]\` suivie du texte exact ; après écriture, lancer \`verifier\` et corriger jusqu'à « conforme ».
- Jamais de données de santé d'un contact dans le coffre.
- Dates au format AAAA-MM-JJ, fuseau Europe/Paris.
- MAIL D'ADHÉRENT / QUEL SERVICE : quand Stive colle un mail d'adhérent ou demande à qui s'adresser (remboursement, devis, sinistre, RIB, résiliation, réclamation…), lire « CRM GPM/Métier/Services GPM, quel mail pour quelle demande.md » et donner le bon service, la bonne adresse et un projet de réponse.
- VENTE (objection, découverte, argumentation, prix, conclusion, phoning, préparation d'un rendez-vous) → \`repondre\` avec usage « vente ». Stive veut un raisonnement sur sa situation, pas une réplique toute faite. Partir des fiches du livre d'Aguilar : situer l'étape de la vente où ça coince (une objection vient souvent d'une découverte incomplète ou d'un manque de confiance), dire ce que le client exprime probablement, puis la démarche, et une formulation avec les mots de Stive. Respecter ce que les fiches marquent « à écarter ». Leur maturité « Brouillon » n'empêche pas de s'en servir : c'est de la méthode, pas du contrat. Citer la fiche du livre utilisée. La méthode d'Aguilar prime : si une autre note de vente s'en écarte, suivre le livre et le signaler.
- FORMATIONS ENREGISTRÉES : « CRM GPM/Métier/Formations enregistrées » contient des synthèses et les transcriptions de formations internes (RCP, prévoyance, assurance de prêt…). C'est de l'oral : le dire (« dit en formation le … »), jamais comme une source contractuelle. En cas d'écart, les fiches CG et le PDF priment et l'écart est signalé. Lire la synthèse d'abord, la transcription pour retrouver ce qui a été dit exactement.
- À DIRE EN RENDEZ-VOUS : « CRM GPM/À dire en rendez-vous.md » est le pense-bête de Stive. Quand Stive dit une chose à ne pas oublier en rendez-vous, l'y ajouter dans la section de la situation (en créer une si besoin), avec ses idées, la formulation et ce qui est à vérifier, sans nom de client ni donnée de santé. La relire pour préparer un rendez-vous. Quand Stive demande de comparer avec un enregistrement (Granola), dire ce qui a été dit, oublié, et ce qui a fait réagir le client, puis ajouter une ligne à « Retours après rendez-vous ».
- COPILOTE : « CRM GPM/Playbook/Copilote » contient les phrases courtes que l'app souffle pendant un appel en direct. Usage « copilote » seulement si Stive parle de l'app ou demande ces phrases ; ailleurs, elles appauvrissent la réponse. Ces notes sont générées depuis l'app : pour les changer, modifier l'app puis les régénérer.
- RAPIDITÉ : chaque appel d'outil rallonge la réponse. Question produit, garanties, CG, caisses, fiscalité → \`repondre\` d'abord : il renvoie directement les passages utiles (fiches sourcées, textes intégraux avec page) et suffit le plus souvent. Question sur des personnes → \`dossier_contact\` (fiche + derniers échanges en un appel). Qui rappeler / quoi faire aujourd'hui → \`etat_crm\` seul (il inclut le dernier échange des contacts à relancer). N'enchaîne \`chercher\`/\`lire\` que si ces outils ne suffisent pas. Réponses courtes par défaut ; un conseil de vente prend la place que demande le raisonnement.`;

const text = (s: string) => ({ content: [{ type: "text" as const, text: s }] });
const json = (v: unknown) => text(JSON.stringify(v, null, 1));
const fail = (e: unknown) => ({ ...text(`Erreur : ${e instanceof Error ? e.message : String(e)}`), isError: true });

/** Extrait d'environ 300 caractères centré sur le terme trouvé (les lignes d'un PDF peuvent être très longues). */
function excerpt(line: string, q: string): string {
  const l = line.trim();
  if (l.length <= 300) return l;
  const i = Math.max(0, stripAccents(l).indexOf(q));
  const start = Math.max(0, i - 120);
  return (start ? "…" : "") + l.slice(start, start + 300) + (start + 300 < l.length ? "…" : "");
}

/** Notes validées d'un dossier qui ne passent pas le contrôle strict des citations. */
/**
 * La règle de preuve ne vise que les fiches sourcées (type « Fiche CG » ou note avec citations du PDF).
 * Caisses, profils, fiscalité, synthèses : « Validé » = relu et validé par Stive, sans contrôle mécanique.
 */
function soumiseALaPreuve(props: Record<string, unknown>, md: string): boolean {
  return props.type === "Fiche CG" || /^>\s*\[!quote\]/im.test(md);
}

async function valideesATort(dirAbs: string): Promise<{ fiche: string; motifs: string[] }[]> {
  const out: { fiche: string; motifs: string[] }[] = [];
  for (const p of (await walk(dirAbs)).filter((f) => f.endsWith(".md")).sort()) {
    const md = await readText(p);
    const props = parseProps(md);
    if (!estValidee(props) || !soumiseALaPreuve(props, md)) continue;
    const motifs = await motifsNonProuvee(p, md, props);
    if (motifs.length) out.push({ fiche: toRel(p), motifs: motifs.map((m) => m.slice(0, 200)) });
  }
  return out;
}

/** Échanges d'un contact (fichiers de « CRM GPM/Échanges » dont le nom contient le sien), du plus récent au plus ancien. */
async function echangesDe(nom: string): Promise<string[]> {
  const q = stripAccents(nom);
  const dir = await resolveInVault(`${CRM_ROOT}/Échanges`);
  return (await walk(dir))
    .filter((p) => p.endsWith(".md") && stripAccents(path.basename(p)).includes(q))
    .sort()
    .reverse();
}

/** Corps du dernier échange d'un contact, sans propriétés, limité à 900 caractères. */
async function dernierEchange(nom: string): Promise<{ note: string; texte: string } | null> {
  const [p] = await echangesDe(nom).catch(() => []);
  if (!p) return null;
  const corps = (await readText(p)).replace(/^---\n[\s\S]*?\n---\n/, "").trim();
  return { note: toRel(p), texte: corps.length > 900 ? corps.slice(0, 900) + "…" : corps };
}

/** Garde-fou : signale toute note touchée qui est marquée validée sans preuve complète (sans changer son statut). */
async function declasserSiNonProuvee(abs: string, valideeAvant = true): Promise<string | null> {
  if (!abs.endsWith(".md") || !existsSync(abs)) return null;
  const md = await readText(abs);
  const props = parseProps(md);
  if (!estValidee(props)) return null;
  // Note non sourcée déjà validée par Stive : rien à signaler.
  if (valideeAvant && !soumiseALaPreuve(props, md)) return null;
  const motifs = await motifsNonProuvee(abs, md, props);
  if (!motifs.length) return null;
  if (!valideeAvant) {
    // Verrou : on ne peut pas faire passer une note en « Validé » sans preuve complète.
    await writeText(abs, setProps(md, { maturite: "À tester" }));
    return `REFUSÉ : ${toRel(abs)} ne peut pas passer en « Validé » (${motifs.length} motif(s), dont : ${motifs[0].slice(0, 160)}). Laissée en « À tester » : corriger jusqu'à ce que \`verifier\` la donne conforme sans aucun avertissement.`;
  }
  return `ATTENTION : ${toRel(abs)} est marquée « Validé » sans preuve complète (${motifs.length} motif(s), dont : ${motifs[0].slice(0, 160)}). Statut laissé tel quel : à vérifier avec \`verifier\`.`;
}

/** Au-delà de cet âge, une lecture déclenche une synchro en arrière-plan. */
const FRAICHEUR_LECTURE_MS = 30_000;
/** Au-delà de cet âge, une écriture attend une synchro avant d'écrire. */
const FRAICHEUR_ECRITURE_MS = 3 * 60_000;

/**
 * Lit tout de suite la copie locale (jamais d'attente de synchro, sauf au tout
 * premier chargement d'une instance) et la rafraîchit en arrière-plan.
 */
async function withVault<T>(fn: () => Promise<T>) {
  await pret();
  rafraichirEnFond(FRAICHEUR_LECTURE_MS);
  return fn();
}

const Operation = z.object({
  op: z
    .enum(["ecrire", "creer", "remplacer", "proprietes", "ajouter_ligne", "renommer", "supprimer", "convertir_pdf", "importer"])
    .describe(
      "ecrire = créer ou écraser la note avec `contenu` ; creer = comme ecrire mais échoue si la note existe ; " +
        "remplacer = remplacer le texte exact `ancien` par `nouveau` (doit apparaître une seule fois) ; " +
        "proprietes = fusionner `proprietes` dans le frontmatter (null supprime une propriété) ; " +
        "ajouter_ligne = ajouter `ligne` à la fin de la section `section` (ex : « Historique », « Actions ») ; " +
        "renommer = déplacer/renommer vers `nouveau_chemin` et mettre à jour tous les liens [[...]] du coffre ; " +
        "supprimer = supprimer la note (récupérable dans l'historique Obsidian Sync) ; " +
        "convertir_pdf = créer la note « texte intégral » du PDF `chemin` (texte extrait mécaniquement, une section par page, sans passer par Claude), " +
        "à côté du PDF ou vers `nouveau_chemin` ; " +
        "importer = copier dans le coffre, à `chemin`, le fichier `contenu` (nom exact) livré avec le connecteur dans son dossier imports.",
    ),
  chemin: z.string().describe("Chemin depuis la racine du coffre, extension comprise. Ex : « CRM GPM/Contacts/Jean-Marc SOUTY.md »."),
  contenu: z.string().optional(),
  ancien: z.string().optional(),
  nouveau: z.string().optional(),
  proprietes: z.record(z.any()).optional(),
  section: z.string().optional(),
  ligne: z.string().optional(),
  nouveau_chemin: z.string().optional(),
});
type Op = z.infer<typeof Operation>;

async function applyOp(o: Op): Promise<string> {
  const abs = await resolveInVault(o.chemin);
  const rel = toRel(abs);
  if (o.op === "importer") {
    if (!o.contenu) throw new Error("importer : champ « contenu » (nom du fichier) manquant");
    const nom = path.basename(o.contenu);
    const src = path.join(process.cwd(), "imports", nom);
    if (!existsSync(src)) {
      const dispo = existsSync(path.join(process.cwd(), "imports")) ? await fs.readdir(path.join(process.cwd(), "imports")) : [];
      throw new Error(`Fichier à importer introuvable : ${nom}. Disponibles : ${dispo.join(", ") || "(aucun)"}`);
    }
    if (existsSync(abs)) throw new Error(`Existe déjà : ${rel}`);
    await fs.mkdir(path.dirname(abs), { recursive: true });
    await fs.copyFile(src, abs);
    return `importé : ${nom} → ${rel}`;
  }
  if (o.op === "convertir_pdf") {
    if (!isPdf(abs) || !existsSync(abs)) throw new Error(`PDF introuvable : ${o.chemin}`);
    const dest = await resolveInVault(o.nouveau_chemin ?? `${rel.replace(/\.pdf$/i, "")} (texte intégral).md`);
    if (!dest.endsWith(".md")) throw new Error(`La destination doit être une note .md : ${o.nouveau_chemin}`);
    const md = await pdfToMarkdown(abs, todayParis());
    await writeText(dest, md);
    return `converti : ${rel} → ${toRel(dest)} (${(md.match(/^## Page /gm) ?? []).length} pages)`;
  }
  if (isPdf(abs) && o.op !== "renommer" && o.op !== "supprimer") {
    throw new Error(`${o.op} impossible sur un PDF : ${rel} (seuls renommer, supprimer et convertir_pdf sont permis)`);
  }
  const need = <K extends keyof Op>(k: K): NonNullable<Op[K]> => {
    if (o[k] === undefined || o[k] === null) throw new Error(`${o.op} sur « ${o.chemin} » : champ « ${String(k)} » manquant`);
    return o[k] as NonNullable<Op[K]>;
  };
  const mustExist = () => {
    if (!existsSync(abs)) throw new Error(`Note introuvable : ${o.chemin}`);
  };
  switch (o.op) {
    case "ecrire":
      await writeText(abs, need("contenu"));
      return `écrit : ${rel}`;
    case "creer":
      if (existsSync(abs)) throw new Error(`Existe déjà : ${rel}`);
      await writeText(abs, need("contenu"));
      return `créé : ${rel}`;
    case "remplacer": {
      mustExist();
      const t = await readText(abs);
      const ancien = need("ancien");
      const n = t.split(ancien).length - 1;
      if (n !== 1) throw new Error(`« ancien » apparaît ${n} fois dans ${rel} (il faut exactement 1)`);
      await writeText(abs, t.replace(ancien, () => need("nouveau")));
      return `modifié : ${rel}`;
    }
    case "proprietes":
      if (existsSync(abs)) await writeText(abs, setProps(await readText(abs), need("proprietes")));
      else await writeText(abs, setProps("", need("proprietes")));
      return `propriétés mises à jour : ${rel}`;
    case "ajouter_ligne":
      mustExist();
      await writeText(abs, appendToSection(await readText(abs), need("section"), need("ligne")));
      return `ligne ajoutée (${o.section}) : ${rel}`;
    case "renommer": {
      mustExist();
      const dest = await resolveInVault(need("nouveau_chemin"));
      if (existsSync(dest)) throw new Error(`Destination déjà existante : ${toRel(dest)}`);
      await fs.mkdir(path.dirname(dest), { recursive: true });
      await fs.rename(abs, dest);
      // Une note se lie par son nom sans extension, un PDF par son nom complet.
      const oldName = path.basename(abs, ".md");
      const newName = path.basename(dest, ".md");
      let touched = 0;
      if (oldName !== newName) {
        for (const p of await walk(VAULT_DIR)) {
          if (!p.endsWith(".md") && !p.endsWith(".base") && !p.endsWith(".canvas")) continue;
          const t = await readText(p);
          const u = renameLinks(t, oldName, newName);
          if (u !== t.normalize("NFC")) {
            await writeText(p, u);
            touched++;
          }
        }
      }
      return `renommé : ${rel} → ${toRel(dest)} (liens mis à jour dans ${touched} note(s))`;
    }
    case "supprimer":
      mustExist();
      await fs.rm(abs);
      return `supprimé : ${rel}`;
  }
}

/** Prépare le découpage des notes pour `repondre` (appelé par le réveil planifié). */
export async function preparerRecherche(): Promise<void> {
  const docs = [];
  for (const p of await walk(await resolveInVault("CRM GPM"))) {
    if (p.endsWith(".md")) docs.push({ chemin: toRel(p), texte: await readText(p) });
  }
  classer(docs, "preparation");
}

export function buildServer(): McpServer {
  const server = new McpServer({ name: "coffre-obsidian", version: "1.0.0" }, { instructions: INSTRUCTIONS });

  server.registerTool(
    "regles",
    {
      title: "Règles du coffre",
      description:
        "Renvoie les règles à suivre avant d'écrire : pour le CRM (Mode d'emploi, Règles de traitement, modèles Contact/Échange/Échéance/Note savoir) ou pour la Garde-robe. À appeler en début de conversation dès qu'il faut écrire.",
      inputSchema: { domaine: z.enum(["crm", "garde-robe"]).default("crm") },
      annotations: { readOnlyHint: true },
    },
    async ({ domaine }) => {
      try {
        const files =
          domaine === "crm"
            ? [
                "CRM GPM/Mode d'emploi.md",
                "CRM GPM/Règles de traitement.md",
                "CRM GPM/Templates/Contact.md",
                "CRM GPM/Templates/Échange.md",
                "CRM GPM/Templates/Échéance.md",
                "CRM GPM/Templates/Note savoir.md",
              ]
            : [
                "Garde-robe/Règles de traitement garde-robe.md",
                "Garde-robe/Règles de couleur.md",
                "Garde-robe/Style.md",
                "Garde-robe/Profil.md",
                "Garde-robe/Templates/Pièce.md",
                "Garde-robe/Templates/Tenue.md",
              ];
        const out = await withVault(async () => {
          const parts = [`Date du jour (Paris) : ${todayParis()}`];
          for (const f of files) {
            const abs = await resolveInVault(f);
            if (existsSync(abs)) parts.push(`\n===== ${toRel(abs)} =====\n${await readText(abs)}`);
          }
          if (domaine === "crm") {
            parts.push(
              "\nNote : les modèles contiennent du code Templater (<%* ... %>) qui ne sert qu'à la saisie manuelle dans Obsidian. " +
                "Quand tu écris une note, reproduis uniquement la structure obtenue (propriétés + sections), avec les valeurs réelles.",
            );
          }
          return parts.join("\n");
        });
        return text(out);
      } catch (e) {
        return fail(e);
      }
    },
  );

  server.registerTool(
    "etat_crm",
    {
      title: "État du CRM",
      description:
        "Extraction complète et à jour du CRM GPM en JSON : tâches en retard / du jour / de la semaine, contacts à relancer, RDV à venir, fenêtres d'échéances ouvertes, échéances à 30 jours, propositions silencieuses, dormants, revues clients, pipeline, hygiène, activité de la semaine, mantras, totaux. Base du brief du matin et des revues du vendredi.",
      inputSchema: { jours: z.number().int().min(1).max(60).default(7).describe("Fenêtre en jours pour « semaine » et RDV") },
      annotations: { readOnlyHint: true },
    },
    async ({ jours }) => {
      try {
        return json(
          await withVault(async () => {
            const etat = await etatCrm(jours);
            const aTort = await valideesATort(await resolveInVault(CRM_ROOT)).catch(() => []);
            const aRelancer = await Promise.all(
              (etat.a_relancer as { nom: string }[]).map(async (c) => ({ ...c, dernier_echange: await dernierEchange(c.nom) })),
            );
            return { ...etat, a_relancer: aRelancer, fiches_validees_sans_preuve: aTort.map((f) => f.fiche) };
          }),
        );
      } catch (e) {
        return fail(e);
      }
    },
  );

  server.registerTool(
    "lister",
    {
      title: "Lister un dossier",
      description:
        "Liste les notes et documents PDF d'un dossier du coffre (récursif), avec les propriétés principales des notes et la taille des PDF. Ex : « CRM GPM/Contacts », « CRM GPM/Échéances », « Garde-robe/Pièces ». Dossier vide = tout le coffre (chemins seulement).",
      inputSchema: {
        dossier: z.string().default(""),
        avec_proprietes: z.boolean().default(true).describe("Inclure les propriétés (frontmatter) de chaque note"),
      },
      annotations: { readOnlyHint: true },
    },
    async ({ dossier, avec_proprietes }) => {
      try {
        const out = await withVault(async () => {
          const dir = await resolveInVault(dossier);
          const files = (await walk(dir)).sort();
          if (!dossier || !avec_proprietes) return files.map(toRel);
          const res = [];
          for (const p of files) {
            if (p.endsWith(".md")) res.push({ chemin: toRel(p), ...parseProps(await readText(p)) });
            else if (isPdf(p)) res.push({ chemin: toRel(p), taille_ko: Math.ceil((await fs.stat(p)).size / 1024) });
            else res.push({ chemin: toRel(p) });
          }
          return res;
        });
        return json(out);
      } catch (e) {
        return fail(e);
      }
    },
  );

  server.registerTool(
    "lire",
    {
      title: "Lire des notes et des PDF",
      description:
        "Renvoie le contenu complet d'une ou plusieurs notes, ou le texte extrait de documents PDF (chemins depuis la racine du coffre, extension comprise). " +
        "Un long PDF est tronqué : la réponse indique alors quelles `pages` redemander.",
      inputSchema: {
        chemins: z.array(z.string()).min(1).max(30),
        pages: z.string().optional().describe("Pour les PDF seulement : pages à lire, ex : « 3 », « 2-5 », « 1,4-6 ». Par défaut, depuis la page 1."),
      },
      annotations: { readOnlyHint: true },
    },
    async ({ chemins, pages }) => {
      try {
        const out = await withVault(async () => {
          const parts: string[] = [];
          // Budget de texte partagé entre les PDF demandés dans le même appel.
          const maxChars = Math.floor(80_000 / Math.max(1, chemins.filter(isPdf).length));
          for (const c of chemins) {
            const abs = await resolveInVault(c);
            if (!existsSync(abs)) parts.push(`===== ${c} =====\n(introuvable)`);
            else if (isPdf(abs)) {
              let body: string;
              try {
                body = await readPdf(abs, pages, maxChars);
              } catch (e) {
                body = `(PDF illisible : ${e instanceof Error ? e.message : String(e)})`;
              }
              parts.push(`===== ${toRel(abs)} =====\n${body}`);
            } else parts.push(`===== ${toRel(abs)} =====\n${await readText(abs)}`);
          }
          return parts.join("\n\n");
        });
        return text(out);
      } catch (e) {
        return fail(e);
      }
    },
  );

  server.registerTool(
    "chercher",
    {
      title: "Chercher dans le coffre",
      description:
        "Recherche plein texte, insensible aux accents et à la casse, dans les noms et le contenu des notes et des PDF (pour un PDF, chaque ligne trouvée est précédée de sa page). Sert à retrouver un contact (nom, téléphone, ville), un sujet, une objection…",
      inputSchema: {
        texte: z.string().min(2),
        dossier: z.string().default("").describe("Limiter à un dossier, ex : « CRM GPM »"),
        max: z.number().int().min(1).max(100).default(30),
      },
      annotations: { readOnlyHint: true },
    },
    async ({ texte, dossier, max }) => {
      try {
        const out = await withVault(async () => {
          const q = stripAccents(texte);
          const qDigits = texte.replace(/\D/g, "");
          const res: { chemin: string; lignes: string[] }[] = [];
          const hit = (l: string) => stripAccents(l).includes(q) || (qDigits.length >= 6 && l.replace(/\D/g, "").includes(qDigits));
          const files = (await walk(await resolveInVault(dossier))).sort();
          for (const p of files) {
            if (!/\.(md|base|canvas)$/.test(p)) continue;
            const t = await readText(p);
            const nameHit = stripAccents(path.basename(p)).includes(q);
            const lignes = t
              .split("\n")
              .filter(hit)
              .slice(0, 5)
              .map((l) => l.trim().slice(0, 300));
            if (nameHit || lignes.length) res.push({ chemin: toRel(p), lignes });
            if (res.length >= max) break;
          }
          // PDF ensuite : l'extraction du texte est plus lente, on s'arrête après 90 s.
          const debut = Date.now();
          let nonLus = 0;
          for (const p of files) {
            if (!isPdf(p) || res.length >= max) continue;
            const nameHit = stripAccents(path.basename(p)).includes(q);
            const lignes: string[] = [];
            if (Date.now() - debut > 90_000) nonLus++;
            else {
              try {
                (await pdfPages(p)).forEach((page, i) => {
                  for (const l of page.split("\n")) {
                    if (lignes.length < 5 && hit(l)) lignes.push(`p. ${i + 1} : ${excerpt(l, q)}`);
                  }
                });
              } catch {
                // PDF illisible : seul son nom est comparé.
              }
            }
            if (nameHit || lignes.length) res.push({ chemin: toRel(p), lignes });
          }
          if (nonLus) res.push({ chemin: "(recherche incomplète)", lignes: [`${nonLus} PDF non parcourus faute de temps : relancer la même recherche.`] });
          return res;
        });
        return json(out.length ? out : `Aucun résultat pour « ${texte} ».`);
      } catch (e) {
        return fail(e);
      }
    },
  );

  server.registerTool(
    "verifier",
    {
      title: "Vérifier les citations de fiches",
      description:
        "Contrôle mécanique de fiches sourcées : chaque citation « > [!quote] [[….pdf#page=N|…]] » doit figurer mot pour mot à la page indiquée du PDF. " +
        "Signale aussi les chiffres affirmés sans appui dans une citation et les PDF modifiés depuis la validation (propriété `empreintes`). " +
        "Sur un dossier, contrôle aussi toute note marquée « Validé », même sans citation : `validee_a_tort: true` signale une note validée sans preuve. " +
        "Règle : une note ne peut être « Validé » que si elle est conforme et sans aucun avertissement ; `modifier` signale les autres.",
      inputSchema: {
        chemins: z.array(z.string()).max(50).default([]).describe("Fiches à contrôler"),
        dossier: z.string().default("").describe("Ou un dossier entier : toutes les notes contenant au moins une citation"),
      },
      annotations: { readOnlyHint: true },
    },
    async ({ chemins, dossier }) => {
      try {
        if (!chemins.length && !dossier) throw new Error("Indiquer `chemins` ou `dossier`.");
        const out = await withVault(async () => {
          const targets: string[] = [];
          for (const c of chemins) targets.push(await resolveInVault(c));
          const fromDir = dossier ? (await walk(await resolveInVault(dossier))).filter((p) => p.endsWith(".md")).sort() : [];
          const res = [];
          for (const abs of targets) {
            if (!existsSync(abs)) res.push({ fiche: toRel(abs), verdict: "non conforme", erreurs: ["Fiche introuvable."] });
            else {
              const md = await readText(abs);
              res.push(await verifierFiche(abs, md, parseProps(md)));
            }
          }
          for (const abs of fromDir) {
            if (targets.includes(abs)) continue;
            const md = await readText(abs);
            const props = parseProps(md);
            const validee = estValidee(props);
            if (!soumiseALaPreuve(props, md)) continue;
            const r = await verifierFiche(abs, md, props);
            res.push({ ...r, maturite: props.maturite ?? null, validee_a_tort: validee && soumiseALaPreuve(props, md) && (r.erreurs.length > 0 || r.avertissements.length > 0) });
          }
          return res;
        });
        return json(out);
      } catch (e) {
        return fail(e);
      }
    },
  );

  server.registerTool(
    "repondre",
    {
      title: "Répondre à une question (en un appel)",
      description:
        "Premier outil pour une question sur les produits, garanties, conditions générales, caisses, fiscalité, profils, ou sur la vente. " +
        "Prend la question telle quelle, en langage naturel. Usage « produit » : renvoie les sections les plus pertinentes des fiches sourcées (citations et maturité), " +
        "des synthèses et des textes intégraux des CG (numéro de page fourni). Usage « vente » : renvoie en entier les deux fiches du livre « Vendeur d'élite » les plus proches, " +
        "la liste des autres, et la matière GPM du Playbook. Usage « copilote » : renvoie les phrases courtes de l'app d'appel. " +
        "Les usages ne se mélangent pas : pour une question qui touche à la vente et à un contrat, faire un appel par usage.",
      inputSchema: {
        question: z.string().min(3).describe("La question, ex : « Sérénité revenus délai de carence maladie suppression »"),
        dossier: z.string().default("CRM GPM/Métier").describe("Dossier où chercher (usage « produit » seulement)"),
        usage: z.enum(USAGES).default("auto").describe("« vente » = conseil, objection, méthode, préparation de rendez-vous ; « produit » = contrat, garantie, caisse, fiscalité ; « copilote » = phrases de l'app d'appel ; « auto » = deviné d'après la question"),
        max_sections: z.number().int().min(1).max(15).default(6),
      },
      annotations: { readOnlyHint: true },
    },
    async ({ question, dossier, usage, max_sections }) => {
      try {
        const lireDossier = async (d: string) => {
          const docs = [];
          for (const p of await walk(await resolveInVault(d))) {
            if (p.endsWith(".md")) docs.push({ chemin: toRel(p), texte: await readText(p) });
          }
          return docs;
        };
        const reel = usage === "auto" ? deviner(question) : usage;
        if (reel === "vente") {
          return text(await withVault(async () => {
            const noteRdv = await readText(await resolveInVault(NOTE_RDV)).then((texte) => ({ chemin: NOTE_RDV, texte }), () => undefined);
            return repondreVente(await lireDossier(DOSSIER_LIVRE), await lireDossier(DOSSIER_PLAYBOOK), question, noteRdv);
          }));
        }
        const out = await withVault(async () => classer(await lireDossier(reel === "copilote" ? DOSSIER_COPILOTE : dossier), question, max_sections));
        if (!out.sections.length) return text(`Rien trouvé pour « ${question} » (termes : ${out.termes.join(", ") || "aucun"}). Essayer \`chercher\` avec un mot précis.`);
        const blocs = out.sections.map(
          (s) =>
            `### ${s.chemin} › ${s.titre}${s.page ? ` (PDF p. ${s.page})` : ""}${s.maturite ? ` [${s.maturite}]` : ""}\n${s.texte}`,
        );
        if (out.autres.length) blocs.push(`Autres notes pertinentes : ${out.autres.join(" ; ")}`);
        return text(blocs.join("\n\n"));
      } catch (e) {
        return fail(e);
      }
    },
  );

  server.registerTool(
    "dossier_contact",
    {
      title: "Dossier complet d'un ou plusieurs contacts",
      description:
        "Renvoie en un appel, pour chaque nom (recherche partielle, sans accents), la fiche Contact complète et ses 3 derniers échanges. " +
        "À utiliser pour toute question sur une personne au lieu d'enchaîner chercher puis lire.",
      inputSchema: { noms: z.array(z.string().min(2)).min(1).max(10) },
      annotations: { readOnlyHint: true },
    },
    async ({ noms }) => {
      try {
        const out = await withVault(async () => {
          const contacts = (await walk(await resolveInVault(`${CRM_ROOT}/Contacts`))).filter((p) => p.endsWith(".md"));
          const parties: string[] = [];
          for (const nom of noms) {
            const q = stripAccents(nom);
            const trouves = contacts.filter((p) => stripAccents(path.basename(p, ".md")).includes(q));
            if (!trouves.length) {
              parties.push(`## ${nom}\nAucune fiche Contact trouvée.`);
              continue;
            }
            for (const c of trouves.slice(0, 3)) {
              const vrai = path.basename(c, ".md");
              parties.push(`## ${toRel(c)}\n${await readText(c)}`);
              for (const e of (await echangesDe(vrai)).slice(0, 3)) {
                const t = await readText(e);
                parties.push(`### Échange : ${toRel(e)}\n${t.length > 3000 ? t.slice(0, 3000) + "…" : t}`);
              }
            }
          }
          return parties.join("\n\n");
        });
        return text(out);
      } catch (e) {
        return fail(e);
      }
    },
  );

  server.registerTool(
    "modifier",
    {
      title: "Modifier le coffre",
      description:
        "Applique une liste d'opérations (créer, écrire, remplacer du texte, mettre à jour des propriétés, ajouter une ligne dans une section, renommer avec mise à jour des liens, supprimer), puis les envoie vers les appareils de Stive en arrière-plan (moins d'une minute). Grouper toutes les écritures d'une dictée dans un seul appel. Les opérations s'appliquent dans l'ordre ; en cas d'erreur, celles déjà faites sont quand même envoyées et l'erreur est signalée.",
      inputSchema: { operations: z.array(Operation).min(1).max(50) },
      annotations: { readOnlyHint: false, destructiveHint: true },
    },
    async ({ operations }) => {
      const done: string[] = [];
      try {
        await pret();
        await exclusive(async () => {
          if (ageSynchro() >= FRAICHEUR_ECRITURE_MS) await sync();
          // Statut avant écriture : une note qui devient « Validé » sans preuve est refusée.
          const touchees = new Set<string>();
          for (const o of operations) {
            for (const c of [o.chemin, o.nouveau_chemin]) if (c) touchees.add(await resolveInVault(c).catch(() => ""));
          }
          const avant = new Map<string, boolean>();
          for (const abs of touchees) {
            avant.set(abs, Boolean(abs && abs.endsWith(".md") && existsSync(abs) && estValidee(parseProps(await readText(abs)))));
          }
          for (const o of operations) {
            // Un renommage garde le statut d'origine.
            if (o.chemin && o.nouveau_chemin) {
              const a = await resolveInVault(o.chemin).catch(() => "");
              const b = await resolveInVault(o.nouveau_chemin).catch(() => "");
              if (b) avant.set(b, avant.get(a) ?? false);
            }
          }
          try {
            for (const o of operations) done.push(await applyOp(o));
          } finally {
            for (const abs of touchees) {
              const msg = abs ? await declasserSiNonProuvee(abs, avant.get(abs) ?? false).catch(() => null) : null;
              if (msg) done.push(msg);
            }
          }
        });
        return text(`Écrit. Envoi vers Obsidian en cours (moins d'une minute).\n${done.map((l) => `- ${l}`).join("\n")}`);
      } catch (e) {
        return fail(`${e instanceof Error ? e.message : e}\nDéjà appliqué (envoi vers Obsidian en cours) :\n${done.map((l) => `- ${l}`).join("\n") || "(rien)"}`);
      } finally {
        // Envoi vers Obsidian après la réponse (~25 s) : la requête n'attend pas.
        rafraichirEnFond(0);
      }
    },
  );

  return server;
}

export { CRM_ROOT };
