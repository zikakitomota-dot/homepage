import test from 'node:test';
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
import { mkdtempSync, readFileSync, rmSync } from 'node:fs';
import { join } from 'node:path';
import { tmpdir } from 'node:os';
import { spawnSync } from 'node:child_process';

const out = mkdtempSync(join(tmpdir(), 'zalea-guli-'));
const compiled = spawnSync(process.execPath, ['node_modules/typescript/bin/tsc', 'lib/learning/kedai-guli.ts', 'lib/learning/matematik.ts', '--module', 'commonjs', '--moduleResolution', 'node', '--target', 'es2022', '--skipLibCheck', '--outDir', out], { encoding: 'utf8' });
if (compiled.status) throw Error(compiled.stdout + compiled.stderr);
const require = createRequire(import.meta.url);
const g = require(join(out, 'kedai-guli.js')), m = require(join(out, 'matematik.js'));
test.after(() => rmSync(out, { recursive: true, force: true }));
function seeded(seed) { let s = seed >>> 0; return () => ((s = (s * 1664525 + 1013904223) >>> 0) / 2 ** 32); }
function memory() { const d = new Map(); return { getItem: (k) => d.get(k) ?? null, setItem: (k, v) => d.set(k, v) }; }

test('the shop covers every standard of topic 1.0 and nothing else', () => {
  assert.deepEqual(g.guliLevels.flatMap((l) => l.standards), m.topics.find((t) => t.id === 'nombor').standards.map((s) => s.code));
  assert.deepEqual(m.openPlaces.map((p) => p.route), [m.basSekolahPath, m.kedaiGuliPath, m.pasarMalamPath]);
});

test('every round is fair and within the KP2027 limits', () => {
  const seen = { up: new Set(), step: new Set(), want: new Set(), place: new Set(), tens: 0, zero: 0 };
  for (let seed = 1; seed <= 1500; seed++) for (const { level, standards } of g.guliLevels) {
    const visit = g.guliVisit(level, seeded(seed * 7919));
    assert.equal(visit.length, g.ROUNDS_PER_VISIT);
    assert.deepEqual([...new Set(visit.map((r) => r.code))], standards);
    for (const r of visit) {
      const note = JSON.stringify(r);
      if (r.choices) {
        const answer = r.kind === 'baca' ? r.n : r.kind === 'hilang' ? r.row[r.gap] : r.b;
        assert.equal(new Set(r.choices).size, 3, note); assert.ok(r.choices.includes(answer), note);
        assert.ok(r.choices.every((n) => Number.isInteger(n) && n >= 0 && n <= 100), note);
      }
      if (r.kind === 'isi' || r.kind === 'baca') { assert.ok(r.n >= 11 && r.n <= 100, note); if (r.n % 10 === 0) seen.tens++; }
      if (r.kind === 'banding') { assert.equal(new Set(r.jars).size, r.jars.length); assert.equal(r.answer, (r.want === 'most' ? Math.max : Math.min)(...r.jars)); seen.want.add(r.want); }
      if (r.kind === 'susun') {
        assert.equal(new Set(r.order).size, 5); assert.deepEqual([...r.tiles].sort(), [...r.order].sort()); assert.notDeepEqual(r.tiles, r.order);
        for (let i = 1; i < 5; i++) assert.ok(r.up ? r.order[i] > r.order[i - 1] : r.order[i] < r.order[i - 1], note);
        assert.ok(Math.max(...r.order) <= 100); seen.up.add(r.up);
      }
      if (r.kind === 'hilang') {
        const step = r.row[1] - r.row[0]; seen.step.add(step);
        assert.ok(r.row.every((n, i) => n >= 1 && n <= 100 && (i === 0 || n - r.row[i - 1] === step)), note);
        assert.ok(r.gap >= 1); assert.equal(r.choices.filter((n) => r.row.includes(n)).length, 1, note);
      }
      if (r.kind === 'baris') { assert.ok(r.place >= 2 && r.place <= g.QUEUE); seen.place.add(r.place); }
      if (r.kind === 'ikatan') { assert.equal(r.a + r.b, r.whole); assert.ok(r.a >= 0 && r.a <= 9 && r.b >= 0 && r.b <= 9 && r.whole <= 18, note); assert.ok(r.choices.every((n) => n <= 9)); if (!r.a || !r.b) seen.zero++; }
      for (const text of [g.guliPrompt(r), g.guliHint(r), g.guliFact(r)]) for (const s of [text.ms, text.en]) { assert.ok(s && !/undefined|NaN/.test(s), note); assert.doesNotMatch(s, /seret/i); }
    }
  }
  assert.equal(seen.up.size, 2); assert.equal(seen.want.size, 2); assert.equal(seen.place.size, 9);
  assert.deepEqual([...seen.step].sort((a, b) => a - b), [-10, -1, 1, 10]);
  assert.ok(seen.tens && seen.zero);
});

test('explanations read correctly', () => {
  assert.deepEqual(g.guliFact({ kind: 'isi', code: '1.1.1', n: 34 }), { ms: '3 puluh 4 sa = 34', en: '3 tens 4 ones = 34' });
  assert.equal(g.guliFact({ kind: 'isi', code: '1.1.1', n: 11 }).en, '1 ten 1 one = 11');
  assert.equal(g.guliFact({ kind: 'ikatan', code: '1.2.1', whole: 13, a: 8, b: 5, choices: [] }).ms, '8 dan 5 ialah 13');
  assert.equal(g.guliFact({ kind: 'banding', code: '1.1.2', jars: [16, 19], want: 'least', answer: 16 }).ms, '16 kurang daripada 19');
  assert.equal(g.guliPrompt({ kind: 'baris', code: '1.1.4', place: 3 }).ms, 'Tekan pelanggan ketiga dalam barisan.');
});

test('the shop saves its own stars and sticker beside the bus', () => {
  const store = memory();
  m.recordBusTrip(1, 3, [{ code: '2.1.1', correct: true }], store);
  const p = m.recordTrip('guli', 2, 2, [{ code: '1.1.3', correct: false }, { code: '1.1.3', correct: true }], store);
  assert.deepEqual(p.stars, { bas: { 1: 3 }, guli: { 2: 2 } });
  assert.deepEqual(p.stickers, ['bas', 'guli']); assert.equal(p.trips, 2);
  assert.deepEqual(p.standards['1.1.3'], { correct: 1, tries: 2 });
  assert.deepEqual(m.readMatematikProgress(store), p);
});

test('the game never says "seret" and marks its phases', () => {
  const game = readFileSync('components/learning/matematik/kedai-guli-game.tsx', 'utf8');
  assert.match(game, /data-game-phase/); assert.doesNotMatch(game, /seret/i);
});
