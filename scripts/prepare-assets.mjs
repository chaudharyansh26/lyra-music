// Generates the app icon PNGs from assets/icon.svg and the cover JPEGs from
// assets/covers-src/*.svg with sharp. Runs on `npm install` (postinstall) and
// before native builds.
import sharp from 'sharp';
import { mkdir } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const assets = path.join(root, 'assets');
const svg = path.join(assets, 'icon.svg');

async function render(name, size) {
  await sharp(svg, { density: 300 })
    .resize(size, size)
    .png({ compressionLevel: 9 })
    .toFile(path.join(assets, name));
}

await mkdir(assets, { recursive: true });
await render('icon.png', 1024);
await render('splash-icon.png', 1024);
await render('favicon.png', 96);
await render('android-icon-foreground.png', 1024);
await render('android-icon-monochrome.png', 1024);
await sharp({
  create: { width: 1024, height: 1024, channels: 3, background: '#0C0A18' },
})
  .png()
  .toFile(path.join(assets, 'android-icon-background.png'));

const coversDir = path.join(assets, 'covers');
await mkdir(coversDir, { recursive: true });
for (const name of ['afterglow', 'glass', 'golden', 'velvet']) {
  await sharp(path.join(assets, 'covers-src', `${name}.svg`), { density: 300 })
    .resize(420, 420)
    .jpeg({ quality: 76, mozjpeg: true })
    .toFile(path.join(coversDir, `${name}.jpg`));
}

console.log('Generated icon assets and cover art from SVG sources');
