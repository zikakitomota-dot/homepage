import test from 'node:test';
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
import { mkdtempSync, readFileSync, rmSync } from 'node:fs';
import { join } from 'node:path';
import { tmpdir } from 'node:os';
import { spawnSync } from 'node:child_process';

const out = mkdtempSync(join(tmpdir(), 'zalea-zoo-'));
const compiled = spawnSync(process.execPath, ['node_modules/typescript/bin/tsc', 'lib/learning/bangun-zoo.ts', 'lib/learning/zoo-gerak-geri.ts', '--module', 'commonjs', '--moduleResolution', 'node', '--target', 'es2022', '--skipLibCheck', '--resolveJsonModule', '--esModuleInterop', '--outDir', out, '--rootDir', 'lib/learning'], { encoding: 'utf8' });
if (compiled.status) throw Error(compiled.stdout + compiled.stderr);
const require = createRequire(import.meta.url);
const zg = require(join(out, 'zoo-gerak-geri.js')), bz = require(join(out, 'bangun-zoo.js'));
test.after(() => rmSync(out, { recursive: true, force: true }));

function seeded(seed) { let s = seed >>> 0; return () => ((s = (s * 1664525 + 1013904223) >>> 0) / 2 ** 32); }
function memory() { const m = new Map(); return { getItem: (k) => (m.has(k) ? m.get(k) : null), setItem: (k, v) => m.set(k, String(v)) }; }
const all = Object.values(bz.animals);
const ways = all.flatMap((a) => [[a, 'stand', a.stand], [a, 'seated', a.seated]]);

test('seven corners follow the parts of the document; Bangun, Zoo! is open', () => {
  assert.deepEqual(zg.corners.map((c) => c.area.split(' ')[0]), ['1.1', '1.2', '1.3', '1.4', '2.1', '3.0', '4.0']);
  assert.deepEqual([...zg.zooRoutes], ['', '/bangun-zoo'].map((r) => '/learning/malaysia/curriculum/primary/tahun-1/pendidikan-jasmani' + r));
});

test('every animal has a fair riddle, and its code is on the list', () => {
  assert.deepEqual(all.map((a) => a.id).sort(), [...zg.animalIds].sort());
  const codes = zg.bangunSegments.find((s) => s.id === 'idea').standards;
  for (const a of all) {
    assert.ok(a.choices.includes(a.answer), a.id);
    assert.equal(new Set(a.choices).size, a.choices.length, a.id);
    assert.ok(codes.includes(a.standard), a.id);
    assert.ok(bz.ideas.find((i) => i.id === a.idea).pair.includes(a.id), a.id);
  }
  // Within a pair the answers differ, so a child cannot learn "always the first one".
  for (const { pair } of bz.ideas) assert.notEqual(bz.animals[pair[0]].answer, bz.animals[pair[1]].answer);
});

test('the clues never give the animal away, and nothing asks for a jump or a roll', () => {
  for (const a of all) for (const text of [a.sound, a.hint, a.stand.cue, a.seated.cue]) assert.ok(!text.toLowerCase().includes(a.name), `${a.id}: ${text}`);
  for (const [a, , way] of ways) assert.doesNotMatch(way.cue.replace('Tak perlu lompat', ''), /lompat|guling|lonjak/i, a.id);
  for (const a of all) assert.match(a.seated.cue, /^Duduk/, a.id);
});

test('Jojo’s poses can really be done: limbs reach, feet and hands stay in the picture and above the floor', () => {
  for (const [a, name, way] of ways) way.poses.forEach((pose, i) => {
    const b = bz.bones(pose, way.view, way.elbow), at = `${a.id} ${name} ${i + 1}`;
    for (const limb of [...b.arms, ...b.legs]) for (const [x, y] of limb) { assert.ok(Number.isFinite(x) && x >= 10 && x <= 290, `${at}: x ${x}`); assert.ok(y >= 12 && y <= bz.FLOOR + 1, `${at}: y ${y}`); }
    [pose.lf, pose.rf].forEach((want, k) => { const got = b.legs[k][2]; assert.ok(Math.hypot(want[0] - got[0], want[1] - got[1]) < 3, `${at}: foot ${k} misses by ${Math.hypot(want[0] - got[0], want[1] - got[1]).toFixed(1)}`); });
    [pose.lh, pose.rh].forEach((want, k) => { const got = b.arms[k][2]; assert.ok(Math.hypot(want[0] - got[0], want[1] - got[1]) < 8, `${at}: hand ${k} misses by ${Math.hypot(want[0] - got[0], want[1] - got[1]).toFixed(1)}`); });
    assert.ok([pose.lf, pose.rf].some((f) => f[1] === bz.FLOOR), `${at}: a foot stays on the floor`);
    if (name === 'seated') assert.ok(pose.hip[1] >= 226 && pose.hip[1] <= 234, `${at}: sits on the stool`);
  });
});

