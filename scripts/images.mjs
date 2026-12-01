import sharp from 'sharp';
import { readdir, mkdir, stat } from 'node:fs/promises';
import path from 'node:path';

const SRC = 'raw-images';
const OUT = 'src/assets/images';

const PRESETS = [
  { match: ['hero-bg', 'footer-bg'], widths: [640, 1260, 2520] },
  { match: ['product-'], widths: [400, 648] },
  {
    match: ['category-headphones-1', 'category-speakers-1', 'category-sunglasses-2'],
    widths: [400, 680, 1344],
  },
  {
    match: ['category-headphones-2', 'category-speakers-2', 'category-sunglasses-1'],
    widths: [200, 400, 648],
  },
];

const DEFAULT = { widths: [400, 800] };

const FORMATS = {
  avif: (img) => img.avif({ quality: 50 }),
  webp: (img) => img.webp({ quality: 78 }),
  jpg: (img) => img.flatten({ background: '#fff' }).jpeg({ quality: 80, mozjpeg: true }),
};

await mkdir(OUT, { recursive: true });

const files = (await readdir(SRC)).filter((f) => /\.(jpe?g|png)$/i.test(f));

let rawTotal = 0;
let optTotal = 0;

for (const file of files) {
  const rawName = path.parse(file).name;
  const name = rawName.toLowerCase();
  const inputPath = path.join(SRC, file);

  rawTotal += (await stat(inputPath)).size;

  const preset = PRESETS.find((p) => p.match.some((prefix) => name.startsWith(prefix))) ?? DEFAULT;
  const { width: srcWidth, height: srcHeight } = await sharp(inputPath).metadata();

  for (const width of preset.widths) {
    if (width > srcWidth) {
      console.warn(`skip ${name}-${width}: оригінал вужчий (${srcWidth}px)`);
      continue;
    }

    const height = Math.round((width / srcWidth) * srcHeight);

    for (const [ext, encode] of Object.entries(FORMATS)) {
      const outPath = path.join(OUT, `${name}-${width}.${ext}`);
      const img = sharp(inputPath)
        .resize({ width, height, fit: 'cover' })
        .flatten({ background: '#fff' });
      await encode(img).toFile(outPath);
      optTotal += (await stat(outPath)).size;
    }

    console.log(`ok   ${name}-${width} (${width}x${height})`);
  }
}

console.log(`\nОригінали: ${(rawTotal / 1024).toFixed(1)} KB`);
console.log(`Згенеровано (усі формати та ширини): ${(optTotal / 1024).toFixed(1)} KB`);
