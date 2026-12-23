import test from 'node:test';
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
import { mkdtempSync, readFileSync, rmSync } from 'node:fs';
import { join } from 'node:path';
import { tmpdir } from 'node:os';
import { spawnSync } from 'node:child_process';

const out = mkdtempSync(join(tmpdir(), 'zalea-gebu-'));
const compiled = spawnSync(process.execPath, ['node_modules/typescript/bin/tsc', 'lib/learning/pekan-gebu.ts', '--module', 'commonjs', '--moduleResolution', 'node', '--target', 'es2022', '--skipLibCheck', '--outDir', out, '--rootDir', 'lib/learning'], { encoding: 'utf8' });
if (compiled.status) throw Error(compiled.stdout + compiled.stderr);
const pg = createRequire(import.meta.url)(join(out, 'pekan-gebu.js'));
test.after(() => rmSync(out, { recursive: true, force: true }));

function seeded(seed) { let s = seed >>> 0; return () => ((s = (s * 1664525 + 1013904223) >>> 0) / 2 ** 32); }
function memory() { const m = new Map(); return { getItem: (k) => (m.has(k) ? m.get(k) : null), setItem: (k, v) => m.set(k, String(v)) }; }
const art = readFileSync('components/learning/pekan-gebu/art.tsx', 'utf8');
const base = '/learning/malaysia/curriculum/primary/tahun-1/pendidikan-moral';

test('five places follow the five Bidang Pembelajaran of the KP2027 document; Sekolah Topi is open', () => {
  assert.deepEqual(pg.places.map((p) => [p.code, p.area]), [['1.0', 'Pembentukan Diri'], ['2.0', 'Keluarga Saya'], ['3.0', 'Hubungan Saya dengan Sekolah'], ['4.0', 'Kemoralan Sosial'], ['5.0', 'Negaraku Malaysia']]);
  assert.deepEqual(pg.openPlaces.map((p) => p.route), [base + '/sekolah-topi']);
  assert.deepEqual([...pg.gebuRoutes], [base, base + '/sekolah-topi']);
  assert.deepEqual(pg.stops.map((s) => s.code), ['3.1', '3.2', '3.3', '3.4']);
  assert.deepEqual(pg.sekolahStandards, ['3.1.1', '3.1.2', '3.2.1', '3.2.2', '3.3.1', '3.3.2', '3.4.1', '3.4.2']);
});

test('every situation has a fair choice, a gentle "what happens next" and its own drawings', () => {
  assert.equal(new Set(pg.situations.map((s) => s.id)).size, pg.situations.length);
  for (const stop of pg.stops) assert.equal(pg.situations.filter((s) => s.stop === stop.id).length, 2, stop.id);
  for (const s of pg.situations) {
    assert.ok(art.includes(`case '${s.id}':`), s.id);
    assert.equal(s.choices.length, 3, s.id);
    assert.ok(s.choices.some((c) => c.good) && s.choices.some((c) => !c.good), s.id);
    for (const c of s.choices) {
      assert.ok(art.includes(`case '${s.id}-${c.id}':`), `${s.id}-${c.id}`);
      // Each choice changes the picture; the fall-through case is only ever the start.
      assert.ok(c.next.length > 0 && c.next.length <= 60, c.next);
    }
  }
});

test('the words stay kind, short and free of religious teaching', () => {
  const words = [...pg.situations.flatMap((s) => [s.text, ...s.choices.flatMap((c) => [c.text, c.next])]), ...Object.values(pg.tapScenes).flatMap((s) => [s.ask, s.end, ...s.spots.flatMap((x) => [x.name, x.done ?? '', x.leave ?? ''])]), ...pg.realMissions, ...pg.feelings.map((f) => f.reply), ...pg.signs.map((s) => s.done), ...pg.stops.map((s) => s.feel)];
  for (const w of words) assert.doesNotMatch(w, /salah|bodoh|jahat|nakal|malas|teruk|dosa|pahala|tuhan|agama|seret/i, w);
});

