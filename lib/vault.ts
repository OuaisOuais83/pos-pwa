// Accès au coffre Obsidian via Obsidian Headless (client Sync officiel).
// Le coffre est copié dans /tmp à la première requête d'une instance, puis
// chaque appel d'outil fait une synchro incrémentale (quelques secondes).
import { execFile } from "node:child_process";
import { promises as fs, existsSync } from "node:fs";
import path from "node:path";
import { createRequire } from "node:module";
import { waitUntil } from "@vercel/functions";
import { sauver, restaurer, empreinte } from "./instantane.js";

const require = createRequire(import.meta.url);

const BASE = process.env.VAULT_TMP_DIR || "/tmp/obsidian-connecteur";
export const VAULT_DIR = path.join(BASE, "vault");
const CONFIG_HOME = path.join(BASE, "config");

let initialised = false;
let derniereSynchro = 0;
let modeLecture = false;
let queue: Promise<unknown> = Promise.resolve();

/** Exécute les opérations sur le coffre l'une après l'autre (pas de synchro concurrente). */
export function exclusive<T>(fn: () => Promise<T>): Promise<T> {
  const run = queue.then(fn, fn);
  queue = run.catch(() => undefined);
  return run;
}

function syncConfig(): Record<string, unknown> {
  const raw = process.env.OB_SYNC_CONFIG;
  if (!raw) throw new Error("Variable OB_SYNC_CONFIG absente : le connecteur n'est pas configuré.");
  return JSON.parse(Buffer.from(raw, "base64").toString("utf8"));
}

/** Dossier d'état du client de synchro (state.db) pour ce coffre. */
function dossierEtat(): string {
  // Même emplacement que le CLI : $XDG_CONFIG_HOME/obsidian-headless sous Linux, ~/.obsidian-headless ailleurs.
  const root = process.platform === "linux" ? path.join(CONFIG_HOME, "obsidian-headless") : path.join(BASE, ".obsidian-headless");
  return path.join(root, "sync", String(syncConfig().vaultId));
}

async function writeConfig(mode: "pull-only" | "bidirectional") {
  const cfg = syncConfig();
  const dir = dossierEtat();
  await fs.mkdir(dir, { recursive: true });
  const full = {
    ...cfg,
    vaultPath: VAULT_DIR,
    deviceName: "Claude connecteur",
    syncMode: mode,
    conflictStrategy: "merge",
    allowTypes: ["pdf"], // .md, .base, .canvas et PDF : pas d'images, d'audio ni de vidéo
  };
  await fs.writeFile(path.join(dir, "config.json"), JSON.stringify(full, null, 2));
}

function runSync(timeout = 120_000): Promise<string> {
  if (!process.env.OBSIDIAN_AUTH_TOKEN) {
    throw new Error("Variable OBSIDIAN_AUTH_TOKEN absente : le connecteur n'est pas configuré.");
  }
  const cli = require.resolve("obsidian-headless/cli.js");
  return new Promise((resolve, reject) => {
    execFile(
      process.execPath,
      [cli, "sync", "--path", VAULT_DIR],
      {
        env: { ...process.env, XDG_CONFIG_HOME: CONFIG_HOME, HOME: BASE },
        timeout,
        maxBuffer: 20 * 1024 * 1024,
      },
      (err, stdout, stderr) => {
        const out = `${stdout}\n${stderr}`;
        if (err || !/Fully synced/.test(out)) {
          const tail = out.trim().split("\n").slice(-8).join("\n");
          reject(new Error(`Échec de la synchro Obsidian : ${err?.message ?? ""}\n${tail}`));
        } else resolve(out);
      },
    );
  });
}

const INSTANTANE = "coffre";
/** Diagnostic : comment l'instance a obtenu sa copie, et en combien de temps. */
export const diag = { mode: "", ms: 0, erreur: "", synchro: "", synchroMs: 0 };
let empreinteEnvoyee = "";

/** Envoie une copie du coffre si son contenu a changé depuis le dernier envoi. */
async function sauverSiChange(): Promise<void> {
  const e = await empreinte(VAULT_DIR);
  if (e === empreinteEnvoyee) return;
  await sauver(INSTANTANE, BASE, [VAULT_DIR, dossierEtat()]);
  empreinteEnvoyee = e;
}

/** Première mise en place d'une instance : copie Blob si elle existe, sinon téléchargement complet. */
async function initialiser(): Promise<void> {
  const t0 = Date.now();
  await fs.mkdir(VAULT_DIR, { recursive: true });
  const restauree = await restaurer(INSTANTANE, BASE).catch((e) => {
    diag.erreur = String(e?.message ?? e).slice(0, 150);
    return false;
  });
  diag.ms = Date.now() - t0;
  diag.mode = restauree ? "blob" : "obsidian";
  if (restauree) {
    empreinteEnvoyee = await empreinte(VAULT_DIR);
    // Première synchro après restauration en lecture seule : un écart entre la
    // copie et le coffre ne doit jamais partir comme une suppression.
    await writeConfig("pull-only");
    modeLecture = true;
    initialised = true;
    derniereSynchro = 0; // la copie peut dater de quelques minutes : synchro en arrière-plan
    return;
  }
  // Instance neuve sans copie : premier téléchargement en lecture seule, pour
  // qu'un dossier vide ne soit jamais pris pour des suppressions.
  await writeConfig("pull-only");
  await runSync(240_000);
  await writeConfig("bidirectional");
  // Dossiers de base du CRM : recréés s'ils manquent (envoyés à la synchro suivante).
  for (const d of ["Contacts", "Échanges", "Échéances", "Structures"]) {
    await fs.mkdir(path.join(VAULT_DIR, "CRM GPM", d), { recursive: true });
  }
  initialised = true;
  derniereSynchro = 0; // synchro suivante en arrière-plan : envoie les dossiers recréés
  await sauverSiChange().catch((e) => {
    diag.erreur = `sauvegarde: ${String(e?.message ?? e).slice(0, 150)}`;
  });
}

