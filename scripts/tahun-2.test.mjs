import test from 'node:test';
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
import { existsSync, mkdtempSync, readFileSync, rmSync } from 'node:fs';
import { join } from 'node:path';
import { tmpdir } from 'node:os';
import { spawnSync } from 'node:child_process';

const out = mkdtempSync(join(tmpdir(), 'zalea-tahun2-'));
const compiled = spawnSync(process.execPath, ['node_modules/typescript/bin/tsc', 'lib/learning/dulang-darab.ts', 'lib/learning/kilang-coklat.ts', 'lib/learning/laluan.ts', '--module', 'commonjs', '--moduleResolution', 'node', '--target', 'es2022', '--skipLibCheck', '--resolveJsonModule', '--esModuleInterop', '--outDir', out, '--rootDir', 'lib/learning'], { encoding: 'utf8' });
if (compiled.status) throw Error(compiled.stdout + compiled.stderr);
const require = createRequire(import.meta.url);
const t2 = require(join(out, 'tahun-2.js')), kc = require(join(out, 'kilang-coklat.js')), dd = require(join(out, 'dulang-darab.js')), lt = require(join(out, 'laluan.js'));
test.after(() => rmSync(out, { recursive: true, force: true }));
const seeded = (seed) => () => { seed = (seed * 1664525 + 1013904223) % 4294967296; return seed / 4294967296; };
const store = () => { const m = new Map(); return { getItem: (k) => m.get(k) ?? null, setItem: (k, v) => m.set(k, v) }; };

test('Tahun 2 has seven planets and shares no world or address with Tahun 1', () => {
  assert.equal(t2.planets.length, 7);
  const year1 = new Set(lt.subjects.flatMap((s) => [s.world.name, s.world.nameEn, s.world.route]));
  for (const p of t2.planets) for (const v of [p.world.ms, p.world.en, p.route]) assert.ok(!year1.has(v), `${v} is a Tahun 1 world`);
  assert.deepEqual(t2.openPlanets.map((p) => p.id), ['mat']);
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
  assert.deepEqual(Object.keys(kc.standards), [...t2.games.dulang.codes]);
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
  for (const route of [t2.misiPath, t2.kilangPath, ...kc.openRooms.map((r) => r.route)]) for (const base of ['/learning/malaysia/curriculum', '/games/kurikulum']) assert.ok(existsSync(`app${route.replace('/learning/malaysia/curriculum', base)}/page.tsx`), route);
  assert.match(readFileSync('components/learning/curriculum-pages.tsx', 'utf8'), /href=\{misiPath\}/);
  assert.match(readFileSync('components/games/kurikulum/kurikulum-home.tsx', 'utf8'), /inApp\(misiPath\)/);
  const page = readFileSync('components/learning/tahun-2/misi-page.tsx', 'utf8');
  assert.match(page, /bukan penerbitan atau pengesahan rasmi/);
  assert.match(page, /KSSR \(Semakan 2017\)/);
  assert.match(readFileSync('components/learning/tahun-2/tahun-2.css', 'utf8'), /prefers-reduced-motion/);
});
