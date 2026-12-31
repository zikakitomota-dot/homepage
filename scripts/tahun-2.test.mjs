import test from 'node:test';
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
import { existsSync, mkdtempSync, readFileSync, rmSync } from 'node:fs';
import { join } from 'node:path';
import { tmpdir } from 'node:os';
import { spawnSync } from 'node:child_process';

const out = mkdtempSync(join(tmpdir(), 'zalea-tahun2-'));
const compiled = spawnSync(process.execPath, ['node_modules/typescript/bin/tsc', 'lib/learning/dulang-darab.ts', 'lib/learning/kilang-coklat.ts', 'lib/learning/laluan.ts', 'lib/learning/kilang-rooms.ts', 'lib/learning/makmal-cipta.ts', 'lib/learning/perpustakaan.ts', 'lib/learning/big-top.ts', 'lib/learning/bot-memerang.ts', 'lib/learning/kem-ninja.ts', 'lib/learning/taman-rama-rama.ts', 'lib/learning/tahun-2-pages.ts', '--module', 'commonjs', '--moduleResolution', 'node', '--target', 'es2022', '--skipLibCheck', '--resolveJsonModule', '--esModuleInterop', '--outDir', out, '--rootDir', 'lib/learning'], { encoding: 'utf8' });
if (compiled.status) throw Error(compiled.stdout + compiled.stderr);
const require = createRequire(import.meta.url);
const t2 = require(join(out, 'tahun-2.js')), kc = require(join(out, 'kilang-coklat.js')), dd = require(join(out, 'dulang-darab.js')), lt = require(join(out, 'laluan.js'));
const kr = require(join(out, 'kilang-rooms.js')), mk = require(join(out, 'makmal-cipta.js')), pw = require(join(out, 'tahun-2-pages.js'));
const bm = require(join(out, 'perpustakaan.js')), en = require(join(out, 'big-top.js')), bt = require(join(out, 'bot-memerang.js')), nj = require(join(out, 'kem-ninja.js')), tm = require(join(out, 'taman-rama-rama.js'));
test.after(() => rmSync(out, { recursive: true, force: true }));
const seeded = (seed) => () => { seed = (seed * 1664525 + 1013904223) % 4294967296; return seed / 4294967296; };
const store = () => { const m = new Map(); return { getItem: (k) => m.get(k) ?? null, setItem: (k, v) => m.set(k, v) }; };

test('Tahun 2 has seven planets and shares no world or address with Tahun 1', () => {
  assert.equal(t2.planets.length, 7);
  const year1 = new Set(lt.subjects.flatMap((s) => [s.world.name, s.world.nameEn, s.world.route]));
  for (const p of t2.planets) for (const v of [p.world.ms, p.world.en, p.route]) assert.ok(!year1.has(v), `${v} is a Tahun 1 world`);
  assert.deepEqual(t2.openPlanets.map((p) => p.id), ['mat', 'sn', 'bm', 'bi', 'pi', 'pm', 'pj']);
});

test('one tap on a planet opens its world, with no second button', () => {
  const hub = readFileSync('components/learning/tahun-2/rocket-hub.tsx', 'utf8');
  assert.match(hub, /<Link href=\{p\.route\} className="m2-planet"/);
  assert.doesNotMatch(hub, /Mendarat|<button/);
});

test('the rocket stays in the sky and never stops on a planet', () => {
  for (const i of [null, 0, 1, 2, 3, 4, 5, 6]) {
    const s = t2.rocketSpot(i);
    assert.ok(s.wide[0] >= 37 && s.wide[0] <= 963 && s.wide[1] >= 37 && s.wide[1] <= 563, `wide ${i}`);
    assert.ok(s.phone[0] >= 37 && s.phone[0] <= 323 && s.phone[1] >= 37, `phone ${i}`);
    for (const p of t2.planets) assert.ok(Math.hypot(s.wide[0] - p.wide[0], s.wide[1] - p.wide[1] - 62) > 80, `rocket ${i} on ${p.id}`);
  }
  for (const view of ['wide', 'phone']) assert.doesNotMatch(t2.flightPath(view), /NaN|undefined/);
});

test('the factory covers every maths topic of the DSKP', () => {
  assert.equal(kc.rooms.length, 9);
  assert.deepEqual([...new Set(kc.rooms.map((r) => r.topic))].sort(), ['1.0', '2.0', '3.0', '4.0', '5.0', '6.0', '7.0', '8.0']);
  for (const level of dd.dulangLevels) for (const code of level.standards) assert.ok(kc.standards[code], code);
  const mat = Object.values(t2.games).filter((g) => g.planet === 'mat').flatMap((g) => g.codes);
  assert.deepEqual(Object.keys(kc.standards).sort(), [...mat].sort());
  assert.deepEqual(kc.rooms.map((r) => r.game), kc.rooms.map((r) => r.id));
});

test('every round stays inside the Tahun 2 limits and can be answered on the tray', () => {
  for (let seed = 1; seed <= 400; seed++) for (const level of [1, 2, 3]) {
    const visit = dd.dulangVisit(level, seeded(seed));
    assert.equal(visit.length, dd.ROUNDS);
    assert.equal(new Set(visit.map((r) => dd.orderText(r))).size, dd.ROUNDS, 'no order twice');
    for (const r of visit) {
      assert.ok(dd.dulangLevels[level - 1].standards.includes(r.code));
      if (r.kind === 'pesan') { assert.ok(r.total <= 24 && dd.traysFor(r.total).filter(([a, b]) => a > 1 && b > 1).length >= 2); continue; }
      assert.equal(r.rows * r.cols, r.total);
      assert.ok(r.rows >= 2 && r.rows <= dd.TRAY_ROWS && r.cols >= 2 && r.cols <= dd.TRAY_COLS);
      if (r.code === '2.3.1' || r.code === '2.4.1') assert.ok(r.rows <= 9 && r.cols <= 9, 'basic facts are one digit by one digit');
      else assert.ok(r.cols === 10 && r.rows <= 9);
      if (r.kind === 'sifir') { assert.equal(new Set(r.choices).size, 3); assert.ok(r.choices.includes(r.total) && r.choices.every((n) => n > 0)); }
    }
  }
});

