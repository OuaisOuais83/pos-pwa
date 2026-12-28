// Partage en lecture seule d'un seul dossier du coffre (les conditions générales
// et leurs fiches), pour une personne qui n'a accès à rien d'autre.
//
// Trois barrières indépendantes :
//  1. une copie du coffre propre à ce partage, en téléchargement seul, qui
//     n'emporte pas les dossiers du CRM ni les dossiers personnels ;
//  2. tout chemin demandé est résolu puis vérifié : hors du dossier partagé, refus ;
//  3. aucune fonction de ce fichier n'écrit dans le coffre.
import { execFile } from "node:child_process";
import { promises as fs, existsSync, createReadStream } from "node:fs";
import type { ReadStream } from "node:fs";
import path from "node:path";
import { createRequire } from "node:module";
import { marked } from "marked";
import { splitFrontmatter, parseProps, stripAccents } from "./markdown.js";
import { estTranscription } from "./repondre.js";

const require = createRequire(import.meta.url);

import { waitUntil } from "@vercel/functions";
import { sauver, restaurer, empreinte } from "./instantane.js";
const BASE = process.env.PARTAGE_TMP_DIR || "/tmp/obsidian-partage";
const VAULT = path.join(BASE, "vault");
const CONFIG_HOME = path.join(BASE, "config");

/** Racine du partage, et seuls sous-dossiers visibles (pas de clients, pas de perso). */
export const SHARED = "CRM GPM";
export const DOSSIERS = ["Métier", "Playbook"];

/** Dossiers que la copie de partage ne télécharge même pas. */
const NON_TELECHARGES = [
  "Garde-robe",
  "CRM GPM/Briefs",
  "CRM GPM/Contacts",
  "CRM GPM/Structures",
  "CRM GPM/Formation",
  "CRM GPM/Inbox",
  "CRM GPM/Mantras",
  "CRM GPM/Revues",
  "CRM GPM/Templates",
  "CRM GPM/Vues",
  "CRM GPM/_système",
  "CRM GPM/Échanges",
  "CRM GPM/Échéances",
];

const FRAICHEUR_MS = 3 * 60_000;
let pret = false;
let derniereSynchro = 0;
let file: Promise<unknown> = Promise.resolve();

function seul<T>(fn: () => Promise<T>): Promise<T> {
  const run = file.then(fn, fn);
  file = run.catch(() => undefined);
  return run;
}

async function ecrireConfig() {
  const raw = process.env.OB_SYNC_CONFIG;
  if (!raw) throw new Error("Partage non configuré.");
  const cfg = JSON.parse(Buffer.from(raw, "base64").toString("utf8")) as Record<string, unknown>;
  const root = process.platform === "linux" ? path.join(CONFIG_HOME, "obsidian-headless") : path.join(BASE, ".obsidian-headless");
  const dir = path.join(root, "sync", String(cfg.vaultId));
  await fs.mkdir(dir, { recursive: true });
  const full = {
    ...cfg,
    vaultPath: VAULT,
    deviceName: "Partage lecture seule",
    syncMode: "pull-only", // ne renvoie jamais rien vers le coffre
    conflictStrategy: "merge",
    allowTypes: ["pdf"],
    ignoreFolders: NON_TELECHARGES,
  };
  await fs.writeFile(path.join(dir, "config.json"), JSON.stringify(full, null, 2));
}

function lancerSynchro(timeout: number): Promise<void> {
  if (!process.env.OBSIDIAN_AUTH_TOKEN) throw new Error("Partage non configuré.");
  const cli = require.resolve("obsidian-headless/cli.js");
  return new Promise((resolve, reject) => {
    execFile(
      process.execPath,
      [cli, "sync", "--path", VAULT],
      { env: { ...process.env, XDG_CONFIG_HOME: CONFIG_HOME, HOME: BASE }, timeout, maxBuffer: 20 * 1024 * 1024 },
      (err, stdout, stderr) => {
        if (err || !/Fully synced/.test(`${stdout}\n${stderr}`)) reject(new Error("Synchronisation impossible pour le moment."));
        else resolve();
      },
    );
  });
}

