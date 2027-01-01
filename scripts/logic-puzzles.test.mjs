import assert from 'node:assert/strict';
import test from 'node:test';
import { createRequire } from 'node:module';
import { mkdtempSync, readFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { spawnSync } from 'node:child_process';

const output = mkdtempSync(join(tmpdir(), 'zalea-logic-puzzles-'));
const compile = spawnSync(process.execPath, ['node_modules/typescript/bin/tsc', 'lib/games/horse-hop.ts', 'lib/games/tangle-free.ts', 'lib/games/what-changed.ts', 'lib/games/registry.ts', '--rootDir', 'lib', '--module', 'commonjs', '--target', 'es2022', '--outDir', output, '--skipLibCheck'], { encoding: 'utf8' });
if (compile.status !== 0) throw Error(compile.stdout + compile.stderr);
const require = createRequire(import.meta.url);
const load = (name) => require(join(output, `games/${name}.js`));
const horse = load('horse-hop'), tangle = load('tangle-free'), room = load('what-changed'), levels = load('logic-levels');
const { gameRegistry } = load('registry');
process.on('exit', () => rmSync(output, { recursive: true, force: true }));

// A small repeatable random source, so a failure can be run again.
const seeded = (seed) => () => { seed = (seed + 0x6D2B79F5) | 0; let t = Math.imul(seed ^ (seed >>> 15), 1 | seed); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 2 ** 32; };

test('Horse Hop: eight different boards a level, and every one can be finished', () => {
  const all = levels.logicDifficulties.flatMap((d) => horse.horseBoards[d]);
  assert.equal(all.length, 24); assert.equal(new Set(all).size, 24);
  for (const text of all) {
    const rows = text.split('/');
    assert.ok(rows.every((row) => row.length === rows[0].length && /^[Hc.]+$/.test(row)), text);
    assert.equal(text.split('H').length, 2, text);
    const board = horse.parseHorseBoard(text);
    const path = [board.start];
    for (const cell of horse.solveHorse(board, path)) { assert.ok(horse.openHops(board, path).includes(cell), text); path.push(cell); }
    assert.ok(horse.isFed(board, path), text);
    assert.equal(new Set(path).size, board.squares);
  }
});

test('Horse Hop: carrot counts match what the level buttons say', () => {
  const source = readFileSync('components/games/horse-hop-game.tsx', 'utf8');
  for (const d of levels.logicDifficulties) {
    const counts = horse.horseBoards[d].map((text) => horse.parseHorseBoard(text).squares - 1);
    assert.ok(source.includes(`${d}: '${Math.min(...counts)} to ${Math.max(...counts)} carrots'`), `${d} ${counts}`);
  }
});

test('Horse Hop: hints rescue any wrong path, quickly', () => {
  const random = seeded(4);
  let slowest = 0;
  for (const text of levels.logicDifficulties.flatMap((d) => horse.horseBoards[d])) for (let run = 0; run < 6; run += 1) {
    const board = horse.parseHorseBoard(text);
    let path = [board.start];
    for (;;) { const open = horse.openHops(board, path); if (!open.length) break; path.push(open[Math.floor(random() * open.length)]); }
    for (let turns = 0; !horse.isFed(board, path); turns += 1) {
      assert.ok(turns < 60, text);
      const began = performance.now(), hint = horse.horseHint(board, path);
      slowest = Math.max(slowest, performance.now() - began);
      if ('next' in hint) path.push(hint.next);
      else { assert.ok(hint.back > 0 && hint.back < path.length); path = path.slice(0, -hint.back); assert.ok('next' in horse.horseHint(board, path)); }
    }
  }
  assert.ok(slowest < 400, `slowest hint took ${Math.round(slowest)} ms`);
});

test('Tangle-Free: eight different boards a level, with strings that never cross', () => {
  const seen = new Set();
  for (const [d, size] of [['easy', 5], ['medium', 6], ['hard', 7]]) {
    assert.equal(tangle.tangleBoards[d].length, 8);
    for (const board of tangle.tangleBoards[d]) {
      const cells = board.strings.flat();
      assert.equal(board.size, size); assert.equal(new Set(cells).size, cells.length);
      assert.ok(cells.every((c) => c >= 0 && c < size * size)); assert.ok(board.strings.length <= tangle.tanglePictures.length);
      for (const line of board.strings) { assert.ok(line.length >= 3); for (let i = 1; i < line.length; i += 1) assert.ok(tangle.areNeighbours(size, line[i - 1], line[i])); }
      seen.add(board.strings.map((s) => [s[0], s.at(-1)].sort((a, b) => a - b).join('-')).sort().join());
    }
  }
  assert.equal(seen.size, 24);
});

test('Tangle-Free: every board can be finished by tapping, by dragging and by hints', () => {
  for (const board of Object.values(tangle.tangleBoards).flat()) {
    const step = (state, action) => tangle.tangleStep(board, state, action);
    let tapped = tangle.newTangle(board), dragged = tangle.newTangle(board), hinted = tangle.newTangle(board);
    for (const line of board.strings) {
      for (const cell of line) tapped = step(tapped, { type: 'tap', cell });
      dragged = step(dragged, { type: 'tap', cell: line[0] });
      for (const cell of line.slice(1)) dragged = step(dragged, { type: 'drag', cell });
    }
    for (let i = 0; i < board.strings.length; i += 1) hinted = step(hinted, { type: 'hint' });
    for (const state of [tapped, dragged, hinted]) assert.ok(tangle.isUntangled(board, state));
    assert.equal(step(tapped, { type: 'tap', cell: 0 }), tapped);
  }
});

test('Tangle-Free: strings never share a square, whatever a child does', () => {
  const random = seeded(9);
  for (const board of Object.values(tangle.tangleBoards).flat()) {
    let state = tangle.newTangle(board);
    for (let i = 0; i < 400; i += 1) {
      const cell = Math.floor(random() * board.size ** 2), roll = random();
      state = tangle.tangleStep(board, state, roll < 0.03 ? { type: 'hint' } : { type: roll < 0.4 ? 'tap' : 'drag', cell });
      const used = state.lines.flat();
      assert.equal(new Set(used).size, used.length);
      state.lines.forEach((line, pair) => line.forEach((c, k) => {
        const picture = tangle.pictureAt(board, c);
        assert.ok(picture < 0 || picture === pair);
        if (k) assert.ok(tangle.areNeighbours(board.size, line[k - 1], c));
      }));
      if (tangle.isUntangled(board, state)) state = tangle.newTangle(board);
    }
    for (let i = 0; i < 12; i += 1) state = tangle.tangleStep(board, state, { type: 'hint' });
    assert.ok(tangle.isUntangled(board, state));
  }
});

test('Tangle-Free: blocked, looping and stepping back are told apart', () => {
  const board = { size: 5, strings: [[0, 1, 2, 3, 4], [10, 11, 12, 13, 14]] };
  const play = (...actions) => actions.reduce((s, [type, cell]) => tangle.tangleStep(board, s, { type, cell }), tangle.newTangle(board));
  assert.equal(play(['tap', 7]).note, 'pick');
  assert.equal(play(['tap', 0]).note, 'find');
  assert.equal(play(['tap', 0], ['drag', 5], ['drag', 10]).note, 'blocked');
  assert.deepEqual(play(['tap', 0], ['drag', 1], ['drag', 2], ['drag', 1]).lines[0], [0, 1]);
  assert.equal(play(['tap', 0], ['drag', 1], ['drag', 6], ['drag', 5], ['drag', 0]).note, 'loop');
  assert.deepEqual(play(['tap', 0], ['drag', 3]).lines[0], [0, 1, 2, 3]);
  assert.equal(play(['tap', 0], ['drag', 4]).note, 'joined');
});

test('What Changed?: rooms are fair at every level', () => {
  const random = seeded(21);
  for (const d of levels.logicDifficulties) for (let i = 0; i < 1500; i += 1) {
    const r = room.createRoom(d, random), { things, changes } = room.roomSizes[d];
    assert.equal(r.before.length, things); assert.equal(r.after.length, things); assert.equal(r.changed.length, changes);
    for (const list of [r.before, r.after]) { assert.equal(new Set(list.map((x) => x.thing)).size, things); assert.equal(new Set(list.map((x) => x.spot)).size, things); }
    r.before.forEach((item, k) => {
      const now = r.after[k];
      assert.equal(item.spot, now.spot);
      assert.equal(room.sameItem(item, now), !r.changed.includes(k));
      if (r.changed.includes(k) && item.thing === now.thing) assert.ok(room.easyToTellApart(item.colour, now.colour));
    });
    const [colour, thing] = r.questions;
    assert.equal(r.before.find((x) => x.thing === colour.thing).colour, colour.answer);
    assert.equal(new Set(colour.choices).size, 3); assert.ok(colour.choices.includes(colour.answer));
    assert.equal(new Set(thing.choices).size, 3);
    assert.deepEqual(thing.choices.filter((c) => r.before.some((x) => x.thing === c)), [thing.answer]);
  }
});

test('stars and saved results', () => {
  assert.deepEqual([0, 1, 3, 4].map(levels.hintStars), [3, 2, 2, 1]);
  assert.deepEqual([0, 1, 2, 5, 6].map(room.changedStars), [3, 3, 2, 2, 1]);
  const data = new Map(), store = { getItem: (k) => data.get(k) ?? null, setItem: (k, v) => data.set(k, v) };
  levels.savePuzzleStars('k', 'easy-1', 3, store);
  assert.deepEqual(levels.savePuzzleStars('k', 'easy-1', 1, store), { 'easy-1': 3 });
  assert.equal(levels.firstUnsolved({ 'easy-1': 3, 'easy-2': 1 }, 'easy', 8), 2);
  assert.equal(levels.firstUnsolved({}, 'hard', 8), 0);
  for (const bad of ['nope', '[]', 'null', '{"easy-1":9,"x":2}']) { data.set('k', bad); assert.deepEqual(levels.readPuzzleStars('k', store), {}); }
  const blocked = { getItem: () => { throw Error('no'); }, setItem: () => { throw Error('no'); } };
  assert.deepEqual(levels.savePuzzleStars('k', 'easy-1', 2, blocked), { 'easy-1': 2 });
});

test('the three games are listed as bonus games and wired in without adverts', () => {
  const hub = readFileSync('components/games/puzzle-box-hub.tsx', 'utf8'), hubPage = readFileSync('app/games/logic/page.tsx', 'utf8');
  for (const id of ['horse-hop', 'tangle-free', 'what-changed']) {
    const entry = gameRegistry.find((g) => g.gameId === id), path = `/games/logic/${id}`;
    assert.equal(entry?.route, path); assert.equal(entry.status, 'available'); assert.equal(entry.bonus, true);
    assert.ok(readFileSync('app/sitemap.ts', 'utf8').includes(`'${path}'`));
    assert.ok(readFileSync('components/games/game-icon.tsx', 'utf8').includes(`'${id}':`));
    assert.ok(!readFileSync('lib/adsense.ts', 'utf8').includes(path));
    assert.equal(hub.split(`'${id}':`).length, 3, 'needs a colour and a preview'); assert.match(hubPage, /game\.subjectId === 'logic'/);
    const page = readFileSync(`app${path}/page.tsx`, 'utf8'), game = readFileSync(`components/games/${id}-game.tsx`, 'utf8');
    const title = /title: '([^']+)'/.exec(page)[1], description = /description: '([^']+)'/.exec(page)[1];
    assert.ok(title.length <= 60, `title is ${title.length} characters`);
    assert.ok(description.length >= 70 && description.length <= 160, `description is ${description.length} characters`);
    assert.doesNotMatch(page + game, /adsbygoogle|AdSlot|AdUnit/);
  }
});