test('the tray check agrees with the sum for every tray and every hint is true', () => {
  for (let seed = 1; seed <= 25; seed++) for (const level of [1, 2, 3]) for (const r of dd.dulangVisit(level, seeded(seed))) {
    const s = dd.startTray(r);
    let ways = 0;
    for (let a = 1; a <= dd.TRAY_ROWS; a++) for (let b = 1; b <= dd.TRAY_COLS; b++) {
      if ((s.lockRows && a !== s.rows) || (s.lockCols && b !== s.cols)) continue;
      const hint = dd.checkTray(r, a, b), line = r.kind === 'pesan' && a * b === r.total && (a === 1 || b === 1), right = r.kind === 'sifir' ? a === r.rows && b === r.cols : a * b === r.total && !line;
      assert.equal(hint === null, right);
      if (right) { ways++; const f = dd.fact(r, a, b); assert.doesNotMatch(f.ms + f.en, /undefined|NaN/); }
      else if (line) assert.match(hint.en, /more rows/);
      else if (r.kind === 'pesan') assert.equal(a * b + (a * b < r.total ? 1 : -1) * Number(hint.en.match(/(\d+) (more|extra)/)[1]), r.total);
      assert.match(dd.sumLine(r, a, b, false), /= \?$/, 'the total is not given away');
    }
    assert.ok(r.kind === 'pesan' ? ways >= 2 : ways === 1);
  }
});

test('pouring adds equal rows, and sharing stops when the chocolate runs out', () => {
  assert.equal(dd.addLine(4, 3), '4 + 4 + 4');
  assert.equal(dd.pourRows({ kind: 'pesan', total: 12 }, 5, 4), 5);
  assert.equal(dd.pourRows({ kind: 'kongsi', total: 12, rows: 3 }, 3, 5), 2);
});

test('every order has a second way, and the same tray twice does not count', () => {
  for (const total of dd.ORDERS) {
    const r = { kind: 'pesan', code: '2.3.1', total }, ways = dd.traysFor(total).filter(([a, b]) => a > 1 && b > 1);
    for (const first of ways) {
      assert.ok(dd.checkSecond(r, first, ...first));
      assert.ok(ways.some((w) => dd.checkSecond(r, first, ...w) === null), `${total}`);
      assert.doesNotMatch(dd.fact(r, ...first).en, /works too/, 'the second way is not given away');
    }
  }
});

test('the right total is not always in the same place', () => {
  const at = [0, 0, 0];
  for (let seed = 1; seed <= 300; seed++) for (const r of dd.dulangVisit(2, seeded(seed))) at[r.choices.indexOf(r.total)]++;
  for (const n of at) assert.ok(n > 350, String(at));
});

test('progress keeps the best stars, counts answers and survives bad data', () => {
  const s = store();
  assert.deepEqual(t2.badges(t2.readTahun2(s)), []);
  t2.recordGame('dulang', 1, 3, [{ code: '2.3.1', correct: true }, { code: '2.3.1', correct: false }, { code: '9.9.9', correct: true }], s);
  const p = t2.recordGame('dulang', 1, 1, [], s);
  assert.equal(p.games.dulang.stars[1], 3);
  assert.deepEqual(p.games.dulang.standards, { '2.3.1': { correct: 1, tries: 2 } });
  assert.deepEqual(t2.badges(t2.readTahun2(s)), ['mat']);
  assert.equal(t2.gameStars(t2.readTahun2(s).games.dulang), 3);
  for (const bad of ['nope', 'null', '{"version":2}', '{"version":1,"games":{"dulang":{"stars":{"1":9,"2":"x"},"standards":{"2.3.1":{"correct":5,"tries":2}},"plays":-1}}}']) {
    s.setItem(t2.TAHUN2_STORAGE_KEY, bad);
    const read = t2.readTahun2(s);
    assert.deepEqual(t2.badges(read), []); assert.equal(t2.gameStars(read.games.dulang), 0);
  }
  assert.deepEqual([t2.starsFor(0), t2.starsFor(2), t2.starsFor(3)], [3, 2, 1]);
});

test('every Tahun 2 page exists on the site and in the app, and both front doors link to it', () => {
  for (const route of [t2.misiPath, t2.kilangPath, t2.makmalPath, ...kc.rooms.map((r) => r.route), ...mk.stations.map((r) => r.route), t2.tamanPath, t2.botPath, t2.ninjaPath, ...tm.beds.map((r) => r.route), ...bt.decks.map((r) => r.route), ...nj.stones.map((r) => r.route)]) for (const base of ['/learning/malaysia/curriculum', '/games/kurikulum']) assert.ok(existsSync(`app${route.replace('/learning/malaysia/curriculum', base)}/page.tsx`), route);
  assert.match(readFileSync('components/learning/curriculum-pages.tsx', 'utf8'), /href=\{misiPath\}/);
  assert.match(readFileSync('components/games/kurikulum/kurikulum-home.tsx', 'utf8'), /inApp\(misiPath\)/);
  const page = readFileSync('components/learning/tahun-2/misi-page.tsx', 'utf8');
  assert.match(page, /bukan penerbitan atau pengesahan rasmi/);
  assert.match(page, /KSSR \(Semakan 2017\)/);
  assert.match(readFileSync('components/learning/tahun-2/tahun-2.css', 'utf8'), /prefers-reduced-motion/);
});

