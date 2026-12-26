// Horse Hop: a horse moves in an L (two squares, then one to the side) and eats every carrot, using
// each square once. Boards are drawn as rows: H is the horse, c a carrot and . a pond.
// Every board was made by walking a horse round it first, so each one can be finished.
import type { LogicDifficulty } from './logic-levels';

export const HORSE_HOP_ID = 'horse-hop';
export const HORSE_STARS_KEY = 'zalea-horse-hop-v1';

export const horseBoards: Record<LogicDifficulty, readonly string[]> = {
  easy: [
    '.cc/c.H/c.c', // 5 carrots
    'cHc/c.c/.cc', // 6 carrots
    'ccH/c.c/ccc', // 7 carrots
    'Hcc./..cc/cc..', // 6 carrots
    '..cc/Hc.c/.ccc', // 7 carrots
    '.ccH/cc.c/.ccc', // 8 carrots
    'Hcc./c.cc/ccc.', // 8 carrots
    '.ccc/cc.c/cccH', // 9 carrots
  ],
  medium: [
    'Hccc/cccc/cccc', // 11 carrots
    'ccc./cccc/Hccc', // 10 carrots
    '.Hc./c.cc/cc.c/.ccc', // 10 carrots
    '.cccc/ccc.c/c.ccH', // 11 carrots
    '.Hcc/cccc/c.cc/ccc.', // 12 carrots
    '..cc/cccH/cccc/cccc', // 13 carrots
    'cHc./cc.c/.ccc/ccc.', // 11 carrots
    'Hc.c./.c.cc/ccccc/..ccc', // 13 carrots
  ],
  hard: [
    'ccc./cccc/cccc/cHcc', // 14 carrots
    'Hccc./.cccc/ccc.c/c.ccc', // 15 carrots
    '..ccH/cc.cc/ccccc/ccccc', // 16 carrots
    'cHccc/ccc.c/ccccc/cccc.', // 17 carrots
    'ccHcc/ccccc/ccccc/.cccc', // 18 carrots
    'cHccc/ccccc/ccccc/ccccc', // 19 carrots
    '..ccc/ccccc/.cccc/ccccc/cHccc', // 21 carrots
    'ccccc/ccccc/ccccc/ccccc/ccccH', // 24 carrots
  ],
};

export type HorseBoard = { width: number; height: number; start: number; ponds: ReadonlySet<number>; squares: number };

export function parseHorseBoard(text: string): HorseBoard {
  const rows = text.split('/');
  const cells = rows.join('');
  const ponds = new Set<number>();
  for (let i = 0; i < cells.length; i += 1) if (cells[i] === '.') ponds.add(i);
  return { width: rows[0].length, height: rows.length, start: cells.indexOf('H'), ponds, squares: cells.length - ponds.size };
}

const jumps = [[1, 2], [2, 1], [-1, 2], [-2, 1], [1, -2], [2, -1], [-1, -2], [-2, -1]] as const;

/** Every square an L-hop away that is on the board and not a pond. */
export function hopsFrom(board: HorseBoard, cell: number) {
  const x = cell % board.width, y = Math.floor(cell / board.width);
  const list: number[] = [];
  for (const [dx, dy] of jumps) {
    const nx = x + dx, ny = y + dy, to = ny * board.width + nx;
    if (nx >= 0 && ny >= 0 && nx < board.width && ny < board.height && !board.ponds.has(to)) list.push(to);
  }
  return list;
}

/** Squares the horse can hop to now: an L away and not used yet. */
export function openHops(board: HorseBoard, path: readonly number[]) {
  const used = new Set(path);
  return hopsFrom(board, path[path.length - 1]).filter((cell) => !used.has(cell));
}

export const isFed = (board: HorseBoard, path: readonly number[]) => path.length === board.squares;

/** The rest of the way from here, or null when this path can no longer reach every carrot. */
export function solveHorse(board: HorseBoard, path: readonly number[]): number[] | null {
  const links = Array.from({ length: board.width * board.height }, (_, cell) => (board.ponds.has(cell) ? [] : hopsFrom(board, cell)));
  const used = new Set(path);
  const out: number[] = [];
  const stuck = new Set<string>();
  const go = (here: number): boolean => {
    if (used.size === board.squares) return true;
    const id = `${here}:${Array.from(used).sort((a, b) => a - b).join()}`;
    if (stuck.has(id)) return false;
    // A carrot with only one way in must be the last stop, so two of those cannot both be eaten.
    let ends = 0;
    for (let cell = 0; cell < links.length; cell += 1) {
      if (board.ponds.has(cell) || used.has(cell)) continue;
      const ways = links[cell].filter((n) => n === here || !used.has(n)).length;
      if (ways === 0) { stuck.add(id); return false; }
      if (ways === 1) ends += 1;
    }
    if (ends <= 1 || used.size === board.squares - 1) {
      const free = (cell: number) => links[cell].filter((n) => !used.has(n)).length;
      for (const next of links[here].filter((n) => !used.has(n)).sort((a, b) => free(a) - free(b))) {
        used.add(next); out.push(next);
        if (go(next)) return true;
        used.delete(next); out.pop();
      }
    }
    stuck.add(id);
    return false;
  };
  return go(path[path.length - 1]) ? out : null;
}

export type HorseHint = { next: number } | { back: number };
/** Either the next good square, or how many hops to take back before the board can be finished again. */
export function horseHint(board: HorseBoard, path: readonly number[]): HorseHint {
  for (let back = 0; back < path.length; back += 1) {
    const way = solveHorse(board, path.slice(0, path.length - back));
    if (way) return back === 0 ? { next: way[0] } : { back };
  }
  return { back: path.length - 1 };
}