test('the picture agrees with the riddle about hands and feet', () => {
  const down = (p) => [p.lh, p.rh, p.lf, p.rf].filter((q) => q[1] === bz.FLOOR).length;
  assert.deepEqual(bz.animals.bangau.stand.poses.slice(1).map(down), [1, 1, 1]);
  assert.deepEqual(bz.animals.beruang.stand.poses.map(down), [4, 4, 4, 4]);
});

test('mornings are well formed, and two in a row meet all eight animals', () => {
  for (let seed = 1; seed <= 400; seed++) {
    const rand = seeded(seed), one = bz.createMorning(rand), ids = one.map((t) => t.animal), two = bz.createMorning(rand, ids);
    assert.equal(new Set([...ids, ...two.map((t) => t.animal)]).size, 8);
    assert.deepEqual(one.map((t) => bz.animals[t.animal].idea).sort(), bz.ideas.map((i) => i.id).sort());
    for (const { animal, guesses } of [...one, ...two]) {
      assert.equal(new Set(guesses).size, 3);
      assert.ok(guesses.includes(animal));
      for (const g of guesses) assert.ok(!bz.animals[animal].alike.includes(g), `${animal} next to ${g}`);
    }
  }
  assert.deepEqual([0, 1, 3, 4].map(bz.morningStars), [3, 2, 2, 1]);
});

test('progress wakes the animals and survives bad data', () => {
  const store = memory();
  const segments = { teka: { correct: 3, tries: 4 }, idea: { correct: 4, tries: 4 } };
  zg.recordMorning({ stars: 2, animals: ['katak', 'bangau'], segments }, store);
  const p = zg.recordMorning({ stars: 1, animals: ['gajah'], segments }, store);
  assert.deepEqual(p, { version: 1, mornings: 2, bestStars: 2, awake: ['bangau', 'katak', 'gajah'], last: ['gajah'], bangun: { teka: { correct: 6, tries: 8 }, idea: { correct: 8, tries: 8 } } });
  assert.deepEqual(zg.readZooProgress(store), p);
  assert.deepEqual(zg.zooTotals(p), { visits: 2, stars: 2 });
  assert.deepEqual(zg.parseZooProgress('{"version":1,"mornings":-1,"bestStars":9,"awake":["naga","katak"],"last":"x","bangun":{"teka":{"correct":5,"tries":2}}}'), { ...zg.emptyZooProgress(), awake: ['katak'] });
  store.setItem(zg.ZOO_STORAGE_KEY, 'not json');
  assert.deepEqual(zg.readZooProgress(store), zg.emptyZooProgress());
});

test('the pages say what the screen cannot do, and keep the safety line and calm motion', () => {
  const pages = readFileSync('components/learning/zoo/zoo-pages.tsx', 'utf8'), game = readFileSync('components/learning/zoo/bangun-zoo-game.tsx', 'utf8'), css = readFileSync('components/learning/zoo/zoo.css', 'utf8');
  assert.match(pages, /tidak tahu sama ada anak bergerak/);
  assert.match(pages, /bukan penerbitan atau pengesahan rasmi/);
  assert.match(game, /berhenti jika terasa sakit/);
  assert.match(game, /prefers-reduced-motion/);
  assert.match(css, /prefers-reduced-motion/);
  assert.doesNotMatch(game, /getUserMedia|DeviceMotion/);
  assert.doesNotMatch(pages + game, /kalori|calorie|seret/i);
});

test('the world is in the sitemap, on the train map and in the app', () => {
  assert.match(readFileSync('app/sitemap.ts', 'utf8'), /\.\.\.zooRoutes\.map/);
  assert.match(readFileSync('components/learning/laluan/train-map.tsx', 'utf8'), /pj: \{ played: z\.visits > 0/);
  assert.equal(readFileSync('components/games/kurikulum/kurikulum-home.tsx', 'utf8').match(/^ {2}pj: /gm).length, 2);
});
