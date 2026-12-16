import test from 'node:test';
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
import { existsSync, mkdtempSync, readFileSync, rmSync } from 'node:fs';
import { join } from 'node:path';
import { tmpdir } from 'node:os';
import { spawnSync } from 'node:child_process';

const out = mkdtempSync(join(tmpdir(), 'zalea-matematik-'));
const compiled = spawnSync(process.execPath, ['node_modules/typescript/bin/tsc', 'lib/learning/matematik.ts', '--module', 'commonjs', '--moduleResolution', 'node', '--target', 'es2022', '--skipLibCheck', '--outDir', out], { encoding: 'utf8' });
if (compiled.status) throw Error(compiled.stdout + compiled.stderr);
const require = createRequire(import.meta.url);
const m = require(join(out, 'matematik.js'));
test.after(() => rmSync(out, { recursive: true, force: true }));

function seeded(s) { return () => (s = (s * 16807) % 2147483647) / 2147483647; }
const memory = () => { const data = new Map(); return { getItem: (k) => data.get(k) ?? null, setItem: (k, v) => data.set(k, v), data }; };

test('topics and learning-standard codes match the Dokumen Kurikulum Matematik Tahun 1', () => {
  assert.deepEqual(m.topics.map((t) => t.number), ['1.0', '2.0', '3.0', '4.0', '5.0', '6.0', '7.0']);
  assert.deepEqual(m.topics.flatMap((t) => t.standards.map((s) => s.code)), [
    '1.1.1', '1.1.2', '1.1.3', '1.1.4', '1.2.1', '2.1.1', '2.1.2', '2.1.3', '2.2.1', '2.2.2', '2.2.3',
    '3.1.1', '3.2.1', '3.2.2', '3.2.3', '4.1.1', '4.1.2', '4.1.3', '5.1.1', '5.1.2', '5.2.1',
    '6.1.1', '6.1.2', '6.2.1', '6.2.2', '6.2.3', '7.1.1', '7.1.2', '7.1.3', '7.1.4',
  ]);
  assert.equal(m.dokumenKurikulum.isbn, '978-967-420-801-1');
  assert.equal(m.places.length, 7);
  assert.equal(new Set(m.places.map((p) => p.topicId)).size, 7);
});

test('every bus question stays within the KP2027 limits', () => {
  const rand = seeded(42);
  for (let n = 0; n < 4000; n++) {
    for (const level of [1, 2, 3]) {
      for (const op of ['+', '-']) {
        const r = m.busRound(level, op, rand);
        assert.ok(Number.isInteger(r.a) && Number.isInteger(r.b) && r.b >= 1, JSON.stringify(r));
        assert.ok(r.b <= 9 || level === 1, 'at most 9 passengers move');
        assert.equal(r.answer, op === '+' ? r.a + r.b : r.a - r.b);
        assert.ok(r.a <= m.BUS_SEATS && r.answer <= m.BUS_SEATS, 'within 30');
        assert.ok(r.answer >= 0 && r.answer <= 30);
        if (level === 1) { assert.ok(r.a <= 10 && r.answer <= 10, 'level 1 within 10'); }
        else assert.ok(r.a >= 10, 'levels 2-3 use two-digit numbers');
        assert.equal(r.story, level === 3);
      }
    }
  }
});

test('levels 2 and 3 include questions with and without regrouping', () => {
  const rand = seeded(9);
  const kinds = new Set();
  for (let n = 0; n < 400; n++) {
    const add = m.busRound(2, '+', rand), sub = m.busRound(2, '-', rand);
    kinds.add('add-' + ((add.a % 10) + add.b >= 10)); kinds.add('sub-' + (sub.a % 10 < sub.b));
  }
  assert.deepEqual([...kinds].sort(), ['add-false', 'add-true', 'sub-false', 'sub-true']);
});

