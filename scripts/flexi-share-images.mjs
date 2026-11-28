// Keep the approved FLEXI share-poster typography, replacing its old app previews
// with the approved iPhone and iPad listing artwork. Safe to rerun: the image
// area is cleared before the new previews are added.
import sharp from 'sharp';
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const pub = path.join(root, 'public');
const poster = (locale) => path.join(pub, locale === 'ar' ? 'og/ar/flexi.png' : 'og/flexi.png');
const versioned = (locale) => path.join(pub, locale === 'ar' ? 'og/ar/flexi-2026-11.png' : 'og/flexi-2026-11.png');
const phone = path.join(pub, 'images/projects/flexi/01-employee-overview.webp');
const tablet = path.join(pub, 'images/projects/flexi/ipad/04-payroll.webp');
const W = 1200;
const H = 630;

async function clearArtwork(input, arabic) {
  const { data, info } = await sharp(input).raw().toBuffer({ resolveWithObject: true });
  const pixels = Buffer.alloc(W * H * 4);
  const sampleX = arabic ? 535 : 665;
  for (let y = 0; y < H; y++) {
    const sample = (y * W + sampleX) * info.channels;
    for (let x = 0; x < W; x++) {
      const opacity = arabic ? Math.min(1, Math.max(0, (535 - x) / 30))
        : Math.min(1, Math.max(0, (x - 665) / 30));
      if (!opacity) continue;
      const at = (y * W + x) * 4;
      for (let c = 0; c < 3; c++) pixels[at + c] = data[sample + c];
      pixels[at + 3] = Math.round(opacity * 255);
    }
  }
  return { input: pixels, raw: { width: W, height: H, channels: 4 }, left: 0, top: 0 };
}

async function artwork(file, width, angle, radius) {
  const image = await sharp(file).resize({ width }).png().toBuffer();
  const { height } = await sharp(image).metadata();
  const mask = Buffer.from(`<svg width="${width}" height="${height}"><rect width="${width}" height="${height}" rx="${radius}" fill="white"/></svg>`);
  const rounded = await sharp(image).ensureAlpha().composite([{ input: mask, blend: 'dest-in' }]).png().toBuffer();
  return sharp(rounded).rotate(angle, { background: '#00000000' }).png().toBuffer();
}

async function render(locale) {
  const arabic = locale === 'ar';
  const base = poster(locale);
  const output = process.env.FLEXI_OG_PREVIEW_DIR
    ? path.join(process.env.FLEXI_OG_PREVIEW_DIR, `flexi-${locale}.png`) : versioned(locale);
  const tabletTile = await artwork(tablet, 288, arabic ? -5 : 5, 20);
  const phoneTile = await artwork(phone, 208, arabic ? 5 : -5, 20);
  const layers = [await clearArtwork(base, arabic),
    { input: tabletTile, left: arabic ? 45 : 838, top: 113 },
    { input: phoneTile, left: arabic ? 256 : 706, top: 78 }];
  const temporary = `${output}.tmp`;
  await sharp(base).ensureAlpha().composite(layers).png({ compressionLevel: 9 }).toFile(temporary);
  await fs.rename(temporary, output);
  console.log(path.relative(root, output));
}

await Promise.all([render('en'), render('ar')]);
