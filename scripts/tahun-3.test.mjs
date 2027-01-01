import test from 'node:test';
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
import { existsSync, mkdtempSync, readFileSync, rmSync } from 'node:fs';
import { join } from 'node:path';
import { tmpdir } from 'node:os';
import { spawnSync } from 'node:child_process';

const out = mkdtempSync(join(tmpdir(), 'zalea-tahun3-'));
const compiled = spawnSync(process.execPath, ['node_modules/typescript/bin/tsc', 'lib/learning/tahun-3.ts', 'lib/learning/tahun-2.ts', 'lib/learning/laluan.ts', 'lib/learning/lantai-mozek.ts', 'lib/learning/kren-takal.ts', '--outDir', out, '--module', 'commonjs', '--target', 'es2022', '--strict', '--skipLibCheck', '--resolveJsonModule', '--esModuleInterop'], { encoding: 'utf8' });
if (compiled.status) throw Error(compiled.stdout + compiled.stderr);
const require = createRequire(import.meta.url), load = (n) => require(join(out, `${n}.js`));
const t3 = load('tahun-3'), t2 = load('tahun-2'), t1 = load('laluan'), mz = load('lantai-mozek'), kt = load('kren-takal');
test.after(() => rmSync(out, { recursive: true, force: true }));
const seeded = (seed) => () => { seed = (seed * 1664525 + 1013904223) % 4294967296; return seed / 4294967296; };
const texts = (o, found = []) => { if (o && typeof o === 'object') { if (typeof o.ms === 'string') found.push(o); Object.values(o).forEach((v) => texts(v, found)); } return found; };
const read = (p) => readFileSync(p, 'utf8');
const each = (visit, check) => { for (const level of [1, 2, 3]) for (let seed = 1; seed <= 300; seed++) for (const r of visit(level, seeded(seed * 7919))) check(r, level); };

test('Tahun 3 has its own worlds, address and saved progress', () => {
  assert.equal(t3.seaPlaces.length, 7);
  const others = new Set([...t1.subjects.flatMap((s) => [s.world.name, s.world.nameEn, s.world.route]), ...t2.planets.flatMap((p) => [p.world.ms, p.world.en, p.route])]);
  for (const p of t3.openSea) for (const v of [p.world.ms, p.world.en, p.route]) assert.ok(!others.has(v), v);
  assert.notEqual(t3.TAHUN3_STORAGE_KEY, t2.TAHUN2_STORAGE_KEY);
  const m = new Map(), box = { getItem: (k) => m.get(k) ?? null, setItem: (k, v) => m.set(k, v) };
  t2.recordGame('dulang', 1, 2, [], box);
  const p = t3.tahun3Store.record('mozek', 2, 3, [{ code: '3.2.2', correct: true }, { code: '2.3.1', correct: true }], box);
  assert.deepEqual(p.games.mozek, { stars: { 2: 3 }, standards: { '3.2.2': { correct: 1, tries: 1 } }, plays: 1 });
  assert.deepEqual(t3.seaBadges(t3.tahun3Store.read(box)), ['mat']);
  assert.deepEqual(t2.badges(t2.readTahun2(box)), ['mat'], 'Tahun 2 stars are untouched');
  m.set(t3.TAHUN3_STORAGE_KEY, 'broken'); assert.deepEqual(t3.seaBadges(t3.tahun3Store.read(box)), []);
});

test('the rooms cover every topic, and open rooms have a game, words and standards', () => {
  assert.deepEqual([...new Set(t3.shipRooms.map((r) => r.topic))].sort(), ['1.0', '2.0', '3.0', '4.0', '5.0', '6.0', '7.0', '8.0', '9.0']);
  assert.deepEqual(t3.whaleRooms.map((r) => r.topic).sort(), ['10.0', '3.1', '3.2', '3.3', '4.1', '5.1', '6.1', '7.1', '8.1', '9.1']);
  for (const r of [...t3.shipRooms, ...t3.whaleRooms]) assert.equal(!!r.route, !!r.game, r.id);
  const art = read('components/learning/tahun-3/sea-art.tsx');
  for (const r of [...t3.shipRooms, ...t3.whaleRooms]) assert.match(art, new RegExp(`\\n  ${r.id}: <`), `${r.id} has no picture`);
  for (const [id, levels, visit] of [['mozek', mz.mozekLevels, mz.mozekVisit], ['takal', kt.takalLevels, kt.takalVisit]]) {
    assert.deepEqual(Object.keys(t3.standards3[id]).sort(), [...t3.games[id].codes].sort());
    const seen = new Set(), ask = id === 'mozek' ? mz.mozekAsk : kt.takalAsk;
    each(visit, (r, level) => { assert.ok(levels[level - 1].codes.includes(r.code)); seen.add(r.code); const a = ask(r); assert.ok(a.ms && a.en); assert.doesNotMatch(a.ms + a.en, /undefined|NaN/); });
    assert.deepEqual([...seen].sort(), [...t3.games[id].codes].sort());
  }
  for (const t of [...texts(t3.pageWords3), ...texts(kt.meanings), ...texts(kt.uses)]) assert.ok(t.ms && t.en);
});