test('a trip has five stops alternating add and take away', () => {
  const trip = m.busTrip(2, seeded(3));
  assert.equal(trip.length, 5);
  assert.deepEqual(trip.map((r) => r.op), ['+', '-', '+', '-', '+']);
  const rand = seeded(11);
  for (let n = 0; n < 500; n++) for (const level of [1, 2, 3]) {
    const t = m.busTrip(level, rand);
    assert.equal(new Set(t.map((r) => `${r.op}${r.a},${r.b}`)).size, 5, 'no sum repeats within a trip');
  }
});

test('answer choices include the answer, are distinct and stay between 0 and 30', () => {
  const rand = seeded(5);
  for (let a = 0; a <= 30; a++) {
    const c = m.busChoices(a, rand);
    assert.equal(c.length, 3); assert.ok(c.includes(a)); assert.equal(new Set(c).size, 3);
    assert.ok(c.every((v) => v >= 0 && v <= 30));
  }
});

test('prompts and explanations read correctly', () => {
  assert.match(m.busPrompt({ op: '+', a: 12, b: 5, answer: 17, story: false }), /12 murid.*5 murid/);
  assert.match(m.busPrompt({ op: '-', a: 23, b: 6, answer: 17, story: true }, 1), /23 murid.*6 murid turun/);
  assert.doesNotMatch(m.busPrompt({ op: '+', a: 3, b: 2, answer: 5, story: false }), /seret/i);
  assert.equal(m.tensExplanation(6), '6 murid, belum cukup satu baris sepuluh');
  assert.equal(m.tensExplanation(20), 'tepat 2 baris penuh');
  assert.equal(m.tensExplanation(26), '2 baris penuh (20) dan 6 lagi');
  assert.deepEqual([0, 1, 2, 3].map(m.starsFor), [3, 2, 2, 1]);
  assert.equal(m.busStandard(1, '+'), '2.1.1'); assert.equal(m.busStandard(3, '-'), '2.2.3');
});

test('progress is kept on the device, keeps the best stars and ignores bad data', () => {
  const store = memory();
  m.recordBusTrip(2, 2, [{ code: '2.1.2', correct: true }, { code: '2.2.2', correct: false }], store);
  const p = m.recordBusTrip(2, 1, [{ code: '2.1.2', correct: true }, { code: '9.9.9', correct: true }], store);
  assert.equal(p.stars.bas[2], 2, 'best stars kept');
  assert.deepEqual(p.standards['2.1.2'], { correct: 2, tries: 2 });
  assert.deepEqual(p.standards['2.2.2'], { correct: 0, tries: 1 });
  assert.equal(p.standards['9.9.9'], undefined);
  assert.deepEqual(p.stickers, ['bas']); assert.equal(p.trips, 2);
  assert.deepEqual(m.readMatematikProgress(store), p);
  store.setItem(m.MATEMATIK_STORAGE_KEY, '{"version":1,"stars":{"bas":{"2":9},"zz":{"1":3}},"standards":{"2.1.1":{"correct":5,"tries":2}},"stickers":["bas","x"],"trips":-1}');
  assert.deepEqual(m.readMatematikProgress(store), { version: 1, stars: { bas: {} }, standards: {}, stickers: ['bas'], trips: 0 });
  store.setItem(m.MATEMATIK_STORAGE_KEY, 'not json');
  assert.deepEqual(m.readMatematikProgress(store), m.emptyMatematikProgress());
});

test('pages exist, are in the sitemap, use shared metadata and stay ad-free', () => {
  for (const route of m.matematikRoutes) {
    const file = 'app' + route + '/page.tsx';
    assert.ok(existsSync(file), file);
    assert.match(readFileSync(file, 'utf8'), /createEducationalMetadata/);
  }
  assert.match(readFileSync('app/sitemap.ts', 'utf8'), /\.\.\.matematikRoutes\.map/);
  assert.ok(!readFileSync('lib/adsense.ts', 'utf8').includes('matematik'));
  const game = readFileSync('components/learning/matematik/bas-sekolah-game.tsx', 'utf8');
  assert.match(game, /data-game-phase/);
  assert.doesNotMatch(game, /seret/i);
});
