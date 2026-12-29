// Mirror Maze: light comes in from the torch and travels in straight lines until it meets a mirror, a rock
// or the edge. Turn the mirrors to send it to the flower. Each board is made by laying the light's way first.
import type { LogicDifficulty } from './logic-levels';

export const MIRROR_MAZE_ID = 'mirror-maze';
export const MIRROR_MAZE_STARS_KEY = 'zalea-mirror-maze-v1';
export const MAZES_PER_GAME = 3;

/** How a mirror leans: / or \. */
export type Lean = '/' | '\\';
export type Mirrors = Readonly<Record<number, Lean>>;
/** The torch stands outside the left edge and shines into its row. */
export type Maze = { size: number; torch: number; flower: number; rocks: readonly number[]; mirrors: Mirrors };
export type Beam = { cells: readonly number[]; end: 'flower' | 'rock' | 'edge'; out: readonly [dx: number, dy: number] };

export const mazeLevels: Record<LogicDifficulty, { size: number; turns: number; spare: number; rocks: number; flips: number }> = {
  easy: { size: 4, turns: 2, spare: 0, rocks: 0, flips: 1 },
  medium: { size: 5, turns: 3, spare: 1, rocks: 1, flips: 2 },
  hard: { size: 6, turns: 4, spare: 2, rocks: 2, flips: 3 },
};

export const flip = (lean: Lean): Lean => (lean === '/' ? '\\' : '/');
/** Light going right meets / and goes up; it meets \ and goes down. */
const bounce = (lean: Lean, [dx, dy]: readonly [number, number]): readonly [number, number] => (lean === '/' ? [0 - dy, 0 - dx] : [dy, dx]);

/** Follows the light. It can never go round for ever, because every step can also be walked backwards. */
export function shine({ size, torch, flower, rocks }: Omit<Maze, 'mirrors'>, mirrors: Mirrors): Beam {
  const cells: number[] = [];
  let x = 0, y = torch, way: readonly [number, number] = [1, 0];
  for (;;) {
    if (x < 0 || y < 0 || x >= size || y >= size) return { cells, end: 'edge', out: way };
    const cell = y * size + x;
    if (rocks.includes(cell)) return { cells, end: 'rock', out: way };
    cells.push(cell);
    if (cell === flower) return { cells, end: 'flower', out: way };
    if (mirrors[cell]) way = bounce(mirrors[cell], way);
    x += way[0]; y += way[1];
  }
}

/** The fewest mirrors to turn so the light reaches the flower, as a list of squares; null when none works. */
export function solveMaze(maze: Omit<Maze, 'mirrors'>, mirrors: Mirrors): readonly number[] | null {
  const squares = Object.keys(mirrors).map(Number);
  let best: number[] | null = null;
  for (let pick = 0; pick < 2 ** squares.length; pick += 1) {
    const turned = squares.filter((_, i) => pick & (1 << i));
    if (best && turned.length >= best.length) continue;
    const next = { ...mirrors };
    for (const cell of turned) next[cell] = flip(next[cell]);
    if (shine(maze, next).end === 'flower') best = turned;
  }
  return best;
}

export function createMaze(difficulty: LogicDifficulty, random: () => number = Math.random): Maze {
  const { size, turns, spare, rocks: rockCount, flips } = mazeLevels[difficulty];
  const upTo = (n: number) => Math.floor(random() * n);
  for (;;) {
    // Walk the light: straight for a while, then a mirror, until there have been enough turns.
    const mirrors: Record<number, Lean> = {};
    const lit = new Set<number>();
    let x = -1, y = upTo(size), way: readonly [number, number] = [1, 0], flower = -1;
    const torch = y;
    for (let leg = 0; leg <= turns; leg += 1) {
      const room = way[0] > 0 ? size - 1 - x : way[0] < 0 ? x : way[1] > 0 ? size - 1 - y : y;
      if (room < 1) break;
      const steps = 1 + upTo(room);
      let clear = true;
      for (let i = 1; i <= steps; i += 1) {
        const cell = (y + way[1] * i) * size + x + way[0] * i;
        // The light may cross its own way, but a mirror or the flower needs a square nobody has used.
        if (mirrors[cell] || (i === steps && lit.has(cell))) clear = false;
        lit.add(cell);
      }
      if (!clear) break;
      x += way[0] * steps; y += way[1] * steps;
      if (leg === turns) { flower = y * size + x; break; }
      const lean: Lean = random() < 0.5 ? '/' : '\\';
      mirrors[y * size + x] = lean; way = bounce(lean, way);
    }
    if (flower < 0) continue;
    const empty = Array.from({ length: size * size }, (_, i) => i).filter((cell) => !lit.has(cell));
    if (empty.length < spare + rockCount) continue;
    const take = () => empty.splice(upTo(empty.length), 1)[0];
    const rocks = Array.from({ length: rockCount }, take);
    for (let i = 0; i < spare; i += 1) mirrors[take()] = random() < 0.5 ? '/' : '\\';
    for (const cell of Object.keys(mirrors).map(Number)) if (random() < 0.6) mirrors[cell] = flip(mirrors[cell]);
    const maze: Maze = { size, torch, flower, rocks, mirrors };
    if ((solveMaze(maze, mirrors)?.length ?? 0) >= flips) return maze;
  }
}
