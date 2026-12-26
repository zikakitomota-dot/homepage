// Tangle-Free: join each picture to its twin with string, without any two strings sharing a square.
// Every board was made from a full set of strings that do not cross, so each one can be solved.
// Children may find other answers: only the joins are checked, not the exact route.
import type { LogicDifficulty } from './logic-levels';

export const TANGLE_FREE_ID = 'tangle-free';
export const TANGLE_STARS_KEY = 'zalea-tangle-free-v1';

export type TangleBoard = { size: number; strings: readonly (readonly number[])[] };
export const tanglePictures = ['star', 'moon', 'leaf', 'heart', 'drop', 'house'] as const;

export const tangleBoards: Record<LogicDifficulty, readonly TangleBoard[]> = {
  easy: [
    { size: 5, strings: [[4, 9, 14, 13, 18, 17, 16, 21, 20], [19, 24, 23, 22], [15, 10, 11, 6, 1, 0]] },
    { size: 5, strings: [[20, 21, 16, 11, 6, 7, 2, 3, 4, 9, 14], [1, 0, 5, 10, 15], [8, 13, 12, 17, 22, 23, 24, 19]] },
    { size: 5, strings: [[4, 3, 2, 7, 6, 11, 10, 15, 20, 21, 22], [5, 0, 1], [16, 17, 18, 23, 24]] },
    { size: 5, strings: [[4, 3, 8, 13, 12, 11, 10, 5, 0, 1], [2, 7, 6], [9, 14, 19, 18, 17, 22, 21, 20, 15]] },
    { size: 5, strings: [[24, 23, 22, 17, 16, 11, 10, 5, 0], [15, 20, 21], [18, 13, 8, 3, 2, 1, 6], [4, 9, 14, 19]] },
    { size: 5, strings: [[4, 9, 14, 19, 24, 23, 22, 21, 16], [20, 15, 10, 11, 12, 7, 2, 3], [17, 18, 13, 8], [1, 6, 5]] },
    { size: 5, strings: [[24, 23, 18, 17, 16, 15, 10, 5, 6], [19, 14, 13, 12, 11], [22, 21, 20], [0, 1, 2, 3, 4, 9]] },
    { size: 5, strings: [[24, 19, 18, 13, 8, 3, 2, 1, 0], [4, 9, 14], [23, 22, 17, 12, 7, 6, 5, 10, 15], [20, 21, 16, 11]] },
  ],
  medium: [
    { size: 6, strings: [[35, 29, 23, 17, 11, 5, 4, 3, 9, 8, 7], [10, 16, 15, 14, 13, 19, 25, 31, 30], [2, 1, 0, 6, 12, 18, 24], [32, 26, 27, 21, 22]] },
    { size: 6, strings: [[30, 24, 25, 19, 13, 7, 8, 9, 10, 11, 5], [18, 12, 6, 0, 1, 2, 3, 4], [31, 32, 26, 20, 21, 22, 23, 29, 35, 34], [28, 27, 33]] },
    { size: 6, strings: [[30, 31, 25, 19, 20, 21, 15, 9, 8, 2, 1], [0, 6, 7, 13, 14], [3, 4, 10, 16, 22, 23, 29, 35, 34, 33, 32], [17, 11, 5]] },
    { size: 6, strings: [[35, 29, 28, 22, 16, 10, 9, 8, 14, 20], [34, 33, 32, 31, 25, 19, 13, 12, 6, 0], [23, 17, 11, 5, 4, 3, 2, 1, 7], [26, 27, 21, 15], [18, 24, 30]] },
    { size: 6, strings: [[5, 11, 10, 9, 15, 21, 27, 26, 32, 31], [4, 3, 2, 8, 14, 20, 19, 25, 24, 30], [33, 34, 28, 22, 16, 17], [35, 29, 23], [18, 12, 6, 0, 1]] },
    { size: 6, strings: [[5, 11, 17, 16, 15, 14, 20, 19, 25, 24], [18, 12, 6, 0, 1, 2, 3, 4, 10], [30, 31, 32, 33, 34, 35, 29, 23, 22, 21], [26, 27, 28], [9, 8, 7, 13]] },
    { size: 6, strings: [[0, 1, 7, 8, 9, 15, 16, 22, 23, 29], [35, 34, 28, 27, 26, 25, 19, 18, 12, 6], [33, 32, 31, 30, 24], [13, 14, 20, 21], [2, 3, 4, 5, 11, 17]] },
    { size: 6, strings: [[0, 6, 12, 18, 19, 25, 26, 32, 33, 34], [31, 30, 24], [35, 29, 23, 22, 16, 15, 14, 13, 7, 1], [28, 27, 21, 20], [17, 11, 5, 4, 3, 2, 8]] },
  ],
  hard: [
    { size: 7, strings: [[48, 41, 34, 27, 26, 19, 12, 5, 4, 3, 10, 9], [2, 1, 0, 7, 14, 21, 22, 23, 30, 37, 36, 43], [29, 28, 35, 42], [20, 13, 6], [8, 15, 16, 17, 24, 31, 38, 45, 46, 47, 40, 33]] },
    { size: 7, strings: [[42, 43, 44, 37, 30, 31, 32, 25, 26, 27, 34, 41], [48, 47, 46, 45, 38], [39, 40, 33], [36, 29, 22, 23, 24, 17, 18, 11, 4, 3, 2, 1], [0, 7, 8, 15, 16]] },
    { size: 7, strings: [[0, 7, 14, 21, 28, 35, 36, 37, 30, 31, 32, 25], [29, 22, 23, 24, 17, 10, 11, 4, 5, 6, 13, 20], [42, 43, 44, 45, 38, 39, 40, 33, 26, 27], [18, 19, 12], [46, 47, 48, 41, 34]] },
    { size: 7, strings: [[0, 7, 14, 15, 22, 29, 30, 31, 24, 17, 10], [23, 16, 9, 8, 1], [21, 28, 35, 42, 43, 44, 45, 46, 47, 48, 41], [2, 3, 4, 11, 18, 25, 32, 33, 40], [36, 37, 38, 39], [34, 27, 26, 19, 12, 5, 6]] },
    { size: 7, strings: [[42, 35, 28, 29, 30, 23, 24, 25, 26, 19, 20], [27, 34, 33, 32, 31, 38, 45, 46, 47, 48], [39, 40, 41], [18, 11, 4, 3, 2, 1, 8, 15, 16], [0, 7, 14, 21, 22], [9, 10, 17]] },
    { size: 7, strings: [[6, 5, 4, 3, 10, 17, 24, 25, 26, 19, 20], [13, 12, 11, 18], [27, 34, 41, 48, 47, 46, 39, 38, 31, 30, 23], [45, 44, 43, 42, 35, 28, 29, 22, 15, 16, 9], [40, 33, 32], [2, 1, 0, 7, 14, 21]] },
    { size: 7, strings: [[48, 47, 40, 33, 26, 19, 18, 17, 24, 23, 22], [41, 34, 27, 20, 13, 12, 11, 10, 9, 2, 1], [6, 5, 4, 3], [16, 15, 14, 21, 28, 35, 42, 43, 44, 45, 46], [8, 7, 0], [25, 32, 39, 38, 37, 30, 29]] },
    { size: 7, strings: [[6, 13, 12, 11, 10, 9, 16, 15, 14, 7, 0], [8, 1, 2, 3, 4, 5], [21, 22, 29, 36, 43, 44, 45, 38, 39, 40, 41], [37, 30, 31, 32, 33, 34, 27, 20, 19, 18, 17], [23, 24, 25, 26], [48, 47, 46]] },
  ],
};

