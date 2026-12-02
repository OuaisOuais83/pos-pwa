// Copie instantanée d'un dossier local (coffre déjà téléchargé + état de synchro)
// dans un stockage Vercel Blob privé. Une instance neuve la récupère d'un bloc
// au lieu de retélécharger chaque fichier depuis Obsidian Sync (un aller-retour
// par fichier), puis ne synchronise plus que ce qui a changé depuis.
import { put, get } from "@vercel/blob";
import { promises as fs } from "node:fs";
import path from "node:path";
import { gzipSync, gunzipSync } from "node:zlib";

/** Fichiers à ne jamais copier : la configuration contient la clé de chiffrement. */
const EXCLUS = new Set(["config.json"]);

/** Fichiers et dossiers (les dossiers vides doivent aussi être recréés). */
async function tousLesFichiers(dir: string, avecDossiers = false): Promise<string[]> {
  const out: string[] = [];
  let entries;
  try {
    entries = await fs.readdir(dir, { withFileTypes: true });
  } catch {
    return out;
  }
  for (const e of entries) {
    const abs = path.join(dir, e.name);
    if (e.isDirectory()) {
      if (avecDossiers) out.push(abs + path.sep);
      out.push(...(await tousLesFichiers(abs, avecDossiers)));
    }
    else if (e.isFile() && !EXCLUS.has(e.name)) out.push(abs);
  }
  return out;
}

/** Empreinte des fichiers (chemin, taille, date) : sert à n'envoyer une copie que si quelque chose a changé. */
export async function empreinte(dir: string): Promise<string> {
  const parts: string[] = [];
  for (const f of (await tousLesFichiers(dir, true)).sort()) {
    if (f.endsWith(path.sep)) {
      parts.push(f);
      continue;
    }
    const st = await fs.stat(f);
    parts.push(`${f}|${st.size}|${Math.floor(st.mtimeMs)}`);
  }
  return parts.join("\n");
}

export function disponible(): boolean {
  return Boolean(process.env.BLOB_READ_WRITE_TOKEN);
}

/** Envoie le contenu de `dossiers` (tous sous `base`) sous le nom `nom`. */
export async function sauver(nom: string, base: string, dossiers: string[]): Promise<void> {
  if (!disponible()) return;
  const morceaux: Buffer[] = [];
  for (const d of dossiers) {
    for (const abs of await tousLesFichiers(d, true)) {
      const estDossier = abs.endsWith(path.sep);
      const rel = Buffer.from(path.relative(base, abs) + (estDossier ? "/" : ""), "utf8");
      const data = estDossier ? Buffer.alloc(0) : await fs.readFile(abs);
      const st = await fs.stat(abs);
      const tete = Buffer.alloc(16);
      tete.writeUInt32BE(rel.length, 0);
      tete.writeUInt32BE(data.length, 4);
      tete.writeDoubleBE(st.mtimeMs, 8); // dates conservées : sinon tout paraîtrait modifié
      morceaux.push(tete, rel, data);
    }
  }
  await put(`instantanes/${nom}.v2.bin`, gzipSync(Buffer.concat(morceaux), { level: 1 }), {
    access: "private",
    addRandomSuffix: false,
    allowOverwrite: true,
    contentType: "application/octet-stream",
  });
}

/** Restaure la copie `nom` sous `base`. Renvoie false s'il n'y en a pas. */
export async function restaurer(nom: string, base: string): Promise<boolean> {
  if (!disponible()) return false;
  let res;
  try {
    res = await get(`instantanes/${nom}.v2.bin`, { access: "private", useCache: false });
  } catch {
    return false;
  }
  if (!res || res.statusCode !== 200 || !res.stream) return false;
  const brut = gunzipSync(Buffer.from(await new Response(res.stream).arrayBuffer()));
  const racine = path.resolve(base);
  const dossiers: [string, number][] = [];
  let i = 0;
  while (i + 16 <= brut.length) {
    const lr = brut.readUInt32BE(i);
    const ld = brut.readUInt32BE(i + 4);
    const mtime = brut.readDoubleBE(i + 8);
    i += 16;
    const rel = brut.subarray(i, i + lr).toString("utf8");
    i += lr;
    const data = brut.subarray(i, i + ld);
    i += ld;
    const abs = path.resolve(racine, rel);
    if (!abs.startsWith(racine + path.sep)) continue; // jamais hors du dossier
    if (rel.endsWith("/")) {
      await fs.mkdir(abs, { recursive: true });
      dossiers.push([abs, mtime]);
      continue;
    }
    await fs.mkdir(path.dirname(abs), { recursive: true });
    await fs.writeFile(abs, data);
    await fs.utimes(abs, new Date(), new Date(mtime));
  }
  // Dates des dossiers en dernier (écrire un fichier change celle de son dossier), du plus profond au moins profond.
  for (const [abs, mtime] of dossiers.reverse()) await fs.utimes(abs, new Date(), new Date(mtime)).catch(() => undefined);
  return true;
}
