// usage: npx tsx vdump.mts <pdf> <sortie>  → texte par page tel que l'extrait `verifier` (pdfPages)
import { promises as fs } from "node:fs";
const { pdfPages } = await import("/home/user/pos-pwa/lib/pdf.ts");
const pages: string[] = await pdfPages(process.argv[2]);
await fs.writeFile(process.argv[3], pages.map((t, i) => `--- page ${i + 1} ---\n${t}\n`).join(""));
console.log(pages.length, "pages");
