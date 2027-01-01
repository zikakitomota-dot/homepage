import assert from 'node:assert/strict';
import test from 'node:test';
import { createRequire } from 'node:module';
import { existsSync, mkdtempSync, readFileSync, readdirSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { spawnSync } from 'node:child_process';

const output = mkdtempSync(join(tmpdir(), 'zalea-level-games-'));
const sources = ['hidden-blocks', 'make-the-number', 'weigh-it-up', 'ten-second-bell', 'flag-flash', 'letter-ladder', 'pizza-party', 'mirror-maze', 'treasure-steps', 'secret-rule', 'tens-and-ones', 'money-match', 'money-level-two', 'pattern-level-two', 'pack-the-school-bag', 'cross-the-road', 'float-or-sink', 'food-chains', 'share-it-out', 'times-table-parade', 'paint-pot', 'mirror-picture', 'copy-the-beat', 'bell-ladder', 'storybook', 'registry'].map((name) => `lib/games/${name}.ts`);
const compile = spawnSync(process.execPath, ['node_modules/typescript/bin/tsc', ...sources, '--rootDir', 'lib', '--module', 'commonjs', '--target', 'es2022', '--outDir', output, '--skipLibCheck'], { encoding: 'utf8' });
if (compile.status !== 0) throw Error(compile.stdout + compile.stderr);
const require = createRequire(import.meta.url);
const load = (name) => require(join(output, `games/${name}.js`));
const blocks = load('hidden-blocks'), numbers = load('make-the-number'), weigh = load('weigh-it-up'), bell = load('ten-second-bell'), flash = load('flag-flash'), levels = load('logic-levels'), flags = load('flag-detective');
const ladder = load('letter-ladder'), pizza = load('pizza-party'), maze = load('mirror-maze'), steps = load('treasure-steps'), rules = load('secret-rule');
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

test('Letter Ladder: every ladder can be climbed with the letters shown, in the promised changes', () => {
  const random = seeded(21);
  for (const size of [3, 4]) {
    for (const word of ladder.wordBook[size]) assert.match(word, size === 3 ? /^[a-z]{3}$/ : /^[a-z]{4}$/);
    for (const word of ladder.ladderEnds[size]) assert.ok(ladder.isInBook(word), word);
  }
  for (const d of levels.logicDifficulties) {
    const level = ladder.ladderLevels[d], seen = new Set();
    for (let i = 0; i < 200; i += 1) {
      const { start, goal, letters } = ladder.createLadder(d, random);
      assert.equal(start.length, level.size); assert.equal(letters.length, level.letters); assert.equal(new Set(letters).size, letters.length);
      const way = ladder.climb(start, goal, letters);
      assert.equal(way.length, level.changes, `${start} ${goal}`); assert.equal(way.at(-1), goal);
      way.forEach((word, n) => { const from = n ? way[n - 1] : start, change = ladder.changedLetter(from, word); assert.ok(ladder.isInBook(word)); assert.ok(letters.includes(change.letter)); assert.equal(ladder.wordAfter(from, change.place, change.letter), word); });
      seen.add(`${start} ${goal}`);
    }
    assert.ok(seen.size > 60, `${d}: ${seen.size}`);
  }
  const first = ladder.createLadder('easy', random), second = ladder.createLadder('easy', random, [first.start, first.goal]);
  assert.ok(![first.start, first.goal].includes(second.start) && ![first.start, first.goal].includes(second.goal));
  assert.deepEqual(ladder.climb('cat', 'dog', ['d', 'g', 'o']), ['cot', 'dot', 'dog']); assert.equal(ladder.climb('cat', 'dog', ['z']), null);
});

test('Pizza Party: every pizza can be shared or ordered in whole slices', () => {
  const random = seeded(22);
  for (const d of levels.logicDifficulties) for (let i = 0; i < 400; i += 1) {
    const rounds = pizza.createPizzas(d, random);
    assert.equal(rounds.length, 3); assert.equal(new Set(rounds.map((r) => JSON.stringify(r.friends ?? r.orders))).size, 3);
    for (const round of rounds) {
      if (d === 'easy') { assert.ok(pizza.pizzaCuts.some((n) => { const { each, left } = pizza.shareOut(n, round.friends); return each >= 1 && left === 0; })); continue; }
      assert.equal(round.orders.length, d === 'medium' ? 1 : 2); assert.ok(pizza.pizzaCuts.includes(round.slices));
      const wanted = round.orders.map((order) => pizza.slicesFor(order, round.slices));
      assert.ok(wanted.every((n) => Number.isInteger(n) && n >= 1)); assert.ok(wanted.reduce((a, b) => a + b) <= round.slices);
    }
  }
  assert.deepEqual(pizza.shareOut(8, 3), { each: 2, left: 2 }); assert.deepEqual(pizza.simplest([2, 8]), [1, 4]); assert.deepEqual(pizza.simplest([1, 3]), [1, 3]);
  assert.equal(pizza.fractionWords([1, 2]), 'one half'); assert.equal(pizza.fractionWords([3, 4]), 'three quarters');
});

test('Mirror Maze: the light bounces the right way, and every maze can be solved but is not solved yet', () => {
  const at = (mirrors, extra = {}) => maze.shine({ size: 3, torch: 1, flower: 1, rocks: [], ...extra }, mirrors);
  assert.deepEqual(at({ 4: '/' }).cells, [3, 4, 1]); assert.equal(at({ 4: '/' }).end, 'flower');
  assert.deepEqual(at({ 4: '\\' }).cells, [3, 4, 7]); assert.deepEqual(at({ 4: '\\' }).out, [0, 1]); assert.equal(at({}).end, 'edge'); assert.equal(at({}, { rocks: [4] }).end, 'rock');
  const random = seeded(23);
  for (const d of levels.logicDifficulties) {
    const level = maze.mazeLevels[d], seen = new Set();
    for (let i = 0; i < 300; i += 1) {
      const made = maze.createMaze(d, random), way = maze.solveMaze(made, made.mirrors);
      assert.equal(Object.keys(made.mirrors).length, level.turns + level.spare); assert.equal(new Set(made.rocks).size, level.rocks);
      assert.ok(![...made.rocks, ...Object.keys(made.mirrors).map(Number)].includes(made.flower)); assert.ok(made.rocks.every((cell) => !made.mirrors[cell]));
      assert.notEqual(maze.shine(made, made.mirrors).end, 'flower'); assert.ok(way.length >= level.flips);
      const turned = { ...made.mirrors }; for (const cell of way) turned[cell] = maze.flip(turned[cell]);
      assert.equal(maze.shine(made, turned).end, 'flower'); seen.add(JSON.stringify(made));
    }
    assert.ok(seen.size > 100, `${d}: ${seen.size}`);
  }
  const counts = levels.logicDifficulties.map((d) => maze.mazeLevels[d].turns + maze.mazeLevels[d].spare);
  assert.ok(read('components/games/mirror-maze-game.tsx').includes(`easy: '${counts[0]} mirrors', medium: '${counts[1]} mirrors', hard: '${counts[2]} mirrors'`));
});

test('Treasure Steps: every clue stays on the map and ends at the treasure, never on a landmark', () => {
  const random = seeded(24);
  for (const d of levels.logicDifficulties) {
    const level = steps.treasureLevels[d], ways = new Set();
    for (let i = 0; i < 1000; i += 1) {
      const map = steps.createTreasureMap(d, random), spots = Object.values(map.places);
      assert.equal(map.legs.length, level.legs); assert.equal(new Set(spots).size, level.places.length); assert.ok(!spots.includes(map.treasure));
      assert.equal(steps.walk(map.size, map.places[map.start], map.legs).at(-1), map.treasure);
      map.legs.forEach((leg, n) => { ways.add(leg.way); if (n) assert.notEqual(steps.wayMoves[leg.way][0] === 0, steps.wayMoves[map.legs[n - 1].way][0] === 0); });
    }
    assert.deepEqual([...ways].sort(), [...level.ways].sort());
  }
  assert.equal(steps.whereIs(5, 20, 11), '1 square east, 2 squares north'); assert.equal(steps.whereIs(5, 11, 20), '1 square west, 2 squares south');
  assert.equal(steps.walk(5, 20, [{ way: 'south', squares: 1 }]), null);
});

test('Secret Rule: the things on the tray can always tell every rule apart', () => {
  const random = seeded(25), hard = new Set();
  for (const d of levels.logicDifficulties) for (let i = 0; i < 600; i += 1) {
    const { foods, rule, choices } = rules.createMonster(d, random), level = rules.ruleLevels[d];
    assert.equal(foods.length, level.foods); assert.equal(new Set(foods.map(rules.foodKey)).size, foods.length);
    assert.equal(choices.length, level.choices); assert.equal(new Set(choices.map(rules.ruleWords)).size, choices.length); assert.ok(choices.includes(rule));
    const same = choices.filter((choice) => foods.every((food) => rules.eats(choice, food) === rules.eats(rule, food))); assert.deepEqual(same, [rule]);
    const eaten = foods.filter((food) => rules.eats(rule, food)).length; assert.ok(eaten >= 2 && foods.length - eaten >= 2);
    if (d === 'easy') assert.ok(foods.every((food) => food.size === 'big')); if (d === 'hard') hard.add(rule.not ? 'not' : 'two');
  }
  assert.equal(hard.size, 2);
  assert.equal(rules.ruleWords({ colour: 'red' }), 'Only red things'); assert.equal(rules.ruleWords({ size: 'big', shape: 'star' }), 'Only big stars'); assert.equal(rules.ruleWords({ shape: 'circle', not: true }), 'Anything but circles');
});

test('Addition and Subtraction Level 2: every sum can be done with the blocks, swapping only when it is needed', () => {
  const blocks = load('tens-and-ones'), random = seeded(26);
  for (const kind of ['add', 'take']) for (const d of levels.logicDifficulties) for (let i = 0; i < 400; i += 1) {
    const sums = blocks.createBlockSums(kind, d, random);
    assert.equal(sums.length, blocks.SUMS_PER_GAME); assert.equal(new Set(sums.map((s) => s.a)).size, 3);
    sums.forEach((sum, n) => {
      const { a, b, answer, choices } = sum;
      assert.equal(answer, kind === 'add' ? a + b : a - b); assert.ok(answer > 0 && b % 10 !== 0);
      assert.equal(choices.length, 4); assert.equal(new Set(choices).size, 4); assert.ok(choices.includes(answer) && choices.every((c) => c > 0));
      assert.equal(blocks.crossesTen(sum), !(d === 'medium' && n === 0));
      if (d === 'easy') assert.ok(b < 10); else assert.ok(b > 10);
      if (d === 'hard') assert.ok((kind === 'add' ? answer : a) > 100); else assert.ok(Math.max(a, answer) < 100);
      let board = blocks.startBoard(sum), swaps = 0;
      const go = (move) => { if (!move.board) return false; board = move.board; return true; };
      for (let step = 0; step < 80 && !(kind === 'add' ? blocks.allAdded(board) : blocks.allTaken(sum, board)); step += 1) {
        if (kind === 'add') { if (go(blocks.swapTen(board, 'tens')) || go(blocks.swapTen(board, 'ones'))) swaps += 1; else assert.ok(go(blocks.addBlock(board, 'ones')) || go(blocks.addBlock(board, 'tens'))); }
        else if (go(blocks.openBlock(sum, board, 'tens')) || go(blocks.openBlock(sum, board, 'hundreds'))) swaps += 1;
        else assert.ok(go(blocks.takeBlock(sum, board, 'ones')) || go(blocks.takeBlock(sum, board, 'tens')));
        // Nothing is ever lost or made by moving, swapping or opening.
        assert.equal(blocks.blocksValue(board.mat) + blocks.blocksValue(board.away), kind === 'add' ? answer : a);
      }
      assert.equal(blocks.blocksValue(board.mat), answer, `${a} ${kind} ${b}`); assert.equal(swaps > 0, blocks.crossesTen(sum) || d === 'hard');
    });
  }
  const sum = { kind: 'take', a: 52, b: 7, answer: 45, choices: [] };
  assert.equal(blocks.takeBlock(sum, { mat: blocks.blocksFor(50), away: blocks.blocksFor(2) }, 'ones').why, 'open-first');
  assert.equal(blocks.openBlock({ ...sum, b: 1 }, blocks.startBoard(sum), 'tens').why, 'enough');
  assert.equal(blocks.addBlock({ mat: { hundreds: 0, tens: 1, ones: 10 }, away: blocks.blocksFor(3) }, 'ones').why, 'swap-first');
});

test('Money Match Level 2: every customer can be served from the till in both currencies', () => {
  const shop = load('money-level-two'), money = load('money-match'), random = seeded(27);
  for (const d of levels.logicDifficulties) for (let i = 0; i < 300; i += 1) {
    const customers = shop.createCustomers(d, random);
    assert.equal(customers.length, shop.CUSTOMERS_PER_GAME); assert.equal(new Set(customers.map((c) => c.target)).size, 3);
    assert.equal(new Set(customers.flatMap((c) => c.things.map((t) => t.name))).size, customers.length * (d === 'medium' ? 1 : 2));
    for (const { things, total, paid, target } of customers) {
      assert.equal(total, things.reduce((sum, t) => sum + t.price, 0)); assert.equal(target, paid === null ? total : paid - total); assert.equal(paid === null, d === 'easy');
      assert.ok(target > 0); if (paid) { assert.ok(paid > total); const stops = shop.countUp(total, paid); assert.equal(stops[0], total); assert.equal(stops.at(-1), paid); }
      for (const code of money.moneyCurrencyCodes) { const way = shop.fewestPieces(target, code); assert.equal(money.sumMoney(way, code), target); assert.ok(way.length <= 9, `${target} ${way.length}`); assert.ok(way.every((id) => money.getMoneyDenomination(code, id).value <= 500), 'only what is in the till'); }
    }
  }
  assert.deepEqual(shop.countUp(370, 500), [370, 400, 500]); assert.deepEqual(shop.countUp(450, 500), [450, 500]);
});

test('Pattern Detective Level 2: the gaps have one right answer that the pieces left behind can show', () => {
  const pattern = load('pattern-level-two'), random = seeded(28);
  for (const d of levels.logicDifficulties) for (let i = 0; i < 400; i += 1) {
    const rounds = pattern.createPatterns(d, random); assert.equal(rounds.length, 3);
    for (const { cells, gaps, tray, kind } of rounds) {
      assert.equal(cells.length, 9); assert.equal(gaps.length, d === 'hard' ? 3 : 2); assert.equal(new Set(gaps).size, gaps.length); assert.equal(tray.length, gaps.length + 2);
      const left = [...tray]; for (const gap of gaps) { const at = left.findIndex((piece) => pattern.samePiece(piece, cells[gap])); assert.ok(at >= 0); left.splice(at, 1); }
      assert.equal(left.length, 2); assert.ok(left.every((piece) => !gaps.some((gap) => pattern.samePiece(piece, cells[gap]))), 'the extra pieces never fit');
      const shown = (n) => !gaps.includes(n);
      if (kind === 'grid') for (const gap of gaps) {
        const row = Math.floor(gap / 3) * 3, column = gap % 3;
        assert.ok([0, 1, 2].filter((c) => shown(row + c)).every((c) => cells[row + c].shape === cells[gap].shape)); assert.equal([0, 1, 2].filter((c) => shown(row + c)).length, 2);
        assert.ok([0, 3, 6].filter((r) => shown(r + column)).every((r) => cells[r + column].colour === cells[gap].colour)); assert.equal([0, 3, 6].filter((r) => shown(r + column)).length, 2);
      } else {
        assert.ok([0, 1, 2, 3].every(shown), 'the start always shows the pattern');
        cells.forEach((cell, n) => { if (kind === 'group') assert.ok(pattern.samePiece(cell, cells[n % 3])); else { assert.equal(cell.colour, cells[n % 3].colour); assert.equal(cell.shape, cells[n % 2].shape); } });
      }
      assert.ok(pattern.patternClue(rounds.find((r) => r.cells === cells), gaps[0]).length > 20);
    }
  }
});

test('Pack the School Bag: each morning can be packed, and what stays home belongs to another day', () => {
  const bag = load('pack-the-school-bag'), random = seeded(31);
  for (const d of levels.logicDifficulties) for (let i = 0; i < 400; i += 1) {
    const mornings = bag.createMornings(d, random); assert.equal(mornings.length, 3);
    for (const m of mornings) {
      assert.equal(m.things.length, d === 'hard' ? 10 : 8); assert.equal(new Set(m.things).size, m.things.length); assert.equal(new Set(m.needs).size, m.needs.length);
      assert.ok(m.needs.every((id) => m.things.includes(id)) && m.things.every((id) => bag.thingNames[id])); assert.deepEqual(bag.checkBag(m, m.needs), { ok: true });
      assert.equal(m.plans.length, { easy: 0, medium: 3, hard: 4 }[d]); assert.equal(m.bag.length, d === 'hard' ? 3 : 0);
      if (d === 'hard') assert.equal(m.bag.filter((id) => m.needs.includes(id)).length, 1);
      const extra = m.things.filter((id) => !m.needs.includes(id)); assert.ok(extra.length >= 3);
      if (d !== 'easy') { assert.deepEqual([...m.needs].sort(), m.plans.flatMap((p) => p.needs).sort()); assert.equal(m.plans.filter((p) => ['rain', 'sun'].includes(p.id)).length, 1); }
      // Nobody is told off for packing something that is always sensible.
      for (const id of ['lunch', 'water', 'pencil', 'notebook', 'umbrella', 'hat', 'towel', 'book']) assert.ok(!extra.includes(id), id);
      assert.equal(bag.checkBag(m, [...m.needs, extra[0]]).extra, extra[0]);
      const short = bag.checkBag(m, m.needs.slice(1)); assert.equal(short.missing, m.needs[0]); if (d !== 'easy') assert.ok(short.plan.needs.includes(m.needs[0]));
    }
  }
});

test('Cross the Road: nobody can cross before looking both ways, and every road can be crossed', () => {
  const r = load('cross-the-road'), random = seeded(32); let rolling = 0;
  for (const d of levels.logicDifficulties) for (let i = 0; i < 400; i += 1) {
    const roads = r.createRoads(d, random); assert.equal(roads.length, 3);
    for (const road of roads) {
      assert.ok(road.cars.left + road.cars.right >= 1, 'there is always a car to wait for');
      if (d === 'hard') { assert.equal(new Set(road.places).size, 3); assert.deepEqual(road.places.filter((id) => r.crossingPlaces[id].safe), [road.kind]); } else assert.equal(road.places.length, 0);
      let state = r.startRoad(road), waits = 0; assert.notEqual(r.canCross(road, state), 'ok');
      if (road.kind === 'lights') { assert.equal(r.canCross(road, r.look(r.look(state, 'left'), 'right')), 'press'); assert.equal(r.wait(state).waits, 0, 'the light needs the button'); state = { ...state, pressed: true }; }
      for (; waits < 10; waits += 1) {
        assert.notEqual(r.canCross(road, state), 'ok', 'always look again'); assert.notEqual(r.canCross(road, r.look(state, 'left')), 'ok', 'one side is not enough');
        const both = r.look(r.look(state, 'left'), 'right'), answer = r.canCross(road, both);
        if (answer === 'ok') { assert.ok(r.sides.every((side) => r.viewOf(road, both, side) !== 'coming')); break; }
        if (r.isGreen(road, both) && answer === 'car') rolling += 1;
        state = r.wait(both);
      }
      assert.ok(waits >= 1 && waits <= 4, `${waits}`);
    }
  }
  assert.ok(rolling > 100, 'the green man alone is not enough');
});

test('Float or Sink: every tank mixes both, and every boat can be filled to its line', () => {
  const f = load('float-or-sink'), random = seeded(33);
  for (const d of ['easy', 'medium']) for (let i = 0; i < 400; i += 1) {
    const tanks = f.createTanks(d, random), all = tanks.flat(); assert.equal(tanks.length, 3); assert.equal(new Set(all).size, 12);
    for (const tank of tanks) { const up = tank.filter((id) => f.floatThings[id].floats).length; assert.equal(tank.length, 4); assert.ok(up >= 1 && up <= 3); }
  }
  for (let i = 0; i < 600; i += 1) for (const boat of f.createBoats(random)) {
    assert.equal(new Set(boat.crates).size, 5); assert.ok(f.loadOf(boat, [0, 1, 2, 3, 4]) > boat.holds, 'not everything fits');
    const way = f.finishLoad(boat, []); assert.equal(f.loadOf(boat, way), boat.holds); assert.ok(way.length >= 2);
    const rest = f.finishLoad(boat, [way[0]]); assert.equal(f.loadOf(boat, [way[0], ...rest]), boat.holds);
  }
});

test('Food Chains: every answer is a true chain that starts with a plant, and wrong orders are caught', () => {
  const c = load('food-chains'), random = seeded(34), ids = Object.keys(c.living);
  for (const id of ids) for (const food of c.living[id].eats ?? []) { assert.ok(ids.includes(food), food); assert.ok(!c.living[food].eats?.includes(id), `${id} and ${food} cannot eat each other`); }
  for (const d of levels.logicDifficulties) for (let i = 0; i < 400; i += 1) {
    const chains = c.createChains(d, random); assert.equal(chains.length, 3); assert.equal(new Set(chains.map((x) => x.land)).size, 3);
    for (const { land, answer, tray, gone } of chains) {
      assert.equal(answer.length, d === 'easy' ? 3 : 4); assert.equal(c.brokenAt(answer), -1); assert.ok(tray.every((id) => c.lands[land].home.includes(id)));
      assert.equal(new Set(tray).size, answer.length + (d === 'hard' ? 2 : 1)); assert.ok(answer.every((id) => tray.includes(id)));
      assert.ok(c.brokenAt([...answer].reverse()) >= 0); assert.equal(c.brokenAt(answer.slice(1)), 0);
      if (d === 'hard') assert.ok(gone >= 0 && gone <= 2); else assert.equal(gone, null);
    }
    if (d === 'hard') assert.equal(new Set(chains.map((x) => x.gone)).size, 3);
  }
});

test('Share It Out: every share is fair, and what is left over can never go round again', () => {
  const s = load('share-it-out'), random = seeded(41);
  for (const d of levels.logicDifficulties) for (let i = 0; i < 400; i += 1) {
    const shares = s.createShares(d, random); assert.equal(shares.length, 3); assert.equal(new Set(shares.map((x) => x.treat)).size, 3);
    for (const share of shares) {
      const { friends, each, left, total, choices } = share;
      assert.equal(total, friends * each + left); assert.ok(left < friends); assert.equal(left > 0, d === 'hard'); assert.ok(total <= (d === 'easy' ? 12 : 20));
      assert.equal(choices.length, 4); assert.equal(new Set(choices).size, 4); assert.ok(choices.includes(each) && choices.every((n) => n > 0));
      let plates = Array(friends).fill(0); assert.equal(s.checkShares(share, plates), 'more');
      for (let n = 0; n < friends * each; n += 1) { const to = s.nextPlate(plates); plates = plates.map((x, k) => x + (k === to ? 1 : 0)); if (n < friends * each - 1) assert.notEqual(s.checkShares(share, plates), 'fair'); }
      assert.ok(plates.every((n) => n === each)); assert.equal(s.checkShares(share, plates), 'fair'); assert.equal(s.inPile(share, plates), left);
      assert.equal(s.checkShares(share, [each + 1, ...plates.slice(1)]), 'uneven');
    }
  }
});

test('Times Table Parade: every parade has equal rows, one right answer and an easier split on Hard', () => {
  const p = load('times-table-parade'), random = seeded(42), allowed = { easy: [2, 5, 10], medium: [3, 4, 6], hard: [6, 7, 8, 9] };
  for (const d of levels.logicDifficulties) for (let i = 0; i < 400; i += 1) {
    const parades = p.createParades(d, random); assert.equal(parades.length, 4); assert.equal(new Set(parades.map((x) => x.total)).size, 4);
    for (const { rows, of, total, rowSizes, choices } of parades) {
      assert.ok(allowed[d].includes(of)); assert.equal(total, rows * of); assert.equal(p.countByRows(of, rows).at(-1), total); assert.ok(of <= 10 && rows <= 9);
      assert.equal(choices.length, 4); assert.equal(new Set(choices).size, 4); assert.ok(choices.includes(total) && choices.every((n) => n > 0));
      assert.ok(rowSizes.includes(of)); assert.equal(new Set(rowSizes).size, d === 'medium' ? 2 : 1);
      if (d === 'hard') assert.ok(p.BEST_CUT < rows && p.easyPart(p.BEST_CUT));
    }
  }
});

test('Paint Pot: every colour can be made, looks different and explains a wrong mix', () => {
  const p = load('paint-pot'), all = Object.values(p.mixes).flat(), none = { red: 0, yellow: 0, blue: 0, white: 0 };
  const far = (a, b) => [1, 3, 5].reduce((sum, i) => sum + Math.abs(parseInt(a.slice(i, i + 2), 16) - parseInt(b.slice(i, i + 2), 16)), 0);
  for (const mix of all) {
    const drops = p.paints.flatMap((paint) => Array(mix.parts[paint]).fill(paint)); assert.ok(drops.length >= 2 && drops.length * 2 <= p.POT_HOLDS, mix.name);
    assert.match(p.stirred(mix.parts), /^#[0-9a-f]{6}$/); assert.deepEqual(p.checkMix(mix, p.countDrops(drops)), { result: 'right' }); assert.deepEqual(p.checkMix(mix, p.countDrops([...drops, ...drops])), { result: 'right' });
    for (const other of all) if (other !== mix) { assert.ok(far(p.stirred(mix.parts), p.stirred(other.parts)) > 40, `${mix.name} and ${other.name}`); assert.notEqual(p.checkMix(mix, other.parts).result, 'right'); }
  }
  const [orange] = p.mixes.easy; assert.deepEqual(p.checkMix(orange, { ...none, red: 1, blue: 1 }), { result: 'extra', paint: 'blue' }); assert.deepEqual(p.checkMix(orange, { ...none, red: 2 }), { result: 'missing', paint: 'yellow' }); assert.deepEqual(p.checkMix(orange, { ...none, red: 2, yellow: 1 }), { result: 'amounts' });
  for (const d of levels.logicDifficulties) { const made = p.createMixes(d, seeded(7)); assert.equal(made.length, 3); assert.equal(new Set(made.map((m) => m.name)).size, 3); }
  assert.ok(p.mixes.hard.every((m) => !m.parts.white)); assert.ok(p.mixes.medium.every((m) => m.parts.white === 1));
});

test('Mirror Picture: the fold sits between the halves and only a true mirror is accepted', () => {
  const m = load('mirror-picture');
  for (const [d, list] of Object.entries(m.pictures)) for (const picture of list) {
    const [wide, tall] = { easy: [3, 5], medium: [4, 5], hard: [4, 6] }[d]; assert.equal(picture.half.length, tall, picture.name);
    for (const row of picture.half) { assert.equal(row.length, wide, picture.name); assert.ok(row.every((c) => m.pictureColours[c])); }
    assert.ok(m.coloursIn(picture).length >= 1 && m.coloursIn(picture).length <= 4);
    const right = picture.half.map((row) => [...row].reverse()); assert.deepEqual(m.mismatches(picture, right), [], picture.name);
    assert.ok(m.mismatches(picture, picture.half).length > 0, `${picture.name}: copying without turning it round must not pass`); assert.ok(m.mismatches(picture, m.blankHalf(picture)).length >= 5);
  }
  for (const d of levels.logicDifficulties) { assert.equal(m.pictures[d].length, 5); assert.equal(new Set(m.createPictures(d, seeded(8)).map((p) => p.name)).size, 2); }
});

test('Copy the Beat: every beat starts with the drum, has a quiet beat and uses its sounds', () => {
  const c = load('copy-the-beat'), random = seeded(9);
  for (const d of levels.logicDifficulties) for (let i = 0; i < 300; i += 1) {
    const beats = c.createBeats(d, random), { steps, sounds } = c.beatLevels[d]; assert.equal(new Set(beats.map(String)).size, 3);
    for (const beat of beats) { assert.equal(beat.length, steps); assert.equal(beat[0], 1); assert.ok(beat.includes(0)); assert.equal(beat.includes(2), sounds === 2); assert.equal(c.firstDifference(beat, beat), -1); assert.equal(c.firstDifference(beat, beat.map(() => 0)), 0); }
  }
});

test('Bell Ladder: bells start mixed up, go up in even steps and have one right order', () => {
  const b = load('bell-ladder'), random = seeded(10);
  for (const d of levels.logicDifficulties) for (let i = 0; i < 400; i += 1) {
    const bells = b.createLadder(d, random), up = [...bells].sort((x, y) => x.place - y.place); assert.equal(bells.length, b.ladderLevels[d].bells);
    assert.ok(bells.every((bell) => b.notes.includes(bell.hz))); assert.equal(new Set(bells.map((x) => x.colour)).size, bells.length); assert.deepEqual(bells.map((x) => x.id), bells.map((_, k) => k));
    assert.equal(b.firstSlip(up), -1); assert.ok(b.firstSlip(bells) > 0, 'never already in order');
    for (let k = 1; k < up.length; k += 1) assert.ok(b.wavesFor(up[k].hz) > b.wavesFor(up[k - 1].hz), 'the wavy lines must look different');
  }
});

test('every game with something to drag keeps phones from ignoring the next tap', () => {
  const files = readdirSync('components', { recursive: true }).map(String).filter((f) => f.endsWith('.tsx')).map((f) => f.replaceAll('\\', '/'));
  const drags = files.filter((f) => /onPointerMove=|'pointermove'/.test(read(`components/${f}`)));
  assert.ok(drags.length >= 12, `${drags.length}`);
  // The Tahun 2 games share one list of draggable things. The torch in Lost and Found only follows the finger.
  const listed = { 'tahun-2/play': ['t2-item', 't2-pull'], 'bot-memerang/bot-boards': ['t2-helm'], 'tahun-2/act-boards': ['t2-wipe'], 'taman-rama-rama/garden-boards': ['t2-qibla'], 'kilang-coklat/room-games': ['t2-clock'], 'kilang-coklat/dulang-darab-game': ['kc-tray'], 'wobbly-hotel/lost-and-found-game': [] };
  const steady = read('components/learning/tahun-2/use-steady-drag.ts');
  for (const file of drags) {
    const names = listed[file.replace('learning/', '').replace('.tsx', '')];
    if (names) for (const name of names) assert.ok(steady.includes(`.${name}`), `${file}: ${name}`);
    else assert.match(read(`components/${file}`), /steadyTouch\(e\)/, file);
  }
});

test('stars and shuffling shared by the level games', () => {
  assert.deepEqual([0, 1, 2, 5, 6].map(levels.slipStars), [3, 3, 2, 2, 1]);
  const list = [1, 2, 3, 4, 5]; assert.deepEqual([...levels.shuffle(list, seeded(1))].sort(), list); assert.deepEqual(list, [1, 2, 3, 4, 5]);
});

test('the level games are listed as bonus games and wired in without adverts', () => {
  const homes = { 'hidden-blocks': ['math', 'workshop'], 'make-the-number': ['math', 'workshop'], 'weigh-it-up': ['science', 'field-notebook'], 'ten-second-bell': ['life-skills', 'town'], 'flag-flash': ['geography', 'passport'],
    'letter-ladder': ['english'], 'pizza-party': ['math', 'workshop'], 'mirror-maze': ['science', 'field-notebook'], 'treasure-steps': ['geography', 'passport'], 'secret-rule': ['logic', 'puzzle-box-hub'],
    'addition-level-2': ['math', 'workshop'], 'subtraction-level-2': ['math', 'workshop'], 'money-match-level-2': ['life-skills', 'town'], 'pattern-detective-level-2': ['logic', 'puzzle-box-hub'],
    'pack-the-school-bag': ['life-skills', 'town'], 'cross-the-road': ['life-skills', 'town'], 'float-or-sink': ['science', 'field-notebook'], 'food-chains': ['science', 'field-notebook'], 'share-it-out': ['math', 'workshop'], 'times-table-parade': ['math', 'workshop'],
    'paint-pot': ['art-music', 'carousel'], 'mirror-picture': ['art-music', 'carousel'], 'copy-the-beat': ['art-music', 'carousel'], 'bell-ladder': ['art-music', 'carousel'] };
  for (const [id, [folder, world]] of Object.entries(homes)) {
    const entry = gameRegistry.find((g) => g.gameId === id), path = `/games/${folder}/${id}`;
    assert.equal(entry?.route, path); assert.equal(entry.status, 'available'); assert.equal(entry.bonus ?? false, folder !== 'art-music', 'Art & Music is a whole subject, so its games count for the Subject Explorer badge');
    assert.ok(read('app/sitemap.ts').includes(`'${path}'`)); assert.ok(read('components/games/game-icon.tsx').includes(`'${id}':`)); assert.ok(!read('lib/adsense.ts').includes(path));
    if (folder === 'english') assert.ok(load('storybook').englishShelfOrder.includes(id), 'needs a shelf');
    else { assert.match(read(`components/games/${world}.tsx`), new RegExp(`'${id}': [{']`), 'needs a sticker'); assert.ok(read(`app/games/${folder}/page.tsx`).includes(folder === 'math' ? `'${id}'` : `game.subjectId === '${folder}'`), 'needs a hub card'); }
    assert.doesNotMatch(read(`components/games/${world ?? 'story-library'}.tsx`), /\{game\.(description|detail|shortDescription)\}/, 'cards show only the picture, name and Play');
    const page = read(`app${path}/page.tsx`), game = read(`components/games/${id}-game.tsx`);
    const title = /title: '([^']+)'/.exec(page)[1], description = /description: '([^']+)'/.exec(page)[1];
    assert.ok(title.length <= 60, `title is ${title.length} characters`); assert.ok(description.length >= 70 && description.length <= 160, `description is ${description.length} characters`);
    assert.doesNotMatch(page + game, /adsbygoogle|AdSlot|AdUnit/);
  }
});
