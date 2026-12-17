import test from 'node:test';
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
import { existsSync, mkdtempSync, readFileSync, rmSync } from 'node:fs';
import { join } from 'node:path';
import { tmpdir } from 'node:os';
import { spawnSync } from 'node:child_process';

const out = mkdtempSync(join(tmpdir(), 'zalea-berita-'));
const compiled = spawnSync(process.execPath, ['node_modules/typescript/bin/tsc', 'lib/learning/bilik-berita.ts', '--module', 'commonjs', '--moduleResolution', 'node', '--target', 'es2022', '--skipLibCheck', '--outDir', out], { encoding: 'utf8' });
if (compiled.status) throw Error(compiled.stdout + compiled.stderr);
const require = createRequire(import.meta.url);
const b = require(join(out, 'bilik-berita.js'));
test.after(() => rmSync(out, { recursive: true, force: true }));

function seeded(s) { return () => (s = (s * 16807) % 2147483647) / 2147483647; }
const memory = () => { const data = new Map(); return { getItem: (k) => data.get(k) ?? null, setItem: (k, v) => data.set(k, v), data }; };

test('segments use the 3.0 Kemahiran Membaca learning-standard codes', () => {
  assert.deepEqual(b.segments.map((s) => s.id), ['abjad', 'suku-kata', 'berita']);
  assert.deepEqual(b.beritaStandards, ['SP 3.1.1', 'SP 3.1.2', 'SP 3.1.3', 'SP 3.2.1', 'SP 3.2.2', 'SP 3.2.3']);
});

test('content is well formed', () => {
  for (const p of b.letterPairs) { assert.equal(p.lookalikes.length, 2); assert.ok(!p.lookalikes.includes(p.letter)); assert.equal(new Set(p.lookalikes).size, 2); }
  assert.equal(new Set(b.letterPairs.map((p) => p.letter)).size, b.letterPairs.length);
  for (const w of b.words) assert.equal(w.syllables.join(''), w.id);
  assert.ok(b.newsItems.length >= 5);
  for (const n of b.newsItems) {
    assert.equal(n.sentences.length, 3);
    assert.ok(n.sentences.every((s) => /^[A-Z].*\.$/.test(s)), n.id);
    assert.equal(new Set([n.answer, ...n.wrong]).size, 3);
    assert.equal(new Set([n.reply.answer, ...n.reply.wrong]).size, 3);
    assert.ok(n.question.endsWith('?'));
  }
  const all = JSON.stringify([b.newsItems, b.words, b.segments]);
  assert.doesNotMatch(all, /seret/i);
});

test('sessions have the right shape for many seeds, and never repeat the last news item', () => {
  for (let seed = 1; seed <= 300; seed++) {
    const last = b.newsItems[seed % b.newsItems.length].id;
    const s = b.createBeritaSession(seeded(seed), last);
    assert.deepEqual(b.createBeritaSession(seeded(seed), last), s);
    assert.equal(s.letters.length, b.LETTERS_PER_SESSION);
    assert.equal(new Set(s.letters.map((q) => q.answer.toLowerCase())).size, s.letters.length);
    for (const q of s.letters) {
      assert.equal(q.choices.length, 3); assert.equal(new Set(q.choices).size, 3);
      assert.equal(q.choices.filter((c) => c === q.answer).length, 1);
      assert.equal(q.show.toLowerCase(), q.answer.toLowerCase());
      if (q.toCapital) { assert.equal(q.answer, q.answer.toUpperCase()); assert.ok(q.choices.every((c) => c === c.toUpperCase())); }
      else { assert.equal(q.answer, q.answer.toLowerCase()); assert.ok(q.choices.every((c) => c === c.toLowerCase())); }
    }
    assert.equal(s.words.length, b.WORDS_PER_SESSION);
    assert.equal(new Set(s.words.map((q) => q.word)).size, s.words.length);
    for (const q of s.words) {
      assert.equal(q.tiles.length, q.syllables.length + 1);
      const rest = [...q.tiles]; for (const syl of q.syllables) { const i = rest.indexOf(syl); assert.ok(i >= 0, q.word); rest.splice(i, 1); }
      assert.ok(!q.syllables.includes(rest[0]));
    }
    assert.notEqual(s.news.id, last);
    assert.deepEqual(s.newsQuestions.map((q) => q.kind), ['news', 'reply']);
    for (const q of s.newsQuestions) { assert.equal(q.choices.length, 3); assert.ok(q.choices.includes(q.answer)); }
  }
});

