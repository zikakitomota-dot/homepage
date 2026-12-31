// Pattern Detective Level 2: put the missing pieces back. Easy repeats one group of three, Medium has the shapes
// and the colours each following their own pattern, and Hard is a grid with a shape for each row and a colour
// for each column.
import { shuffle, type LogicDifficulty } from './logic-levels';
import { foodColours, foodShapes, type Food } from './secret-rule';

export const PATTERN_TWO_ID = 'pattern-detective-level-2';
export const PATTERN_TWO_STARS_KEY = 'zalea-pattern-detective-level-2-v1';
export const PATTERNS_PER_GAME = 3;

export type Piece = Pick<Food, 'shape' | 'colour'>;
export type PatternRound = { kind: 'group' | 'two-rules' | 'grid'; cells: readonly Piece[]; gaps: readonly number[]; tray: readonly Piece[]; shapes: readonly Piece['shape'][]; colours: readonly Piece['colour'][] };

export const samePiece = (a: Piece | null | undefined, b: Piece | null | undefined) => !!a && !!b && a.shape === b.shape && a.colour === b.colour;
export const pieceName = ({ colour, shape }: Piece) => `${colour} ${shape}`;
const allPieces: readonly Piece[] = foodShapes.flatMap((shape) => foodColours.map((colour) => ({ shape, colour })));

/** The order the three pieces of a group come in: all different, or one of them twice. */
const groupOrders = [[0, 1, 2], [0, 0, 1], [0, 1, 1]] as const;

function createPattern(difficulty: LogicDifficulty, order: readonly number[], random: () => number): PatternRound {
  const shapes = shuffle(foodShapes, random), colours = shuffle(foodColours, random);
  let cells: Piece[], gaps: number[];
  if (difficulty === 'hard') {
    cells = Array.from({ length: 9 }, (_, i) => ({ shape: shapes[Math.floor(i / 3)], colour: colours[i % 3] }));
    // One gap in each row and each column, so every row and column still shows two pieces.
    gaps = shuffle([0, 1, 2], random).map((column, row) => row * 3 + column);
  } else {
    cells = Array.from({ length: 9 }, (_, i) => (difficulty === 'easy' ? { shape: shapes[order[i % 3]], colour: colours[order[i % 3]] } : { shape: shapes[i % 2], colour: colours[i % 3] }));
    // The first three stay, so the pattern can always be read from the start.
    gaps = shuffle([4, 5, 6, 7, 8], random).slice(0, 2).sort((a, b) => a - b);
  }
  const needed = gaps.map((gap) => cells[gap]);
  // The extra pieces are nearly right: the right shape or the right colour, but not both.
  const near = allPieces.filter((piece) => !needed.some((right) => samePiece(right, piece)) && needed.some((right) => right.shape === piece.shape || right.colour === piece.colour) && cells.some((cell) => cell.shape === piece.shape) && cells.some((cell) => cell.colour === piece.colour));
  const kind = difficulty === 'easy' ? 'group' : difficulty === 'medium' ? 'two-rules' : 'grid';
  return { kind, cells, gaps, tray: shuffle([...needed, ...shuffle(near, random).slice(0, 2)], random), shapes: difficulty === 'medium' ? shapes.slice(0, 2) : difficulty === 'hard' ? shapes.slice(0, 3) : order.map((n) => shapes[n]), colours: difficulty === 'easy' ? order.map((n) => colours[n]) : colours };
}

/** Three different patterns. */
export function createPatterns(difficulty: LogicDifficulty, random: () => number = Math.random): PatternRound[] {
  const orders = shuffle(groupOrders, random), rounds: PatternRound[] = [];
  while (rounds.length < PATTERNS_PER_GAME) {
    const round = createPattern(difficulty, orders[rounds.length], random);
    if (!rounds.some((other) => other.cells.every((cell, i) => samePiece(cell, round.cells[i])))) rounds.push(round);
  }
  return rounds;
}

const list = (words: readonly string[]) => `${words.slice(0, -1).join(', ')} and ${words[words.length - 1]}`;
/** The rule in words, said once the pattern is mended. */
export function patternWords({ kind, shapes, colours }: PatternRound) {
  if (kind === 'group') return `The group is ${shapes.map((shape, i) => pieceName({ shape, colour: colours[i] })).join(', ')}, again and again.`;
  if (kind === 'two-rules') return `The shapes go ${shapes.join(', ')}. The colours go ${colours.join(', ')}.`;
  return `Each row has one shape: ${list(shapes)}. Each column has one colour: ${list(colours)}.`;
}

/** A clue for one gap, without giving the whole piece away unless both parts are wrong. */
export function patternClue({ kind, cells }: PatternRound, gap: number, tried?: Piece | null) {
  const right = cells[gap], shapeOff = !tried || tried.shape !== right.shape, colourOff = !tried || tried.colour !== right.colour;
  if (kind === 'grid') return shapeOff ? 'Look along the row. Which shape does that row have?' : 'Look up and down the column. Which colour does that column have?';
  if (kind === 'two-rules') return shapeOff ? 'Say only the shapes out loud. Which shape comes there?' : 'Say only the colours out loud. Which colour comes there?';
  return shapeOff || colourOff ? 'Say the first three out loud, then start again. Which one comes there?' : '';
}
