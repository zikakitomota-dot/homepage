import assert from 'node:assert/strict';
import { readdirSync, readFileSync, statSync } from 'node:fs';
import path from 'node:path';
import test from 'node:test';

const sources = ['app', 'components', 'lib'].flatMap((folder) =>
  readdirSync(folder, { recursive: true }).map((file) => path.join(folder, file)).filter((file) => /\.(tsx?|css)$/.test(file)));

test('a build never downloads fonts: every font is stored in the project', () => {
  const remote = sources.filter((file) => /next\/font\/google|fonts\.(googleapis|gstatic)\.com/.test(readFileSync(file, 'utf8')));
  assert.deepEqual(remote, []);
});

test('every stored font file exists, is a real woff2 and ships with its licence', () => {
  const loaders = sources.filter((file) => readFileSync(file, 'utf8').includes("'next/font/local'"));
  const files = new Set(loaders.flatMap((file) =>
    [...readFileSync(file, 'utf8').matchAll(/'(\.[^']+\.woff2)'/g)].map((match) => path.join(path.dirname(file), match[1]))));
  assert.equal(files.size, 5);
  for (const file of files) {
    assert.equal(readFileSync(file).subarray(0, 4).toString('latin1'), 'wOF2', file);
    assert.ok(statSync(file).size > 10_000, file);
  }
  const licence = readFileSync('app/fonts/OFL.txt', 'utf8');
  for (const name of ['DynaPuff', 'Work Sans', 'Noto Naskh Arabic', 'SIL OPEN FONT LICENSE']) assert.ok(licence.includes(name), name);
});

test('both halves of each site font are joined and switched on', () => {
  const css = readFileSync('app/globals.css', 'utf8');
  const layout = readFileSync('app/layout.tsx', 'utf8');
  for (const name of ['dynapuff', 'worksans']) assert.ok(css.includes(`--z-font-${name}: var(--z-font-${name}-ext), var(--z-font-${name}-latin);`), name);
  for (const font of ['displayFont', 'displayFontExt', 'bodyFont', 'bodyFontExt']) assert.ok(layout.includes(`\${${font}.variable}`), font);
});