/** Ramène le coffre à jour (et envoie les changements locaux en attente). À appeler dans `exclusive`. */
export async function sync(): Promise<void> {
  if (!initialised) return initialiser();
  const t0 = Date.now();
  try {
    const out = await runSync();
    if (modeLecture) {
      // Copie restaurée alignée sur le coffre : on peut désormais envoyer.
      await writeConfig("bidirectional");
      modeLecture = false;
      const suite = await runSync();
      diag.synchro = "ok(lecture) " + out.trim().split("\n").slice(-3).join(" | ").slice(0, 150) + " || ok " + suite.trim().split("\n").slice(-3).join(" | ").slice(0, 150);
    } else diag.synchro = "ok " + out.trim().split("\n").slice(-3).join(" | ").slice(0, 200);
  } catch (e) {
    diag.synchro = "échec " + String((e as Error)?.message ?? e).slice(-300);
    throw e;
  } finally {
    diag.synchroMs = Date.now() - t0;
  }
  derniereSynchro = Date.now();
  await sauverSiChange().catch(() => undefined);
}

/** Garantit qu'une copie du coffre est présente sur l'instance (rapide si la copie Blob existe). */
export async function pret(): Promise<void> {
  if (initialised) return;
  await exclusive(async () => {
    if (!initialised) await initialiser();
  });
}

/** Âge de la dernière synchro réussie, en ms. */
export function ageSynchro(): number {
  return Date.now() - derniereSynchro;
}

let enFond: Promise<void> | null = null;
let aRelancer = false;

/**
 * Lance une synchro en arrière-plan si la dernière a plus de `maxAgeMs`, sans
 * la faire attendre à la requête en cours : une synchro Obsidian prend ~25 s
 * même quand rien n'a changé.
 */
export function rafraichirEnFond(maxAgeMs: number): void {
  if (initialised && ageSynchro() < maxAgeMs) return;
  if (enFond) {
    // Une synchro tourne déjà mais a pu démarrer avant une écriture : on en refera une après.
    if (maxAgeMs === 0) aRelancer = true;
    return;
  }
  enFond = exclusive(() => sync())
    .catch(() => undefined)
    .finally(() => {
      enFond = null;
      if (aRelancer) {
        aRelancer = false;
        rafraichirEnFond(0);
      }
    });
  waitUntil(enFond);
}

/** Pour la tâche planifiée : synchro attendue si la dernière a plus de `maxAgeMs`. */
export async function syncSiAncien(maxAgeMs: number): Promise<void> {
  await pret();
  if (ageSynchro() < maxAgeMs) return;
  await exclusive(async () => {
    if (ageSynchro() >= maxAgeMs) await sync();
  });
}

/**
 * Résout un chemin relatif au coffre, en refusant toute sortie du coffre.
 * Les accents peuvent être encodés différemment (NFC/NFD) entre la demande et
 * le disque : chaque segment existant est retrouvé par comparaison normalisée.
 */
export async function resolveInVault(rel: string): Promise<string> {
  const clean = rel.replace(/\\/g, "/").replace(/^\/+/, "").trim();
  const abs = path.resolve(VAULT_DIR, clean);
  if (abs !== VAULT_DIR && !abs.startsWith(VAULT_DIR + path.sep)) {
    throw new Error(`Chemin hors du coffre : ${rel}`);
  }
  const parts = path.relative(VAULT_DIR, abs).split(path.sep).filter(Boolean);
  if (parts.some((p) => p.startsWith("."))) {
    throw new Error(`Dossier système interdit : ${rel}`);
  }
  let cur = VAULT_DIR;
  for (const part of parts) {
    let next = path.join(cur, part);
    if (!existsSync(next) && existsSync(cur)) {
      const want = part.normalize("NFC").toLowerCase();
      const match = (await fs.readdir(cur)).find((n) => n.normalize("NFC").toLowerCase() === want);
      if (match) next = path.join(cur, match);
    }
    cur = next;
  }
  return cur;
}

export function toRel(abs: string): string {
  return path.relative(VAULT_DIR, abs).split(path.sep).join("/");
}

export async function walk(dirAbs: string): Promise<string[]> {
  if (!existsSync(dirAbs)) return [];
  const out: string[] = [];
  for (const e of await fs.readdir(dirAbs, { withFileTypes: true })) {
    if (e.name.startsWith(".")) continue;
    const p = path.join(dirAbs, e.name);
    if (e.isDirectory()) out.push(...(await walk(p)));
    else out.push(p);
  }
  return out;
}

export async function readText(abs: string): Promise<string> {
  return fs.readFile(abs, "utf8");
}

export async function writeText(abs: string, content: string): Promise<void> {
  await fs.mkdir(path.dirname(abs), { recursive: true });
  await fs.writeFile(abs, content.normalize("NFC"), "utf8");
}