test('Lantai Mozek: every floor can be laid, and clues and labels are true', () => {
  assert.deepEqual(['pecahan', 'perpuluhan', 'peratus'].map((f) => mz.say(7, f)), ['7/100', '0.07', '7%']);
  assert.equal(mz.say(40, 'perpuluhan'), '0.40');
  each(mz.mozekVisit, (r) => {
    if (r.kind === 'padan') { assert.equal(new Set(r.choices).size, 3); assert.ok(r.choices.includes(r.n) && r.choices.every((n) => n >= 1 && n <= 99)); assert.notEqual(r.from, r.to); return; }
    assert.ok(r.goal >= 1 && r.goal <= 99); assert.equal(r.goal, r.empty ? 100 - r.n : r.n);
    for (let laid = 1; laid <= 100; laid++) {
      const clue = mz.checkFloor(r, laid); assert.equal(clue === null, laid === r.goal);
      if (!clue) continue;
      assert.equal(Number(clue.ms.match(/(?:Kurang|Lebih) (\d+)/)[1]), Math.abs(r.goal - laid));
      assert.match(clue.ms, laid < r.goal ? /Kurang/ : /Lebih/);
      if (r.empty) assert.ok(clue.en.startsWith(`${100 - laid}% is empty`));
    }
  });
  for (let i = 0; i < 100; i++) assert.match(mz.tileColour(i), /^#/);
});

test('Kren Takal: the chest rises as far as the rope is pulled, and stays inside the windows', () => {
  each(kt.takalVisit, (r) => {
    if (r.kind === 'guna') { assert.deepEqual(r.choices.filter((x) => kt.uses[x].pulley), [r.answer]); assert.equal(new Set(r.choices).size, 3); return; }
    if (r.kind === 'maksud') { assert.deepEqual([...r.choices].sort(), [0, 1, 2]); return; }
    assert.equal(r.goal, r.start + r.pull); assert.ok(r.start >= 0 && r.pull >= 1 && r.goal <= kt.WINDOWS);
    assert.equal(kt.checkChest(r, r.goal), null); assert.match(kt.checkChest(r, r.goal - 0.5).en, /low/); assert.match(kt.checkChest(r, r.goal + 0.5).en, /high/);
    if (r.kind === 'tunggu') assert.ok(!kt.takalAsk(r).en.includes(`window ${r.goal}`), 'the answer is not given away');
  });
});

test('every Tahun 3 page exists on the site and in the app, and the front doors and sitemap know it', () => {
  const routes = [t3.selamPath, ...t3.openSea.map((p) => p.route), ...[...t3.shipRooms, ...t3.whaleRooms].flatMap((r) => r.route ?? [])];
  assert.equal(routes.length, 5);
  for (const r of routes) for (const base of ['/learning/malaysia/curriculum', '/games/kurikulum']) assert.ok(existsSync(`app${r.replace('/learning/malaysia/curriculum', base)}/page.tsx`), base + r);
  assert.match(read('components/learning/curriculum-pages.tsx'), /href=\{selamPath\}/);
  assert.match(read('components/games/kurikulum/kurikulum-home.tsx'), /inApp\(selamPath\)/);
  assert.match(read('app/sitemap.ts'), /kapalPath, pausPath/);
  assert.match(read('components/learning/tahun-3/sea-pages.tsx'), /bukan penerbitan atau pengesahan rasmi/);
  assert.match(read('components/learning/tahun-3/sea.css'), /prefers-reduced-motion/);
  // Cards show a picture, a name and Play. No description lines.
  assert.doesNotMatch(read('components/learning/tahun-3/sea-world.tsx'), /r\.text/);
});
