// Rumah Bentuk, Menara Jam, Taman Ulat and Kebun Buah: every answer is worked out again here from what the child sees.
import test from 'node:test';
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
import { existsSync, mkdtempSync, readFileSync, rmSync } from 'node:fs';
import { join } from 'node:path';
import { tmpdir } from 'node:os';
import { spawnSync } from 'node:child_process';

const files = ['rumah-bentuk', 'menara-jam', 'taman-ulat', 'kebun-buah', 'matematik', 'names'];
const out = mkdtempSync(join(tmpdir(), 'zalea-pulau-'));
const compiled = spawnSync(process.execPath, ['node_modules/typescript/bin/tsc', ...files.map((f) => `lib/learning/${f}.ts`), '--module', 'commonjs', '--moduleResolution', 'node', '--target', 'es2022', '--skipLibCheck', '--outDir', out], { encoding: 'utf8' });
if (compiled.status) throw Error(compiled.stdout + compiled.stderr);
const require = createRequire(import.meta.url);
const [b, j, u, k, m, names] = files.map((f) => require(join(out, `${f}.js`)));
test.after(() => rmSync(out, { recursive: true, force: true }));
const seeded = (seed) => { let s = seed >>> 0; return () => ((s = (s * 1664525 + 1013904223) >>> 0) / 2 ** 32); };
const memory = () => { const d = new Map(); return { getItem: (x) => d.get(x) ?? null, setItem: (x, v) => d.set(x, v) }; };
const SEEDS = 1500;

const games = [
  { id: 'rumah', topic: 'ruang', levels: b.bentukLevels, visit: b.bentukVisit, texts: (r) => [b.bentukPrompt(r), b.bentukFact(r), b.bentukHint(r), ...b.shapes.map((s) => b.bentukHint(r, s))] },
  { id: 'jam', topic: 'masa', levels: j.jamLevels, visit: j.jamVisit, texts: (r) => [j.jamPrompt(r), j.jamFact(r), j.jamHint(r, 1), j.jamHint(r, 28), j.jamHint(r)] },
  { id: 'ulat', topic: 'panjang', levels: u.ulatLevels, visit: u.ulatVisit, texts: (r) => [u.ulatPrompt(r), u.ulatFact(r), u.ulatHint(r, 1), u.ulatHint(r, 12)] },
  { id: 'kebun', topic: 'data', levels: k.kebunLevels, visit: k.kebunVisit, texts: (r) => [k.kebunPrompt(r), k.kebunFact(r), k.kebunHint(r), k.kebunHint(r, 'mangga')] },
];
/** Runs check on every round of many visits, and returns which kinds came up. */
function each(id, check) {
  const g = games.find((x) => x.id === id), kinds = new Set();
  for (let seed = 1; seed <= SEEDS; seed++) for (const { level } of g.levels) for (const r of g.visit(level, seeded(seed * 7919 + level))) { kinds.add(r.kind); check(r, JSON.stringify(r)); }
  return [...kinds].sort();
}
const oneRight = (choices, answer, note) => { assert.equal(choices.length, 3, note); assert.equal(new Set(choices).size, 3, note); assert.ok(choices.includes(answer), note); };
/** Only one entry may be the extreme one. */
const onlyExtreme = (list, most, answer, note) => { const x = (most ? Math.max : Math.min)(...list); assert.equal(list.filter((n) => n === x).length, 1, note); assert.equal(list[answer], x, note); };

test('each place covers every standard of its topic, level by level, and nothing else', () => {
  for (const g of games) {
    assert.deepEqual([...new Set(g.levels.flatMap((l) => l.standards))], m.topics.find((t) => t.id === g.topic).standards.map((s) => s.code));
    for (let seed = 1; seed <= 300; seed++) for (const { level, standards } of g.levels) {
      const visit = g.visit(level, seeded(seed * 31));
      assert.equal(visit.length, 5);
      assert.deepEqual([...new Set(visit.map((r) => r.code))].sort(), standards, `${g.id} ${level}`);
    }
  }
});

