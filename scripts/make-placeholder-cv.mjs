// Creates a small placeholder CV PDF at public/cv/Placeholder-Name-CV.pdf.
// Replace that file with a real CV (same name, or update content/site.ts).
// Run: node scripts/make-placeholder-cv.mjs
import fs from "node:fs";
import path from "node:path";

const outPath = path.join(process.cwd(), "public", "cv", "Placeholder-Name-CV.pdf");
fs.mkdirSync(path.dirname(outPath), { recursive: true });

const lines = [
  { text: "Placeholder CV", size: 24, font: "F1", y: 780 },
  { text: "Replace public/cv/Placeholder-Name-CV.pdf with your real CV.", size: 12, font: "F2", y: 748 },
  { text: "Then update content/site.ts (cv.file, cv.downloadName, cv.updatedOn).", size: 12, font: "F2", y: 730 },
  { text: "This placeholder exists only so the Download CV button works.", size: 12, font: "F2", y: 712 },
];

const escapePdfText = (value) =>
  value.replace(/\\/g, "\\\\").replace(/\(/g, "\\(").replace(/\)/g, "\\)");

const contentStream = [
  "BT",
  ...lines.flatMap((line) => [
    `/${line.font} ${line.size} Tf`,
    `60 ${line.y} Td`,
    `(${escapePdfText(line.text)}) Tj`,
  ]),
  "ET",
].join("\n");

const objects = [
  "<< /Type /Catalog /Pages 2 0 R >>",
  "<< /Type /Pages /Kids [3 0 R] /Count 1 >>",
  "<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Resources << /Font << /F1 4 0 R /F2 5 0 R >> >> /Contents 6 0 R >>",
  "<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold >>",
  "<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>",
  `<< /Length ${Buffer.byteLength(contentStream, "latin1")} >>\nstream\n${contentStream}\nendstream`,
];

let pdf = "%PDF-1.4\n";
const offsets = [0];
objects.forEach((body, index) => {
  offsets.push(Buffer.byteLength(pdf, "latin1"));
  pdf += `${index + 1} 0 obj\n${body}\nendobj\n`;
});

const xrefOffset = Buffer.byteLength(pdf, "latin1");
pdf += `xref\n0 ${objects.length + 1}\n0000000000 65535 f \n`;
for (let i = 1; i <= objects.length; i += 1) {
  pdf += `${String(offsets[i]).padStart(10, "0")} 00000 n \n`;
}
pdf += `trailer\n<< /Size ${objects.length + 1} /Root 1 0 R >>\nstartxref\n${xrefOffset}\n%%EOF\n`;

fs.writeFileSync(outPath, Buffer.from(pdf, "latin1"));
console.log(`wrote ${path.relative(process.cwd(), outPath)} (${fs.statSync(outPath).size} bytes)`);
