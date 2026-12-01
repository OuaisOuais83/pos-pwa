// Consultation en lecture seule du dossier des conditions générales :
// https://<projet>.vercel.app/p/<CLE_DE_PARTAGE>
// La clé de partage est distincte de celle du connecteur et ne donne accès
// qu'au dossier partagé (voir lib/partage.ts). Sans elle, 404.
import type { IncomingMessage, ServerResponse } from "node:http";
import { timingSafeEqual, randomBytes } from "node:crypto";
import { aJour, lister, lireNote, ouvrirPdf, chercher } from "../lib/partage.js";
import { page } from "../lib/partage-page.js";

export const config = { maxDuration: 300 };

/** Une ou plusieurs clés, séparées par des virgules : retirer une clé coupe l'accès de son porteur. */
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

const un = (v: string | string[] | undefined) => (Array.isArray(v) ? v[0] : v);

function refuser(res: ServerResponse) {
  res.statusCode = 404;
  res.setHeader("Content-Type", "text/plain; charset=utf-8");
  res.end("Not found");
}

function envoyer(res: ServerResponse, data: unknown) {
  res.statusCode = 200;
  res.setHeader("Content-Type", "application/json; charset=utf-8");
  res.end(JSON.stringify(data));
}

export default async function handler(req: IncomingMessage & { query?: Record<string, string | string[]> }, res: ServerResponse) {
  res.setHeader("X-Robots-Tag", "noindex, nofollow, noarchive");
  res.setHeader("Cache-Control", "private, no-store");
  res.setHeader("Referrer-Policy", "no-referrer");
  res.setHeader("X-Content-Type-Options", "nosniff");
  if (!cleValide(un(req.query?.k))) return refuser(res);
  if (req.method !== "GET" && req.method !== "HEAD") {
    res.statusCode = 405;
    res.setHeader("Allow", "GET");
    res.end();
    return;
  }
  const op = un(req.query?.op) ?? "";
  try {
    if (op === "") {
      const nonce = randomBytes(16).toString("base64");
      res.statusCode = 200;
      res.setHeader("Content-Type", "text/html; charset=utf-8");
      res.setHeader(
        "Content-Security-Policy",
        `default-src 'none'; script-src 'nonce-${nonce}'; style-src 'unsafe-inline'; connect-src 'self'; img-src data:; base-uri 'none'; form-action 'none'; frame-ancestors 'none'`,
      );
      res.end(page(nonce));
      return;
    }
    await aJour();
    if (op === "index") return envoyer(res, { documents: await lister() });
    if (op === "note") {
      const note = await lireNote(un(req.query?.f) ?? "");
      return note ? envoyer(res, note) : refuser(res);
    }
    if (op === "q") return envoyer(res, { resultats: await chercher(un(req.query?.s)) });
    if (op === "pdf") {
      const pdf = await ouvrirPdf(un(req.query?.f) ?? "");
      if (!pdf) return refuser(res);
      res.statusCode = 200;
      res.setHeader("Content-Type", "application/pdf");
      res.setHeader("Content-Length", String(pdf.taille));
      res.setHeader("Content-Disposition", `inline; filename*=UTF-8''${encodeURIComponent(pdf.nom)}`);
      pdf.flux.on("error", () => res.destroy());
      pdf.flux.pipe(res);
      return;
    }
    return refuser(res);
  } catch {
    res.statusCode = 503;
    res.setHeader("Content-Type", "application/json; charset=utf-8");
    res.end(JSON.stringify({ erreur: "Documents momentanément indisponibles. Réessayez dans une minute." }));
  }
}
