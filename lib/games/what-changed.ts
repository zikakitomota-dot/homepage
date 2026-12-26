// What Changed?: look at a room, answer two questions with the curtain closed, then tap what changed.
// Rooms are made at random, so there is a new one every time.
import type { LogicDifficulty } from './logic-levels';

export const WHAT_CHANGED_ID = 'what-changed';
export const CHANGED_STARS_KEY = 'zalea-what-changed-v1';
export const ROOMS_PER_GAME = 3;

export const roomThings = ['ball', 'cup', 'hat', 'book', 'lamp', 'boat', 'kite', 'drum', 'flower', 'boot', 'fish', 'rocket', 'bell', 'umbrella'] as const;
export type RoomThing = (typeof roomThings)[number];
export const roomColours = ['red', 'blue', 'yellow', 'green', 'pink', 'white'] as const;
export type RoomColour = (typeof roomColours)[number];
export type RoomItem = { spot: number; thing: RoomThing; colour: RoomColour };
export type RoomQuestion = { kind: 'colour'; thing: RoomThing; answer: RoomColour; choices: readonly RoomColour[] } | { kind: 'thing'; answer: RoomThing; choices: readonly RoomThing[] };
export type Room = { before: readonly RoomItem[]; after: readonly RoomItem[]; changed: readonly number[]; questions: readonly [RoomQuestion, RoomQuestion] };

export const roomSizes: Record<LogicDifficulty, { things: number; changes: number }> = {
  easy: { things: 6, changes: 1 }, medium: { things: 9, changes: 2 }, hard: { things: 12, changes: 3 },
};
// Which of the twelve places in the room are used at each level.
const spots: Record<LogicDifficulty, readonly number[]> = {
  easy: [1, 2, 4, 7, 9, 10], medium: [0, 1, 3, 4, 6, 7, 8, 10, 11], hard: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11],
};

type Random = () => number;
function shuffle<T>(list: readonly T[], random: Random): T[] {
  const out = [...list];
  for (let i = out.length - 1; i > 0; i -= 1) {
    const j = Math.floor(random() * (i + 1));
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}

// Pairs that look alike to some colour-blind children are never swapped for each other.
const alike: readonly (readonly [RoomColour, RoomColour])[] = [['red', 'green'], ['pink', 'white']];
export const easyToTellApart = (a: RoomColour, b: RoomColour) => a !== b && !alike.some(([x, y]) => (a === x && b === y) || (a === y && b === x));

export function createRoom(difficulty: LogicDifficulty, random: Random = Math.random): Room {
  const { changes } = roomSizes[difficulty];
  const things = shuffle(roomThings, random);
  const before = spots[difficulty].map((spot, i): RoomItem => ({ spot, thing: things[i], colour: roomColours[Math.floor(random() * roomColours.length)] }));
  const absent = things.slice(before.length);
  const order = shuffle(before.map((_, i) => i), random);
  const changed = order.slice(0, changes);
  const after = before.map((item, i): RoomItem => {
    if (!changed.includes(i)) return item;
    // From Medium up, one thing is swapped for a new thing. The other changes are new colours.
    if (difficulty !== 'easy' && i === changed[0]) return { ...item, thing: absent[0] };
    return { ...item, colour: shuffle(roomColours.filter((c) => easyToTellApart(c, item.colour)), random)[0] };
  });
  const [first, second] = shuffle(before, random);
  return {
    before, after, changed,
    questions: [
      { kind: 'colour', thing: first.thing, answer: first.colour, choices: shuffle([first.colour, ...shuffle(roomColours.filter((c) => c !== first.colour), random).slice(0, 2)], random) },
      { kind: 'thing', answer: second.thing, choices: shuffle([second.thing, ...absent.slice(-2)], random) },
    ],
  };
}

/** Up to one slip still earns three stars across the three rooms, up to five earns two. */
export function changedStars(slips: number) {
  return slips <= 1 ? 3 : slips <= 5 ? 2 : 1;
}

export function sameItem(a: RoomItem, b: RoomItem) {
  return a.thing === b.thing && a.colour === b.colour;
}
