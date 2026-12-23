// Post Room: the fourth room of The Wobbly Hotel (4.0 Writing Skill). The whole activity is in English.
// Part 1 traces letters, part 2 stamps capital letters on envelopes, part 3 types a word from memory, part 4 builds a
// postcard message, and the last postcard is about the child. Nothing the child chooses there is kept or sent.
// Paths, SP codes and saved progress for every room live in wobbly-hotel.ts.
import { clips as serviceClips, type Clip, type PostSegmentId } from './wobbly-hotel';
import { clips as deskClips } from './front-desk';
import audioData from './post-room-audio.json';

// ---- Part 1. Letters on a 100 x 124 sheet: tall letters start at 15, small ones at 46; the line is at 90.
/** Each stroke is one path, drawn in the order and direction children are taught to write it. */
export const letters = {
  a: ['M72 52C62 40 28 42 28 68C28 94 62 96 72 78', 'M72 46V90'],
  t: ['M48 22V78Q48 92 66 88', 'M30 46H66'],
  s: ['M68 54C60 42 34 42 34 56C34 70 68 64 68 78C68 94 38 94 30 80'],
  m: ['M20 46V90', 'M20 60C24 42 50 40 50 62V90', 'M50 62C54 42 80 40 80 62V90'],
  b: ['M30 15V90', 'M30 60C40 40 74 42 74 68C74 94 40 96 30 78'],
  p: ['M30 46V116', 'M30 60C40 40 74 42 74 68C74 94 40 96 30 78'],
  A: ['M50 15L20 90', 'M50 15L80 90', 'M31 64H69'],
  T: ['M50 15V90', 'M18 15H82'],
  S: ['M72 30C62 10 28 12 28 34C28 56 74 48 74 70C74 94 34 96 24 76'],
  M: ['M20 15V90', 'M20 15L50 62L80 15', 'M80 15V90'],
  B: ['M28 15V90', 'M28 15C80 12 80 50 28 50', 'M28 50C90 48 88 92 28 90'],
  P: ['M28 15V90', 'M28 15C84 12 84 56 28 54'],
} as const;
export type LetterId = keyof typeof letters;
export const letterIds = Object.keys(letters) as LetterId[];
export const isCapital = (l: string) => l !== l.toLowerCase();

export type Point = { x: number; y: number };
/** How near the finger must be to draw, and how far off the path makes a blot. In sheet units. */
export const NEAR = 15, FAR = 30;
const gap = (a: Point, b: Point) => Math.hypot(a.x - b.x, a.y - b.y);
/** Moves the ink along the stroke as the finger goes by. `at` is the last point reached, or -1 before the start. */
export function trace(path: readonly Point[], at: number, from: Point, to: Point): { at: number; blot: boolean } {
  const steps = Math.max(1, Math.ceil(gap(from, to) / 3));
  for (let s = 1; s <= steps; s++) {
    const p = { x: from.x + ((to.x - from.x) * s) / steps, y: from.y + ((to.y - from.y) * s) / steps };
    while (at + 1 < path.length && gap(path[at + 1], p) <= NEAR) at += 1;
    if (at >= path.length - 1) return { at, blot: false };
    if (at >= 0 && gap(path[at], p) > FAR && gap(path[at + 1], p) > FAR) return { at, blot: true };
  }
  return { at, blot: false };
}

// ---- Part 2. Everything is written small; the names need a capital.
export type Envelope = { id: string; to: string; town: string };
export const envelopes: readonly Envelope[] = [
  { id: 'siti', to: 'siti', town: 'ipoh' }, { id: 'ravi', to: 'ravi', town: 'penang' }, { id: 'mei-ling', to: 'mei ling', town: 'melaka' },
  { id: 'friend-sam', to: 'my friend sam', town: 'johor' }, { id: 'cat-tompok', to: 'my cat tompok', town: 'klang' }, { id: 'aunt-lina', to: 'lina', town: 'kuching' },
];
const small = ['my', 'friend', 'cat'];
export type Spot = { key: string; letter: string; capital: boolean };
/** The envelope as lines of words of letters, each letter marked if it must be a capital. */
export const envelopeLines = (e: Envelope): { label: string; words: Spot[][] }[] => ([['To', e.to], ['Town', e.town]] as const).map(([label, text]) => ({
  label, words: text.split(' ').map((w, n) => w.split('').map((letter, i) => ({ key: `${label}-${n}-${i}`, letter, capital: i === 0 && !small.includes(w) }))),
}));

