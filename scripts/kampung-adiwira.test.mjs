import test from 'node:test';
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
import { mkdtempSync, readFileSync, rmSync } from 'node:fs';
import { join } from 'node:path';
import { tmpdir } from 'node:os';
import { spawnSync } from 'node:child_process';

const later = ['rumah-saya', 'balai-keselamatan', 'menara-tinjau', 'markas-adiwira'];
const out = mkdtempSync(join(tmpdir(), 'zalea-alam-'));
const compiled = spawnSync(process.execPath, ['node_modules/typescript/bin/tsc', 'lib/learning/alam-manusia.ts', 'lib/learning/klinik-ceria.ts', ...later.map((f) => `lib/learning/${f}.ts`), '--module', 'commonjs', '--moduleResolution', 'node', '--target', 'es2022', '--skipLibCheck', '--resolveJsonModule', '--esModuleInterop', '--outDir', out, '--rootDir', 'lib/learning'], { encoding: 'utf8' });
if (compiled.status) throw Error(compiled.stdout + compiled.stderr);
const require = createRequire(import.meta.url);
const ka = require(join(out, 'alam-manusia.js'));
const kc = require(join(out, 'klinik-ceria.js'));
const [rs, bk, mt, ma] = later.map((f) => require(join(out, `${f}.js`)));
test.after(() => rmSync(out, { recursive: true, force: true }));

function seeded(seed) { let s = seed >>> 0; return () => ((s = (s * 1664525 + 1013904223) >>> 0) / 2 ** 32); }
function memory() { const m = new Map(); return { getItem: (k) => (m.has(k) ? m.get(k) : null), setItem: (k, v) => m.set(k, String(v)) }; }

test('six places follow the six KP2027 Alam dan Manusia themes and all are open', () => {
  assert.deepEqual(ka.places.map((p) => [p.theme, p.themeName]), [['1.0', 'Saya Unik dan Istimewa'], ['2.0', 'Saya Sihat, Saya Gembira'], ['3.0', 'Kekal Selamat'], ['4.0', 'Indahnya Alam'], ['5.0', 'Jendela Dunia'], ['6.0', 'Adiwira Cilik']]);
  assert.deepEqual(ka.places.map((p) => p.route), ['rumah-saya', 'klinik-ceria', 'balai-keselamatan', 'taman-alam', 'menara-tinjau', 'markas-adiwira'].map((s) => `/learning/malaysia/curriculum/primary/tahun-1/alam-dan-manusia/${s}`));
  for (const p of ka.places) assert.ok(p.x >= 0 && p.x <= 1052 && p.y >= 0 && p.y <= 640, p.id);
  assert.deepEqual([...ka.alamRoutes], [ka.alamPath, ...ka.places.map((p) => p.route)]);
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
  for (const pl of ka.places) assert.ok(ka.placeReport(pl.id).segments.length, pl.id);
  // Playing Taman Alam again leaves the clinic alone.
  const t = ka.recordTamanMission({ stars: 1, creature: 'budak', segments: { isih: { correct: 1, tries: 8 }, keperluan: { correct: 1, tries: 6 }, perasaan: { correct: 1, tries: 2 } } }, store);
  assert.deepEqual(t.klinik, p.klinik);
  assert.deepEqual(ka.parseAlamProgress('{"version":1,"klinik":{"missions":"x","bestStars":7,"segments":{"makan":{"correct":3,"tries":1}}}}'), ka.emptyAlamProgress());
});

const same = (a, b, msg) => assert.deepEqual([...a].sort(), [...b].sort(), msg);

test('the last four places name only standards they practise, and touch safety is never one', () => {
  const codes = (id) => ka.laterSegments[id].flatMap((s) => s.standards);
  assert.deepEqual(codes('rumah'), ['SP 1.1.1', 'SP 1.1.4', 'SP 1.1.7', 'SP 1.1.11', 'SP 1.1.14']);
  assert.deepEqual(codes('balai'), ['SP 3.1.1', 'SP 3.1.2', 'SP 3.1.10', 'SP 3.1.3', 'SP 3.1.7']);
  assert.deepEqual(codes('menara'), ['SP 5.1.1', 'SP 5.1.2', 'SP 5.1.3', 'SP 5.1.7', 'SP 5.2.2', 'SP 5.2.3']);
  assert.deepEqual(codes('markas'), ['SP 6.1.1', 'SP 6.1.2', 'SP 6.1.3', 'SP 6.2.1', 'SP 6.2.2', 'SP 6.2.3']);
  const pages = readFileSync('components/learning/alam/alam-pages.tsx', 'utf8');
  for (const p of ka.places) for (const s of ka.placeReport(p.id).segments) for (const code of s.standards) assert.ok(pages.includes(`'${code}': {`), code);
  const game = readFileSync('lib/learning/balai-keselamatan.ts', 'utf8').split('\n').filter((l) => !l.startsWith('//')).join('\n') + readFileSync('components/learning/alam/balai-keselamatan-game.tsx', 'utf8');
  assert.doesNotMatch(game, /sentuh/i);
  assert.match(pages, /15999/); assert.match(pages, /019-261 5999/);
  assert.equal(bk.EMERGENCY, '999');
});