export type TangleNote = 'start' | 'find' | 'going' | 'joined' | 'blocked' | 'loop' | 'pick' | 'hint';
/** One line of squares per pair, the pair being drawn (-1 for none), and what just happened. */
export type TangleState = { lines: readonly (readonly number[])[]; active: number; note: TangleNote };
export type TangleAction = { type: 'tap' | 'drag'; cell: number } | { type: 'hint' } | { type: 'reset' };

export const newTangle = (board: TangleBoard): TangleState => ({ lines: board.strings.map(() => []), active: -1, note: 'start' });

export const areNeighbours = (size: number, a: number, b: number) =>
  Math.abs((a % size) - (b % size)) + Math.abs(Math.floor(a / size) - Math.floor(b / size)) === 1;

const last = (line: readonly number[]) => line[line.length - 1];
export const pictureAt = (board: TangleBoard, cell: number) => board.strings.findIndex((s) => s[0] === cell || last(s) === cell);
export const isJoined = (board: TangleBoard, state: TangleState, pair: number) => state.lines[pair].length > 1 && pictureAt(board, last(state.lines[pair])) === pair;
export const joinedCount = (board: TangleBoard, state: TangleState) => board.strings.filter((_, pair) => isJoined(board, state, pair)).length;
export const isUntangled = (board: TangleBoard, state: TangleState) => joinedCount(board, state) === board.strings.length;

