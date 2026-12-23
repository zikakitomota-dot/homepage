// Music Room: the fifth room of The Wobbly Hotel (Language Arts). The whole activity is in English.
// Part 1 is an action chant: find the move for each line, then stand up and do it all. Part 2 is a short picture story:
// put words on the pictures, say how someone feels, put the story in order, and say if you like it.
// The chants and stories are Zalea Studio's own. Paths, codes and saved progress for every room live in wobbly-hotel.ts.
import { clips as serviceClips, type Clip, type GuestId, type MusicSegmentId } from './wobbly-hotel';
import { clips as breakfastClips } from './breakfast-room';
import audioData from './music-room-audio.json';
import bakeryData from '../games/word-bakery-audio.json';

export type Move = 'clap' | 'stomp' | 'turn' | 'hop' | 'stretch' | 'wave' | 'nod' | 'sit';
export const moves: readonly Move[] = ['clap', 'stomp', 'turn', 'hop', 'stretch', 'wave', 'nod', 'sit'];
export type ChantLine = { id: string; text: string; move: Move; /** How many times to tap. */ beats: number };
export type Chant = { id: string; title: string; lines: readonly ChantLine[] };
export const chants: readonly Chant[] = [
  { id: 'stomp', title: 'The Hotel Stomp', lines: [
    { id: 'stomp-1', text: 'Clap your hands. One, two, three!', move: 'clap', beats: 3 },
    { id: 'stomp-2', text: 'Come on, stomp your feet. Stomp with me!', move: 'stomp', beats: 2 },
    { id: 'stomp-3', text: 'Turn around, round and round!', move: 'turn', beats: 2 },
    { id: 'stomp-4', text: 'Now hop, hop, hop! And then we stop!', move: 'hop', beats: 3 },
  ] },
  { id: 'sleepy', title: 'The Wake-Up Rap', lines: [
    { id: 'sleepy-1', text: 'Stretch up high. Touch the sky!', move: 'stretch', beats: 2 },
    { id: 'sleepy-2', text: 'Wave your hands. Wave bye-bye!', move: 'wave', beats: 2 },
    { id: 'sleepy-3', text: 'Nod your head. One, two, three!', move: 'nod', beats: 3 },
    { id: 'sleepy-4', text: 'Sit back down. Sit with me!', move: 'sit', beats: 2 },
  ] },
];

export type StoryId = 'drum' | 'bag';
/** Things that can be tapped in the pictures. */
export type StoryThing = 'bed' | 'lamp' | 'window' | 'drum' | 'cup' | 'book' | 'sun' | 'jam' | 'bun' | 'egg' | 'bag' | 'hat' | 'flag';
export type StoryPage = { id: string; text: string; who: readonly GuestId[]; night: boolean; things: readonly StoryThing[]; /** The word to put on the picture. */ label?: StoryThing; said?: string };
export type Feeling = 'happy' | 'sad' | 'angry' | 'sleepy';
export type Story = { id: StoryId; title: string; pages: readonly StoryPage[]; feel: { id: string; text: string; who: GuestId; choices: readonly Feeling[]; fits: readonly Feeling[] } };
export const stories: readonly Story[] = [
  { id: 'drum', title: 'Shh, Bear!',
    pages: [
      { id: 'drum-1', text: 'Now it is bedtime. Turtle is in bed.', who: ['turtle'], night: true, things: ['bed', 'lamp', 'window'], label: 'bed', said: 'This is a bed.' },
      { id: 'drum-2', text: 'Boom, boom, boom! Bear has a drum.', who: ['bear'], night: true, things: ['book', 'drum', 'window'], label: 'drum', said: 'This is a drum.' },
      { id: 'drum-3', text: 'Oh no! Turtle cannot sleep.', who: ['turtle'], night: true, things: ['bed', 'drum'] },
      { id: 'drum-4', text: 'Bear stops. Good night, Turtle!', who: ['turtle', 'bear'], night: true, things: ['cup', 'bed', 'window'], label: 'cup', said: 'This is a cup.' },
    ],
    // Sad and angry both make sense when a drum keeps you awake.
    feel: { id: 'feel-turtle', text: 'How does Turtle feel?', who: 'turtle', choices: ['happy', 'sad', 'angry'], fits: ['sad', 'angry'] } },
  { id: 'bag', title: 'Where Is the Bag?',
    pages: [
      { id: 'bag-1', text: 'It is morning, and Bird wakes up.', who: ['bird'], night: false, things: ['bed', 'sun', 'lamp'], label: 'sun', said: 'This is the sun.' },
      { id: 'bag-2', text: 'Bird eats bread and jam. Yum, yum!', who: ['bird'], night: false, things: ['jam', 'cup', 'bun'], label: 'jam', said: 'This is jam.' },
      { id: 'bag-3', text: 'Oh no! Where is the school bag?', who: ['bird'], night: false, things: ['window', 'hat'] },
      { id: 'bag-4', text: 'Bear has the bag. Thank you, Bear!', who: ['bird', 'bear'], night: false, things: ['flag', 'bag', 'sun'], label: 'bag', said: 'This is a bag.' },
    ],
    feel: { id: 'feel-bird', text: 'How does Bird feel?', who: 'bird', choices: ['happy', 'sad', 'sleepy'], fits: ['sad'] } },
];
export const likeQuestion = { id: 'like-story', text: 'Do you like the story?' } as const;