test('no page or game in the village still says coming soon, and no game asks for typing, sound or camera', () => {
  const files = ['alam-pages', 'kampung-map', 'mission', 'rumah-saya-game', 'balai-keselamatan-game', 'menara-tinjau-game', 'markas-adiwira-game'].map((f) => readFileSync(`components/learning/alam/${f}.tsx`, 'utf8')).join('\n');
  assert.doesNotMatch(files, /akan datang|coming soon|sedang dibina|being built/i);
  assert.doesNotMatch(files, /<input|<textarea|getUserMedia|new Audio|speechSynthesis|adsbygoogle/);
});

test('both languages are filled in everywhere in the last four places', () => {
  const walk = (x, at) => {
    if (!x || typeof x !== 'object') return;
    if (typeof x.ms === 'string' || typeof x.en === 'string') { assert.ok(x.ms?.trim() && x.en?.trim(), at); assert.doesNotMatch(x.ms, /\bseret/i, at); return; }
    for (const [k, v] of Object.entries(x)) walk(v, `${at}.${k}`);
  };
  for (const [n, mod] of Object.entries({ rs, bk, mt, ma })) walk({ ...mod }, n);
});

test('the last four missions are well formed for many seeds', () => {
  for (let seed = 1; seed <= 300; seed++) {
    const r = rs.createRumahMission(seeded(seed));
    same(r.tray, rs.partIds); same(r.senses, Object.keys(rs.organs)); same(r.shirts, ['s', 'm', 'l']);
    assert.equal(r.growChoices.filter((c) => c.ms === rs.growQ.answer.ms).length, 1);
    assert.equal(r.loveTiles.length, 6); assert.equal(r.loveTiles.filter((id) => rs.loves[id].love).length, rs.LOVES_TO_FIND);

    const b = bk.createBalaiMission(seeded(seed));
    same(b.walls.flatMap((w) => w.tiles), Object.keys(bk.screens));
    for (const w of b.walls) { assert.equal(w.tiles.length, 3); const bad = bk.unsafeIn(w.place).length; assert.ok(bad >= 1 && bad < 3, w.place); }
    same(b.calls, bk.teamIds); same(b.garage, bk.teamIds); assert.equal(b.calls.at(-1), 'tentera');
    same(b.details, Object.keys(bk.details));
    assert.equal(new Set(b.plights.map((p) => p.plight.id)).size, 2);
    for (const { plight, choices } of b.plights) { assert.equal(choices.length, 3); assert.equal(choices.filter((c) => c.ms === plight.answer.ms).length, 1); }

    const t = mt.createMenaraMission(seeded(seed));
    same(t.glowTiles, mt.glowIds);
    const at = Object.values(t.lostAt);
    assert.equal(new Set(at).size, 3); for (const n of at) assert.ok(n > 0 && n < mt.ROOM.cols * mt.ROOM.rows);
    same(t.crafts, mt.craftIds); same(t.craftTiles, mt.craftIds);
    for (const q of t.lightQs) assert.equal(q.choices.filter((c) => c.ms === q.q.answer.ms).length, 1);
    assert.deepEqual(t.tours.map((x) => x.view.length), [3, 4]);
    for (const x of t.tours) { same(x.view, x.ask); for (const id of x.view) assert.equal(mt.marks[id].malaysia, x.malaysia); }

    const h = ma.createMarkasMission(seeded(seed));
    assert.equal(new Set(h.rounds.map((x) => x.id)).size, ma.PROBLEMS_PER_MISSION);
    same(h.powers, ma.powerIds);
    for (const x of h.rounds) { same(x.spots, [0, 1, 2]); same(x.steps, [0, 1, 2]); assert.notDeepEqual(x.steps, [0, 1, 2]); }
  }
});

