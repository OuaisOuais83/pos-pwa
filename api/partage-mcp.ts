// Connecteur MCP en lecture seule pour une collègue :
// https://<projet>.vercel.app/g/<CLE_DE_PARTAGE>/mcp
// Mêmes clés et même périmètre que la page de partage : le seul dossier des
// conditions générales et de leurs fiches. Aucun outil d'écriture.
import type { IncomingMessage, ServerResponse } from "node:http";
import { timingSafeEqual } from "node:crypto";
import { z } from "zod";
import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StreamableHTTPServerTransport } from "@modelcontextprotocol/sdk/server/streamableHttp.js";
import { aJour, lister, lireBrut, chercher, cheminPdf } from "../lib/partage.js";
import { readPdf } from "../lib/pdf.js";
import { classer } from "../lib/repondre.js";

export const config = { maxDuration: 300 };

function cleValide(given: string | undefined): boolean {
  if (!given) return false;
  const a = Buffer.from(given);
  let ok = false;
  for (const k of (process.env.PARTAGE_KEYS ?? "").split(",").map((s) => s.trim()).filter((s) => s.length >= 24)) {
    const b = Buffer.from(k);
    if (a.length === b.length && timingSafeEqual(a, b)) ok = true;
  }
  return ok;
}

const INSTRUCTIONS = `Bibliothèque GPM en lecture seule : produits (conditions générales, fiches sourcées, synthèses), caisses, profils clients, fiscalité, carte des moments de vie et Playbook commercial. Aucune donnée client.
- Chemins tels que donnés par \`lister\`, ex : « Métier/Produits GPM/Fiches CG/Accidents de la Vie/Accidents de la Vie 3 Exclusions.md », « Métier/Caisses/CARMF.md », « Playbook/Pitch/Pitch GPM 2 minutes.md ».
- Les synthèses, caisses, profils et le Playbook ne sont pas des fiches sourcées : pour un point contractuel, s’appuyer sur les fiches CG ou le PDF.
- MAIL D'ADHÉRENT / QUEL SERVICE : quand l'utilisateur colle un mail d'adhérent ou demande à quel service s'adresser (remboursement, devis, sinistre, RIB, résiliation, réclamation…), lire la note « Métier/Services GPM, quel mail pour quelle demande.md » et donner le bon service, la bonne adresse et un projet de réponse.
- RAPIDITÉ : pour toute question, appeler d'abord \`repondre\` avec la question : il renvoie directement les passages utiles (fiches avec citations et statut, textes intégraux avec page) et suffit le plus souvent. N'enchaîner \`chercher\`/\`lire\` que si nécessaire. Réponses courtes par défaut, en citant l'article et la page.
- Statut des fiches (propriété maturite) : « Validé » = citations contrôlées mot pour mot et testées sur des cas réels ; « À tester » ou « Brouillon » = le dire, et vérifier dans le PDF ou le texte intégral avant de répondre.
- FORMATIONS ENREGISTRÉES : « Métier/Formations enregistrées » contient des synthèses et les transcriptions de formations internes (RCP, prévoyance, assurance de prêt…). C'est de l'oral : le dire (« dit en formation le … »), jamais comme une source contractuelle. En cas d'écart, les fiches CG et le PDF priment et l'écart est signalé. Lire la synthèse d'abord, la transcription pour retrouver ce qui a été dit exactement.
- MONTANTS : n'annoncer aucun chiffre (montant, nombre de jours ou de séances, taux, fourchette, « probablement sous le seuil ») qui ne découle pas strictement du texte. Un calcul n'est permis que si chaque élément (base, durée, franchise, taux) est cité. Quand les CG ne fixent pas un mode de calcul (ex. valeur d'une demi-journée, taux d'une lésion non chiffrée au barème), le dire et renvoyer à la gestion GPM, sans estimation, même assortie d'une réserve.
- Les sections « Points ambigus » et « Ce que les CG ne disent pas » doivent être signalées, jamais tranchées.
- En cas de doute, le texte des conditions générales fait foi : le lire avec \`lire\` (PDF, paramètre \`pages\`) ou dans « Métier/Produits GPM/Textes intégraux ».`;

const txt = (s: string) => ({ content: [{ type: "text" as const, text: s }] });
const err = (s: string) => ({ ...txt(s), isError: true });

/** Textes des notes partagées, gardés 2 minutes (la copie ne change qu'à la synchro). */
let cache: { t: number; docs: { chemin: string; texte: string }[] } | null = null;
async function documents() {
  if (cache && Date.now() - cache.t < 10 * 60_000) return cache.docs;
  const docs = [];
  for (const e of await lister()) {
    if (!e.chemin.endsWith(".md")) continue;
    const t = await lireBrut(e.chemin);
    if (t) docs.push({ chemin: e.chemin, texte: t });
  }
  cache = { t: Date.now(), docs };
  return docs;
}

