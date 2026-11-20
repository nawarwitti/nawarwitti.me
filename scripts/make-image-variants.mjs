// Makes a small copy (800 px wide, WebP) of every project image, next to the original:
//   public/projects/gp-tech/pcb-assembled.jpg  ->  public/projects/gp-tech/pcb-assembled-800.webp
// Phones load the small copy, wide screens the original (see Placeholder.astro).
// Run with: npm run images   (after adding or replacing a project image)
import sharp from 'sharp';
import { readdirSync, statSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const dir = fileURLToPath(new URL('../public/projects', import.meta.url));
const walk = (d) =>
  readdirSync(d).flatMap((f) => {
    const p = path.join(d, f);
    return statSync(p).isDirectory() ? walk(p) : [p];
  });

for (const file of walk(dir)) {
  if (!/\.(jpe?g|png|webp)$/i.test(file) || /-800\.webp$/.test(file)) continue;
  const out = file.replace(/\.(jpe?g|png|webp)$/i, '-800.webp');
  const { width } = await sharp(file).metadata();
  if (width <= 860) continue; // already small: no copy needed
  await sharp(file).resize({ width: 800 }).webp({ quality: 78, effort: 6 }).toFile(out);
  console.log(`${path.relative(dir, out)}  ${Math.round(statSync(out).size / 1024)} KB`);
}