test('all wording is complete in both languages, never scolds and never does sums in Kebun Buah', () => {
  for (const g of games) each(g.id, (r, note) => {
    for (const t of g.texts(r)) for (const s of [t.ms, t.en]) { assert.ok(s, note); assert.doesNotMatch(s, /undefined|NaN|null/, note + s); assert.doesNotMatch(s, /seret|salah!|wrong!/i, note + s); }
    if (g.id === 'kebun') for (const t of g.texts(r)) assert.doesNotMatch(t.ms + t.en, /\d \+ \d|\d [-−] \d/, note);
  });
});

test('Rumah Bentuk: one fair answer, four flat shapes only', () => {
  const asks = new Set(), forms = new Set();
  const kinds = each('rumah', (r, note) => {
    if (r.kind === 'nyala') {
      const good = r.panes.filter((p) => (r.ask.by === 'nama' ? p.shape === r.ask.shape : (p.shape === 'bulat' ? 0 : p.shape === 'tiga' ? 3 : 4) === r.ask.corners));
      assert.equal(r.panes.length, 9, note); assert.ok(good.length >= 3 && good.length <= 4, note); assert.equal(good.length, r.panes.filter((p) => b.fits(p.shape, r.ask)).length);
      assert.ok(r.panes.every((p) => b.shapes.includes(p.shape) && p.form < b.FORMS[p.shape]), note);
      asks.add(JSON.stringify(r.ask)); r.panes.filter((p) => p.shape === 'tiga').forEach((p) => forms.add(p.form));
    }
    if (r.kind === 'objek') { oneRight(r.options, r.answer, note); assert.deepEqual(r.options.filter((t) => b.things[t].shape === r.shape), [r.answer], note); }
    if (r.kind === 'pola') {
      assert.equal(r.row.length, b.PATH); assert.equal(new Set(r.tray).size, r.tray.length); assert.ok(r.gaps.every((g) => r.tray.includes(r.row[g])), note); assert.ok(r.gaps.length <= 2);
      // Any repeating pattern of up to four stones that agrees with the stones on show must give the same missing stones.
      let found = 0;
      for (let p = 1; p <= 4; p++) {
        const unit = Array(p).fill(null); let ok = true;
        r.row.forEach((s, i) => { if (r.gaps.includes(i)) return; if (unit[i % p] && unit[i % p] !== s) ok = false; unit[i % p] = s; });
        if (!ok) continue; found++; for (const g of r.gaps) assert.equal(unit[g % p], r.row[g], note);
      }
      assert.ok(found, note);
    }
    if (r.kind === 'kira') { oneRight(r.choices, r.answer, note); assert.equal(r.answer, b.pictures[r.picture].pieces.filter((p) => p.s === r.shape).length); assert.ok(r.answer >= 1 && r.choices.every((n) => n >= 1)); }
    if (r.kind === 'bina') { oneRight(r.options, r.answer, note); assert.deepEqual(r.options.filter((p) => b.builds[r.target].yes.includes(p)), [r.answer], note); assert.ok(r.options.every((p) => b.builds[r.target].yes.includes(p) || b.builds[r.target].no.includes(p)), note); }
  });
  assert.deepEqual(kinds, ['bina', 'kira', 'nyala', 'objek', 'pola']);
  assert.equal(asks.size, 7); assert.equal(forms.size, 5, 'triangles of every form');
});

test('Rumah Bentuk: the picture pieces really are the shapes they are counted as', () => {
  for (const [id, { pieces }] of Object.entries(b.pictures)) for (const p of pieces) {
    if (p.s === 'sama') assert.equal(p.b[2], p.b[3], id);
    if (p.s === 'tepat') assert.ok(Math.max(p.b[2], p.b[3]) / Math.min(p.b[2], p.b[3]) >= 1.4, id + JSON.stringify(p));
    if (p.s === 'tiga') { const [x1, y1, x2, y2, x3, y3] = p.p; assert.ok(Math.abs((x2 - x1) * (y3 - y1) - (x3 - x1) * (y2 - y1)) > 100, id); }
    const flat = p.s === 'bulat' ? [p.c[0] - p.c[2], p.c[1] - p.c[2], p.c[0] + p.c[2], p.c[1] + p.c[2]] : p.s === 'tiga' ? p.p : [p.b[0], p.b[1], p.b[0] + p.b[2], p.b[1] + p.b[3]];
    assert.ok(flat.every((n, i) => n >= 0 && n <= (i % 2 ? 160 : 200)), id + JSON.stringify(p));
  }
});

