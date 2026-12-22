import test from 'node:test';
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
import { mkdtempSync, readFileSync, rmSync } from 'node:fs';
import { join } from 'node:path';
import { tmpdir } from 'node:os';
import { spawnSync } from 'node:child_process';

const out = mkdtempSync(join(tmpdir(), 'zalea-pasar-'));
const compiled = spawnSync(process.execPath, ['node_modules/typescript/bin/tsc', 'lib/learning/pasar-malam.ts', 'lib/learning/matematik.ts', '--module', 'commonjs', '--moduleResolution', 'node', '--target', 'es2022', '--skipLibCheck', '--outDir', out], { encoding: 'utf8' });
if (compiled.status) throw Error(compiled.stdout + compiled.stderr);
const require = createRequire(import.meta.url);
const g = require(join(out, 'pasar-malam.js')), m = require(join(out, 'matematik.js'));
test.after(() => rmSync(out, { recursive: true, force: true }));
function seeded(seed) { let s = seed >>> 0; return () => ((s = (s * 1664525 + 1013904223) >>> 0) / 2 ** 32); }
function memory() { const d = new Map(); return { getItem: (k) => d.get(k) ?? null, setItem: (k, v) => d.set(k, v) }; }

/** Every total a child can reach with the pieces offered, within the counter's room. */
function reachable(options, target, max) {
  let sums = new Set([0]);
  for (let i = 0; i < max; i++) { const next = new Set(sums); for (const s of sums) for (const p of options) if (s + p <= target) next.add(s + p); sums = next; if (sums.has(target)) return true; }
  return false;
}

test('the market covers every standard of topic 3.0 and nothing else', () => {
  assert.deepEqual([...new Set(g.pasarLevels.flatMap((l) => l.standards))], m.topics.find((t) => t.id === 'wang').standards.map((s) => s.code));
});

test('every round is fair and within the KP2027 money limits', () => {
  const seen = { side: new Set(), want: new Set(), sameUnit: new Set(), swap: new Set() };
  for (let seed = 1; seed <= 1500; seed++) for (const { level, standards } of g.pasarLevels) {
    const visit = g.pasarVisit(level, seeded(seed * 7919));
    assert.equal(visit.length, g.ROUNDS_PER_VISIT);
    assert.deepEqual([...new Set(visit.map((r) => r.code))].sort(), standards);
    if (level === 3) assert.equal(visit.filter((r) => r.answer === 'same').length, 1);
    for (const r of visit) {
      const note = JSON.stringify(r), max = r.unit === 'kertas' ? 1000 : 100;
      const all = [...(r.shown ?? []), ...(r.left ?? []), ...(r.right ?? []), ...(r.options ?? []), ...g.purse(r)];
      assert.ok(all.every((p) => g.unitOf(p) === r.unit && g.pieces[r.unit].includes(p)), note);
      if (r.kind === 'kenal') assert.ok(r.options.includes(r.piece), note);
      if (r.kind === 'kira') {
        assert.equal(g.total(r.shown), r.answer); assert.ok(r.answer <= max, note); assert.equal(new Set(r.choices).size, 3, note); assert.ok(r.choices.includes(r.answer));
        assert.ok(r.choices.every((n) => n > 0 && n <= max && n % (r.unit === 'kertas' ? 100 : 5) === 0), note);
      }
      if (r.kind === 'bayar' || r.kind === 'tukar') { assert.ok(r.answer <= max, note); if (r.kind === 'bayar') assert.ok(!g.pieces[r.unit].includes(r.answer), note); assert.ok(reachable(g.purse(r), r.answer, g.COUNTER), note); }
      if (r.kind === 'tukar') { assert.equal(r.answer, r.piece); assert.ok(g.purse(r).length && g.purse(r).every((p) => p < r.piece), note); seen.swap.add(r.piece); }
      if (r.kind === 'banding') {
        const a = g.total(r.left), b = g.total(r.right); assert.ok(a <= max && b <= max && a && b, note);
        assert.equal(r.answer, a === b ? 'same' : (a > b) === (r.want === 'lebih') ? 'left' : 'right', note);
        seen.side.add(r.answer); seen.want.add(r.want); if (a === b) seen.sameUnit.add(r.unit);
      }
      const paid = r.kind === 'bayar' || r.kind === 'tukar' ? [g.purse(r)[0]] : [];
      for (const text of [g.pasarPrompt(r), g.pasarHint(r, 5), g.pasarHint(r, 5000), g.pasarFact(r, paid)]) for (const s of [text.ms, text.en]) assert.ok(s && !/undefined|NaN/.test(s), note);
    }
  }
  assert.equal(seen.side.size, 3); assert.equal(seen.want.size, 2); assert.equal(seen.sameUnit.size, 2);
  assert.deepEqual([...seen.swap].sort((a, b) => a - b), [10, 20, 50, 500, 1000]);
});

test('sums and swaps are written the way a teacher would say them', () => {
  assert.deepEqual(g.pasarFact({ kind: 'tukar', code: '3.2.2', unit: 'kertas', piece: 1000, answer: 1000 }, [500, 100, 100, 100, 100, 100]), { ms: 'RM10 sama nilai dengan 1 keping RM5 dan 5 keping RM1', en: 'RM10 has the same value as one RM5 note and five RM1 notes' });
  assert.equal(g.pasarFact({ kind: 'banding', code: '3.2.3', unit: 'syiling', left: [50], right: [20, 10], want: 'kurang', answer: 'right' }).ms, '30 sen kurang daripada 50 sen');
  assert.equal(g.describe([50, 20, 10, 10]).en, 'one 50 sen coin, one 20 sen coin and two 10 sen coins');
});

test('the market saves its own stars and sticker', () => {
  const store = memory();
  m.recordTrip('guli', 1, 3, [{ code: '1.1.1', correct: true }], store);
  const p = m.recordTrip('pasar', 3, 2, [{ code: '3.2.3', correct: true }], store);
  assert.deepEqual(p.stars, { guli: { 1: 3 }, pasar: { 3: 2 } }); assert.deepEqual(p.stickers, ['guli', 'pasar']);
  assert.deepEqual(m.readMatematikProgress(store), p);
});
