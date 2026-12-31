import test from 'node:test';
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
import { mkdtempSync, readFileSync, readdirSync, rmSync } from 'node:fs';
import { join } from 'node:path';
import { tmpdir } from 'node:os';
import { spawnSync } from 'node:child_process';

const out = mkdtempSync(join(tmpdir(), 'zalea-pokok-'));
const compiled = spawnSync(process.execPath, ['node_modules/typescript/bin/tsc', 'lib/learning/pokok-rooms.ts', '--module', 'commonjs', '--moduleResolution', 'node', '--target', 'es2022', '--skipLibCheck', '--resolveJsonModule', '--esModuleInterop', '--outDir', out, '--rootDir', 'lib/learning'], { encoding: 'utf8' });
if (compiled.status) throw Error(compiled.stdout + compiled.stderr);
const rp = createRequire(import.meta.url)(join(out, 'rumah-pokok.js'));
const pr = createRequire(import.meta.url)(join(out, 'pokok-rooms.js'));
test.after(() => rmSync(out, { recursive: true, force: true }));

function seeded(seed) { let s = seed >>> 0; return () => ((s = (s * 1664525 + 1013904223) >>> 0) / 2 ** 32); }
function memory() { const m = new Map(); return { getItem: (k) => (m.has(k) ? m.get(k) : null), setItem: (k, v) => m.set(k, String(v)) }; }
const base = '/learning/malaysia/curriculum/primary/tahun-1/pendidikan-islam';

test('seven open rooms follow the seven KP2027 bidang', () => {
  assert.deepEqual(rp.rooms.map((r) => [r.bidang, r.bidangName]), [['1.0', 'al-Quran'], ['2.0', 'Hadis'], ['3.0', 'Akidah'], ['4.0', 'Fiqah'], ['5.0', 'Akhlak dan Tasawuf'], ['6.0', 'Sirah'], ['7.0', 'Jawi']]);
  assert.deepEqual([...rp.pokokRoutes], [base, ...['beranda-huruf', 'tangga-salam', 'jendela-langit', 'perigi-jernih', 'jamuan-kelip', 'sudut-kisah', 'meja-jawi'].map((x) => `${base}/${x}`)]);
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
  assert.match(code, /<BackLink to="laluan" \/>/);
});

test('every step, guest and situation has a picture', () => {
  const art = readFileSync('components/learning/rumah-pokok/art.tsx', 'utf8');
  for (const id of [...rp.steps.map((s) => s.id), ...Object.keys(rp.guests), ...rp.tableScenes.map((s) => s.id), ...rp.familyScenes.map((s) => s.id)]) assert.ok(art.includes(`case '${id}':`), id);
});

