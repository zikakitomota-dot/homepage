import test from 'node:test';
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
import { existsSync, mkdtempSync, readFileSync, rmSync } from 'node:fs';
import { join } from 'node:path';
import { tmpdir } from 'node:os';
import { spawnSync } from 'node:child_process';

const out = mkdtempSync(join(tmpdir(), 'zalea-poster-'));
const compiled = spawnSync(process.execPath, ['node_modules/typescript/bin/tsc', 'lib/learning/studio-poster.ts', '--module', 'commonjs', '--moduleResolution', 'node', '--target', 'es2022', '--skipLibCheck', '--outDir', out], { encoding: 'utf8' });
if (compiled.status) throw Error(compiled.stdout + compiled.stderr);
const require = createRequire(import.meta.url);
const sp = require(join(out, 'studio-poster.js'));
test.after(() => rmSync(out, { recursive: true, force: true }));

function seeded(s) { return () => (s = (s * 16807) % 2147483647) / 2147483647; }
const memory = () => { const data = new Map(); return { getItem: (k) => data.get(k) ?? null, setItem: (k, v) => data.set(k, v), data }; };
const line = (x0, x1, y = 50) => { const pts = []; for (let x = x0; x <= x1; x += 3) pts.push({ x, y }); return pts; };

test('segments use the 4.0 Kemahiran Menulis learning-standard codes', () => {
  assert.deepEqual(sp.posterSegments.map((s) => s.id), ['corak', 'huruf', 'ayat']);
  assert.deepEqual(sp.posterStandards, ['SP 4.1.1', 'SP 4.1.2', 'SP 4.2.1', 'SP 4.2.2', 'SP 4.1.3']);
});

test('pattern and letter strokes are simple SVG paths inside the 100 x 100 box', () => {
  for (const shape of [...sp.patterns, ...sp.letters]) {
    assert.ok(shape.strokes.length >= 1 && shape.strokes.length <= 3, shape.id);
    for (const d of shape.strokes) {
      assert.match(d, /^M[\d.\s-]+[MLHVQTACZ\d.\s-]*$/, shape.id);
      const nums = d.replace(/[A-Z]/g, ' ').trim().split(/\s+/).map(Number);
      assert.ok(nums.every((n) => Number.isFinite(n) && n >= 0 && n <= 100), shape.id);
    }
  }
  assert.equal(new Set(sp.letters.map((l) => l.id)).size, sp.letters.length);
});

test('sentences start with a capital, end with a full stop and use known pictures', () => {
  const pictures = ['bola', 'buku', 'baju', 'topi', 'roti', 'meja', 'susu', 'labu', 'ikan', 'bulan', 'rumah', 'payung'];
  for (const s of sp.sentences) {
    assert.ok(s.words.length >= 3 && s.words.length <= 6, s.id);
    assert.match(s.words[0], /^[A-Z]/); assert.match(s.words.at(-1), /\.$/);
    assert.ok(s.words.slice(0, -1).every((w) => !/[.?!]/.test(w)));
    assert.ok(pictures.includes(s.picture));
  }
  assert.doesNotMatch(JSON.stringify(sp.sentences), /seret/i);
});

test('sessions: one pattern, three different letters, shuffled tiles, never the same sentence twice in a row', () => {
  for (let seed = 1; seed <= 300; seed++) {
    const last = sp.sentences[seed % sp.sentences.length].id;
    const s = sp.createPosterSession(seeded(seed), last);
    assert.deepEqual(sp.createPosterSession(seeded(seed), last), s);
    assert.equal(s.letters.length, sp.LETTERS_PER_POSTER);
    assert.equal(new Set(s.letters.map((l) => l.id)).size, sp.LETTERS_PER_POSTER);
    assert.notEqual(s.sentence.id, last);
    assert.deepEqual([...s.tiles].sort((a, b) => a - b), s.sentence.words.map((_, i) => i));
    assert.ok(s.tiles.some((t, i) => t !== i), 'tiles must not start in order');
  }
  assert.equal(sp.isNextWord(0, 0), true); assert.equal(sp.isNextWord(1, 3), false);
});

