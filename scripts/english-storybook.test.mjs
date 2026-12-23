import test from 'node:test';
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
import { mkdtempSync, readFileSync, rmSync } from 'node:fs';
import { join } from 'node:path';
import { tmpdir } from 'node:os';
import { spawnSync } from 'node:child_process';

const out = mkdtempSync(join(tmpdir(), 'zalea-storybook-'));
const compiled = spawnSync(process.execPath, ['node_modules/typescript/bin/tsc', 'lib/games/storybook.ts', 'lib/games/stickers.ts', 'lib/games/english-games.ts', '--module', 'commonjs', '--moduleResolution', 'node', '--target', 'es2022', '--skipLibCheck', '--outDir', out], { encoding: 'utf8' });
if (compiled.status) throw Error(compiled.stdout + compiled.stderr);
const require = createRequire(import.meta.url);
const story = require(join(out, 'storybook.js'));
const stickers = require(join(out, 'stickers.js'));
const { englishGames } = require(join(out, 'english-games.js'));
test.after(() => rmSync(out, { recursive: true, force: true }));
const memory = () => { const data = new Map(); return { getItem: (k) => data.get(k) ?? null, setItem: (k, v) => data.set(k, v), data }; };

test('every free English question fits the storybook page', () => {
  for (const game of englishGames) {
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

test('each free English game has its own sticker colour', () => {
  const colours = englishGames.map((g) => story.stickerColour(g.slug));
  assert.equal(new Set(colours).size, englishGames.length, colours.join(' '));
  assert.equal(story.stickerColour('a-or-an'), story.stickerColour('a-or-an'));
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

test('the storybook engine still records scores, sessions and stickers, and the hub is a bookshelf', () => {
  const engine = readFileSync('components/games/game-engine.tsx', 'utf8');
  for (const call of ['recordGameResult(game.slug, difficulty, score)', 'completeLearningSession(score, questions.length)', "recordSticker('english', game.slug", 'startLearningSession()', 'data-game-phase', 'AcademyResultsCta']) {
    assert.ok(engine.includes(call) || readFileSync('components/games/kit/kit.tsx', 'utf8').includes(call), call);
  }
  assert.match(engine, /useDragDrop/);
  const hub = readFileSync('app/games/english/page.tsx', 'utf8');
  assert.match(hub, /const stories = \[\{ slug: 'word-bakery'.*\.\.\.englishGames\];[\s\S]*<StoryBookshelf games=\{stories\} \/>/);
  assert.doesNotMatch(hub, /adsbygoogle|AdSlot/);
});