// ---- The eight newer rooms and the ten Science stations ----
const allGames = [...['gudang', 'tong', 'meja', 'jam', 'dapur', 'kotak', 'carta', 'kedai'].map((id) => [id, kr]), ...mk.stations.map((s) => [s.id, mk])];
const each = (id, from, seeds, check) => { for (const level of [1, 2, 3]) for (let seed = 1; seed <= seeds; seed++) for (const r of from[`${id}Visit`](level, seeded(seed * 7919))) check(r, level); };
const texts = (o, found = []) => { if (o && typeof o === 'object') { if (typeof o.ms === 'string') found.push(o); Object.values(o).forEach((v) => texts(v, found)); } return found; };

test('the lab covers every Science topic and names every standard it practises', () => {
  assert.equal(mk.stations.length, 10);
  const topics = mk.stations.map((s) => s.topic).join(' ');
  for (let n = 1; n <= 10; n++) assert.match(topics, new RegExp(`(^|\\D)${n}\\.`), `topic ${n}`);
  const codes = Object.values(t2.games).filter((g) => g.planet === 'sn').flatMap((g) => g.codes);
  assert.deepEqual(Object.keys(mk.scienceStandards).sort(), [...codes].sort());
  assert.deepEqual(Object.keys(pw.pageWords).sort(), Object.keys(t2.games).filter((g) => g !== 'dulang').sort());
});

test('every round belongs to its level, has both languages, and every code is practised', () => {
  for (const [id, from] of allGames) {
    const levels = from[`${id}Levels`], seen = new Set();
    assert.deepEqual(levels.map((l) => l.level), [1, 2, 3]);
    each(id, from, 80, (r, level) => {
      assert.ok(levels[level - 1].codes.includes(r.code), `${id} ${level} ${r.code}`); seen.add(r.code);
      for (const t of texts(r)) { assert.ok(t.ms && t.en, id); assert.doesNotMatch(t.ms + t.en, /undefined|NaN|\bseret\b/); }
    });
    assert.deepEqual([...seen].sort(), [...t2.games[id].codes].sort(), id);
    for (const level of [1, 2, 3]) { const n = from[`${id}Visit`](level, seeded(level)).length; assert.ok(n >= 2 && n <= 5, `${id} ${level} has ${n} rounds`); }
  }
});

test('sorting and ordering rounds can be solved, and start mixed up', () => {
  for (const [id, from] of allGames) each(id, from, 60, (r) => {
    if (r.kind === 'sort') {
      const bins = r.bins.map((b) => b.id), ids = r.items.map((x) => x.id);
      assert.equal(new Set(ids).size, ids.length, id);
      for (const x of r.items) assert.ok(bins.includes(x.bin) && r.why[x.bin], `${id} ${x.id}`);
      for (const b of bins) assert.ok(r.items.some((x) => x.bin === b), `${id} empty bin ${b}`);
    }
    if (r.kind === 'order') { assert.deepEqual([...r.mixed].sort(), r.steps.map((_, i) => i)); assert.ok(r.mixed.some((n, i) => n !== i)); }
  });
});

test('numbers are read properly in both languages', () => {
  const ms = { 8: 'lapan', 10: 'sepuluh', 11: 'sebelas', 15: 'lima belas', 40: 'empat puluh', 100: 'seratus', 107: 'seratus tujuh', 218: 'dua ratus lapan belas', 999: 'sembilan ratus sembilan puluh sembilan', 1000: 'seribu' };
  const en = { 12: 'twelve', 40: 'forty', 107: 'one hundred and seven', 345: 'three hundred and forty-five', 1000: 'one thousand' };
  for (const n in ms) assert.equal(kr.msWords(+n), ms[n]);
  for (const n in en) assert.equal(kr.enWords(+n), en[n]);
  assert.deepEqual(kr.timeWords(12, 45), { ms: 'pukul dua belas empat puluh lima minit', en: 'quarter to one' });
  assert.deepEqual(kr.timeWords(3, 15), { ms: 'pukul tiga suku', en: 'quarter past three' });
  assert.equal(kr.timeWords(7, 40).en, 'twenty minutes to eight');
});

test('number rooms stay within 1000 and their answers are right', () => {
  each('gudang', kr, 300, (r) => {
    if (r.kind === 'bina') assert.ok(r.n >= 100 && r.n <= 999);
    if (r.kind === 'pola') { assert.ok(r.seq.every((n, i) => n >= 0 && n <= 1000 && (!i || n - r.seq[i - 1] === r.step))); assert.equal(new Set(r.choices).size, 4); assert.equal(r.choices.filter((n) => n === r.seq[r.gap]).length, 1); }
    if (r.kind === 'bundar') { assert.equal(r.answer, Math.round(r.n / 100) * 100); assert.notEqual(r.n % 100, 50); }
  });
  each('tong', kr, 200, (r) => {
    assert.equal(r.nums.reduce((a, b) => (r.kind === 'tambah' ? a + b : a - b)), r.total);
    assert.ok(r.total > 0 && r.total < 1000, `${r.nums} = ${r.total}`);
  });
});