test('Menara Jam: whole hours, fair day order and a true calendar', () => {
  const said = new Set();
  const kinds = each('jam', (r, note) => {
    if (r.kind === 'putar') {
      assert.ok(Number.isInteger(r.answer) && r.answer >= 1 && r.answer <= 12 && r.start >= 1 && r.start <= 12 && r.start !== r.answer, note); said.add(r.say);
      if (r.say === 'selepas') assert.equal(r.answer, r.start === 12 ? 1 : r.start + 1, note);
      if (r.say === 'sebelum') assert.equal(r.answer, r.start === 1 ? 12 : r.start - 1, note);
    }
    if (r.kind === 'baca') { oneRight(r.choices, r.hour, note); assert.ok(r.choices.every((h) => h >= 1 && h <= 12)); }
    if (r.kind === 'waktu') { const { at } = j.acts[r.act]; assert.equal(r.answer, at < 12 ? 'pagi' : at === 12 ? 'tengah' : at < 19 ? 'petang' : 'malam', note); }
    if (r.kind === 'susun') { const at = r.order.map((a) => j.acts[a].at); assert.ok(at.every((t, i) => !i || t > at[i - 1]), note); assert.deepEqual([...r.cards].sort(), [...r.order].sort()); assert.notDeepEqual(r.cards, r.order); }
    if (r.page) {
      const { month, events } = r.page, day = (d) => new Date(Date.UTC(j.CALENDAR_YEAR, month, d)).getUTCDay(), last = new Date(Date.UTC(j.CALENDAR_YEAR, month + 1, 0)).getUTCDate();
      assert.equal(new Set(events.map((e) => e.date)).size, 4, note); assert.ok(events.every((e) => e.date >= 1 && e.date <= last));
      const all = Array.from({ length: last }, (_, i) => i + 1);
      if (r.kind === 'tarikh') assert.ok(all.includes(r.answer), note);
      if (r.kind === 'acara') { oneRight(r.choices, r.answer, note); assert.equal(r.answer, day(events.find((e) => e.id === r.event).date), note); }
      if (r.kind === 'pertama') assert.equal(r.answer, all.find((d) => day(d) === r.day), note);
      if (r.kind === 'bilang') { oneRight(r.choices, r.answer, note); assert.equal(r.answer, all.filter((d) => day(d) === r.day).length, note); }
      if (r.kind === 'bulan') { oneRight(r.choices, r.answer, note); assert.equal(r.answer, (month + (r.next ? 1 : 11)) % 12, note); }
    }
    for (const t of [j.jamPrompt(r), j.jamFact(r)]) assert.doesNotMatch(t.ms + t.en, /minit|minute|setengah|half past|\d:\d/i, note);
  });
  assert.deepEqual(kinds, ['acara', 'baca', 'bilang', 'bulan', 'pertama', 'putar', 'susun', 'tarikh', 'waktu']);
  assert.equal(said.size, 4);
  assert.equal(new Set(Object.values(j.acts).map((a) => a.at)).size, 8, 'no two activities share an hour');
  assert.ok(j.dayShort.ms.length === 7 && j.dayShort.en.length === 7);
  assert.ok(Object.values(j.acts).every((a) => a.at !== 13 && a.at !== 19), 'hours people name in two ways are left out');
});

