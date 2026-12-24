import test from 'node:test';
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
import { mkdtempSync, readFileSync, rmSync } from 'node:fs';
import { join } from 'node:path';
import { tmpdir } from 'node:os';
import { spawnSync } from 'node:child_process';

const out = mkdtempSync(join(tmpdir(), 'zalea-zoo-'));
const compiled = spawnSync(process.execPath, ['node_modules/typescript/bin/tsc', 'lib/learning/bangun-zoo.ts', 'lib/learning/zoo-gerak-geri.ts', 'lib/learning/zoo-days.ts', '--module', 'commonjs', '--moduleResolution', 'node', '--target', 'es2022', '--skipLibCheck', '--resolveJsonModule', '--esModuleInterop', '--outDir', out, '--rootDir', 'lib/learning'], { encoding: 'utf8' });
if (compiled.status) throw Error(compiled.stdout + compiled.stderr);
const require = createRequire(import.meta.url);
const zg = require(join(out, 'zoo-gerak-geri.js')), bz = require(join(out, 'bangun-zoo.js')), zd = require(join(out, 'zoo-days.js'));
test.after(() => rmSync(out, { recursive: true, force: true }));

function seeded(seed) { let s = seed >>> 0; return () => ((s = (s * 1664525 + 1013904223) >>> 0) / 2 ** 32); }
function memory() { const m = new Map(); return { getItem: (k) => (m.has(k) ? m.get(k) : null), setItem: (k, v) => m.set(k, String(v)) }; }
const all = Object.values(bz.animals);
const ways = all.flatMap((a) => [[a, 'stand', a.stand], [a, 'seated', a.seated]]);

test('seven corners follow the parts of the document, and all are open', () => {
  assert.deepEqual(zg.corners.map((c) => c.area.split(' ')[0]), ['1.1', '1.2', '1.3', '1.4', '2.1', '3.0', '4.0']);
  assert.deepEqual([...zg.zooRoutes], ['', '/denai-ular', '/titi-monyet', '/pentas-cicak', '/bangun-zoo', '/kolam-anjing-laut', '/sarang-datuk-harimau', '/bukit-kambing'].map((r) => '/learning/malaysia/curriculum/primary/tahun-1/pendidikan-jasmani' + r));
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
  assert.deepEqual(p, { version: 1, mornings: 2, bestStars: 2, awake: ['bangau', 'katak', 'gajah'], last: ['gajah'], bangun: { teka: { correct: 6, tries: 8 }, idea: { correct: 8, tries: 8 } }, days: zg.emptyZooProgress().days });
  assert.deepEqual(zg.readZooProgress(store), p);
  assert.deepEqual(zg.zooTotals(p), { visits: 2, stars: 2 });
  assert.deepEqual(zg.parseZooProgress('{"version":1,"mornings":-1,"bestStars":9,"awake":["naga","katak"],"last":"x","bangun":{"teka":{"correct":5,"tries":2}}}'), { ...zg.emptyZooProgress(), awake: ['katak'] });
  store.setItem(zg.ZOO_STORAGE_KEY, 'not json');
  assert.deepEqual(zg.readZooProgress(store), zg.emptyZooProgress());
});