export type MusicRound =
  | { kind: 'chant'; chant: Chant; line: ChantLine; pads: Move[] }
  | { kind: 'perform'; chant: Chant }
  | { kind: 'things'; story: Story; page: StoryPage }
  | { kind: 'feelings'; story: Story; page: StoryPage }
  | { kind: 'order'; story: Story; cards: StoryPage[] }
  | { kind: 'like'; story: Story };
export const segmentOfRound = (r: MusicRound): MusicSegmentId => (r.kind === 'perform' ? 'chant' : r.kind === 'like' ? 'feelings' : r.kind);

type Rand = () => number;
function shuffle<T>(list: readonly T[], rand: Rand): T[] {
  const a = list.slice();
  for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rand() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
  return a;
}
/** One show: a chant line by line, the whole chant, a story, its order and a last word on it. `last` is the show just finished. */
export function createShow(rand: Rand = Math.random, last?: MusicRound[] | null): MusicRound[] {
  const old = last?.flatMap((r) => (r.kind === 'perform' ? [r.chant.id] : r.kind === 'like' ? [r.story.id] : [])) ?? [];
  const chant = shuffle(chants.filter((c) => !old.includes(c.id)), rand)[0], story = shuffle(stories.filter((s) => !old.includes(s.id)), rand)[0];
  const pads = shuffle(chant.lines.map((l) => l.move), rand);
  // Three pictures are enough to put in order; the third page is the one the feelings question used.
  const right = [story.pages[0], story.pages[1], story.pages[3]];
  let cards = shuffle(right, rand);
  if (cards.every((c, i) => c === right[i])) cards = [...cards].reverse();
  return [
    ...chant.lines.map((line): MusicRound => ({ kind: 'chant', chant, line, pads })), { kind: 'perform', chant },
    ...story.pages.map((page): MusicRound => (page.label ? { kind: 'things', story, page } : { kind: 'feelings', story, page })),
    { kind: 'order', story, cards }, { kind: 'like', story },
  ];
}
/** The order cards, first to last. */
export const inOrder = (cards: readonly StoryPage[]) => [...cards].sort((a, b) => a.id.localeCompare(b.id));

export const clips = audioData.clips as readonly Clip[];
const clipPaths = Object.fromEntries([...serviceClips, ...breakfastClips, ...clips].map((c) => [c.id, c.path])) as Record<string, string>;
const bakery = Object.fromEntries((bakeryData.clips as readonly Clip[]).map((c) => [c.id, c.path])) as Record<string, string>;
export const clipFor = (id: string): string => clipPaths[id];
/** “This is a drum.” comes from Breakfast Room or Word Bakery, already recorded there. */
export const labelClip = (page: StoryPage): string => (page.label === 'bed' || page.label === 'sun' ? bakery[page.label] : clipPaths[`word-${page.label}`]);
/** Everything that needs a new recording, with the exact words it must say. */
export const clipTexts: Record<string, string> = Object.fromEntries([
  ...chants.flatMap((c) => c.lines.map((l) => [l.id, l.text])), ...stories.flatMap((s) => [...s.pages.map((p) => [p.id, p.text]), [s.feel.id, s.feel.text]]), [likeQuestion.id, likeQuestion.text],
]);
