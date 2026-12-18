// Builds the Zalea Games app icons (Play badge style) into public/games/app/.
// Run: node scripts/build-games-app-icons.mjs
import { mkdirSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const outDir = join(root, 'public', 'games', 'app');
mkdirSync(outDir, { recursive: true });

const CORAL = '#F26B5B';
const WHITE = '#FFFFFF';
const YELLOW = '#FFD43B';

function starPoints(cx, cy, outer, inner) {
  const pts = [];
  for (let i = 0; i < 10; i += 1) {
    const r = i % 2 === 0 ? outer : inner;
    const a = (-90 + i * 36) * (Math.PI / 180);
    pts.push(`${(cx + r * Math.cos(a)).toFixed(1)},${(cy + r * Math.sin(a)).toFixed(1)}`);
  }
  return pts.join(' ');
}

// The glyph stays inside the maskable safe zone (radius 205 around the centre of a 512 canvas),
// so the same artwork works for rounded "any" icons, maskable icons and the iOS touch icon.
const glyph = `
  <polygon points="150,190 150,398 330,294" fill="${WHITE}" stroke="${WHITE}" stroke-width="28" stroke-linejoin="round"/>
  <polygon points="${starPoints(330, 160, 56, 24)}" fill="${YELLOW}" stroke="${YELLOW}" stroke-width="8" stroke-linejoin="round"/>`;

const rounded = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><rect width="512" height="512" rx="116" fill="${CORAL}"/>${glyph}</svg>`;
const fullBleed = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><rect width="512" height="512" fill="${CORAL}"/>${glyph}</svg>`;

const outputs = [
  ['icon-192.png', rounded, 192],
  ['icon-512.png', rounded, 512],
  ['maskable-192.png', fullBleed, 192],
  ['maskable-512.png', fullBleed, 512],
  ['apple-touch-icon.png', fullBleed, 180],
];

for (const [name, svg, size] of outputs) {
  await sharp(Buffer.from(svg)).resize(size, size).png().toFile(join(outDir, name));
}
writeFileSync(join(outDir, 'icon.svg'), rounded);
console.log(`Wrote ${outputs.length + 1} files to ${outDir}`);
