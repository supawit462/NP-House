// Makes the small copies (sm 720px, xs 240px) from public/images/*.webp.
// Runs before dev and build, so git holds one file per photo and stays under GitHub's 100-file web upload limit.
import { mkdirSync, readdirSync } from 'node:fs';
import sharp from 'sharp';

const DIR = 'public/images';
const files = readdirSync(DIR).filter(f => f.endsWith('.webp') && f !== 'logo.webp');
if (!files.length) throw new Error(`no photos in ${DIR}`);
for (const [sub, width, quality] of [['sm', 720, 72], ['xs', 240, 64]]) {
  mkdirSync(`${DIR}/${sub}`, { recursive: true });
  await Promise.all(files.map(f => sharp(`${DIR}/${f}`).resize({ width, withoutEnlargement: true }).webp({ quality }).toFile(`${DIR}/${sub}/${f}`)));
}