test('the facts the last four places rest on', () => {
  same(bk.screens && Object.keys(bk.details).filter((id) => bk.details[id].lock), ['telefon', 'alamat', 'katalaluan']);
  same(mt.glowIds.filter((id) => mt.glows[id].light), ['matahari', 'lilin', 'api', 'suluh']);
  same(mt.markIds.filter((id) => mt.marks[id].malaysia), ['klcc', 'jambatan', 'kinabalu']);
  for (let n = mt.SHADOW.near; n < mt.SHADOW.far; n++) assert.ok(mt.shadowScale(n + 1) > mt.shadowScale(n), 'nearer the lamp, bigger the shadow');
  assert.deepEqual([rs.fit('l', 's'), rs.fit('m', 'm'), rs.fit('s', 'l')], [1, 0, -1]);
  assert.ok(rs.kinIds.includes('penjaga'));
  // The finale draws on each of the other five places once; only the first spot in a scene is the problem.
  same(ma.problemIds.map((id) => ma.problems[id].power), ka.places.map((p) => p.id).filter((id) => id !== 'markas'));
  for (const id of ma.problemIds) { const { spots, steps } = ma.problems[id]; assert.equal(steps.length, 3); assert.deepEqual(spots.map((s) => !s.silly), [true, false, false], id); }
});

test('old saves survive the last four places, and six badges make an adiwira cilik', () => {
  const store = memory();
  store.setItem(ka.ALAM_STORAGE_KEY, '{"version":1,"badges":["klinik","taman"],"missions":2,"bestStars":3,"lastCreature":"budak","taman":{"isih":{"correct":9,"tries":16},"keperluan":{"correct":8,"tries":12},"perasaan":{"correct":4,"tries":4}},"klinik":{"missions":1,"bestStars":2,"segments":{"bersih":{"correct":4,"tries":5},"makan":{"correct":4,"tries":4},"postur":{"correct":3,"tries":4}}}}');
  const old = ka.readAlamProgress(store);
  assert.deepEqual(ka.alamTotals(old), { missions: 3, stars: 5 });
  let p = old;
  for (const id of ka.laterPlaceIds) {
    assert.equal(ka.isAdiwira(p), false);
    const segments = Object.fromEntries(ka.laterSegments[id].map((s) => [s.id, { correct: 1, tries: 2 }]));
    p = ka.recordPlaceMission(id, { stars: 2, segments }, store);
    assert.equal(ka.placeReport(id, p).missions, 1);
    assert.deepEqual(p[id].segments, segments);
  }
  assert.equal(ka.isAdiwira(p), true);
  assert.deepEqual([p.missions, p.taman, p.klinik], [old.missions, old.taman, old.klinik]);
  assert.deepEqual(ka.readAlamProgress(store), p);
  assert.deepEqual(ka.alamTotals(p), { missions: 7, stars: 13 });
  assert.deepEqual(ka.parseAlamProgress('{"version":1,"rumah":{"missions":-1,"bestStars":8,"segments":{"tubuh":{"correct":9,"tries":1}}},"markas":"x"}'), ka.emptyAlamProgress());
});

test('every place has its page, its twin in the Games app and an English name', () => {
  const names = readFileSync('lib/learning/names.ts', 'utf8');
  for (const p of ka.places) {
    const slug = p.route.split('/').at(-1), at = `curriculum/primary/tahun-1/alam-dan-manusia/${slug}/page.tsx`;
    assert.ok(readFileSync(`app/learning/malaysia/${at}`, 'utf8').includes('createEducationalMetadata'), slug);
    assert.ok(readFileSync(`app/games/kurikulum/${at.slice('curriculum/'.length)}`, 'utf8').includes(`@/app/learning/malaysia/${at.replace('.tsx', '')}`), slug);
    assert.ok(names.includes(`'${p.name}': '${p.nameEn}'`), p.name);
  }
  assert.match(readFileSync('components/learning/curriculum-pages.tsx', 'utf8'), /world:'Kampung Adiwira',items:alamPlaces\.map/);
});

test('the world is in the sitemap and on the train map', () => {
  assert.match(readFileSync('app/sitemap.ts', 'utf8'), /\.\.\.alamRoutes\.map/);
  assert.match(readFileSync('components/learning/laluan/train-map.tsx', 'utf8'), /a = alamTotals\(readAlamProgress\(\)\)[\s\S]*adm: \{ played: a\.missions > 0, stars: a\.stars \}/);
});