test('fractions, time, measuring and money stay inside the Tahun 2 limits', () => {
  each('meja', kr, 200, (r) => {
    if (r.kind === 'potong') assert.ok(r.den >= 2 && r.den <= 10 && r.num >= 1 && r.num < r.den);
    if (r.kind === 'sepuluh') { assert.equal(new Set(r.choices).size, 3); assert.ok(r.choices.includes(r.n)); }
    if (r.kind === 'banding') { for (const p of [r.a, r.b]) assert.ok(p.num >= 1 && p.num < p.den && p.den <= 10); assert.notEqual(r.a.num * r.b.den, r.b.num * r.a.den); assert.equal(kr.bigger(r), r.a.num / r.a.den > r.b.num / r.b.den ? 'a' : 'b'); }
  });
  each('jam', kr, 200, (r) => { if (r.kind === 'jarum') { assert.ok(r.h >= 1 && r.h <= 12 && r.m >= 0 && r.m < 60 && (r.words || r.m % 5 === 0)); assert.notEqual(Math.floor(r.start / 60), r.h % 12); assert.ok(r.start >= 0 && r.start < 720); } });
  each('dapur', kr, 100, (r) => { if (r.kind === 'panjang') assert.ok(r.n >= 4 && r.n <= 15); if (r.kind === 'jisim' || r.kind === 'isipadu') assert.ok(r.n % 50 === 0 && r.n > 0 && r.n < 1000); });
  each('kedai', kr, 300, (r) => { assert.ok(r.total > 0 && r.total <= 10000 && r.total % 5 === 0, r.sum); let left = r.total, n = 0; for (const c of kr.MONEY) { n += Math.floor(left / c); left %= c; } assert.ok(n <= 12, `${r.sum} needs ${n} pieces`); });
  assert.deepEqual([kr.rm(50), kr.rm(500), kr.rm(1205)], ['50 sen', 'RM5', 'RM12.05']);
});

test('the peg board knows its shapes, tilted ones too', () => {
  const s = (...p) => kr.bandShape(p);
  assert.equal(s([0, 0], [2, 0], [2, 2], [0, 2]), 'sama');
  assert.equal(s([1, 0], [2, 1], [1, 2], [0, 1]), 'sama');
  assert.equal(s([0, 0], [3, 0], [3, 1], [0, 1]), 'tepat');
  assert.equal(s([0, 0], [1, 0], [2, 0], [2, 2], [0, 2]), 'sama', 'a peg along a side is not a corner');
  assert.equal(s([0, 0], [2, 0], [0, 3]), 'tiga');
  assert.equal(s([0, 0], [1, 1], [2, 2]), 'lain');
  assert.equal(s([0, 0], [3, 0], [2, 1], [0, 1]), 'lain');
});

test('charts have one clear answer', () => {
  each('carta', kr, 200, (r) => {
    if (r.kind === 'kumpul') { assert.ok(r.pile.length >= 6 && r.pile.length <= 10); assert.equal(new Set(r.pile).size, 4); return; }
    assert.equal(new Set(r.data).size, 4); assert.ok(r.data.every((n) => n >= 1 && n <= 8));
    if (r.kind === 'baca' && r.q !== 'siapa') assert.equal(r.data[r.answer], (r.q === 'banyak' ? Math.max : Math.min)(...r.data));
    if (r.kind === 'berapa') { assert.equal(r.answer, r.q === 'satu' ? r.data[r.i] : r.q === 'beza' ? r.data[r.i] - r.data[r.j] : r.data[r.i] + r.data[r.j]); assert.ok(r.answer > 0); }
  });
});

test('Science rounds that are not sorting or ordering can be solved', () => {
  each('air', mk, 200, (r) => {
    if (r.kind !== 'curam') return;
    const all = Array.from({ length: 2 ** r.tilt.length }, (_, b) => r.tilt.map((_, i) => (b >> i & 1 ? 1 : -1)));
    assert.ok(all.some((t) => mk.flow(r.from, t).at(-1) === r.to)); assert.notEqual(mk.flow(r.from, r.tilt).at(-1), r.to);
  });
  each('kebun', mk, 60, (r) => { if (r.kind === 'pod') { assert.ok(r.must.every((n) => r.panel.includes(n)) && r.on.every((n) => r.panel.includes(n))); assert.ok(r.must.some((n) => !r.on.includes(n))); } });
  each('besar', mk, 200, (r) => { if (r.kind === 'dinding') { assert.ok(r.people.every((x) => x.cm > 60 && x.cm < 140)); assert.equal(new Set(r.people.map((x) => x.cm)).size, r.people.length); } if (r.kind === 'waris') { const key = { rambut: 'hair', mata: 'eyes', kulit: 'skin' }[r.ask]; assert.notEqual(r.mum[key], r.dad[key]); assert.equal(r.child[key], (r.answer === 'ibu' ? r.mum : r.dad)[key]); } });
  each('litar', mk, 100, (r) => { if (r.kind === 'pasang') assert.ok(r.missing.every((c) => r.tray.includes(c)) && r.tray.length > r.missing.length); });
  each('campur', mk, 100, (r) => { if (r.kind === 'lumba') assert.notEqual(mk.cupSpeed(r.left), mk.cupSpeed(r.right)); });
  each('bina', mk, 60, (r) => assert.ok(mk.models[r.model].parts.every((p) => r.tray.includes(p))));
  each('bayang', mk, 60, (r) => { if (r.kind === 'boneka') { assert.equal(new Set(r.choices).size, 3); assert.ok(r.choices.includes(r.answer)); } });
});

