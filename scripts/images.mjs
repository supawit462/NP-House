// Crops images-src/ into small WebP files in public/images/ (run: npm run images).
// Every crop [left, top, width, height] removes burned-in phone numbers/logos or people without consent. Don't widen one without looking.
import { mkdirSync, readdirSync, rmSync } from 'node:fs';
import { parse } from 'node:path';
import sharp from 'sharp';

const CROPS = {
  hero: ['fb/59', 345, 0, 1327, 941],
  'design-white': ['fb/01', 20, 30, 1990, 990],
  'design-living': ['fb/04', 0, 0, 1536, 910],
  'design-bed': ['fb/05', 0, 0, 1536, 915],
  'c-gable': ['fb/45', 1206, 130, 734, 620],
  'classic-cover': ['plans/classic-7', 320, 90, 1700, 1150],
  'european-cover': ['plans/european-1', 0, 0, 1672, 835],
  'farmhouse-cover': ['plans/farmhouse-1', 255, 0, 1417, 941],
};
// shown whole in the lightbox, so the client's own logo/phone stamp stays. european-3 is left out: it shows people.
const WHOLE = { 'spanish-1': 'fb/01', 'spanish-2': 'fb/02', 'spanish-6': 'fb/06', 'spanish-7': 'fb/07' };
for (const f of readdirSync('images-src/plans')) if (f !== 'european-3.jpg') WHOLE[parse(f).name] = `plans/${parse(f).name}`;

const OUT = 'public/images';
rmSync(OUT, { recursive: true, force: true });
mkdirSync(OUT, { recursive: true });
const write = (img, name) => img.resize({ width: 1600, withoutEnlargement: true }).webp({ quality: 72 }).toFile(`${OUT}/${name}.webp`);
for (const [name, [src, left, top, width, height]] of Object.entries(CROPS)) {
  await write(sharp(`images-src/${src}.jpg`).extract({ left, top, width, height }), name);
}
for (const [name, src] of Object.entries(WHOLE)) await write(sharp(`images-src/${src}.jpg`), name);
// emblem only: the full 200px logo is unreadable at header size
await sharp('images-src/logo.jpg').extract({ left: 44, top: 8, width: 112, height: 112 }).webp({ quality: 92 }).toFile(`${OUT}/logo.webp`);
await import('./thumbs.mjs');
