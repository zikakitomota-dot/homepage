import assert from 'node:assert/strict';
import test from 'node:test';
import { createRequire } from 'node:module';
import { mkdtempSync, readFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { spawnSync } from 'node:child_process';

const output = mkdtempSync(join(tmpdir(), 'zalea-car-park-'));
const compile = spawnSync(process.execPath, ['node_modules/typescript/bin/tsc', 'lib/games/car-park-escape.ts', 'lib/games/registry.ts', '--rootDir', 'lib', '--module', 'commonjs', '--target', 'es2022', '--outDir', output, '--skipLibCheck'], { encoding: 'utf8' });
if (compile.status !== 0) throw Error(compile.stdout + compile.stderr);
const require = createRequire(import.meta.url);
const m = require(join(output, 'games/car-park-escape.js'));
const { gameRegistry } = require(join(output, 'games/registry.js'));
process.on('exit', () => rmSync(output, { recursive: true, force: true }));

test('every level is well formed', () => {
  assert.ok(m.carParkLevels.length >= 5);
  for (const level of m.carParkLevels) assert.deepEqual(m.validateLevel(level), [], level.name);
  assert.equal(new Set(m.carParkLevels.map((l) => l.name)).size, m.carParkLevels.length);
});

test('every level is solvable, gets harder, and its solution replays move by move', () => {
  let previous = 0;
  for (const level of m.carParkLevels) {
    const start = m.startPositions(level);
    const solution = m.solveCarPark(level.vehicles, start);
    assert.ok(solution, `${level.name} has no way out`);
    assert.ok(solution.moves >= previous, `${level.name} is easier than the level before it`);
    previous = solution.moves;
    const positions = [...start];
    for (const move of solution.path) {
      assert.ok(m.canMove(level.vehicles, positions, move), `${level.name}: illegal move ${move}`);
      positions[move[0]] = move[1];
    }
    assert.ok(m.isEscaped(positions), `${level.name}: the yellow car did not reach the exit`);
  }
});

test('hints from a half-played board still lead out', () => {
  const level = m.carParkLevels.at(-1);
  const positions = [...m.startPositions(level)];
  const first = m.solveCarPark(level.vehicles, positions).path;
  for (const move of first.slice(0, 4)) positions[move[0]] = move[1];
  const rest = m.solveCarPark(level.vehicles, positions);
  assert.ok(rest && rest.moves <= first.length - 4);
});

test('vehicles cannot drive through each other or off the car park', () => {
  const level = m.carParkLevels[0];
  const positions = m.startPositions(level);
  assert.deepEqual(m.slideLimits(level.vehicles, positions, 0), [0, 1]);
  assert.equal(m.canMove(level.vehicles, positions, [0, 4]), false);
  assert.equal(m.canMove(level.vehicles, positions, [1, 3]), true);
  assert.equal(m.canMove(level.vehicles, positions, [1, 4]), false);
});

test('stars reward the fewest moves', () => {
  assert.equal(m.carParkStars(7, 7), 3);
  assert.equal(m.carParkStars(11, 7), 2);
  assert.equal(m.carParkStars(12, 7), 1);
});

test('the game is listed and wired in like the other Logic games', () => {
  const entry = gameRegistry.find((g) => g.gameId === m.CAR_PARK_GAME_ID);
  assert.equal(entry?.subjectId, 'logic');
  assert.equal(entry?.route, '/games/logic/car-park-escape');
  assert.equal(entry?.status, 'available');
  assert.match(readFileSync('app/sitemap.ts', 'utf8'), /\/games\/logic\/car-park-escape/);
  assert.match(readFileSync('components/games/game-icon.tsx', 'utf8'), /'car-park-escape':/);
  const page = readFileSync('app/games/logic/car-park-escape/page.tsx', 'utf8');
  const title = /title: '([^']+)'/.exec(page)[1], description = /description: '([^']+)'/.exec(page)[1];
  assert.ok(title.length <= 60, `title is ${title.length} characters`);
  assert.ok(description.length >= 70 && description.length <= 160, `description is ${description.length} characters`);
});

test('the rebuilt game uses neutral car-park wording only', () => {
  const sources = ['lib/games/car-park-escape.ts', 'components/games/car-park-escape-game.tsx', 'app/games/logic/car-park-escape/page.tsx'].map((f) => readFileSync(f, 'utf8')).join('\n');
  assert.doesNotMatch(sources, /pasar|malam|kancil|keluar|satay|teh tarik|cucur/i);
  assert.doesNotMatch(sources, /adsbygoogle|AdSlot|AdUnit/);
});