test('tracing only counts forward movement that starts at the start of the stroke', () => {
  const samples = line(10, 90);
  let f = -1;
  // Starting at the wrong end does nothing.
  f = sp.advanceTrace(samples, f, { x: 90, y: 50 }); assert.equal(f, -1);
  // Moving forward from the start reaches the end.
  f = sp.traceSegment(samples, -1, { x: 10, y: 50 }, { x: 90, y: 52 });
  assert.ok(sp.traceDone(samples, f));
  // Going backwards from the end never moves the progress back or forward.
  assert.equal(sp.traceSegment(samples, 10, { x: 28, y: 50 }, { x: 12, y: 50 }), 10);
  // A big jump ahead (lifting and dropping the finger far along) does not skip the gap.
  assert.equal(sp.advanceTrace(samples, 2, { x: 80, y: 50 }), 2);
  // Staying far from the line does nothing.
  assert.equal(sp.traceSegment(samples, -1, { x: 10, y: 90 }, { x: 90, y: 90 }), -1);
  // Off-path share: scribbles far from the line count as off.
  assert.equal(sp.offPathShare(samples, [{ x: 20, y: 50 }, { x: 30, y: 52 }]), 0);
  assert.equal(sp.offPathShare(samples, [{ x: 20, y: 95 }, { x: 30, y: 50 }]), 0.5);
  assert.deepEqual([0, 1, 2, 3, 7].map(sp.posterStars), [3, 2, 2, 1, 1]);
});

test('progress is recorded on the device and cleaned when read', () => {
  const store = memory();
  assert.deepEqual(sp.readPosterProgress(store), sp.emptyPosterProgress());
  sp.recordPoster({ stars: 2, sentence: 'buku', letters: ['a', 'b', 'c'], sentenceFirstTry: true }, store);
  const p = sp.recordPoster({ stars: 3, sentence: 'bola', letters: ['a', 'zz'], sentenceFirstTry: false }, store);
  assert.equal(p.posters, 2); assert.equal(p.bestStars, 3); assert.equal(p.lastSentence, 'bola'); assert.equal(p.patterns, 2);
  assert.deepEqual(p.letters, { a: 2, b: 1, c: 1 }); assert.deepEqual(p.sentences, { correct: 1, tries: 2 });
  assert.deepEqual(sp.readPosterProgress(store), p);
  store.setItem(sp.POSTER_STORAGE_KEY, '{"version":1,"posters":-1,"bestStars":7,"lastSentence":"zz","letters":{"a":2,"q":5},"sentences":{"correct":4,"tries":1},"drawing":"x"}');
  const cleaned = sp.readPosterProgress(store);
  assert.equal(cleaned.posters, 0); assert.equal(cleaned.bestStars, 0); assert.equal(cleaned.lastSentence, null);
  assert.deepEqual(cleaned.letters, { a: 2 }); assert.deepEqual(cleaned.sentences, { correct: 0, tries: 0 }); assert.ok(!('drawing' in cleaned));
  store.setItem(sp.POSTER_STORAGE_KEY, 'not json');
  assert.deepEqual(sp.readPosterProgress(store), sp.emptyPosterProgress());
});

test('page exists, is in the sitemap, is open in Radio Kata, prints and stays ad-free', () => {
  for (const route of sp.posterRoutes) {
    const file = 'app' + route + '/page.tsx';
    assert.ok(existsSync(file), file);
    assert.match(readFileSync(file, 'utf8'), /createEducationalMetadata/);
  }
  assert.match(readFileSync('app/sitemap.ts', 'utf8'), /\.\.\.posterRoutes\.map/);
  assert.ok(!readFileSync('lib/adsense.ts', 'utf8').includes('poster'));
  assert.match(readFileSync('lib/learning/radio-kata.ts', 'utf8'), /game: \{ title: 'Studio Poster', route: posterPath/);
  const game = readFileSync('components/learning/radio-kata/studio-poster-game.tsx', 'utf8');
  assert.match(game, /data-game-phase/); assert.match(game, /lang="ms"/); assert.match(game, /window\.print\(\)/); assert.doesNotMatch(game, /seret/i);
  const board = readFileSync('components/learning/radio-kata/trace-board.tsx', 'utf8');
  assert.match(board, /setPointerCapture/); assert.doesNotMatch(board, /localStorage|fetch\(/);
  assert.match(readFileSync('components/learning/radio-kata/studio-poster.css', 'utf8'), /touch-action:none/);
  assert.match(readFileSync('components/learning/radio-kata/studio-poster.css', 'utf8'), /@media print/);
});