test('Taman Ulat: nothing leaves the ruler, at most three objects, one answer', () => {
  const seen = { same: 0, tricky: 0, offZero: 0 };
  const kinds = each('ulat', (r, note) => {
    for (const x of r.bugs ?? (r.bug ? [r.bug] : [])) assert.ok(x.len >= 1 && x.at >= 0 && x.at + x.len <= (r.unit && r.unit !== 'cm' ? u.BED : u.RULER), note);
    if (r.kind === 'susunatur') assert.ok(r.answer >= 1 && r.answer <= u.BED, note);
    if (r.kind === 'jengkal') { assert.ok(r.small > r.big, note); assert.equal(r.answer, r.want === 'banyak' ? 'adik' : 'ayah'); }
    if (r.kind === 'banding') {
      const lens = r.bugs.map((x) => x.len); assert.ok(lens.length <= 3);
      if (r.answer === 'sama') { seen.same++; assert.equal(lens.length, 2); assert.equal(lens[0], lens[1], note); assert.notEqual(r.bugs[0].at, r.bugs[1].at, note); }
      else { onlyExtreme(lens, r.want === 'panjang', r.answer, note); const ends = r.bugs.map((x) => x.at + x.len); if (r.want === 'panjang' && ends[r.answer] < Math.max(...ends)) seen.tricky++; }
    }
    if (r.kind === 'tumbuh') assert.ok(r.answer >= 1 && r.answer <= u.RULER && r.start >= 1 && r.start <= u.RULER && r.start !== r.answer, note);
    if (r.kind === 'ukur') { oneRight(r.choices, r.answer, note); assert.equal(r.answer, r.bug.len); if (r.bug.at) { seen.offZero++; assert.ok(r.choices.includes(r.bug.at + r.bug.len), note); } }
    if (r.kind === 'tinggi') { assert.equal(r.heights.length, 3); assert.ok(r.heights.every((h) => h > 0 && h <= 100)); onlyExtreme(r.heights, r.want === 'tinggi', r.answer, note); }
    if (r.kind === 'beza') { oneRight(r.choices, r.answer, note); assert.equal(r.answer, r.bugs[0].len - r.bugs[1].len, note); assert.ok(r.choices.every((n) => n >= 1)); }
    if (r.kind === 'baris') { const l = r.order.map((i) => r.bugs[i].len); assert.ok(l.length === 3 && l[0] < l[1] && l[1] < l[2], note); }
  });
  assert.deepEqual(kinds, ['banding', 'baris', 'beza', 'jengkal', 'susunatur', 'tinggi', 'tumbuh', 'ukur']);
  assert.ok(seen.same && seen.tricky && seen.offZero);
});

test('Kebun Buah: one picture is 1 or 10, amounts stay within 100, one answer', () => {
  const keys = new Set();
  const kinds = each('kebun', (r, note) => {
    if (r.key) { keys.add(r.key); assert.ok(r.key === 1 || r.key === 10); }
    if (r.rows) { assert.equal(new Set(r.rows.map((x) => x.fruit)).size, r.rows.length, note); assert.ok(r.rows.every((x) => x.symbols >= 1 && x.symbols <= k.ROW_MAX && x.symbols * (r.key ?? 1) <= 100), note); }
    const amount = (i) => r.rows[i].symbols * r.key;
    if (r.kind === 'petik') { for (const x of r.rows) assert.equal(r.tree.filter((f) => f === x.fruit).length, x.symbols, note); assert.equal(r.tree.length, r.rows.reduce((n, x) => n + x.symbols, 0)); assert.ok(r.rows.some((x) => x.symbols >= 5)); }
    if (r.choices) { oneRight(r.choices, r.answer, note); assert.ok(r.choices.every((n) => n >= 1 && n <= 100), note); }
    if (r.kind === 'baca') assert.equal(r.answer, amount(r.row), note);
    if (r.kind === 'paling') onlyExtreme(r.rows.map((x) => x.symbols), r.want === 'banyak', r.answer, note);
    if (r.kind === 'sama') assert.deepEqual(r.rows.map((x, i) => i).filter((i) => i !== r.row && amount(i) === amount(r.row)), [r.answer], note);
    if (r.kind === 'jumlah') assert.equal(r.answer, amount(r.pair[0]) + amount(r.pair[1]), note);
    if (r.kind === 'beza') { assert.equal(r.answer, amount(r.pair[0]) - amount(r.pair[1]), note); assert.ok(r.answer > 0); }
  });
  assert.deepEqual(kinds, ['baca', 'beza', 'bina', 'gundal', 'jumlah', 'paling', 'petik', 'sama']);
  assert.equal(keys.size, 2);
});

