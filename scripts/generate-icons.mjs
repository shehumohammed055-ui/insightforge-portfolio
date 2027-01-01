// Generates PNG icons from app/icon.svg (Apple touch icon + manifest icons).
// Run: node scripts/generate-icons.mjs
import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";

const root = process.cwd();
const svg = fs.readFileSync(path.join(root, "app", "icon.svg"));
const iconsDir = path.join(root, "public", "icons");
fs.mkdirSync(iconsDir, { recursive: true });

const targets = [
  { file: path.join(root, "app", "apple-icon.png"), size: 180 },
  { file: path.join(iconsDir, "icon-192.png"), size: 192 },
  { file: path.join(iconsDir, "icon-512.png"), size: 512 },
];

for (const { file, size } of targets) {
  await sharp(svg, { density: 384 }).resize(size, size).png().toFile(file);
  console.log(`wrote ${path.relative(root, file)} (${size}x${size})`);
}