function withLine(state: TangleState, pair: number, line: readonly number[]): TangleState['lines'] {
  return state.lines.map((old, i) => (i === pair ? line : old));
}

/** Adds one square to the string being drawn, or steps back when the finger goes back. */
function extend(board: TangleBoard, state: TangleState, cell: number): TangleState {
  const { active } = state;
  if (active < 0) return state;
  const line = state.lines[active];
  if (!line.length || last(line) === cell) return state;
  if (line.length > 1 && line[line.length - 2] === cell) return { ...state, lines: withLine(state, active, line.slice(0, -1)), note: 'going' };
  if (isJoined(board, state, active) || !areNeighbours(board.size, last(line), cell)) return state;
  if (line.includes(cell)) return { ...state, note: 'loop' };
  const picture = pictureAt(board, cell);
  if ((picture >= 0 && picture !== active) || state.lines.some((other) => other.includes(cell))) return { ...state, note: 'blocked' };
  const next = { ...state, lines: withLine(state, active, [...line, cell]) };
  return { ...next, note: isJoined(board, next, active) ? 'joined' : 'going' };
}

/** Moves the string towards the finger one square at a time, so a fast drag leaves no gaps. */
function drag(board: TangleBoard, state: TangleState, cell: number): TangleState {
  let now = state;
  for (let steps = 0; steps < board.size * 2; steps += 1) {
    if (now.active < 0 || !now.lines[now.active].length) return now;
    const head = last(now.lines[now.active]);
    if (head === cell) return now;
    const dx = (cell % board.size) - (head % board.size), dy = Math.floor(cell / board.size) - Math.floor(head / board.size);
    const next = extend(board, now, Math.abs(dx) >= Math.abs(dy) ? head + Math.sign(dx) : head + board.size * Math.sign(dy));
    if (next.lines === now.lines) return next;
    now = next;
  }
  return now;
}

function tap(board: TangleBoard, state: TangleState, cell: number): TangleState {
  const { active, lines } = state;
  const picture = pictureAt(board, cell);
  const owner = lines.findIndex((line) => line.includes(cell));
  // The next square along the string being drawn.
  if (active >= 0 && owner < 0 && (picture < 0 || picture === active) && !isJoined(board, state, active) && lines[active].length && areNeighbours(board.size, last(lines[active]), cell)) return extend(board, state, cell);
  if (picture >= 0) return { lines: withLine(state, picture, [cell]), active: picture, note: 'find' };
  if (owner >= 0) return { lines: withLine(state, owner, lines[owner].slice(0, lines[owner].indexOf(cell) + 1)), active: owner, note: 'going' };
  return { ...state, note: active >= 0 && !isJoined(board, state, active) && lines[active].length ? 'going' : 'pick' };
}

/** Draws one whole string, clearing any that are in its way. Unjoined pairs come first. */
function hint(board: TangleBoard, state: TangleState): TangleState {
  const same = (pair: number) => {
    const line = state.lines[pair].join(), answer = board.strings[pair];
    return line === answer.join() || line === [...answer].reverse().join();
  };
  const pairs = board.strings.map((_, i) => i).filter((i) => !same(i));
  const pair = pairs.find((i) => !isJoined(board, state, i)) ?? pairs[0];
  if (pair === undefined) return state;
  const answer = board.strings[pair];
  return { lines: state.lines.map((line, i) => (i === pair ? answer : line.some((cell) => answer.includes(cell)) ? [] : line)), active: pair, note: 'hint' };
}

export function tangleStep(board: TangleBoard, state: TangleState, action: TangleAction): TangleState {
  if (action.type === 'reset') return newTangle(board);
  if (isUntangled(board, state)) return state;
  if (action.type === 'hint') return hint(board, state);
  if (action.cell < 0 || action.cell >= board.size * board.size) return state;
  return action.type === 'tap' ? tap(board, state, action.cell) : drag(board, state, action.cell);
}