function dossierEtat(): string {
  const cfg = JSON.parse(Buffer.from(process.env.OB_SYNC_CONFIG ?? "", "base64").toString("utf8")) as Record<string, unknown>;
  const root = process.platform === "linux" ? path.join(CONFIG_HOME, "obsidian-headless") : path.join(BASE, ".obsidian-headless");
  return path.join(root, "sync", String(cfg.vaultId));
}

let empreinteEnvoyee = "";
async function sauverSiChange(): Promise<void> {
  const e = await empreinte(VAULT);
  if (e === empreinteEnvoyee) return;
  await sauver("partage", BASE, [VAULT, dossierEtat()]);
  empreinteEnvoyee = e;
}

async function synchroniser(): Promise<void> {
  try {
    await lancerSynchro(120_000);
    derniereSynchro = Date.now();
    await sauverSiChange().catch(() => undefined);
  } catch {
    // La copie déjà présente reste lisible si la mise à jour échoue.
  }
}

let enFond: Promise<void> | null = null;

/**
 * Garantit une copie de partage sur l'instance (copie Blob si elle existe, sinon
 * téléchargement complet), puis la rafraîchit en arrière-plan si elle a plus
 * de quelques minutes : la requête n'attend jamais une synchro (~25 s).
 */
export async function aJour(attendre = false): Promise<void> {
  if (process.env.PARTAGE_LOCAL === "1") return; // essais hors ligne sur une copie locale
  if (!pret) {
    await seul(async () => {
      if (pret) return;
      await fs.mkdir(VAULT, { recursive: true });
      await ecrireConfig();
      if (await restaurer("partage", BASE).catch(() => false)) {
        empreinteEnvoyee = await empreinte(VAULT);
        derniereSynchro = 0;
      } else {
        await lancerSynchro(240_000);
        derniereSynchro = Date.now();
        await sauverSiChange().catch(() => undefined);
      }
      pret = true;
    });
  }
  if (Date.now() - derniereSynchro < FRAICHEUR_MS) return;
  if (!enFond) {
    enFond = seul(synchroniser).finally(() => {
      enFond = null;
    });
    if (!attendre) waitUntil(enFond);
  }
  if (attendre) await enFond;
}

const nfc = (s: string) => s.normalize("NFC");

/** Descend dans le coffre segment par segment, sans dépendre de la forme des accents sur le disque. */
async function descendre(depart: string, rel: string): Promise<string | null> {
  let cur = depart;
  for (const part of rel.split("/").filter(Boolean)) {
    if (part === "." || part === ".." || part.startsWith(".")) return null;
    if (!existsSync(cur)) return null;
    const want = nfc(part);
    const match = (await fs.readdir(cur)).find((n) => nfc(n) === want);
    if (!match) return null;
    cur = path.join(cur, match);
  }
  return cur;
}

async function racine(): Promise<string> {
  const abs = await descendre(VAULT, SHARED);
  if (!abs) throw new Error("Dossier partagé introuvable.");
  return fs.realpath(abs);
}

/**
 * Chemin absolu d'un fichier du dossier partagé, ou null. Le chemin est donné
 * relativement au dossier partagé ; tout ce qui en sort est refusé, y compris
 * par lien symbolique.
 */
export async function resoudre(rel: unknown): Promise<string | null> {
  if (typeof rel !== "string" || !rel || rel.length > 400 || rel.includes("\0") || rel.includes("\\")) return null;
  if (!/\.(md|pdf)$/i.test(rel)) return null;
  const root = await racine();
  const abs = await descendre(root, rel);
  if (!abs) return null;
  let real: string;
  try {
    real = await fs.realpath(abs);
  } catch {
    return null;
  }
  if (!real.startsWith(root + path.sep)) return null;
  const premier = nfc(path.relative(root, real).split(path.sep)[0]);
  if (!DOSSIERS.includes(premier)) return null;
  const st = await fs.stat(real);
  return st.isFile() ? real : null;
}

async function parcourir(dir: string, root: string, out: string[] = []): Promise<string[]> {
  for (const e of await fs.readdir(dir, { withFileTypes: true })) {
    if (e.name.startsWith(".") || e.isSymbolicLink()) continue;
    const p = path.join(dir, e.name);
    if (e.isDirectory()) await parcourir(p, root, out);
    else if (/\.(md|pdf)$/i.test(e.name)) out.push(nfc(path.relative(root, p).split(path.sep).join("/")));
  }
  return out;
}