test('the pages say what the screen cannot do, and keep the safety line and calm motion', () => {
  const pages = readFileSync('components/learning/zoo/zoo-pages.tsx', 'utf8'), game = ['bangun-zoo-game', 'jojo-show', 'corner-game'].map((f) => readFileSync(`components/learning/zoo/${f}.tsx`, 'utf8')).join('\n'), css = readFileSync('components/learning/zoo/zoo.css', 'utf8');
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

// ---- The six other corners (zoo-days.ts)
const days = Object.values(zd.cornerDays), art = readFileSync('components/learning/zoo/corner-art.tsx', 'utf8');
const toys = days.flatMap((d) => d.slots.flat().map((t) => [d, t]));
const hasIcon = (id) => art.includes(` ${id}: `) || art.includes(`'${id}': `);

test('each corner has four slots of two toys and three movements, with codes from its own part of the document', () => {
  assert.deepEqual(days.map((d) => d.id), [...zg.cornerDayIds]);
  const pages = readFileSync('components/learning/zoo/zoo-pages.tsx', 'utf8');
  for (const d of days) {
    const part = zg.corners.find((c) => c.id === d.id).area.split(' ')[0].replace('.0', '');
    assert.equal(d.slots.length, 4); assert.ok(d.slots.every((s) => s.length === 2)); assert.equal(d.moves.length, 3);
    for (const code of [...d.answered, ...d.moved]) { assert.ok(code.slice(1).startsWith(part + '.'), `${d.id} ${code}`); assert.ok(pages.includes(`'${code}': bi(`), `${code} is explained`); }
    const used = new Set(d.slots.flat().map((t) => t.sp));
    if (d.id === 'ular') used.add('K1.1.7'); // the steering itself
    assert.deepEqual([...used].sort(), [...d.answered].sort(), d.id);
  }
  assert.equal(new Set(toys.map(([d, t]) => d.id + t.id)).size, toys.length);
  for (const [, t] of toys) assert.match(t.id, /^[a-z]{1,20}$/);
});

test('every question has its answer once, and every picture it names is drawn', () => {
  for (const [, t] of toys) {
    const list = t.kind === 'pick' ? t.options : t.kind === 'order' ? t.steps : [];
    for (const o of list) assert.ok(hasIcon(o.pic), `${t.id}: ${o.pic}`);
    if (t.kind !== 'pick') continue;
    assert.equal(list.filter((o) => o.id === t.answer).length, 1, t.id);
    assert.equal(new Set(list.map((o) => o.text)).size, list.length, t.id);
    assert.ok(t.jojo || (t.pic && art.includes(`'${t.pic}'`)), `${t.id} has a picture`);
  }
});

test('trails can be steered: every turn is one clear direction on the board, and the shape matches', () => {
  for (const [, t] of toys.filter(([, x]) => x.kind === 'trail')) {
    const allowed = t.shape === 'zigzag' ? zd.slantDirs : zd.straightDirs;
    for (const [x, y] of t.points) assert.ok(x >= 0 && x <= 5 && y >= 0 && y <= 4, t.id);
    const dirs = t.points.slice(1).map((p, i) => zd.heading(t.points[i], p));
    for (const d of dirs) assert.ok(allowed.includes(d), `${t.id}: ${d}`);
    if (t.shape === 'lurus') assert.equal(new Set(dirs).size, 1);
    if (t.shape === 'zigzag') for (let i = 1; i < dirs.length; i++) assert.notEqual(dirs[i], dirs[i - 1]);
    if (t.shape === 'lingkar') { // always turns the same way
      const order = ['atas', 'kanan', 'bawah', 'kiri'], turns = dirs.slice(1).map((d, i) => (order.indexOf(d) - order.indexOf(dirs[i]) + 4) % 4);
      assert.equal(new Set(turns).size, 1, t.id);
    }
  }
});

test('the mirror answers agree with Jojo’s raised hand or foot', () => {
  for (const [, t] of toys.filter(([, x]) => x.sp === 'K1.3.1')) {
    const p = t.jojo.poses[0], foot = p.lf[1] < bz.FLOOR ? 'kiri' : p.rf[1] < bz.FLOOR ? 'kanan' : null, hand = p.lh[1] < 100 ? 'kiri' : p.rh[1] < 100 ? 'kanan' : null;
    assert.equal(t.answer, foot ?? hand, t.id);
    assert.equal(t.jojo.view, 'front');
    assert.deepEqual(t.options.map((o) => o.id), ['kiri', 'kanan']);
  }
});

test('congkak seeds go one by one into the next houses and stay on the board', () => {
  for (const [, t] of toys.filter(([, x]) => x.kind === 'sow')) {
    const path = zd.sowTo(t);
    assert.equal(path.length, t.seeds);
    path.forEach((h, i) => assert.equal(h, (t.from + 1 + i) % zd.HOUSES));
    assert.ok(path.includes(zd.STORE) && !path.includes(t.from));
  }
});

test('Jojo’s new movements can be done, on the spot, with a seated way and no jumps', () => {
  const acts = [...days.flatMap((d) => d.moves.flatMap((m) => [[`${m.id} stand`, m.stand, false], [`${m.id} seated`, m.seated, true]])), ...toys.filter(([, t]) => t.jojo).map(([, t]) => [t.id, t.jojo, false])];
  const bad = [];
  for (const [name, way, seated] of acts) {
    assert.doesNotMatch(way.cue, /lompat|guling|lonjak/i, name);
    if (seated) assert.match(way.cue, /^Duduk/, name);
    way.poses.forEach((pose, i) => {
      const b = bz.bones(pose, way.view, way.elbow), at = `${name} ${i + 1}`;
      for (const limb of [...b.arms, ...b.legs]) for (const [x, y] of limb) if (!(x >= 10 && x <= 290 && y >= 12 && y <= bz.FLOOR + 1)) bad.push(`${at}: ${x.toFixed()},${y.toFixed()} leaves the picture`);
      for (const [want, got, most] of [[pose.lf, b.legs[0][2], 3], [pose.rf, b.legs[1][2], 3], [pose.lh, b.arms[0][2], 8], [pose.rh, b.arms[1][2], 8]]) { const miss = Math.hypot(want[0] - got[0], want[1] - got[1]); if (miss >= most) bad.push(`${at}: ${want} misses by ${miss.toFixed(1)}`); }
      if (![pose.lf, pose.rf].some((f) => f[1] === bz.FLOOR)) bad.push(`${at}: no foot on the floor`);
      if (seated && !(pose.hip[1] >= 226 && pose.hip[1] <= 234)) bad.push(`${at}: off the stool`);
    });
  }
  assert.deepEqual(bad, []);
});

test('visits take one toy from each slot, and the next visit brings the others', () => {
  for (const d of days) for (let seed = 1; seed <= 100; seed++) {
    const rand = seeded(seed), a = zd.createVisit(d, rand).map((t) => t.id), b = zd.createVisit(d, rand, a).map((t) => t.id);
    assert.equal(new Set([...a, ...b]).size, 8);
    for (const v of [a, b]) for (const slot of d.slots) assert.equal(slot.filter((t) => v.includes(t.id)).length, 1);
  }
});

test('a corner’s progress is kept beside the mornings, and old saves still open', () => {
  const store = memory();
  store.setItem(zg.ZOO_STORAGE_KEY, JSON.stringify({ version: 1, mornings: 2, bestStars: 2, awake: ['katak'], last: ['katak'], bangun: { teka: { correct: 1, tries: 2 }, idea: { correct: 0, tries: 0 } } }));
  const p = zg.recordVisit('harimau', { stars: 3, toys: ['biji', 'makan'], tally: { correct: 3, tries: 4 } }, store);
  assert.deepEqual(p.days.harimau, { visits: 1, bestStars: 3, last: ['biji', 'makan'], correct: 3, tries: 4 });
  assert.deepEqual(zg.readZooProgress(store), p);
  assert.deepEqual([p.mornings, p.awake, p.days.ular.visits], [2, ['katak'], 0]);
  assert.deepEqual(zg.zooTotals(p), { visits: 3, stars: 3 });
});