test('syllables must be tapped in order, including repeated syllables', () => {
  const q = { kind: 'word', word: 'susu', syllables: ['su', 'su'], tiles: ['ka', 'su', 'su'] };
  assert.equal(b.tapSyllable(q, [], 'ka'), null);
  assert.deepEqual(b.tapSyllable(q, [], 'su'), ['su']);
  assert.deepEqual(b.tapSyllable(q, ['su'], 'su'), ['su', 'su']);
  const baju = { kind: 'word', word: 'baju', syllables: ['ba', 'ju'], tiles: ['ju', 'ba', 'mi'] };
  assert.equal(b.tapSyllable(baju, [], 'ju'), null);
  assert.deepEqual(b.tapSyllable(baju, ['ba'], 'ju'), ['ba', 'ju']);
  assert.deepEqual([0, 1, 2, 3, 4, 9].map(b.starsFor), [3, 2, 2, 2, 1, 1]);
});

test('progress is recorded on the device and cleaned when read', () => {
  const store = memory();
  assert.deepEqual(b.readBeritaProgress(store), b.emptyBeritaProgress());
  const seg = { abjad: { correct: 3, tries: 4 }, 'suku-kata': { correct: 4, tries: 4 }, berita: { correct: 1, tries: 2 } };
  b.recordBeritaSession({ stars: 2, news: 'bas', segments: seg, readAloud: true, adultHeard: true }, store);
  const p = b.recordBeritaSession({ stars: 3, news: 'hujan', segments: seg, readAloud: false, adultHeard: true }, store);
  assert.equal(p.sessions, 2); assert.equal(p.bestStars, 3); assert.equal(p.lastNews, 'hujan');
  assert.deepEqual(p.segments.abjad, { correct: 6, tries: 8 });
  assert.equal(p.readAloud, 1); assert.equal(p.adultHeard, 1);
  assert.deepEqual(b.readBeritaProgress(store), p);
  store.setItem(b.BERITA_STORAGE_KEY, '{"version":1,"sessions":-4,"bestStars":9,"lastNews":"zz","segments":{"abjad":{"correct":9,"tries":2}},"readAloud":1,"adultHeard":5,"name":"x"}');
  const cleaned = b.readBeritaProgress(store);
  assert.equal(cleaned.sessions, 0); assert.equal(cleaned.bestStars, 0); assert.equal(cleaned.lastNews, null);
  assert.deepEqual(cleaned.segments.abjad, { correct: 0, tries: 0 }); assert.equal(cleaned.adultHeard, 1); assert.ok(!('name' in cleaned));
  store.setItem(b.BERITA_STORAGE_KEY, 'not json');
  assert.deepEqual(b.readBeritaProgress(store), b.emptyBeritaProgress());
});

test('page exists, is in the sitemap, is open in Radio Kata and stays ad-free', () => {
  for (const route of b.beritaRoutes) {
    const file = 'app' + route + '/page.tsx';
    assert.ok(existsSync(file), file);
    assert.match(readFileSync(file, 'utf8'), /createEducationalMetadata/);
  }
  assert.match(readFileSync('app/sitemap.ts', 'utf8'), /\.\.\.beritaRoutes\.map/);
  assert.ok(!readFileSync('lib/adsense.ts', 'utf8').includes('berita'));
  assert.match(readFileSync('lib/learning/radio-kata.ts', 'utf8'), /game: \{ title: 'Bilik Berita', route: beritaPath/);
  const game = readFileSync('components/learning/radio-kata/bilik-berita-game.tsx', 'utf8');
  assert.match(game, /data-game-phase/); assert.match(game, /lang="ms"/); assert.doesNotMatch(game, /seret/i);
  assert.doesNotMatch(game, /getUserMedia|MediaRecorder/);
});
