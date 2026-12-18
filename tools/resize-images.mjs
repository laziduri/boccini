// Astera / Boccini image resize script
// Run from the site's root folder (the one that contains /assets) after adding or replacing a bottle or photo:
//   npm install sharp@0.33     (anywhere outside the site, so node_modules is not published)
//   node tools/resize-images.mjs
// Give a replaced photo a new name or a new ?v= in the pages: these folders are cached for a week.
// It ONLY ADDS new files next to the originals. Nothing is overwritten or deleted.
import sharp from "sharp";
import { existsSync, statSync } from "node:fs";

const kb = (f) => (statSync(f).size / 1024).toFixed(0) + " KB";
const jobs = [];

// 1. Bottles (transparent WebP, 1400x2200 originals). Two smaller sizes:
//    -360  for product cards (shown at 180x284) and the home "vs" row (55x86)
//    -700  for the /products 3D shelf canvas (drawn at 700x1100) and product pages on phones
const bottles = ["am", "sb", "el", "or", "pdrn", "spirulina", "hyocean",
  "hydrating", "radiance", "hydromask", "cleanser", "marine", "azulene", "neugel"];
for (const id of bottles) {
  const src = `assets/bottles/${id}.webp`;
  if (!existsSync(src)) { console.warn("missing", src); continue; }
  for (const w of [360, 700]) {
    jobs.push([src, `assets/bottles/${id}-${w}.webp`, (s) =>
      s.resize({ width: w }).webp({ quality: 82, alphaQuality: 90, effort: 6, smartSubsample: true })]);
  }
}

// 2. Product-page glass backgrounds (shown full-bleed ~1460x1017): WebP copy at the same size
for (const id of ["am", "sb", "el", "or", "pdrn", "spirulina", "hyocean"]) {
  const src = `assets/bg/${id}.jpg`;
  if (existsSync(src)) jobs.push([src, `assets/bg/${id}.webp`, (s) =>
    s.resize({ width: 1600, withoutEnlargement: true }).webp({ quality: 74, effort: 6 })]);
}

// 3. Campaign photos on product pages (shown at ~650x810): 1300 px wide WebP
for (const id of ["am", "sb", "el", "or", "pdrn"]) {
  const src = `assets/campaign/${id}.jpg`;
  if (existsSync(src)) jobs.push([src, `assets/campaign/${id}.webp`, (s) =>
    s.resize({ width: 1300, withoutEnlargement: true }).webp({ quality: 76, effort: 6 })]);
}

// 4. The large people photos on product pages (the 36 px face thumbnails are already 3 to 5 KB)
for (const f of ["glow-1", "glow-2"]) {
  const src = `assets/people/${f}.jpg`;
  if (existsSync(src)) jobs.push([src, `assets/people/${f}.webp`, (s) =>
    s.resize({ width: 1300, withoutEnlargement: true }).webp({ quality: 76, effort: 6 })]);
}

for (const [src, out, fn] of jobs) {
  await fn(sharp(src)).toFile(out);
  console.log(`${src} (${kb(src)})  ->  ${out} (${kb(out)})`);
}
console.log("Done.");