test('explanations read the way a teacher would say them', () => {
  assert.deepEqual(j.jamPrompt({ kind: 'putar', code: '5.1.1', say: 'perkataan', start: 3, answer: 7 }), { ms: 'Cicak mahu bangun pukul tujuh. Putar jam, kemudian bunyikan loceng!', en: 'Gecko wants to wake up at seven o’clock. Turn the clock, then ring the bell!' });
  assert.equal(j.jamFact({ kind: 'putar', code: '5.1.1', say: 'selepas', start: 12, answer: 1 }).ms, 'Selepas pukul 12 ialah pukul 1');
  assert.deepEqual([j.actTime('makan').ms, j.actTime('bola').ms, j.actTime('tidur').ms, j.actTime('sarapan').en], ['12 tengah hari', '5 petang', '9 malam', '8 in the morning']);
  assert.equal(u.ulatFact({ kind: 'ukur', code: '6.2.2', bug: { at: 3, len: 7 }, answer: 7, choices: [] }).ms, 'Dari 3 hingga 10 ialah 7 cm');
  assert.equal(b.bentukFact({ kind: 'bina', code: '4.1.3', target: 'sama', options: [], answer: 'tt' }).en, '2 triangles make 1 square');
  assert.deepEqual(k.kebunFact({ kind: 'bina', code: '7.1.2', key: 1, rows: [{ fruit: 'mangga', symbols: 1 }, { fruit: 'epal', symbols: 3 }] }), { ms: '1 mangga, 3 epal', en: '1 mango, 3 apples' });
  assert.equal(k.kebunFact({ kind: 'jumlah', code: '7.1.4', key: 10, rows: [], pair: [0, 1], answer: 80, choices: [] }).ms, '8 gambar semuanya = 80 biji');
});

test('old progress is kept when the new places save theirs', () => {
  const store = memory();
  store.setItem(m.MATEMATIK_STORAGE_KEY, JSON.stringify({ version: 1, stars: { bas: { 1: 3, 2: 2 }, guli: { 1: 1 } }, standards: { '2.1.1': { correct: 4, tries: 5 } }, stickers: ['bas', 'guli'], trips: 3 }));
  games.forEach((g) => m.recordTrip(g.id, 2, 3, g.levels[1].standards.map((code) => ({ code, correct: true })), store));
  const p = m.readMatematikProgress(store);
  assert.deepEqual(p.stars, { bas: { 1: 3, 2: 2 }, guli: { 1: 1 }, rumah: { 2: 3 }, jam: { 2: 3 }, ulat: { 2: 3 }, kebun: { 2: 3 } });
  assert.deepEqual(p.standards['2.1.1'], { correct: 4, tries: 5 }); assert.deepEqual(p.standards['4.1.2'], { correct: 1, tries: 1 });
  assert.equal(p.trips, 7); assert.equal(p.stickers.length, 6);
});

test('every island place is open, on both routes, listed and named in both languages', () => {
  assert.equal(m.places.length, 7);
  const list = readFileSync('components/learning/curriculum-pages.tsx', 'utf8');
  for (const p of m.places) {
    assert.ok(m.matematikRoutes.includes(p.route), p.id); assert.ok(p.sign);
    assert.ok(existsSync(`app${p.route}/page.tsx`)); assert.ok(existsSync(`app${p.route.replace('/learning/malaysia/curriculum', '/games/kurikulum')}/page.tsx`), p.id);
    assert.ok(list.includes(`{title:'${p.name}'`), p.name); assert.equal(names.enName(p.name), p.nameEn);
  }
  for (const f of ['matematik-pages', 'pulau-nombor-map']) assert.doesNotMatch(readFileSync(`components/learning/matematik/${f}.tsx`, 'utf8'), /akan datang|coming soon|sedang dibina|being built/i);
  assert.match(readFileSync('components/learning/matematik/matematik-pages.tsx', 'utf8'), /pembaris di sini ialah lukisan/);
});
