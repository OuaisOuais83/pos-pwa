// Point d'entrée Vercel : https://<projet>.vercel.app/<CLE_CONNECTEUR>/mcp
// La clé secrète dans l'adresse protège le coffre : sans elle, 404.
import type { IncomingMessage, ServerResponse } from "node:http";
import { timingSafeEqual } from "node:crypto";
import { StreamableHTTPServerTransport } from "@modelcontextprotocol/sdk/server/streamableHttp.js";
import { buildServer } from "../lib/server.js";
import { exclusive, syncSiAncien, walk, VAULT_DIR } from "../lib/vault.js";
import { promises as fs } from "node:fs";

async function statsCoffre(): Promise<string> {
  let md = 0, pdf = 0, mdKo = 0, pdfKo = 0;
  for (const f of await walk(VAULT_DIR)) {
    const k = (await fs.stat(f)).size / 1024;
    if (f.endsWith(".pdf")) { pdf++; pdfKo += k; } else { md++; mdKo += k; }
  }
  return `md=${md} (${Math.round(mdKo)} Ko) pdf=${pdf} (${Math.round(pdfKo)} Ko)`;
}

export const config = { maxDuration: 300 };

function keyOk(given: string | undefined): boolean {
  const expected = process.env.CONNECTOR_KEY;
  if (!expected || !given) return false;
  const a = Buffer.from(given);
  const b = Buffer.from(expected);
  return a.length === b.length && timingSafeEqual(a, b);
}

export default async function handler(req: IncomingMessage & { body?: unknown; query?: Record<string, string | string[]> }, res: ServerResponse) {
  // Réveil par la tâche planifiée Vercel (vercel.json, crons) : garde une instance
  // chaude avec le coffre déjà téléchargé. Ne renvoie aucune donnée.
  if (req.query?.reveil === "1" && req.method === "GET") {
    const t0 = Date.now();
    await exclusive(() => syncSiAncien(60_000)).catch(() => undefined);
    res.setHeader("X-Duree-Ms", String(Date.now() - t0));
    res.setHeader("X-Stats", await statsCoffre().catch(() => "?"));
    res.statusCode = 204;
    res.end();
    return;
  }
  const k = req.query?.k;
  if (!keyOk(Array.isArray(k) ? k[0] : k)) {
    res.statusCode = 404;
    res.end("Not found");
    return;
  }
  if (req.method === "GET" || req.method === "DELETE") {
    // Mode sans session : pas de flux SSE persistant.
    res.statusCode = 405;
    res.setHeader("Allow", "POST");
    res.end(JSON.stringify({ jsonrpc: "2.0", error: { code: -32000, message: "Method not allowed" }, id: null }));
    return;
  }
  const server = buildServer();
  const transport = new StreamableHTTPServerTransport({ sessionIdGenerator: undefined, enableJsonResponse: true });
  res.on("close", () => {
    transport.close();
    server.close();
  });
  await server.connect(transport);
  await transport.handleRequest(req, res, req.body);
}