function serveur(): McpServer {
  const s = new McpServer({ name: "bibliotheque-gpm", version: "1.0.0" }, { instructions: INSTRUCTIONS });
  s.tool(
    "repondre",
    "À utiliser EN PREMIER pour toute question : prend la question en langage naturel et renvoie directement les sections les plus pertinentes (fiches CG avec citations et statut, synthèses, caisses, Playbook, textes intégraux des CG avec numéro de page). Suffit le plus souvent.",
    { question: z.string().min(3), max_sections: z.number().int().min(1).max(15).default(6) },
    async ({ question, max_sections }) => {
      await aJour();
      const docs = await documents();
      const out = classer(docs, question, max_sections);
      if (!out.sections.length) return txt(`Rien trouvé pour « ${question} ». Essayer \`chercher\` avec un mot précis.`);
      const blocs = out.sections.map(
        (x) => `### ${x.chemin} › ${x.titre}${x.page ? ` (PDF p. ${x.page})` : ""}${x.maturite ? ` [${x.maturite}]` : ""}\n${x.texte}`,
      );
      if (out.autres.length) blocs.push(`Autres documents pertinents : ${out.autres.join(" ; ")}`);
      return txt(blocs.join("\n\n"));
    },
  );
  s.tool("lister", "Liste les documents disponibles : fiches CG (avec leur statut), synthèses par produit, PDF et textes intégraux des conditions générales, caisses, profils, fiscalité, Playbook.", {}, async () => {
    await aJour();
    const docs = await lister();
    return txt(JSON.stringify(docs.map((d) => ({ chemin: d.chemin, genre: d.genre, maturite: d.maturite, type: d.type })), null, 1));
  });
  s.tool(
    "lire",
    "Lit une ou plusieurs notes (Markdown complet), ou le texte d'un PDF de conditions générales (paramètre pages pour les longs documents).",
    { chemins: z.array(z.string()).min(1).max(15), pages: z.string().optional().describe("Pour un PDF : « 3 », « 2-5 », « 1,4-6 »") },
    async ({ chemins, pages }) => {
      await aJour();
      const out: string[] = [];
      for (const c of chemins) {
        if (/\.pdf$/i.test(c)) {
          const abs = await cheminPdf(c);
          out.push(abs ? `### ${c}\n${await readPdf(abs, pages, 60_000)}` : `### ${c}\nIntrouvable dans la bibliothèque.`);
        } else {
          const md = await lireBrut(c);
          out.push(md ? `### ${c}\n${md}` : `### ${c}\nIntrouvable dans la bibliothèque.`);
        }
      }
      return txt(out.join("\n\n"));
    },
  );
  s.tool(
    "chercher",
    "Recherche plein texte, sans tenir compte des accents ni de la casse, dans les fiches et le texte intégral des conditions générales (page indiquée pour le texte intégral).",
    { texte: z.string().min(2) },
    async ({ texte }) => {
      await aJour();
      const r = await chercher(texte);
      return r.length ? txt(JSON.stringify(r, null, 1)) : txt(`Aucun résultat pour « ${texte} ».`);
    },
  );
  return s;
}

export default async function handler(req: IncomingMessage & { body?: unknown; query?: Record<string, string | string[]> }, res: ServerResponse) {
  // Réveil par la tâche planifiée Vercel : garde la copie partagée chaude. Aucune donnée renvoyée.
  if (req.query?.reveil === "1" && req.method === "GET") {
    await aJour(true).catch(() => undefined);
    cache = null;
    await documents().catch(() => undefined); // prépare la recherche de `repondre`
    res.statusCode = 204;
    res.end();
    return;
  }
  const k = req.query?.k;
  if (!cleValide(Array.isArray(k) ? k[0] : k)) {
    res.statusCode = 404;
    res.end("Not found");
    return;
  }
  if (req.method !== "POST") {
    res.statusCode = 405;
    res.setHeader("Allow", "POST");
    res.end(JSON.stringify({ jsonrpc: "2.0", error: { code: -32000, message: "Method not allowed" }, id: null }));
    return;
  }
  try {
    const server = serveur();
    const transport = new StreamableHTTPServerTransport({ sessionIdGenerator: undefined, enableJsonResponse: true });
    res.on("close", () => {
      transport.close();
      server.close();
    });
    await server.connect(transport);
    await transport.handleRequest(req, res, req.body);
  } catch {
    if (!res.headersSent) {
      res.statusCode = 503;
      res.end(JSON.stringify({ jsonrpc: "2.0", error: { code: -32000, message: "Bibliothèque momentanément indisponible." }, id: null }));
    }
  }
}
