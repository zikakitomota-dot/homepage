import test from 'node:test';
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
import { mkdtempSync, readFileSync, rmSync } from 'node:fs';
import { join } from 'node:path';
import { tmpdir } from 'node:os';
import { spawnSync } from 'node:child_process';

const out = mkdtempSync(join(tmpdir(), 'zalea-alam-'));
const compiled = spawnSync(process.execPath, ['node_modules/typescript/bin/tsc', 'lib/learning/alam-manusia.ts', 'lib/learning/klinik-ceria.ts', '--module', 'commonjs', '--moduleResolution', 'node', '--target', 'es2022', '--skipLibCheck', '--resolveJsonModule', '--esModuleInterop', '--outDir', out, '--rootDir', 'lib/learning'], { encoding: 'utf8' });
if (compiled.status) throw Error(compiled.stdout + compiled.stderr);
const require = createRequire(import.meta.url);
const ka = require(join(out, 'alam-manusia.js'));
const kc = require(join(out, 'klinik-ceria.js'));
test.after(() => rmSync(out, { recursive: true, force: true }));

function seeded(seed) { let s = seed >>> 0; return () => ((s = (s * 1664525 + 1013904223) >>> 0) / 2 ** 32); }
function memory() { const m = new Map(); return { getItem: (k) => (m.has(k) ? m.get(k) : null), setItem: (k, v) => m.set(k, String(v)) }; }

