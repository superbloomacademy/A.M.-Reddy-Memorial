/**
 * Compresses the images in /public in place.
 *   node scripts/compress-images.mjs [dir]   (default: public)
 *
 * - Photos (JPEG) wider than 1920px are resized, then re-encoded with mozjpeg q78.
 * - PNGs are re-encoded with maximum compression (palette when it is smaller).
 * - A file is only replaced when the result is at least 10% smaller.
 * Next.js still serves AVIF/WebP to browsers via next/image; this shrinks the
 * source files (repo size, first-request optimisation time, direct links).
 */
import fs from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';

const root = path.resolve(process.argv[2] || 'public');
const MAX_W = 1920;
const MIN_BYTES = 120 * 1024;

async function* walk(dir) {
  for (const e of await fs.readdir(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) yield* walk(p);
    else yield p;
  }
}

let before = 0;
let after = 0;
let changed = 0;
for await (const file of walk(root)) {
  const ext = path.extname(file).toLowerCase();
  if (!['.jpg', '.jpeg', '.png'].includes(ext)) continue;
  const input = await fs.readFile(file);
  if (input.length < MIN_BYTES) continue;
  let img = sharp(input, { failOn: 'none' }).rotate(); // respect EXIF orientation
  const meta = await img.metadata();
  if (meta.width > MAX_W) img = img.resize({ width: MAX_W, withoutEnlargement: true });
  const output =
    ext === '.png'
      ? await img.png({ compressionLevel: 9, palette: true, quality: 85, effort: 10 }).toBuffer()
      : await img.jpeg({ quality: 78, mozjpeg: true, progressive: true }).toBuffer();
  before += input.length;
  if (output.length < input.length * 0.9) {
    await fs.writeFile(file, output);
    after += output.length;
    changed++;
  } else {
    after += input.length;
  }
}
const mb = (b) => (b / 1048576).toFixed(1) + ' MB';
console.log(`Compressed ${changed} images: ${mb(before)} → ${mb(after)} (saved ${mb(before - after)})`);
