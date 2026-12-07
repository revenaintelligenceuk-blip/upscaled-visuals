// Makes smaller WebP copies of the work images, for faster phones:
//   npm run work-images
// For public/work/<name>.jpg it writes <name>-800.webp and <name>-1600.webp.
// The JPG stays as the fallback. Run it again whenever a work image changes.
import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";

const dir = path.resolve(import.meta.dirname, "..", "public", "work");
for (const file of fs.readdirSync(dir).filter((f) => f.endsWith(".jpg"))) {
  const name = file.replace(/\.jpg$/, "");
  for (const width of [800, 1600]) {
    const out = path.join(dir, `${name}-${width}.webp`);
    await sharp(path.join(dir, file)).resize({ width, withoutEnlargement: false }).webp({ quality: 78 }).toFile(out);
    console.log(`${path.basename(out)} ${(fs.statSync(out).size / 1024).toFixed(0)} KB`);
  }
}