export type Entree = { chemin: string; titre: string; dossier: string; genre: "note" | "pdf"; maturite?: string; type?: string; taille?: number };

export async function lister(): Promise<Entree[]> {
  const root = await racine();
  const out: Entree[] = [];
  const tous: string[] = [];
  for (const d of DOSSIERS) {
    const abs = await descendre(root, d);
    if (abs) await parcourir(abs, root, tous);
  }
  for (const rel of tous.sort((a, b) => a.localeCompare(b, "fr", { numeric: true }))) {
    const abs = path.join(root, rel);
    const dossier = rel.includes("/") ? rel.slice(0, rel.lastIndexOf("/")) : "";
    const nom = rel.slice(rel.lastIndexOf("/") + 1);
    if (/\.pdf$/i.test(rel)) {
      out.push({ chemin: rel, titre: nom.replace(/\.pdf$/i, ""), dossier, genre: "pdf", taille: (await fs.stat(abs)).size });
    } else {
      const props = parseProps(await fs.readFile(abs, "utf8"));
      out.push({
        chemin: rel,
        titre: nom.replace(/\.md$/i, ""),
        dossier,
        genre: "note",
        maturite: typeof props.maturite === "string" ? props.maturite : undefined,
        type: typeof props.type === "string" ? props.type : undefined,
      });
    }
  }
  return out;
}

const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

/** Remplace les liens [[...]] : cliquables s'ils visent le dossier partagé, texte simple sinon. */
function liens(md: string, parNom: Map<string, string>): string {
  return md.replace(/\[\[([^\]\n]+?)\]\]/g, (_m, inner: string) => {
    const [cibleBrute, ...reste] = inner.split(/\\?\|/);
    const alias = reste.join("|").trim();
    const [cible, ancre = ""] = cibleBrute.split("#");
    const nom = nfc(cible.trim().split("/").pop() ?? "");
    const texte = (alias || nom.replace(/\.pdf$/i, "")).replace(/[[\]]/g, "");
    const rel = parNom.get(nom.toLowerCase()) ?? parNom.get(`${nom.toLowerCase()}.md`);
    if (!rel) return texte;
    if (/\.pdf$/i.test(rel)) {
      const page = ancre.match(/^page=(\d+)/)?.[1];
      return `[${texte}](#/pdf/${encodeURIComponent(rel)}${page ? `/${page}` : ""})`;
    }
    return `[${texte}](#/n/${encodeURIComponent(rel)})`;
  });
}

const ETIQUETTES: Record<string, string> = { quote: "Source", warning: "Attention", info: "À savoir", note: "Note", tip: "Conseil", question: "Question", important: "Important" };

export async function lireNote(rel: string): Promise<{ titre: string; html: string; proprietes: Record<string, string> } | null> {
  const abs = await resoudre(rel);
  if (!abs || !/\.md$/i.test(abs)) return null;
  const brut = nfc(await fs.readFile(abs, "utf8"));
  const { body } = splitFrontmatter(brut);
  const props = parseProps(brut);
  const parNom = new Map<string, string>();
  for (const e of await lister()) parNom.set(e.chemin.slice(e.chemin.lastIndexOf("/") + 1).toLowerCase(), e.chemin);

  // Tout HTML présent dans la note est neutralisé avant le rendu.
  let md = body.replace(/&/g, "&amp;").replace(/</g, "&lt;");
  md = liens(md, parNom);
  // Encadrés Obsidian « > [!quote] titre » : l'étiquette devient un intitulé.
  md = md.replace(/^(>\s*)\[!(\w+)\][+-]?[ \t]*(.*)$/gm, (_m, chevron: string, genre: string, titre: string) => {
    const label = ETIQUETTES[genre.toLowerCase()] ?? genre;
    return `${chevron}**${label}**${titre.trim() ? ` : ${titre.trim()}` : ""}  `;
  });
  let html = await marked.parse(md, { gfm: true, breaks: false });
  // Seuls les liens internes à la page et les liens web ordinaires restent actifs.
  html = html.replace(/<a href="([^"]*)"/g, (m, href: string) =>
    /^(#\/|https?:\/\/|mailto:)/i.test(href) ? (href.startsWith("#/") ? m : `<a rel="noopener noreferrer" target="_blank" href="${href}"`) : "<a",
  );
  const proprietes: Record<string, string> = {};
  for (const k of ["type", "produit", "contrat", "edition", "maturite", "date", "relecture_sens"]) {
    const v = props[k];
    if (typeof v === "string" || typeof v === "number") proprietes[k] = String(v);
  }
  return { titre: rel.slice(rel.lastIndexOf("/") + 1).replace(/\.md$/i, ""), html, proprietes };
}