test('both hubs and all the games can be found by search, and every picture exists', () => {
  const map = readFileSync('app/sitemap.ts', 'utf8');
  assert.match(map, /kilangPath, makmalPath/);
  assert.doesNotMatch(readFileSync('app/learning/malaysia/curriculum/primary/tahun-2/sains/page.tsx', 'utf8') + readFileSync('app/learning/malaysia/curriculum/primary/tahun-2/matematik/page.tsx', 'utf8'), /index: false/);
  const art = readFileSync('components/learning/tahun-2/icons.tsx', 'utf8'), has = (id) => assert.ok(new RegExp(`(^|[\\s,{])'?${id}'?: `, 'm').test(art), `no picture for ${id}`);
  for (const s of mk.stations) has(s.icon);
  for (const [id, from] of allGames) each(id, from, 40, (r) => { for (const x of [...(r.items ?? []), ...(r.steps ?? [])]) if (x.icon) has(x.icon); if (r.kind === 'uji') has(r.id); if (r.kind === 'pasang') r.tray.forEach(has); if (r.kind === 'pod') r.panel.forEach((n) => has(`n-${n}`)); });
});

// ---- Perpustakaan Ajaib and The Big Top ----
const langWorlds = [['bm', bm, bm.books, bm.pustakaStandards], ['bi', en, en.tents, en.sarkasStandards]];
/** Checks one round of a language game: it has exactly one right answer and that answer can be reached. */
function checkWord(r, where) {
  const say = (x) => `${where} ${r.kind}: ${x}`;
  for (const t of [r.ask, r.fact]) for (const l of ['ms', 'en']) { assert.ok(t[l].trim(), say('words')); assert.doesNotMatch(t[l], /undefined|NaN|\[object|  /, say(t[l])); }
  const single = (list, a) => { assert.equal(new Set(list).size, list.length, say(`same option twice: ${list}`)); assert.equal(list.filter((x) => x === a).length, 1, say(`${a} in ${list}`)); assert.ok(list.length >= 2); };
  if (r.kind === 'pick') single(r.options.map((o) => o.id), r.answer);
  if (r.kind === 'gap' || r.kind === 'fix' || r.kind === 'join') single(r.options, r.answer);
  if (r.kind === 'fix') { assert.ok(r.bad >= 0 && r.bad < r.parts.length, say(r.parts.join('|'))); assert.notEqual(r.parts[r.bad], r.answer); assert.ok(r.options.includes(r.parts[r.bad]), say('keeps the mistake')); assert.ok(r.parts.every((x) => x.trim())); }
  if (r.kind === 'chain') { const left = [...r.mixed]; for (const w of r.words) { const i = left.indexOf(w); assert.ok(i >= 0, say(w)); left.splice(i, 1); } assert.ok(r.words.some((w, i) => r.mixed[i] !== w), say('starts solved')); }
  if (r.kind === 'scene') { assert.equal(new Set(r.things).size, r.things.length); for (const m of r.moves) assert.ok(r.things.includes(m.thing), say(m.thing)); }
  if (r.kind === 'read') { if (r.options) single(r.options, r.answer); else assert.ok(r.line >= 0 && r.line < r.lines.length); }
  if (r.kind === 'verse') { single(r.options, r.lines[r.gap]); assert.equal(r.rhyme.length, r.lines.length); }
  if (r.kind === 'make') { const used = r.lines.flat().filter((x) => typeof x === 'number'); assert.deepEqual([...used].sort(), r.slots.map((_, i) => i)); r.slots.forEach((s) => assert.ok(s.length >= 2)); }
  if (r.kind === 'dress') { for (const [slot, id] of Object.entries(r.wants)) { assert.equal(en.slotOf(id), slot); assert.ok(r.rail.includes(id)); } assert.equal(new Set(r.rail).size, r.rail.length); }
  if (r.kind === 'sort') for (const i of r.items) assert.ok(r.bins.some((b) => b.id === i.bin) && r.why[i.bin]);
  if (r.kind === 'order') assert.ok(r.mixed.some((n, i) => n !== i));
}
test('every language game gives solvable rounds that practise the standards it names', () => {
  for (const [planet, world, places, standards] of langWorlds) {
    assert.equal(places.length, 10);
    assert.deepEqual(places.map((x) => x.id).sort(), Object.keys(t2.games).filter((g) => t2.games[g].planet === planet).sort());
    const all = new Set();
    for (const { id } of places) {
      const seen = new Set();
      for (const level of [1, 2, 3]) for (let seed = 1; seed <= 150; seed++) {
        const visit = world[`${id}Visit`](level, seeded(seed * 7 + level));
        assert.ok(visit.length >= 2 && visit.length <= 7, `${id} ${level}: ${visit.length}`);
        for (const r of visit) { assert.ok(world[`${id}Levels`][level - 1].codes.includes(r.code), `${id} ${level} ${r.code}`); seen.add(r.code); checkWord(r, `${id} ${level}`); }
      }
      assert.deepEqual([...seen].sort(), [...t2.games[id].codes].sort(), `${id} codes`);
      seen.forEach((c) => all.add(c));
      assert.ok(pw.pageWords[id].seo && pw.pageWords[id].tip.en);
    }
    assert.deepEqual([...all].sort(), Object.keys(standards).sort());
  }
});
test('letter teams that can say the same sound are never offered together', () => {
  const pairs = [['ue', 'ew'], ['aw', 'au'], ['ir', 'er'], ['ay', 'a-e'], ['ie', 'i-e'], ['oe', 'o-e'], ['ea', 'e-e']];
  for (let seed = 1; seed <= 400; seed++) for (const level of [1, 2, 3]) for (const r of en.soundsVisit(level, seeded(seed))) { assert.equal(r.options.length, 3); for (const [a, b] of pairs) assert.ok(!(r.options.includes(a) && r.options.includes(b)), r.options.join()); }
  for (const level of [1, 2, 3]) for (const [word, a, team, b] of en.soundWords[level]) assert.equal(team.includes('-') ? `${a}${team[0]}${b}e` : a + team + b, word);
});
test('pantun rhyme a-b-a-b and chants rhyme where they say so', () => {
  const end = (s) => s.toLowerCase().replace(/[^a-z ]/g, '').trim().split(' ').pop();
  for (const p of bm.pantuns) { assert.equal(p.length, 4); for (const [i, k] of [[0, 2], [1, 3]]) assert.equal(end(p[i]).match(/[aeiou][^aeiou]*$/)[0], end(p[k]).match(/[aeiou][^aeiou]*$/)[0], `${end(p[i])} / ${end(p[k])}`); }
  for (const c of en.chants) assert.ok(!c.others.some((o) => o === c.lines[c.gap]));
});
test('every voice clip used in a game is on the list, and every listed clip is used', () => {
  for (const [file, world, places] of [['bm', bm, bm.books], ['bi', en, en.tents]]) {
    const list = JSON.parse(readFileSync(`lib/learning/tahun-2-${file}-audio.json`, 'utf8')).clips, used = new Set();
    for (const { id } of places) for (const level of [1, 2, 3]) for (let seed = 1; seed <= 300; seed++) for (const r of world[`${id}Visit`](level, seeded(seed * 7919))) if (r.say) used.add(r.say.src);
    assert.deepEqual([...used].sort(), list.map((c) => c.path).sort());
  }
});
test('a spelling clip says its word last, in a short sentence, so no first sound is lost', () => {
  const last = (s) => s.replace(/[.!?]$/, '').split(' ').pop();
  for (let seed = 1; seed <= 60; seed++) for (const level of [1, 2, 3]) {
    for (const r of en.soundsVisit(level, seeded(seed * 7919))) { const word = r.answer.includes('-') ? `${r.before}${r.answer[0]}${r.after}e` : r.before + r.answer + r.after; assert.equal(last(r.say.text), word); assert.ok(r.say.text.includes(' ')); }
    for (const r of [...en.blendVisit(level, seeded(seed * 7919)), ...bm.ejaVisit(level, seeded(seed * 7919))]) if (r.say) { assert.ok(r.fact.en.endsWith(last(r.say.text)) || r.words.join('') === last(r.say.text), r.fact.en); assert.ok(r.say.text.includes(' ')); }
  }
});

// ---- Bot Memerang and Kem Ninja ----
const actWorlds = [['pi', tm, tm.beds, tm.islamStandards], ['pm', bt, bt.decks, bt.moralStandards], ['pj', nj, nj.stones, nj.ninjaStandards]];
const unique = (list, say) => assert.equal(new Set(list).size, list.length, `${say}: ${list}`);
/** Every round can be won, has exactly the answers it says it has, and cannot start already solved. */
function checkAct(r, say) {
  for (const t of texts(r)) { assert.ok(t.ms.trim() && t.en.trim(), say); assert.doesNotMatch(t.ms + t.en, /undefined|NaN|\[object|\b[Ss]eret\b| {2}/, say); }
  assert.ok(r.fact?.ms || r.kind === 'roda' || r.kind === 'order' || r.kind === 'sort', `${say} says nothing at the end`);
  const oneOf = (list, a) => { unique(list, say); assert.ok(list.includes(a), `${say}: ${a}`); };
  switch (r.kind) {
    case 'kisah': case 'telefon': oneOf(r.options.map((o) => o.id), r.answer); unique(r.options.map((o) => o.text.ms), say); assert.equal(r.options.length, 3); for (const o of r.options) if (o.id !== r.answer) assert.ok(o.after.ms, say); break;
    case 'spot': unique(r.items.map((x) => x.id), say); assert.ok(r.items.some((x) => x.hit) && r.items.some((x) => !x.hit), say); break;
    case 'pack': unique(r.shelf.map((x) => x.id), say); assert.equal(r.need.length, 3); for (const x of r.need) assert.ok(r.shelf.some((s) => s.id === x), say); assert.ok(r.shelf.length > 3); break;
    case 'lap': unique(r.spots, say); assert.ok(r.spots.length && r.spots.every((n) => n >= 0 && n < 12)); break;
    case 'beri': unique(r.tray.map((x) => x.id), say); unique(r.tray.map((x) => x.name.ms), say); unique(r.targets.map((x) => x.id), say); for (const x of r.targets) assert.ok(r.tray.some((y) => y.id === x.id), say); break;
    case 'balang': unique(r.cards.map((c) => c.id), say); assert.ok(r.cards.some((c) => c.good) && r.cards.some((c) => !c.good)); break;
    case 'sort': unique(r.items.map((x) => x.id), say); for (const x of r.items) assert.ok(r.bins.some((b) => b.id === x.bin) && r.why[x.bin], say); for (const b of r.bins) assert.ok(r.items.some((x) => x.bin === b.id), `${say} empty bin`); break;
    case 'order': assert.deepEqual([...r.mixed].sort(), r.steps.map((_, i) => i)); assert.ok(r.mixed.some((n, i) => n !== i), say); break;
    case 'roda': assert.deepEqual([0, 1, 2, 3].filter((turn) => r.crew.every((_, i) => r.can[i].includes(bt.dutyAt(r.wheel, i, turn)))), [r.answer]); assert.notEqual(r.answer, 0, 'the wheel starts wrong'); for (const c of r.can) unique(c, say); break;
    case 'kad': oneOf(r.reasons.map((x) => x.who), r.gift.who); unique(r.reasons.map((x) => x.reason.ms), say); break;
    case 'salasilah': unique(r.tray, say); assert.ok(r.gaps.every((g) => r.tray.includes(g)) && r.tray.length > 1); break;
    case 'kongsi': assert.equal(r.start.reduce((a, b) => a + b, r.pile), r.each * r.who.length, say); assert.ok(r.pile || r.start.some((n) => n !== r.each), 'starts fair'); break;
    case 'tarik': { const w = r.crew.map((x) => bt.strength[x]); assert.ok(r.load > Math.max(...w), 'one alone cannot'); assert.ok(r.load <= w.reduce((a, b) => a + b), 'together they can'); break; }
    case 'cukup': assert.ok(r.per * r.people.length <= r.max, say); break;
    case 'sepakat': oneOf(r.tray, r.answer); assert.deepEqual(r.tray.filter((x) => r.likes.every((l) => l.includes(x))), [r.answer]); for (const x of r.tray) assert.ok(bt.fun[x] && r.likes.some((l) => l.includes(x)), `${say}: nobody likes ${x}`); break;
    case 'gilir': { const k = r.who.length, gaps = r.turns.flatMap((x, i) => (x === null ? [i] : [])); let ways = 0; for (let n = 0; n < k ** gaps.length; n++) { const t = [...r.turns]; gaps.forEach((at, j) => { t[at] = Math.floor(n / k ** j) % k; }); if (!bt.turnFault(k, t)) ways++; } assert.ok(gaps.length && ways, `${say} ${r.turns}`); break; }
    case 'tangan': unique(r.items.map((x) => x.id), say); assert.equal(r.items.length, 3); break;
    case 'titip': unique(r.owners.map((o) => o.who), say); unique(r.tray, say); assert.deepEqual([...r.tray].sort(), r.owners.map((o) => o.thing).sort()); for (const x of r.tray) assert.ok(tm.trustThings[x], say); break;
    case 'kelopak': assert.equal(r.cards.filter((x) => x.good).length, 5); assert.ok(r.cards.some((x) => !x.good)); unique(r.cards.map((x) => x.name.ms), say); break;
    case 'kiblat': assert.ok(r.sign >= 0 && r.sign < 8 && r.start >= 0 && r.start < 8); assert.notEqual(r.sign, r.start, 'starts solved'); break;
    case 'rangkai': assert.deepEqual([...r.tray].sort(), r.bits.map((_, i) => i)); unique(r.bits.map((x) => x.jawi), say); unique(r.bits.map((x) => x.rumi), say); assert.ok(r.count >= 3 && r.count <= 4); assert.ok(r.tray.some((n, i) => n !== i), say);
      assert.equal(r.bits.slice(0, r.count).map((x) => x.jawi).join(r.look === 'ulat' ? '' : ' '), r.whole); assert.equal(r.bits.slice(0, r.count).map((x) => x.rumi).join(r.look === 'ulat' ? '' : ' '), r.rumi); break;
    case 'jawi': oneOf(r.options.map((x) => x.id), r.answer); assert.equal(r.options.length, 3); for (const x of r.show) assert.match(x, /^[\u0600-\u06ff\u0750-\u077f ]+$/, say); break;
    case 'sayap': unique(r.tray, say); assert.equal(r.tray.length, 4); for (const x of [r.right, r.left]) assert.ok(r.tray.includes(x), say); for (const x of r.tray) assert.ok(tm.jawi[x], say); assert.equal(`${r.right} ${r.left}`, r.rumi); break;
    case 'nadi': assert.ok(['cepat', 'perlahan'].includes(r.left)); break;
    case 'lompat': assert.ok(r.stone >= 1 && r.stone <= 5); break;
    case 'tapak': assert.ok(nj.supports[r.pose].length < 5); break;
    case 'baling': assert.ok(r.ring >= 1 && r.ring <= 6); break;
    case 'kontak': assert.ok(['atas', 'tengah', 'bawah'].includes(r.answer)); break;
    case 'tempo': assert.ok([1, 2, 3].includes(r.answer)); break;
    case 'corak': { oneOf(r.options, r.seq[r.gap]); const fits = r.options.filter((o) => { const s = r.seq.map((m, i) => (i === r.gap ? o : m)); return [2, 3, 4].some((n) => n * 2 <= s.length && s.every((m, i) => i < n || m === s[i - n])); }); assert.deepEqual(fits, [r.seq[r.gap]], `${say} ${r.seq}`); break; }
    case 'reka': unique(r.cards, say); assert.ok(r.cards.length >= 4); break;
    case 'arah': assert.ok(r.hour >= 1 && r.hour <= 12); if (r.choices) oneOf(r.choices, r.hour); break;
    case 'peta': { let at = r.from; for (const s of r.steps) { at = nj.walk(at, [s]); assert.ok(at.every((n) => n >= 0 && n < r.size), `${say} leaves the map`); } assert.deepEqual([...at], [...r.goal]); assert.notDeepEqual([...r.goal], [...r.from]); break; }
    case 'postur': assert.ok(['duduk', 'berdiri'].includes(r.how)); break;
    case 'nafas': assert.ok(r.times >= 1 && r.times <= 5); break;
    default: assert.fail(`${say}: nobody checks this kind of round`);
  }
}
test('every Islamic Education, Moral and PE/Health round can be won and practises the standard it names', () => {
  assert.deepEqual(actWorlds.map(([, , places]) => places.length), [7, 10, 11]);
  for (const [planet, world, places, standards] of actWorlds) {
    assert.deepEqual(places.map((x) => x.id).sort(), Object.keys(t2.games).filter((g) => t2.games[g].planet === planet).sort());
    const all = new Set();
    for (const { id } of places) {
      const seen = new Set(), levels = world[`${id}Levels`];
      assert.deepEqual(levels.map((l) => l.level), [1, 2, 3]);
      for (const level of [1, 2, 3]) for (let seed = 1; seed <= 150; seed++) {
        const visit = world[`${id}Visit`](level, seeded(seed * 7919 + level));
        assert.ok(visit.length >= 3 && visit.length <= 6, `${id} ${level}: ${visit.length}`);
        for (const r of visit) { assert.ok(levels[level - 1].codes.includes(r.code), `${id} ${level} ${r.code}`); seen.add(r.code); checkAct(r, `${id} ${level} ${r.kind}`); }
      }
      assert.deepEqual([...seen].sort(), [...t2.games[id].codes].sort(), `${id} codes`);
      seen.forEach((c) => all.add(c));
      assert.ok(pw.pageWords[id].seo && pw.pageWords[id].tip.en);
    }
    assert.deepEqual([...all].sort(), Object.keys(standards).sort());
  }
});
test('Moral covers all 14 topics, and Kem Ninja keeps PE and Health codes apart', () => {
  assert.deepEqual([...new Set(Object.keys(bt.moralStandards).map((c) => +c.split('.')[0]))].sort((a, b) => a - b), [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14]);
  for (const c of Object.keys(nj.ninjaStandards)) assert.match(c, /^P[JK] \d/);
  for (const s of nj.stones) for (const c of t2.games[s.game].codes) assert.ok(c.startsWith(s.part), `${s.id} ${c}`);
});
test('Taman Rama-rama keeps to what is safe without a teacher, and says it is unchecked', () => {
  // Only what a teacher does not have to recite, rule on or explain. 1.x and 2.x are left out completely.
  assert.deepEqual([...new Set(Object.keys(tm.islamStandards).map((c) => c.split('.').slice(0, 2).join('.')))].sort(), ['3.2', '4.2', '5.1', '5.2', '6.1', '6.2', '6.3']);
  const said = tm.beds.flatMap(({ id }) => [1, 2, 3].flatMap((level) => Array.from({ length: 120 }, (_, n) => tm[`${id}Visit`](level, seeded(n * 7919 + level))))).flatMap((v) => texts(v)).map((t) => `${t.ms} ${t.en}`).join('\n');
  assert.doesNotMatch(said, /berdosa|\bdosa\b|\bwajib\b|\bsunnah?\b|\bharam\b|makruh|neraka|syurga|\bsin(ful)?\b|\bhell\b|malaikat|\bangels?\b|surah|firman|bersabda|bismillah|allahumma|syahadah/i);
  assert.doesNotMatch(said, /[\u064b-\u065f\u0670]/, 'no vowelled Arabic, so no Qur’an, hadis or doa text');
  const page = readFileSync('components/learning/taman-rama-rama/garden-pages.tsx', 'utf8');
  for (const w of [/Tiada bacaan al-Quran, hadis, doa atau zikir/, /no computer voice/, /belum disemak oleh guru yang bertauliah/, /no qualified teacher has checked/]) assert.match(page, w);
  for (const f of ['garden-boards', 'garden-game', 'garden-hub', 'garden-art']) assert.doesNotMatch(readFileSync(`components/learning/taman-rama-rama/${f}.tsx`, 'utf8'), /Audio|speech|\.mp3/, f);
});
test('Jawi uses Malay letters, and no spelling depends on the joined or hamzah words', () => {
  for (const x of [...Object.values(tm.jawi), ...tm.jawiWords.map((w) => tm.spell(w.bits))]) { assert.match(x, /^[\u0600-\u06ff\u0750-\u077f]+$/); assert.doesNotMatch(x, /[كگةؤئأإء]/, x); }
  unique(Object.values(tm.jawi), 'two words spelled the same');
  assert.equal(tm.jawiWords.find((w) => w.rumi === 'sekolah').bits.map((b) => b.jawi).join(''), 'سکوله');
  for (const s of tm.sentences) assert.ok(s.bits.every((b) => b.jawi), s.rumi);
});
test('Kem Ninja leaves out the topics that need a teacher, and says so to grown-ups', () => {
  const page = readFileSync('components/learning/kem-ninja/ninja-pages.tsx', 'utf8');
  for (const w of [/bukan nasihat perubatan/, /not medical advice/, /Sentuhan selamat/, /Safe touch/, /999/]) assert.match(page, w);
  const said = nj.stones.flatMap(({ id }) => [1, 2, 3].flatMap((level) => Array.from({ length: 80 }, (_, n) => nj[`${id}Visit`](level, seeded(n * 7919 + level))))).flatMap((v) => texts(v)).map((t) => `${t.ms} ${t.en}`).join('\n');
  assert.doesNotMatch(said, /rokok|vape|dadah|alkohol|cigarette|\bdrugs?\b|gemuk|kurus|\bfat\b|\bthin\b|berat badan|ubat/i);
  assert.equal(nj.EMERGENCY, '999');
});