// ---- Part 3. Look at the word, cover it, then type it. Each sentence has a clip from another room.
export type Typed = { word: string; before: string; after: string; clip: string };
export const typedWords: readonly Typed[] = [
  { word: 'go', before: 'I', after: 'to school by bus.', clip: 'tuppy-school' },
  { word: 'my', before: 'Where is', after: 'key?', clip: 'guest-where' },
  { word: 'am', before: 'I', after: 'six years old.', clip: 'tuppy-age' },
  { word: 'the', before: 'Open', after: 'box, please.', clip: 'action-box' },
  { word: 'and', before: 'I eat bread', after: 'jam.', clip: 'tuppy-breakfast' },
  { word: 'you', before: 'How are', after: '?', clip: 'guest-how' },
  { word: 'old', before: 'How', after: 'are you?', clip: 'ask-age' },
  { word: 'name', before: 'What is your', after: '?', clip: 'ask-name' },
  { word: 'like', before: 'I', after: 'fish.', clip: 'card-food' },
];
export const typedSentence = (t: Typed) => `${t.before} ${t.word}${/^\W/.test(t.after) ? '' : ' '}${t.after}`;

// ---- Part 4. Strips of paper to put in order: a capital letter starts the message and a full stop ends it.
export const messages = [
  { id: 'msg-room', text: 'My room is big.' }, { id: 'msg-fish', text: 'I can see a fish.' }, { id: 'msg-hotel', text: 'We are at the hotel.' },
  { id: 'msg-friend', text: 'You are my friend.' }, { id: 'msg-pool', text: 'I swim in the pool.' },
] as const;
export type Message = (typeof messages)[number];
export const strips = (m: Message) => m.text.split(' ');

/** The child's own postcard. Any choice is right. */
export const aboutMe = [
  { id: 'age', start: 'I am', end: 'years old.', choices: ['5', '6', '7', '8'] },
  { id: 'like', start: 'I like', end: '.', choices: ['fish', 'bananas', 'books', 'hats'] },
  { id: 'feel', start: 'I am', end: '.', choices: ['happy', 'hungry', 'sleepy'] },
] as const;

export type PostRound =
  | { kind: 'letters'; letter: LetterId }
  | { kind: 'names'; envelope: Envelope }
  | { kind: 'spelling'; typed: Typed; keys: string[] }
  | { kind: 'messages'; message: Message; strips: string[] }
  | { kind: 'me' };
export const segmentOfRound = (r: PostRound): PostSegmentId => (r.kind === 'me' ? 'messages' : r.kind);

type Rand = () => number;
function shuffle<T>(list: readonly T[], rand: Rand): T[] {
  const a = list.slice();
  for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rand() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
  return a;
}
const pick = <T,>(list: readonly T[], n: number, rand: Rand) => shuffle(list, rand).slice(0, n);
const spareKeys = 'abdeghiklmnoprstuwy'.split('');

/** One post day: three letters, two envelopes, three words, two messages and the child's own postcard. */
export function createPostDay(rand: Rand = Math.random): PostRound[] {
  const capitals = letterIds.filter(isCapital), lower = letterIds.filter((l) => !isCapital(l));
  const [first, third] = pick(lower, 2, rand);
  const second = pick(capitals.filter((l) => l.toLowerCase() !== first && l.toLowerCase() !== third), 1, rand)[0];
  // The second envelope has words that stay small, so the first letter of a word is not always the answer.
  const tricky = envelopes.filter((e) => e.to.startsWith('my ')), plain = envelopes.filter((e) => !tricky.includes(e));
  const short = typedWords.filter((t) => t.word.length === 2), long = typedWords.filter((t) => t.word.length > 2);
  return [
    ...[first, second, third].map((letter): PostRound => ({ kind: 'letters', letter })),
    ...[...pick(plain, 1, rand), ...pick(tricky, 1, rand)].map((envelope): PostRound => ({ kind: 'names', envelope })),
    ...[...pick(short, 1, rand), ...pick(long, 2, rand)].map((typed): PostRound => {
      const own = Array.from(new Set(typed.word));
      return { kind: 'spelling', typed, keys: [...own, ...pick(spareKeys.filter((k) => !own.includes(k)), 8 - own.length, rand)].sort() };
    }),
    ...pick(messages, 2, rand).map((message): PostRound => {
      const right = strips(message);
      let mixed = shuffle(right, rand);
      if (mixed.join(' ') === message.text) mixed = [...mixed].reverse(); // never already in order
      return { kind: 'messages', message, strips: mixed };
    }),
    { kind: 'me' },
  ];
}

export const clips = audioData.clips as readonly Clip[];
const clipPaths = Object.fromEntries([...serviceClips, ...deskClips, ...clips].map((c) => [c.id, c.path])) as Record<string, string>;
/** What is read aloud when a round is finished. */
export const roundClip = (r: PostRound): string | null => (r.kind === 'spelling' ? clipPaths[r.typed.clip] : r.kind === 'messages' ? clipPaths[r.message.id] : null);
/** Everything that needs a new recording, with the exact words it must say. */
export const clipTexts: Record<string, string> = Object.fromEntries(messages.map((m) => [m.id, m.text]));
