// Lost and Found: the sixth room of The Wobbly Hotel (Language Awareness). The whole activity is in English.
// Part 1 looks for things with a torch (in, on, under), part 2 sets the dials on a tag machine that makes exactly what
// the tag says, part 3 gives each thing to its owner (my, his, her, their).
// Paths, codes and saved progress for every room live in wobbly-hotel.ts.
import { clips as serviceClips, type Clip, type Colour, type ItemKind, type LostSegmentId } from './wobbly-hotel';
import { clips as breakfastClips } from './breakfast-room';
import audioData from './lost-and-found-audio.json';

export type Place = 'in' | 'on' | 'under';
export type Furniture = 'bed' | 'table' | 'box';
export type Spot = `${Place}-${Furniture}`;
/** Six places to look. Nothing goes under the box: it sits on the floor. */
export const spots: readonly Spot[] = ['on-bed', 'under-bed', 'on-table', 'under-table', 'on-box', 'in-box'];
export const spotWords = (s: Spot) => s.replace('-', ' the ');
export type Find = { id: string; text: string; thing: ItemKind; spot: Spot };
export const finds: readonly Find[] = [
  { id: 'find-sock', text: 'My sock is under the bed.', thing: 'sock', spot: 'under-bed' },
  { id: 'find-hat', text: 'My hat is on the bed.', thing: 'hat', spot: 'on-bed' },
  { id: 'find-book', text: 'My book is in the box.', thing: 'book', spot: 'in-box' },
  { id: 'find-umbrella', text: 'My umbrella is on the box.', thing: 'umbrella', spot: 'on-box' },
  { id: 'find-cup', text: 'My cup is on the table.', thing: 'cup', spot: 'on-table' },
  { id: 'find-ball', text: 'My ball is under the table.', thing: 'ball', spot: 'under-table' },
];
/** Asked by a guest; the child can see the thing and says where it is. The clips are Room Service's. */
export const wheres = [
  { id: 'question-hat', text: 'I am cold. Where is my hat?', thing: 'hat' }, { id: 'question-umbrella', text: 'It is raining. Where is my umbrella?', thing: 'umbrella' },
  { id: 'question-banana', text: 'I am hungry. Where is my banana?', thing: 'banana' }, { id: 'question-book', text: 'It is bedtime. Where is my book?', thing: 'book' },
] as const satisfies readonly { id: string; text: string; thing: ItemKind }[];
export type Where = (typeof wheres)[number];
export const places: readonly Place[] = ['in', 'on', 'under'];

/** What is on the machine's tray. */
export type Made = { kind: ItemKind; colour: Colour; size: 'big' | 'small'; count: 1 | 3 };
/** Fixed words, or a dial with its choices. `picks` is what each dial must show. */
export type Tag = { id: string; clip: string; parts: readonly (string | readonly string[])[]; picks: readonly string[]; want: Made };
export const tags: readonly Tag[] = [
  { id: 'umbrella', clip: 'tag-umbrella', parts: ['This is', ['a', 'an'], ['umbrella', 'hat', 'cup'], '.'], picks: ['an', 'umbrella'], want: { kind: 'umbrella', colour: 'red', size: 'big', count: 1 } },
  { id: 'apple', clip: 'tag-apple', parts: ['This is', ['a', 'an'], ['banana', 'apple', 'egg'], '.'], picks: ['an', 'apple'], want: { kind: 'apple', colour: 'red', size: 'big', count: 1 } },
  { id: 'hat', clip: 'word-hat', parts: ['This is', ['an', 'a'], ['apple', 'hat', 'egg'], '.'], picks: ['a', 'hat'], want: { kind: 'hat', colour: 'blue', size: 'big', count: 1 } },
  { id: 'cup', clip: 'word-cup', parts: ['This is', ['an', 'a'], ['umbrella', 'cup', 'apple'], '.'], picks: ['a', 'cup'], want: { kind: 'cup', colour: 'green', size: 'big', count: 1 } },
  { id: 'big-hat', clip: 'tag-big-hat', parts: ['This is a', ['small', 'big'], ['blue', 'red', 'green'], 'hat.'], picks: ['big', 'red'], want: { kind: 'hat', colour: 'red', size: 'big', count: 1 } },
  { id: 'small-ball', clip: 'tag-small-ball', parts: ['This is a', ['big', 'small'], ['red', 'yellow', 'blue'], 'ball.'], picks: ['small', 'blue'], want: { kind: 'ball', colour: 'blue', size: 'small', count: 1 } },
  { id: 'socks', clip: 'tag-socks', parts: ['The', ['sock', 'socks'], ['is', 'are'], ['red', 'green', 'blue'], '.'], picks: ['socks', 'are', 'green'], want: { kind: 'sock', colour: 'green', size: 'small', count: 3 } },
  { id: 'book', clip: 'tag-book', parts: ['The', ['books', 'book'], ['are', 'is'], ['green', 'blue', 'yellow'], '.'], picks: ['book', 'is', 'yellow'], want: { kind: 'book', colour: 'yellow', size: 'small', count: 1 } },
];
export const dials = (t: Tag) => t.parts.filter((p): p is readonly string[] => typeof p !== 'string');
export function tagText(t: Tag, set: readonly string[]): string {
  let n = 0;
  return t.parts.map((p) => (typeof p === 'string' ? p : set[n++])).join(' ').replace(' .', '.');
}
const colours: readonly string[] = ['red', 'blue', 'yellow', 'green'];
const usual: Partial<Record<ItemKind, Colour>> = { apple: 'red', banana: 'yellow', egg: 'yellow', umbrella: 'red', hat: 'blue', cup: 'green' };
/** The machine makes just what the dials say, however silly. */
export function make(t: Tag, set: readonly string[]): Made {
  const made: Made = { ...t.want };
  dials(t).forEach((choices, i) => {
    const word = set[i];
    if (word === 'big' || word === 'small') made.size = word;
    else if (colours.includes(word)) made.colour = word as Colour;
    else if (choices.includes(`${word}s`)) made.count = 1;
    else if (word.endsWith('s') && choices.includes(word.slice(0, -1))) made.count = 3;
    else if (usual[word as ItemKind]) { made.kind = word as ItemKind; made.colour = usual[word as ItemKind]!; }
  });
  return made;
}
/** Two small words must agree with the noun: a or an, is or are. Null when they do. */
export function clash(t: Tag, set: readonly string[]): 'article' | 'verb' | null {
  const text = tagText(t, set);
  const article = text.match(/\b(an?) (\w)/);
  if (article && (article[1] === 'an') !== 'aeiou'.includes(article[2])) return 'article';
  const verb = text.match(/^The (\w+) (is|are)/);
  return verb && verb[1].endsWith('s') !== (verb[2] === 'are') ? 'verb' : null;
}