test('the world is in the sitemap, on the train map and in the games app', () => {
  assert.match(readFileSync('app/sitemap.ts', 'utf8'), /\.\.\.pokokRoutes\.map/);
  assert.match(readFileSync('components/learning/laluan/train-map.tsx', 'utf8'), /pi: \{ played: pokok\.visits > 0, stars: pokok\.stars \}/);
  for (const r of rp.pokokRoutes) assert.match(readFileSync('app' + r.replace('/learning/malaysia/curriculum', '/games/kurikulum') + '/page.tsx', 'utf8'), /export \{ default, metadata \}/);
  assert.match(readFileSync('components/games/kurikulum/kurikulum-home.tsx', 'utf8'), /pi: bi\('Adab/);
});

// ---- Beranda Huruf, Tangga Salam and Meja Jawi (pokok-rooms.ts)
const roomsCode = readFileSync('lib/learning/pokok-rooms.ts', 'utf8'), roomArt = readFileSync('components/learning/rumah-pokok/room-art.tsx', 'utf8');
/** The document's own examples for SP 7.1.4 that this game uses. */
const allowedWords = ['سوسو', 'کاکي', 'ݢولا', 'بولا', 'ساتو', 'کوکو'];

test('the only Arabic script is single letters and the six Malay words from the document', () => {
  const runs = roomsCode.match(/[\u0600-\u06ff\u0750-\u077f\ufb50-\ufdff\ufe70-\ufeff]+/g);
  assert.ok(runs.length > 60);
  for (const r of runs) assert.ok([...r].length === 1 || allowedWords.includes(r), r);
  assert.deepEqual(pr.words.map((w) => w.jawi), allowedWords);
  assert.doesNotMatch(roomsCode, /[\u064b-\u0655\u0670]/); // no vowel marks: reading aloud stays with a teacher
});

test('the greeting manners state no rulings and quote nothing', () => {
  const child = JSON.stringify([pr.greetings, pr.visitSteps, Object.values(pr.roomPlays).map((r) => [r.hello, r.win])]);
  assert.doesNotMatch(child, /sunnah|sunat|wajib|haram|dosa|pahala|makruh|hukum|nabi|rasul|allah|hadis|bukan islam|\bseret/i);
});

test('letters are told apart correctly: dots, look-alikes, order and joining', () => {
  const dots = { ب: 'Satu titik di bawah', ت: 'Dua titik di atas', ن: 'Satu titik di atas', ي: 'Dua titik di bawah', ج: 'Satu titik di tengah', ف: 'Satu titik di atas', ق: 'Dua titik di atas', س: 'Tiada titik', د: 'Tiada titik', ر: 'Tiada titik' };
  assert.deepEqual(Object.fromEntries(pr.hijaiah.map((h) => [h.glyph, h.dots])), dots);
  for (const h of pr.hijaiah) { assert.equal(new Set([h.glyph, ...h.alike]).size, 4); }
  const order = [...'ابتثجحخدذرزسشصضطظعغفقكلمنوهي'];
  for (const r of pr.runs) { const i = order.indexOf(r.row[0]); assert.deepEqual([...r.row, r.next], order.slice(i, i + 3)); assert.ok(!r.wrong.includes(r.next)); }
  assert.deepEqual(pr.loners.filter((x) => pr.joiners.includes(x)), []);
  assert.equal(new Set(pr.partners.map((p) => p.rumi)).size, pr.partners.length);
  assert.equal(new Set(pr.partners.map((p) => p.jawi)).size, pr.partners.length);
});

test('every room visit has five toys that can be finished, for many seeds', () => {
  for (const room of Object.values(pr.roomPlays)) for (let seed = 1; seed <= 300; seed++) {
    const toys = room.toys(seeded(seed));
    assert.equal(toys.length, pr.TOYS);
    assert.equal(new Set(toys.map((t) => t.id)).size, pr.TOYS);
    for (const t of toys) {
      if (t.kind === 'pick') { assert.equal(t.options.filter((o) => o.id === t.answer).length, 1, t.id); assert.equal(new Set(t.options.map((o) => o.id)).size, t.options.length, t.id); }
      if (t.kind === 'pick' && t.story) assert.ok(t.story.join(' ').includes(t.answer), t.id);
      if (t.kind === 'belong') { const ids = t.tiles.map((o) => o.id); assert.equal(new Set(ids).size, ids.length); assert.ok(t.right.every((id) => ids.includes(id)) && ids.length === t.right.length + 3); }
      if (t.kind === 'find') assert.equal(t.tiles.filter((g) => g === t.glyph).length, pr.FIND);
      if (t.kind === 'pair') assert.deepEqual([...t.order].sort(), t.pairs.map((p) => p.jawi).sort());
      if (t.kind === 'spell') { assert.deepEqual([...t.tiles].sort(), [...t.word.jawi].sort()); assert.notEqual(t.tiles.join(''), t.word.jawi); }
      if (t.kind === 'order') assert.notDeepEqual(t.tiles.map((o) => o.id), t.steps.map((o) => o.id));
    }
  }
});

test('every room picture is drawn', () => {
  for (const pic of [...pr.greetings.flatMap((g) => g.options.map((o) => o.pic)), ...pr.visitSteps.map((o) => o.pic), ...[...pr.faithDays, ...pr.washFacts, ...pr.waterDays, ...pr.kindDays].flatMap((g) => g.options.map((o) => o.pic)), ...[...pr.iman, ...pr.islam, ...pr.washSteps].map((o) => o.pic), ...pr.words.map((w) => w.pic), 'gandeng', 'sendiri']) assert.ok(new RegExp(`(\\n  |, )${pic}: `).test(roomArt), pic);
  for (const g of pr.greetings) assert.ok(roomArt.includes(`'${g.scene}'`), g.scene);
});

test('a room lights its own lantern beside the feast, and old saves still open', () => {
  const store = memory();
  store.setItem(rp.POKOK_STORAGE_KEY, JSON.stringify({ version: 1, lanterns: ['akhlak'], feasts: 2, bestStars: 1, parts: {} }));
  const p = rp.recordRoom('jawi', { stars: 3, tally: { correct: 4, tries: 5 } }, store);
  assert.deepEqual([p.lanterns, p.feasts, p.rooms.jawi], [['akhlak', 'jawi'], 2, { visits: 1, bestStars: 3, correct: 4, tries: 5 }]);
  assert.deepEqual(rp.readPokokProgress(store), p);
  assert.deepEqual(rp.pokokTotals(p), { visits: 3, stars: 3 });
  assert.deepEqual([rp.roomStars(p, 'akhlak'), rp.roomStars(p, 'jawi'), rp.roomStars(p, 'fiqah')], [1, 3, 0]);
});

test('the faith, wuduk and story rooms keep to the checked facts', () => {
  assert.deepEqual(pr.iman.map((o) => o.text.replace('Percaya kepada ', '')), ['Allah', 'Malaikat', 'Kitab', 'Rasul', 'Hari Akhirat', 'Qada dan Qadar']);
  assert.deepEqual(pr.islam.map((o) => o.id), ['syahadah', 'solat', 'puasa', 'zakat', 'haji']);
  assert.deepEqual(pr.washSteps.map((o) => o.id), ['muka', 'tangan', 'kepala', 'kaki']);
  const answers = Object.fromEntries(Object.values(pr.pages).flat().map((g) => [g.id, g.answer]));
  assert.deepEqual(answers, { tempat: 'Makkah', tahun: 'Tahun Gajah', bapa: 'Abdullah', ibu: 'Aminah', susuan: 'Halimah', datuk: 'Abdul Muttalib', saudara: 'Abu Talib' });
  const child = JSON.stringify([pr.iman, pr.islam, pr.faithDays, pr.washSteps, pr.washFacts, pr.waterDays, pr.pages, pr.kindDays]);
  assert.doesNotMatch(child, /sunnah|sunat|wajib|haram|dosa|pahala|makruh|hukum|batal|bismillah|\bseret/i);
  for (const m of child.match(/Muhammad(?! SAW)/g) ?? []) assert.fail(m);
});

test('people in the story are never drawn, and parents are told no teacher has checked it yet', () => {
  for (const g of Object.values(pr.pages).flat()) { assert.ok(g.story.length); assert.ok(!g.scene && g.options.every((o) => !o.pic)); }
  assert.match(readFileSync('components/learning/rumah-pokok/tree-pages.tsx', 'utf8'), /belum disemak oleh guru yang bertauliah/);
});
