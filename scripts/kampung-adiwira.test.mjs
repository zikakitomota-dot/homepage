import test from 'node:test';
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
import { mkdtempSync, readFileSync, rmSync } from 'node:fs';
import { join } from 'node:path';
import { tmpdir } from 'node:os';
import { spawnSync } from 'node:child_process';

const out = mkdtempSync(join(tmpdir(), 'zalea-alam-'));
const compiled = spawnSync(process.execPath, ['node_modules/typescript/bin/tsc', 'lib/learning/alam-manusia.ts', '--module', 'commonjs', '--moduleResolution', 'node', '--target', 'es2022', '--skipLibCheck', '--resolveJsonModule', '--esModuleInterop', '--outDir', out, '--rootDir', 'lib/learning'], { encoding: 'utf8' });
if (compiled.status) throw Error(compiled.stdout + compiled.stderr);
const require = createRequire(import.meta.url);
const ka = require(join(out, 'alam-manusia.js'));
test.after(() => rmSync(out, { recursive: true, force: true }));

function seeded(seed) { let s = seed >>> 0; return () => ((s = (s * 1664525 + 1013904223) >>> 0) / 2 ** 32); }
function memory() { const m = new Map(); return { getItem: (k) => (m.has(k) ? m.get(k) : null), setItem: (k, v) => m.set(k, String(v)) }; }

test('six places follow the six KP2027 Alam dan Manusia themes; only Taman Alam is open', () => {
  assert.deepEqual(ka.places.map((p) => [p.theme, p.themeName]), [['1.0', 'Saya Unik dan Istimewa'], ['2.0', 'Saya Sihat, Saya Gembira'], ['3.0', 'Kekal Selamat'], ['4.0', 'Indahnya Alam'], ['5.0', 'Jendela Dunia'], ['6.0', 'Adiwira Cilik']]);
  assert.deepEqual(ka.openPlaces.map((p) => p.route), ['/learning/malaysia/curriculum/primary/tahun-1/alam-dan-manusia/taman-alam']);
  for (const p of ka.places) assert.ok(p.x >= 0 && p.x <= 1052 && p.y >= 0 && p.y <= 640, p.id);
  assert.deepEqual([...ka.alamRoutes], [ka.alamPath, ka.tamanAlamPath]);
});

test('things and needs match the DK lists', () => {
  for (const id of ['kipas', 'belon', 'meja']) assert.equal(ka.things[id].living, false, id);
  for (const id of ['budak', 'kucing', 'pokok']) assert.equal(ka.things[id].living, true, id);
  assert.deepEqual(ka.needsOf.pokok, ['air', 'udara', 'cahaya']);
  assert.deepEqual(ka.needsOf.budak, ['air', 'udara', 'makanan', 'perlindungan']);
  assert.equal(ka.needs.telefon.basic, false);
  assert.deepEqual(ka.tamanStandards, ['SP 4.1.1', 'SP 4.1.2', 'SP 4.1.3', 'SP 4.1.5', 'SP 4.1.7', 'SP 4.1.8', 'SP 4.1.15', 'SP 4.1.16']);
});

test('missions are well formed for many seeds', () => {
  for (let seed = 1; seed <= 300; seed++) {
    const m = ka.createTamanMission(seeded(seed), 'pokok');
    assert.equal(m.sort.length, ka.SORT_COUNT);
    assert.equal(new Set(m.sort).size, m.sort.length);
    assert.equal(m.sort.filter((id) => ka.things[id].living).length, ka.SORT_COUNT / 2);
    assert.notEqual(m.creature, 'pokok');
    for (const n of ka.needsOf[m.creature]) assert.ok(m.needTiles.includes(n));
    assert.equal(m.needTiles.filter((n) => !ka.needs[n].basic).length, 2);
    assert.equal(new Set(m.needTiles).size, m.needTiles.length);
    for (const q of m.traitQs) { assert.equal(q.choices.length, 3); assert.equal(q.choices.filter((c) => c.ms === q.answer.ms).length, 1); }
    assert.equal(m.whyQ.choices.filter((c) => c.ms === m.whyQ.answer.ms).length, 1);
    assert.equal(m.needOrWant.filter((n) => ka.needs[n].basic).length, 2);
    assert.equal(m.feelings.length, 2);
    assert.notEqual(m.feelings[0].situation.id, m.feelings[1].situation.id);
    for (const f of m.feelings) assert.ok(f.choices.some((c) => c.ms === f.situation.manage.ms));
  }
});

test('checkNeeds finds missing and extra picks', () => {
  assert.deepEqual(ka.checkNeeds('pokok', ['air', 'udara', 'cahaya']), { missing: [], extra: [] });
  assert.deepEqual(ka.checkNeeds('kucing', ['air', 'udara', 'makanan', 'mainan']), { missing: ['perlindungan'], extra: ['mainan'] });
  assert.deepEqual([0, 3, 4].map(ka.tamanStars), [3, 2, 1]);
});

test('progress records the badge and survives bad data', () => {
  const store = memory();
  const seg = { isih: { correct: 7, tries: 8 }, keperluan: { correct: 4, tries: 6 }, perasaan: { correct: 2, tries: 2 } };
  let p = ka.recordTamanMission({ stars: 2, creature: 'kucing', segments: seg }, store);
  p = ka.recordTamanMission({ stars: 3, creature: 'budak', segments: seg }, store);
  assert.deepEqual(p.badges, ['taman']);
  assert.equal(p.missions, 2); assert.equal(p.bestStars, 3); assert.equal(p.lastCreature, 'budak');
  assert.deepEqual(ka.readAlamProgress(store).taman.isih, { correct: 14, tries: 16 });
  assert.deepEqual(ka.parseAlamProgress('{"version":1,"badges":["x","taman"],"missions":-4,"bestStars":9,"taman":{"isih":{"correct":5,"tries":2}}}'), { ...ka.emptyAlamProgress(), badges: ['taman'] });
  store.setItem(ka.ALAM_STORAGE_KEY, 'not json');
  assert.deepEqual(ka.readAlamProgress(store), ka.emptyAlamProgress());
});

test('the world is in the sitemap and on the train map', () => {
  assert.match(readFileSync('app/sitemap.ts', 'utf8'), /\.\.\.alamRoutes\.map/);
  assert.match(readFileSync('components/learning/laluan/train-map.tsx', 'utf8'), /adm: \{ played: a\.missions > 0/);
});
