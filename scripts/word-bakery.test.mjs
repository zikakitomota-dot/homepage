import assert from 'node:assert/strict';
import test from 'node:test';
import { createHash } from 'node:crypto';
import { createRequire } from 'node:module';
import { existsSync, mkdtempSync, readFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { spawnSync } from 'node:child_process';

const output = mkdtempSync(join(tmpdir(), 'zalea-word-bakery-'));
const compile = spawnSync(process.execPath, ['node_modules/typescript/bin/tsc', 'lib/games/word-bakery.ts', 'lib/resources/catalogue.ts', 'lib/resources/search.ts', '--rootDir', 'lib', '--module', 'commonjs', '--target', 'es2022', '--outDir', output, '--esModuleInterop', '--resolveJsonModule', '--skipLibCheck'], { encoding: 'utf8' });
if (compile.status !== 0) throw Error(compile.stdout + compile.stderr);
const require = createRequire(import.meta.url);
const m = require(join(output, 'games/word-bakery.js'));
const { gameRegistry } = require(join(output, 'games/registry.js'));
const { resourceCatalogue } = require(join(output, 'resources/catalogue.js'));
const { searchResources } = require(join(output, 'resources/search.js'));
process.on('exit', () => rmSync(output, { recursive: true, force: true }));
const seeded = (seed) => () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };
const batches = [1, 2, 3].flatMap((step) => Array.from({ length: 150 }, (_, i) => ({ step, rounds: m.createBatch(step, seeded(i * 97 + 11)) })));

test('every word is three different sounds, and teams appear only in step 3 words', () => {
  assert.equal(m.shortWords.length, 25); assert.equal(m.teamWords.length, 10);
  for (const w of m.allWords) { assert.equal(m.sounds(w).join(''), w); assert.equal(new Set(m.sounds(w)).size, 3, w); }
  for (const team of m.teams) assert.ok(m.teamWords.some((w) => m.sounds(w).includes(team)), team);
});

test('every batch has eight different words of the right kind', () => {
  for (const { step, rounds } of batches) {
    assert.equal(rounds.length, m.BAKERY_ROUNDS); assert.equal(new Set(rounds.map((r) => r.word)).size, 8);
    assert.equal(rounds.filter((r) => r.kind === 'read').length, 2);
    for (const r of rounds) assert.equal(m.teamWords.includes(r.word), step === 3, r.word);
    if (step === 2) assert.equal(rounds.filter((r) => r.from).length, 2);
  }
});

test('spelling rounds can always be finished, with fair wrong biscuits', () => {
  for (const { rounds } of batches) for (const r of rounds.filter((x) => x.kind === 'spell')) {
    const parts = m.sounds(r.word), needed = r.gaps.map((g) => parts[g]);
    assert.equal(new Set(r.tiles).size, r.tiles.length, r.word); for (const s of needed) assert.ok(r.tiles.includes(s), r.word);
    const wrong = r.tiles.filter((t) => !needed.includes(t));
    assert.equal(wrong.length, 2, r.word);
    // A wrong biscuit is never already in the word, and never c or k, which sound the same.
    for (const t of wrong) { assert.ok(!parts.includes(t), `${r.word} ${t}`); assert.ok(!['c', 'k', 'q', 'x'].includes(t)); }
    if (r.gaps.length === 3) assert.ok(!r.tiles.join('').startsWith(r.word));
    else assert.notEqual(needed[0], 'x');
  }
});

test('changing one letter really makes the new word', () => {
  for (const { rounds } of batches) for (const r of rounds.filter((x) => x.from)) {
    assert.deepEqual(m.differences(r.from, r.word), r.gaps);
    assert.ok(!r.tiles.includes(m.sounds(r.from)[r.gaps[0]]), 'the old letter is not offered');
  }
});

test('reading rounds show three different pictures that do not look alike', () => {
  for (const { rounds } of batches) for (const r of rounds.filter((x) => x.kind === 'read')) {
    assert.equal(new Set(r.pictures).size, 3); assert.ok(r.pictures.includes(r.word));
    for (const pair of [['cup', 'mug'], ['hen', 'chick'], ['pan', 'can']]) assert.ok(!pair.every((w) => r.pictures.includes(w)), r.pictures.join());
  }
});

test('every word has a drawing and a clip that says the right sentence', () => {
  const art = readFileSync('components/games/word-bakery-art.tsx', 'utf8');
  for (const w of m.allWords) {
    assert.ok(new RegExp(`(^  ${w}: <g|word === '${w}')`, 'm').test(art), `picture for ${w}`);
    const clip = m.clipFor(w); assert.ok(clip, `clip for ${w}`);
    assert.equal(clip.text, m.wordSentence(w)); assert.ok(existsSync('public' + clip.path), clip.path);
  }
  for (const clip of m.bakeryClips) assert.equal(createHash('sha256').update(readFileSync('public' + clip.path)).digest('hex'), clip.sha256, clip.id);
  assert.match(readFileSync('scripts/validate-curriculum-release.mjs', 'utf8'), /word-bakery-audio\.json/);
});

test('the game is listed, searchable and ad-free, and is not filed under grammar', () => {
  const entry = gameRegistry.find((g) => g.gameId === m.BAKERY_GAME_ID);
  assert.equal(entry.route, '/games/english/word-bakery'); assert.ok(readFileSync('app/sitemap.ts', 'utf8').includes(entry.route));
  const find = (query) => searchResources(resourceCatalogue, { query, type: 'game', category: 'english', sort: 'relevance' }).map((r) => r.id);
  for (const q of ['phonics', 'spelling', 'sounds']) assert.ok(find(q).includes('game:word-bakery'), q);
  assert.ok(!find('grammar').includes('game:word-bakery'));
  const page = readFileSync('app/games/english/word-bakery/page.tsx', 'utf8'), source = readFileSync('components/games/word-bakery-game.tsx', 'utf8');
  const title = /title: '([^']+)'/.exec(page)[1], description = /description: '([^']+)'/.exec(page)[1];
  assert.ok(title.length <= 60, `title ${title.length}`); assert.ok(description.length >= 70 && description.length <= 160, `description ${description.length}`);
  assert.equal((source.match(/trackEvent\(/g) ?? []).length, 2); assert.doesNotMatch(source + page, /adsbygoogle|AdSlot|AdUnit/);
  assert.ok(!readFileSync('lib/adsense.ts', 'utf8').includes('word-bakery'));
});
