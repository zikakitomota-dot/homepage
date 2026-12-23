import test from 'node:test';
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
import { mkdtempSync, readFileSync, readdirSync, rmSync } from 'node:fs';
import { join } from 'node:path';
import { tmpdir } from 'node:os';
import { spawnSync } from 'node:child_process';

const out = mkdtempSync(join(tmpdir(), 'zalea-pokok-'));
const compiled = spawnSync(process.execPath, ['node_modules/typescript/bin/tsc', 'lib/learning/rumah-pokok.ts', '--module', 'commonjs', '--moduleResolution', 'node', '--target', 'es2022', '--skipLibCheck', '--resolveJsonModule', '--esModuleInterop', '--outDir', out, '--rootDir', 'lib/learning'], { encoding: 'utf8' });
if (compiled.status) throw Error(compiled.stdout + compiled.stderr);
const rp = createRequire(import.meta.url)(join(out, 'rumah-pokok.js'));
test.after(() => rmSync(out, { recursive: true, force: true }));

function seeded(seed) { let s = seed >>> 0; return () => ((s = (s * 1664525 + 1013904223) >>> 0) / 2 ** 32); }
function memory() { const m = new Map(); return { getItem: (k) => (m.has(k) ? m.get(k) : null), setItem: (k, v) => m.set(k, String(v)) }; }
const base = '/learning/malaysia/curriculum/primary/tahun-1/pendidikan-islam';

test('seven rooms follow the seven KP2027 bidang; only Dapur Kelip is open', () => {
  assert.deepEqual(rp.rooms.map((r) => [r.bidang, r.bidangName]), [['1.0', 'al-Quran'], ['2.0', 'Hadis'], ['3.0', 'Akidah'], ['4.0', 'Fiqah'], ['5.0', 'Akhlak dan Tasawuf'], ['6.0', 'Sirah'], ['7.0', 'Jawi']]);
  assert.deepEqual(rp.openRooms.map((r) => r.id), ['akhlak']);
  assert.deepEqual([...rp.pokokRoutes], [base, `${base}/jamuan-kelip`]);
  assert.deepEqual(rp.jamuanStandards, ['SP 5.1.3', 'SP 5.1.4']);
});

test('feasts are well formed for many seeds', () => {
  const order = rp.steps.map((s) => s.id);
  for (let seed = 1; seed <= 300; seed++) {
    const f = rp.createFeast(seeded(seed));
    assert.deepEqual([...f.stepTiles].sort(), [...order].sort());
    assert.notDeepEqual(f.stepTiles, order);
    assert.equal(new Set(f.spotTiles).size, 5);
    assert.equal(new Set(f.sharers).size, rp.SHARERS);
    for (const [list, from] of [[f.table, rp.tableScenes], [f.family, rp.familyScenes]]) {
      assert.equal(new Set(list.map((q) => q.scene.id)).size, rp.SCENES_PER_PART);
      for (const q of list) { assert.ok(from.includes(q.scene)); assert.equal(new Set(q.choices).size, 3); assert.ok(q.choices.includes(q.scene.answer)); }
    }
    for (const q of [f.tableEffect, f.familyEffect]) { assert.equal(new Set(q.choices).size, 3); assert.ok(q.choices.includes(q.effect.answer)); }
    assert.equal(rp.LANTERNS, 2 + 1 + f.table.length + 1 + f.family.length + 1);
  }
});

test('answers are checked', () => {
  assert.deepEqual(rp.checkPolite(['arnab', 'kancil', 'kucing']), { missing: [], extra: [] });
  assert.deepEqual(rp.checkPolite(['arnab', 'kera']), { missing: ['kancil', 'kucing'], extra: ['kera'] });
  assert.equal(rp.KUIH % rp.SHARERS, 0);
  assert.equal(rp.isFair([2, 2, 2]), true);
  assert.equal(rp.isFair([3, 2, 1]), false);
  assert.deepEqual([0, 3, 4].map(rp.feastStars), [3, 2, 1]);
});

test('progress lights the lantern and survives bad data', () => {
  const store = memory();
  const parts = { sedia: { correct: 1, tries: 2 }, jamuan: { correct: 4, tries: 4 }, keluarga: { correct: 2, tries: 3 } };
  rp.recordFeast({ stars: 3, parts }, store);
  const p = rp.recordFeast({ stars: 1, parts }, store);
  assert.deepEqual([p.lanterns, p.feasts, p.bestStars, p.parts.sedia], [['akhlak'], 2, 3, { correct: 2, tries: 4 }]);
  assert.deepEqual(rp.readPokokProgress(store), p);
  assert.deepEqual(rp.pokokTotals(p), { visits: 2, stars: 3 });
  assert.deepEqual(rp.parsePokokProgress('{"version":1,"lanterns":["x"],"feasts":-1,"bestStars":9,"parts":{"sedia":{"correct":5,"tries":2}}}'), rp.emptyPokokProgress());
  store.setItem(rp.POKOK_STORAGE_KEY, 'not json');
  assert.deepEqual(rp.readPokokProgress(store), rp.emptyPokokProgress());
});

test('no recitation, no voice, no rulings, and the alignment is labelled provisional', () => {
  const dir = 'components/learning/rumah-pokok/';
  const code = readdirSync(dir).map((f) => readFileSync(dir + f, 'utf8')).join('\n');
  const data = readFileSync('lib/learning/rumah-pokok.ts', 'utf8');
  assert.doesNotMatch(code + data, /[\u0600-\u06ff]|speechSynthesis|new Audio|<audio/);
  const child = JSON.stringify([rp.steps, rp.guests, rp.tableScenes, rp.familyScenes, rp.tableEffects, rp.familyEffects]) + readFileSync(dir + 'jamuan-game.tsx', 'utf8').replace(/\/\*\*.*?\*\//gs, '');
  assert.doesNotMatch(child, /sunnah|wajib|haram|dosa|pahala|makruh|\bseret/i);
  assert.match(code, /Penjajaran KP2027 ini sementara/);
  assert.match(code, /bukan penerbitan atau pengesahan rasmi/);
  assert.match(code, /href=\{laluanPath\}/);
});

test('every step, guest and situation has a picture', () => {
  const art = readFileSync('components/learning/rumah-pokok/art.tsx', 'utf8');
  for (const id of [...rp.steps.map((s) => s.id), ...Object.keys(rp.guests), ...rp.tableScenes.map((s) => s.id), ...rp.familyScenes.map((s) => s.id)]) assert.ok(art.includes(`case '${id}':`), id);
});

test('the world is in the sitemap, on the train map and in the games app', () => {
  assert.match(readFileSync('app/sitemap.ts', 'utf8'), /\.\.\.pokokRoutes\.map/);
  assert.match(readFileSync('components/learning/laluan/train-map.tsx', 'utf8'), /pi: \{ played: pokok\.visits > 0, stars: pokok\.stars \}/);
  for (const r of rp.pokokRoutes) assert.match(readFileSync('app' + r.replace('/learning/malaysia/curriculum', '/games/kurikulum') + '/page.tsx', 'utf8'), /export \{ default, metadata \}/);
  assert.match(readFileSync('components/games/kurikulum/kurikulum-home.tsx', 'utf8'), /pi: 'Adab/);
});
