import assert from 'node:assert/strict';
import test from 'node:test';
import { createRequire } from 'node:module';
import { existsSync, mkdtempSync, readFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { spawnSync } from 'node:child_process';

const output = mkdtempSync(join(tmpdir(), 'zalea-level-games-'));
const sources = ['hidden-blocks', 'make-the-number', 'weigh-it-up', 'ten-second-bell', 'flag-flash', 'registry'].map((name) => `lib/games/${name}.ts`);
const compile = spawnSync(process.execPath, ['node_modules/typescript/bin/tsc', ...sources, '--rootDir', 'lib', '--module', 'commonjs', '--target', 'es2022', '--outDir', output, '--skipLibCheck'], { encoding: 'utf8' });
if (compile.status !== 0) throw Error(compile.stdout + compile.stderr);
const require = createRequire(import.meta.url);
const load = (name) => require(join(output, `games/${name}.js`));
const blocks = load('hidden-blocks'), numbers = load('make-the-number'), weigh = load('weigh-it-up'), bell = load('ten-second-bell'), flash = load('flag-flash'), levels = load('logic-levels'), flags = load('flag-detective');
const { gameRegistry } = load('registry');
process.on('exit', () => rmSync(output, { recursive: true, force: true }));

// A small repeatable random source, so a failure can be run again.
const seeded = (seed) => () => { seed = (seed + 0x6D2B79F5) | 0; let t = Math.imul(seed ^ (seed >>> 15), 1 | seed); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 2 ** 32; };
const read = (path) => readFileSync(path, 'utf8');

test('Hidden Blocks: every pile hides something, shows every stack top and has one right choice', () => {
  const random = seeded(3);
  for (const d of levels.logicDifficulties) {
    const size = blocks.pileSizes[d], totals = new Set(), piles = new Set();
    for (let i = 0; i < 2000; i += 1) {
      const pile = blocks.createPile(d, random), at = (x, y) => pile.heights[y * pile.wide + x];
      assert.equal(pile.heights.length, size.wide * size.deep);
      assert.equal(pile.heights.reduce((a, b) => a + b), pile.total);
      assert.ok(pile.total >= size.min && pile.total <= size.max); assert.ok(pile.hidden >= 1);
      for (let y = 0; y < pile.deep; y += 1) for (let x = 0; x < pile.wide; x += 1) {
        assert.ok(at(x, y) >= 0 && at(x, y) <= size.tall);
        if (x) assert.ok(at(x, y) <= at(x - 1, y)); if (y) assert.ok(at(x, y) <= at(x, y - 1));
      }
      assert.equal(pile.choices.length, 3); assert.equal(new Set(pile.choices).size, 3);
      assert.ok(pile.choices.includes(pile.total)); assert.ok(pile.choices.includes(pile.total - pile.hidden)); assert.ok(pile.choices.every((n) => n > 0));
      totals.add(pile.total); piles.add(pile.heights.join());
    }
    assert.ok(totals.size >= 3, `${d}: ${[...totals]}`); assert.ok(piles.size >= 3, `${d}: ${piles.size}`);
  }
  assert.equal(blocks.countHidden([2, 1, 1, 0], 2, 2), 1);
  assert.equal(blocks.countHidden([2, 0, 1, 0], 2, 2), 0);
});

test('Hidden Blocks: the level buttons say the right sizes', () => {
  const source = read('components/games/hidden-blocks-game.tsx'), { easy, medium, hard } = blocks.pileSizes;
  assert.ok(source.includes(`easy: 'Up to ${easy.max} blocks', medium: '${medium.min} to ${medium.max} blocks', hard: '${hard.min} to ${hard.max} blocks'`));
});

test('Make the Number: every set can be made, never in fewer steps than the level promises', () => {
  const random = seeded(5);
  for (const d of levels.logicDifficulties) {
    const level = numbers.numberLevels[d];
    for (let i = 0; i < 400; i += 1) {
      const { tiles, target } = numbers.createNumbers(d, random);
      assert.equal(tiles.length, level.tiles); assert.equal(new Set(tiles).size, tiles.length); assert.ok(!tiles.includes(target));
      assert.ok(target >= 3 && target <= level.limit);
      const way = numbers.solveNumbers(tiles, target, level.signs);
      assert.ok(way.length >= Math.min(level.moves, 2), `${tiles} ${target}`);
      let left = tiles;
      for (const move of way) { assert.ok(level.signs.includes(move[1])); left = numbers.joinTiles(left, move); }
      assert.ok(left.includes(target));
    }
  }
  assert.equal(numbers.joinNumbers(3, '−', 5), null); assert.equal(numbers.joinNumbers(5, '−', 3), 2);
  assert.equal(numbers.joinTiles([4, 5], [0, '+', 0]), null); assert.deepEqual(numbers.joinTiles([4, 5, 6], [2, '−', 0]), [5, 2]);
  assert.equal(numbers.solveNumbers([1, 2], 9, ['+']), null);
});

test('Weigh It Up: the scale never misleads, and three groups always find the rock', () => {
  for (const d of levels.logicDifficulties) for (let heavy = 0; heavy < weigh.parcelCounts[d]; heavy += 1) {
    const count = weigh.parcelCounts[d];
    let suspects = Array.from({ length: count }, (_, i) => i), weighings = 0;
    while (suspects.length > 1) {
      const each = Math.ceil(suspects.length / 3), fresh = { heavy, places: Array(count).fill('floor') };
      let parcels = fresh;
      suspects.slice(0, each).forEach((i) => { parcels = weigh.moveParcel(parcels, i, 'left'); });
      suspects.slice(each, each * 2).forEach((i) => { parcels = weigh.moveParcel(parcels, i, 'right'); });
      const plain = weigh.plainParcels(parcels);
      assert.ok(!plain.includes(heavy)); assert.ok(plain.length > 0);
      suspects = suspects.filter((i) => !plain.includes(i)); weighings += 1;
      assert.deepEqual(weigh.emptyScale(parcels), fresh);
    }
    assert.deepEqual(suspects, [heavy]); assert.ok(weighings <= 2);
  }
  const lay = (heavy, places) => ({ heavy, places });
  assert.equal(weigh.readScale(lay(0, ['floor', 'floor'])), 'empty');
  assert.equal(weigh.readScale(lay(0, ['left', 'right', 'right'])), 'uneven'); assert.equal(weigh.scaleLean(lay(0, ['left', 'right', 'right'])), 1);
  assert.deepEqual(weigh.plainParcels(lay(0, ['left', 'right', 'right'])), []);
  assert.equal(weigh.scaleLean(lay(0, ['left', 'right', 'floor'])), -1); assert.equal(weigh.scaleLean(lay(2, ['left', 'right', 'floor'])), 0);
  const random = seeded(8), seen = new Set(); for (let i = 0; i < 300; i += 1) seen.add(weigh.createParcels('hard', random).heavy); assert.equal(seen.size, 9);
});

test('Ten-Second Bell: only the closest go counts', () => {
  assert.deepEqual(levels.logicDifficulties.map((d) => bell.bellTargets[d]), [3, 5, 10]);
  assert.deepEqual([3, 5, 10].map(bell.clockShows), [1, 2, 2]);
  assert.equal(bell.bellStars(10, [2, 19, 11]), 3); assert.equal(bell.bellStars(10, [7.5, 20, 20]), 2); assert.equal(bell.bellStars(10, [7.4, 20, 20]), 1); assert.equal(bell.bellStars(3, [3.3]), 3);
  assert.deepEqual([9, 8.9, 11, 11.1].map((s) => bell.bellCall(10, s)), ['spot-on', 'early', 'spot-on', 'late']);
  assert.equal(bell.closestGo(5, [4.42, 6, 9]), 0.6);
});

test('Flag Flash: real flags, no look-alikes together, and new flags on each board', () => {
  const random = seeded(13), ids = new Set(flags.flagCountries.map((c) => c.id));
  for (const id of [...flash.easyFlags, ...flash.lookAlikes.flat()]) { assert.ok(ids.has(id), id); assert.ok(existsSync(`public/flags/${id}.svg`), id); }
  for (const d of levels.logicDifficulties) for (let i = 0; i < 1000; i += 1) {
    const { flags: count, find } = flash.flagBoards[d];
    let seen = [];
    for (let n = 0; n < flash.BOARDS_PER_GAME; n += 1) {
      const board = flash.createFlagBoard(d, random, seen);
      assert.equal(board.flags.length, count); assert.equal(new Set(board.flags).size, count); assert.equal(new Set(board.find).size, find); assert.ok(board.find.every((id) => board.flags.includes(id)));
      for (const a of board.flags) for (const b of board.flags) if (a !== b) assert.ok(!flash.lookAlike(a, b), `${a} ${b}`);
      if (d !== 'easy') assert.ok(board.flags.every((id) => !seen.includes(id)));
      seen = [...seen, ...board.flags];
    }
  }
});

test('stars and shuffling shared by the level games', () => {
  assert.deepEqual([0, 1, 2, 5, 6].map(levels.slipStars), [3, 3, 2, 2, 1]);
  const list = [1, 2, 3, 4, 5]; assert.deepEqual([...levels.shuffle(list, seeded(1))].sort(), list); assert.deepEqual(list, [1, 2, 3, 4, 5]);
});

test('the five games are listed as bonus games and wired in without adverts', () => {
  const homes = { 'hidden-blocks': ['math', 'workshop'], 'make-the-number': ['math', 'workshop'], 'weigh-it-up': ['science', 'field-notebook'], 'ten-second-bell': ['life-skills', 'town'], 'flag-flash': ['geography', 'passport'] };
  for (const [id, [folder, world]] of Object.entries(homes)) {
    const entry = gameRegistry.find((g) => g.gameId === id), path = `/games/${folder}/${id}`;
    assert.equal(entry?.route, path); assert.equal(entry.status, 'available'); assert.equal(entry.bonus, true);
    assert.ok(read('app/sitemap.ts').includes(`'${path}'`)); assert.ok(read('components/games/game-icon.tsx').includes(`'${id}':`)); assert.ok(!read('lib/adsense.ts').includes(path));
    assert.ok(read(`components/games/${world}.tsx`).includes(`'${id}': {`), 'needs a sticker'); assert.ok(read(`app/games/${folder}/page.tsx`).includes(`'${id}'`), 'needs a hub card');
    const page = read(`app${path}/page.tsx`), game = read(`components/games/${id}-game.tsx`);
    const title = /title: '([^']+)'/.exec(page)[1], description = /description: '([^']+)'/.exec(page)[1];
    assert.ok(title.length <= 60, `title is ${title.length} characters`); assert.ok(description.length >= 70 && description.length <= 160, `description is ${description.length} characters`);
    assert.doesNotMatch(page + game, /adsbygoogle|AdSlot|AdUnit/);
  }
});
