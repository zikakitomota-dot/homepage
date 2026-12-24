import test from 'node:test';
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
import { mkdtempSync, readFileSync, rmSync } from 'node:fs';
import { join } from 'node:path';
import { tmpdir } from 'node:os';
import { spawnSync } from 'node:child_process';

const out = mkdtempSync(join(tmpdir(), 'zalea-storybook-'));
const compiled = spawnSync(process.execPath, ['node_modules/typescript/bin/tsc', 'lib/games/storybook.ts', 'lib/games/stickers.ts', 'lib/games/english-games.ts', 'lib/games/registry.ts', 'lib/games/english-questions/index.ts', '--module', 'commonjs', '--moduleResolution', 'node', '--target', 'es2022', '--skipLibCheck', '--outDir', out], { encoding: 'utf8' });
if (compiled.status) throw Error(compiled.stdout + compiled.stderr);
const require = createRequire(import.meta.url);
const story = require(join(out, 'storybook.js'));
const stickers = require(join(out, 'stickers.js'));
const { englishGames: firstGames } = require(join(out, 'english-games.js'));
const { moreEnglishGamesWithQuestions: moreGames } = require(join(out, 'english-questions/index.js'));
const { gameRegistry } = require(join(out, 'registry.js'));
const englishGames = [...firstGames, ...moreGames];
test.after(() => rmSync(out, { recursive: true, force: true }));
const memory = () => { const data = new Map(); return { getItem: (k) => data.get(k) ?? null, setItem: (k, v) => data.set(k, v), data }; };

test('every free English question fits the storybook page', () => {
  // Build the Sentence uses word tiles, not answer cards.
  for (const game of englishGames.filter((item) => item.interaction !== 'wordOrder')) {
    for (const q of game.questions) {
      assert.ok(q.choices.includes(q.correctAnswer), `${q.id}: answer is a card`);
      const line = story.storyLine(q.prompt, q.choices);
      if (line.gaps === 0) { assert.equal(line.parts.join(''), q.prompt); continue; }
      assert.equal(line.parts.join('___'), q.prompt.replace(/_{2,}/g, '___'));
      for (const choice of q.choices) assert.equal(story.gapWords(choice, line.gaps).length, line.gaps, q.id);
    }
  }
});

test('two-gap questions fill both gaps, or fall back to an answer line', () => {
  const two = story.storyLine('Leo sees a puppy. ___ waves while ___ wags its tail.', ['He; it', 'It; he']);
  assert.equal(two.gaps, 2);
  assert.deepEqual(story.gapWords('He; it', 2), ['He', 'it']);
  assert.equal(story.storyLine('Mia ___ a kite, and her friends ___ one too. Which word fills the first blank?', ['has', 'have']).gaps, 0);
});

test('a word at the start of a sentence gets a capital letter', () => {
  assert.equal(story.fitWord('he', ''), 'He');
  assert.equal(story.fitWord('she', 'Aisha is my friend. '), 'She');
  assert.equal(story.fitWord('an', 'Mia wants '), 'an');
  assert.equal(story.fitWord('in front of', 'The bus is waiting '), 'in front of');
  assert.equal(story.fitWord('I', ''), 'I');
});

test('long answers switch to one-per-row cards', () => {
  assert.equal(story.hasLongChoices(['a', 'an']), false);
  assert.equal(story.hasLongChoices(['Sam has a idea.', 'Sam has an idea.']), false);
  assert.equal(story.hasLongChoices(['A bird can build a nest.', "A bird can't fly."]), true);
});

test('every English game has a set colour, and no two books on a shelf share one', () => {
  for (const shelf of story.englishShelves) {
    const colours = shelf.slugs.map((slug) => story.stickerColour(slug));
    assert.equal(new Set(colours).size, colours.length, shelf.id + ' ' + colours.join(' '));
  }
});

test('the twenty former Academy games are open: free questions, registered, with nothing locked', () => {
  assert.equal(moreGames.length, 20);
  for (const game of moreGames) {
    for (const level of ['easy', 'normal', 'challenge']) assert.ok(game.questions.filter((q) => q.difficulty === level).length >= 10, `${game.slug} ${level}`);
    assert.ok(gameRegistry.some((entry) => entry.gameId === game.slug && entry.route === '/games/english/' + game.slug && entry.status === 'available'), game.slug);
  }
  const page = readFileSync('app/games/english/[slug]/page.tsx', 'utf8');
  assert.doesNotMatch(page, /force-dynamic|noindex|index: false|academy|licen[cs]e/i);
  assert.match(readFileSync('next.config.js', 'utf8'), /source: '\/games\/english\/academy', destination: '\/games\/english', permanent: true/);
});

test('stars and the sticker book', () => {
  assert.deepEqual([10, 9, 8, 6, 5, 0].map((s) => stickers.starsForScore(s)), [3, 3, 2, 2, 1, 1]);
  const store = memory();
  assert.deepEqual(stickers.readStickerBook(store), {});
  assert.equal(stickers.recordSticker('english', 'a-or-an', 2, store).isNew, true);
  const again = stickers.recordSticker('english', 'a-or-an', 1, store);
  assert.equal(again.isNew, false);
  assert.deepEqual(again.book.english['a-or-an'], { stars: 2, plays: 2 });
  stickers.recordSticker('logic', 'memory-match', 3, store);
  assert.deepEqual(Object.keys(stickers.readStickerBook(store)).sort(), ['english', 'logic']);
  assert.deepEqual(stickers.parseStickerBook('{"english":{"x":{"stars":9,"plays":1},"y":"bad"},"other":{}}'), { english: { x: { stars: 3, plays: 1 } } });
  assert.deepEqual(stickers.parseStickerBook('not json'), {});
});

test('the storybook engine still records scores, sessions and stickers, and the hub is a library', () => {
  const engine = readFileSync('components/games/game-engine.tsx', 'utf8');
  for (const call of ['recordGameResult(game.slug, difficulty, score)', 'completeLearningSession(score, questions.length)', "recordSticker('english', game.slug", 'startLearningSession()', 'data-game-phase']) {
    assert.ok(engine.includes(call) || readFileSync('components/games/kit/kit.tsx', 'utf8').includes(call), call);
  }
  assert.match(engine, /useDragDrop/);
  const hub = readFileSync('app/games/english/page.tsx', 'utf8');
  assert.match(hub, /const stories = englishShelfOrder[\s\S]*<StoryLibrary games=\{stories\} \/>/);
  assert.doesNotMatch(hub, /adsbygoogle|AdSlot/);
});

test('every free English game sits on exactly one library shelf', () => {
  const shelved = story.englishShelves.flatMap((shelf) => shelf.slugs);
  assert.equal(new Set(shelved).size, shelved.length);
  assert.deepEqual([...shelved].sort(), gameRegistry.filter((game) => game.subjectId === 'english' && game.status === 'available').map((game) => game.gameId).sort());
});