export type OwnerId = 'tuppy' | 'bear' | 'bird' | 'turtles';
export const owners: readonly { id: OwnerId; name: string; pronoun: string; word: string }[] = [
  { id: 'tuppy', name: 'Tuppy', pronoun: 'I', word: 'my' }, { id: 'bear', name: 'Mr Bear', pronoun: 'he', word: 'his' },
  { id: 'bird', name: 'Mrs Bird', pronoun: 'she', word: 'her' }, { id: 'turtles', name: 'The turtles', pronoun: 'they', word: 'their' },
];
export type Owned = { id: string; text: string; owner: OwnerId; thing: ItemKind | 'box'; };
/** Tuppy is the one speaking, so “my” is Tuppy's. */
export const owned: readonly Owned[] = [
  { id: 'my-hat', text: 'This is my hat.', owner: 'tuppy', thing: 'hat' }, { id: 'my-cup', text: 'This is my cup.', owner: 'tuppy', thing: 'cup' },
  { id: 'his-book', text: 'This is his book.', owner: 'bear', thing: 'book' }, { id: 'his-sock', text: 'This is his sock.', owner: 'bear', thing: 'sock' },
  { id: 'her-umbrella', text: 'This is her umbrella.', owner: 'bird', thing: 'umbrella' }, { id: 'her-ball', text: 'This is her ball.', owner: 'bird', thing: 'ball' },
  { id: 'their-fish', text: 'This is their fish.', owner: 'turtles', thing: 'fish' }, { id: 'their-box', text: 'This is their box.', owner: 'turtles', thing: 'box' },
];

export type LostRound =
  | { kind: 'find'; find: Find; /** What jumps out of the wrong places. */ silly: Record<string, ItemKind> }
  | { kind: 'where'; where: Where; spot: Spot }
  | { kind: 'tag'; tag: Tag }
  | { kind: 'owner'; owned: Owned };
export const segmentOfRound = (r: LostRound): LostSegmentId => (r.kind === 'tag' ? 'tags' : r.kind === 'owner' ? 'owners' : 'places');

type Rand = () => number;
function shuffle<T>(list: readonly T[], rand: Rand): T[] {
  const a = list.slice();
  for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rand() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
  return a;
}
const one = <T,>(list: readonly T[], rand: Rand) => shuffle(list, rand)[0];

/** One tidy-up: three things to find, two to say where, four tags and one thing for each owner. */
export function createTidyUp(rand: Rand = Math.random): LostRound[] {
  // One thing in each kind of place, so in, on and under all come up.
  const found = shuffle([finds.find((f) => f.spot === 'in-box')!, one(finds.filter((f) => f.spot.startsWith('on-')), rand), one(finds.filter((f) => f.spot.startsWith('under-')), rand)], rand);
  const [p1, p2] = shuffle(places, rand);
  const asked = shuffle(wheres, rand);
  const byId = (...ids: string[]) => one(tags.filter((t) => ids.includes(t.id)), rand);
  return [
    ...found.map((find): LostRound => {
      const others = shuffle((['apple', 'banana', 'egg', 'fish', 'hat', 'cup', 'ball', 'sock'] as ItemKind[]).filter((k) => k !== find.thing), rand);
      return { kind: 'find', find, silly: Object.fromEntries(spots.filter((s) => s !== find.spot).map((s, i) => [s, others[i]])) };
    }),
    ...[p1, p2].map((place, i): LostRound => ({ kind: 'where', where: asked[i], spot: one(spots.filter((s) => s.startsWith(place + '-')), rand) })),
    ...[...shuffle([byId('umbrella', 'apple'), byId('hat', 'cup')], rand), byId('big-hat', 'small-ball'), byId('socks', 'book')].map((tag): LostRound => ({ kind: 'tag', tag })),
    ...shuffle(owners, rand).map((o): LostRound => ({ kind: 'owner', owned: one(owned.filter((x) => x.owner === o.id), rand) })),
  ];
}

export const clips = audioData.clips as readonly Clip[];
const clipPaths = Object.fromEntries([...serviceClips, ...breakfastClips, ...clips].map((c) => [c.id, c.path])) as Record<string, string>;
export const roundClip = (r: LostRound): string => clipPaths[r.kind === 'find' ? r.find.id : r.kind === 'where' ? r.where.id : r.kind === 'tag' ? r.tag.clip : r.owned.id];
/** Everything that needs a new recording, with the exact words it must say. */
export const clipTexts: Record<string, string> = Object.fromEntries([
  ...finds.map((f) => [f.id, f.text]), ...tags.filter((t) => t.clip.startsWith('tag-')).map((t) => [t.clip, tagText(t, t.picks)]), ...owned.map((o) => [o.id, o.text]),
]);