export async function ouvrirPdf(rel: string): Promise<{ flux: ReadStream; taille: number; nom: string } | null> {
  const abs = await resoudre(rel);
  if (!abs || !/\.pdf$/i.test(abs)) return null;
  const st = await fs.stat(abs);
  return { flux: createReadStream(abs), taille: st.size, nom: path.basename(abs) };
}

export type Trouve = { chemin: string; titre: string; page?: number; extrait: string };

/** Recherche plein texte, sans tenir compte des accents ni de la casse, dans les notes du dossier partagé. */
export async function chercher(q: unknown): Promise<Trouve[]> {
  if (typeof q !== "string") return [];
  const besoin = stripAccents(nfc(q)).replace(/\s+/g, " ").trim().slice(0, 100);
  if (besoin.length < 2) return [];
  const root = await racine();
  const out: Trouve[] = [];
  const entrees = (await lister()).filter((e) => e.genre === "note");
  // Les fiches d'abord, le texte intégral des conditions générales ensuite.
  // Les transcriptions de formations (oral) en dernier.
  const rang = (e: Entree) => (estTranscription(`/${e.chemin}`) ? 2 : e.type === "texte-integral" ? 1 : 0);
  entrees.sort((a, b) => rang(a) - rang(b));
  for (const e of entrees) {
    const { body } = splitFrontmatter(nfc(await fs.readFile(path.join(root, e.chemin), "utf8")));
    let page: number | undefined;
    let n = 0;
    for (const ligne of body.split("\n")) {
      const p = ligne.match(/^## Page (\d+)/);
      if (p) page = Number(p[1]);
      const plat = stripAccents(ligne);
      const i = plat.indexOf(besoin);
      if (i === -1) continue;
      const net = ligne.replace(/\[\[[^\]|]*\|([^\]]*)\]\]/g, "$1").replace(/^[>\s#*-]+/, "").trim();
      const j = Math.max(0, stripAccents(net).indexOf(besoin));
      const debut = Math.max(0, j - 90);
      out.push({
        chemin: e.chemin,
        titre: e.titre,
        page: e.type === "texte-integral" ? page : undefined,
        extrait: (debut ? "…" : "") + net.slice(debut, debut + 240) + (debut + 240 < net.length ? "…" : ""),
      });
      if (++n >= 4 || out.length >= 60) break;
    }
    if (out.length >= 60) break;
  }
  return out;
}

export { esc };

/** Texte brut d'une note du dossier partagé (liens vers l'extérieur réduits à leur texte). */
export async function lireBrut(rel: string): Promise<string | null> {
  const abs = await resoudre(rel);
  if (!abs || !/\.md$/i.test(abs)) return null;
  const brut = nfc(await fs.readFile(abs, "utf8"));
  const noms = new Set((await lister()).map((e) => e.chemin.slice(e.chemin.lastIndexOf("/") + 1).toLowerCase()));
  return brut.replace(/\[\[([^\]\n]+?)\]\]/g, (m, inner: string) => {
    const cible = inner.split(/\\?\|/)[0].split("#")[0].trim().split("/").pop()!.toLowerCase();
    if (noms.has(cible) || noms.has(`${cible}.md`)) return m;
    const alias = inner.split(/\\?\|/)[1];
    return (alias ?? cible).trim();
  });
}

export async function cheminPdf(rel: string): Promise<string | null> {
  const abs = await resoudre(rel);
  return abs && /\.pdf$/i.test(abs) ? abs : null;
}