test('school days are well formed for many seeds, and the next day brings the other situations', () => {
  for (let seed = 1; seed <= 300; seed++) {
    const rand = seeded(seed), day = pg.createDay(rand), again = pg.createDay(rand, day.situations.map((s) => s.id));
    for (const d of [day, again]) {
      assert.deepEqual(d.situations.map((s) => s.stop), pg.stops.map((s) => s.id));
      for (const s of d.situations) assert.deepEqual(s.choices.map((c) => c.id).sort(), pg.situations.find((x) => x.id === s.id).choices.map((c) => c.id).sort());
      assert.equal(new Set(d.people).size, pg.GREETS);
      assert.deepEqual(d.signs.map((s) => s.place).sort(), pg.signs.map((s) => s.id).sort());
      for (const s of d.signs) { assert.equal(new Set(s.options).size, 3); assert.ok(s.options.includes(s.place)); }
      assert.ok(pg.realMissions.includes(d.mission));
    }
    assert.equal(again.situations.some((s) => day.situations.some((x) => x.id === s.id)), false);
  }
});

test('things to tap: each is either cared for or left alone, drawn, inside the room and clear of the others', () => {
  for (const scene of Object.values(pg.tapScenes)) {
    assert.equal(pg.careSpots(scene).length, 4);
    for (const s of scene.spots) {
      assert.equal(!!s.done, !s.leave, s.id);
      assert.ok(art.includes(`case '${s.id}':`), s.id);
      assert.ok(s.x >= 0 && s.x <= 79 && s.y >= 0 && s.y <= 79, s.id);
      // A spot is up to 21% wide on phones.
      for (const o of scene.spots) if (o !== s) assert.ok(Math.abs(o.x - s.x) >= 21 || Math.abs(o.y - s.y) >= 21, `${s.id} covers ${o.id}`);
    }
  }
});

test('stars never drop below one', () => assert.deepEqual([0, 1, 4, 5, 50].map(pg.dayStars), [3, 2, 2, 1, 1]));

test('progress sews on the button and survives bad data', () => {
  const store = memory();
  const segments = { jaga: { correct: 1, tries: 2 }, bersih: { correct: 2, tries: 2 }, hormat: { correct: 2, tries: 2 }, peraturan: { correct: 3, tries: 4 } };
  pg.recordDay({ stars: 3, situations: ['paip', 'cat', 'tanya', 'loceng'], segments }, store);
  const p = pg.recordDay({ stars: 1, situations: ['kerusi', 'pisang', 'kantin', 'beratur'], segments }, store);
  assert.deepEqual(p.buttons, ['sekolah']);
  assert.deepEqual([p.sekolah.visits, p.sekolah.bestStars, p.sekolah.segments.peraturan], [2, 3, { correct: 6, tries: 8 }]);
  assert.deepEqual(pg.readGebuProgress(store).sekolah.last.sort(), ['beratur', 'kantin', 'kerusi', 'pisang']);
  assert.deepEqual(pg.gebuTotals(p), { visits: 2, stars: 3 });
  assert.deepEqual(pg.parseGebuProgress('{"version":1,"buttons":["x"],"sekolah":{"visits":-1,"bestStars":9,"last":["y"],"segments":{"jaga":{"correct":5,"tries":2}}}}'), pg.emptyGebuProgress());
  store.setItem(pg.GEBU_STORAGE_KEY, 'not json');
  assert.deepEqual(pg.readGebuProgress(store), pg.emptyGebuProgress());
});

test('the world is in the sitemap, on the train map, in the activity list and in the app', () => {
  assert.match(readFileSync('app/sitemap.ts', 'utf8'), /\.\.\.gebuRoutes\.map/);
  assert.match(readFileSync('components/learning/laluan/train-map.tsx', 'utf8'), /pm: \{ played: g\.visits > 0/);
  assert.match(readFileSync('components/learning/curriculum-pages.tsx', 'utf8'), /world:'Pekan Gebu'/);
  assert.equal(readFileSync('components/games/kurikulum/kurikulum-home.tsx', 'utf8').match(/^ {2}pm: /gm).length, 2);
});

test('alignment is labelled provisional on both pages, and no ministry document is in the repo', () => {
  const pages = readFileSync('components/learning/pekan-gebu/gebu-pages.tsx', 'utf8');
  assert.equal(pages.match(/\{provisional\}/g).length, 2);
  assert.equal(pages.match(/\{disclaimer\(/g).length, 2);
  assert.equal(spawnSync('git', ['ls-files', '*.pdf'], { encoding: 'utf8' }).stdout.match(/DK PENDIDIKAN MORAL/), null);
});
