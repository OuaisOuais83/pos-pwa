const { pdfPages } = await import("/home/user/pos-pwa/lib/pdf.ts");
const p = await pdfPages(process.argv[2]);
let out = "";
p.forEach((t, i) => (out += `--- page ${i + 1} ---\n${t}\n`));
await (await import("node:fs")).promises.writeFile(process.argv[3], out);
console.log(p.length, "pages");