test('six places follow the six KP2027 Alam dan Manusia themes; Klinik Ceria and Taman Alam are open', () => {
  assert.deepEqual(ka.places.map((p) => [p.theme, p.themeName]), [['1.0', 'Saya Unik dan Istimewa'], ['2.0', 'Saya Sihat, Saya Gembira'], ['3.0', 'Kekal Selamat'], ['4.0', 'Indahnya Alam'], ['5.0', 'Jendela Dunia'], ['6.0', 'Adiwira Cilik']]);
  assert.deepEqual(ka.openPlaces.map((p) => p.route), ['klinik-ceria', 'taman-alam'].map((s) => `/learning/malaysia/curriculum/primary/tahun-1/alam-dan-manusia/${s}`));
  for (const p of ka.places) assert.ok(p.x >= 0 && p.x <= 1052 && p.y >= 0 && p.y <= 640, p.id);
  assert.deepEqual([...ka.alamRoutes], [ka.alamPath, ka.klinikCeriaPath, ka.tamanAlamPath]);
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
  assert.deepEqual([0, 3, 4].map(ka.missionStars), [3, 2, 1]);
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

test('Klinik Ceria follows tajuk 2.1 and accepts only healthy habits', () => {
  assert.deepEqual(ka.klinikStandards, ['SP 2.1.1', 'SP 2.1.2', 'SP 2.1.3', 'SP 2.1.7', 'SP 2.1.8', 'SP 2.1.9', 'SP 2.1.13', 'SP 2.1.14']);
  assert.deepEqual(kc.meals.map((m) => m.name.ms), ['sarapan', 'makan tengah hari', 'makan malam']);
  assert.deepEqual(kc.checkCare(['senam', 'seimbang', 'bersih']), { missing: [], extra: [] });
  assert.deepEqual(kc.checkCare(['senam', 'langkau']), { missing: ['seimbang', 'bersih'], extra: ['langkau'] });
  const dishes = kc.meals.flatMap((m) => m.dishes);
  assert.equal(new Set(dishes).size, dishes.length);
  assert.deepEqual([...dishes].sort(), Object.keys(kc.dishes).sort());
  const art = readFileSync('components/learning/alam/klinik-art.tsx', 'utf8');
  for (const id of [...dishes, ...Object.keys(kc.care), ...Object.keys(kc.habits), ...Object.keys(kc.postures), ...kc.washSteps.map((s) => s.id)]) assert.ok(art.includes(`case '${id}':`), id);
});

test('Klinik Ceria missions are well formed for many seeds', () => {
  const order = kc.washSteps.map((s) => s.id);
  for (let seed = 1; seed <= 300; seed++) {
    const m = kc.createKlinikMission(seeded(seed));
    assert.deepEqual([...m.careTiles].sort(), Object.keys(kc.care).sort());
    assert.deepEqual(m.habitQs.map((q) => q.id).sort(), ['gigi', 'kuku', 'mandi']);
    for (const q of m.habitQs) assert.equal(new Set(q.choices).size, 3);
    assert.deepEqual([...m.washTiles].sort(), [...order].sort());
    assert.notDeepEqual(m.washTiles, order);
    assert.deepEqual(m.mealQs.map((q) => q.id), ['sarapan', 'tengahari', 'malam']);
    for (const q of m.mealQs) { assert.equal(new Set(q.choices).size, 3); assert.equal(new Set(q.dishes).size, 3); for (const d of q.dishes) assert.ok(kc.meals.find((x) => x.id === q.id).dishes.includes(d)); }
    for (const q of [m.mealWhyQ, m.sleepQ]) { assert.equal(q.choices.length, 3); assert.equal(q.choices.filter((c) => c.ms === q.answer.ms).length, 1); }
    assert.equal(new Set(m.postureQs.map((q) => q.id)).size, 3);
    assert.equal(kc.klinikScored.bersih, 1 + m.habitQs.length + 1);
    assert.equal(kc.klinikScored.makan, m.mealQs.length + 1);
    assert.equal(kc.klinikScored.postur, m.postureQs.length + 1);
  }
});

test('progress saved before Klinik Ceria opened still works, and each place keeps its own', () => {
  const store = memory();
  // Exactly what the site wrote when Taman Alam was the only place.
  store.setItem('zalea-kampung-adiwira-v1', '{"version":1,"badges":["taman"],"missions":4,"bestStars":2,"lastCreature":"pokok","taman":{"isih":{"correct":20,"tries":32},"keperluan":{"correct":15,"tries":24},"perasaan":{"correct":7,"tries":8}}}');
  const old = ka.readAlamProgress(store);
  assert.deepEqual([old.badges, old.missions, old.bestStars, old.lastCreature, old.taman.isih], [['taman'], 4, 2, 'pokok', { correct: 20, tries: 32 }]);
  assert.deepEqual(old.klinik, ka.emptyAlamProgress().klinik);
  assert.deepEqual(ka.alamTotals(old), { missions: 4, stars: 2 });

  const segments = { bersih: { correct: 4, tries: 5 }, makan: { correct: 4, tries: 4 }, postur: { correct: 3, tries: 4 } };
  const p = ka.recordKlinikMission({ stars: 3, segments }, store);
  assert.deepEqual(p.badges, ['klinik', 'taman']);
  assert.deepEqual([p.missions, p.bestStars, p.taman], [4, 2, old.taman]);
  assert.deepEqual(ka.readAlamProgress(store), p);
  assert.deepEqual(ka.alamTotals(p), { missions: 5, stars: 5 });
  assert.equal(ka.placeReport('klinik', p).bestStars, 3);
  assert.deepEqual(ka.placeReport('klinik', p).segments.map((s) => s.tally), Object.values(segments));
  assert.equal(ka.placeReport('taman', p).missions, 4);
  assert.equal(ka.placeReport('balai', p), null);
  for (const pl of ka.openPlaces) assert.ok(ka.placeReport(pl.id), pl.id);
  // Playing Taman Alam again leaves the clinic alone.
  const t = ka.recordTamanMission({ stars: 1, creature: 'budak', segments: { isih: { correct: 1, tries: 8 }, keperluan: { correct: 1, tries: 6 }, perasaan: { correct: 1, tries: 2 } } }, store);
  assert.deepEqual(t.klinik, p.klinik);
  assert.deepEqual(ka.parseAlamProgress('{"version":1,"klinik":{"missions":"x","bestStars":7,"segments":{"makan":{"correct":3,"tries":1}}}}'), ka.emptyAlamProgress());
});

test('the world is in the sitemap and on the train map', () => {
  assert.match(readFileSync('app/sitemap.ts', 'utf8'), /\.\.\.alamRoutes\.map/);
  assert.match(readFileSync('components/learning/laluan/train-map.tsx', 'utf8'), /a = alamTotals\(readAlamProgress\(\)\)[\s\S]*adm: \{ played: a\.missions > 0, stars: a\.stars \}/);
});
