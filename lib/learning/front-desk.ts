// Front Desk: the third open room of The Wobbly Hotel (2.0 Speaking Skill). The whole activity is in English.
// The child picks what to say, hears it, then says it out loud. Nothing is recorded, typed or sent, so a grown-up
// listens. Paths, SP codes and saved progress for every room live in wobbly-hotel.ts.
import { guests, type Clip, type DeskSegmentId, type GuestId } from './wobbly-hotel';
import audioData from './front-desk-audio.json';

/** Everything the child can choose to say, by clip id. */
export const says = {
  'say-morning': 'Good morning!', 'say-night': 'Good night!', 'say-welcome': 'You’re welcome.', 'say-thanks': 'Thank you!',
  'say-yes': 'Yes, please.', 'say-bye': 'Goodbye!', 'say-sorry': 'I am sorry.', 'say-fine': 'I am very well, thank you.',
  'say-understand': 'Sorry, I don’t understand.', 'say-again': 'Please say that again.',
  'ask-name': 'What is your name?', 'ask-age': 'How old are you?', 'ask-wake': 'What time do you wake up?', 'ask-food': 'What food do you like?',
  'tuppy-name': 'My name is Tuppy.', 'tuppy-age': 'I am six years old.', 'tuppy-wake': 'I wake up at six o’clock.',
  'tuppy-breakfast': 'I eat bread and jam.', 'tuppy-school': 'I go to school by bus.', 'tuppy-food': 'I like bananas.',
} as const;
export type SayId = keyof typeof says;

export type Prop = 'sun' | 'moon' | 'key' | 'apple' | 'banana' | 'suitcase' | 'bag';
type Polite = { id: string; line: string; reply: SayId; wrong: readonly [SayId, SayId]; prop?: Prop };
/** The wrong replies are polite words too, but never ones that would also fit. */
export const politeTalks: readonly Polite[] = [
  { id: 'guest-morning', line: 'Hello! Good morning!', reply: 'say-morning', wrong: ['say-bye', 'say-sorry'], prop: 'sun' },
  { id: 'guest-night', line: 'I am going to bed. Good night!', reply: 'say-night', wrong: ['say-morning', 'say-yes'], prop: 'moon' },
  { id: 'guest-key', line: 'Thank you for the key.', reply: 'say-welcome', wrong: ['say-sorry', 'say-morning'], prop: 'key' },
  { id: 'guest-gift', line: 'This apple is for you.', reply: 'say-thanks', wrong: ['say-sorry', 'say-night'], prop: 'apple' },
  { id: 'guest-offer', line: 'Would you like a banana?', reply: 'say-yes', wrong: ['say-welcome', 'say-night'], prop: 'banana' },
  { id: 'guest-leave', line: 'I am going home now. Goodbye!', reply: 'say-bye', wrong: ['say-morning', 'say-yes'], prop: 'suitcase' },
  { id: 'guest-bag', line: 'Oh no! You dropped my bag.', reply: 'say-sorry', wrong: ['say-thanks', 'say-yes'], prop: 'bag' },
  { id: 'guest-how', line: 'How are you?', reply: 'say-fine', wrong: ['say-bye', 'say-welcome'] },
];

/** Tuppy answers first; then the child finishes the same sentence about themselves. */
type About = { id: string; line: string; reply: SayId; mine: string; /** Too close to be a fair wrong answer. */ skip?: SayId };
export const aboutTalks: readonly About[] = [
  { id: 'ask-name', line: 'What is your name?', reply: 'tuppy-name', mine: 'My name is …' },
  { id: 'ask-age', line: 'How old are you?', reply: 'tuppy-age', mine: 'I am … years old.' },
  { id: 'ask-wake', line: 'What time do you wake up?', reply: 'tuppy-wake', mine: 'I wake up at …' },
  { id: 'ask-breakfast', line: 'What do you eat for breakfast?', reply: 'tuppy-breakfast', mine: 'I eat …', skip: 'tuppy-food' },
  { id: 'ask-school', line: 'How do you go to school?', reply: 'tuppy-school', mine: 'I go to school by …' },
  { id: 'ask-food', line: 'What food do you like?', reply: 'tuppy-food', mine: 'I like …', skip: 'tuppy-breakfast' },
];

/** The guest's hotel card. Each question fills one line. */
export const cardLines = [
  { id: 'card-name', label: 'Name', ask: 'ask-name', line: 'My name is Sam.', fill: 'Sam' },
  { id: 'card-age', label: 'Age', ask: 'ask-age', line: 'I am seven years old.', fill: '7' },
  { id: 'card-wake', label: 'Wakes up', ask: 'ask-wake', line: 'I wake up at seven o’clock.', fill: '7 o’clock' },
  { id: 'card-food', label: 'Likes', ask: 'ask-food', line: 'I like fish.', fill: 'fish' },
] as const;
export type CardLine = (typeof cardLines)[number];
export const mumble = 'Mmf mmf mmf?';
export const mumbleClear = { id: 'guest-where', line: 'Where is my key?' } as const;

export type DeskRound =
  | { kind: 'polite'; guest: GuestId; talk: Polite; choices: SayId[]; answer: SayId }
  | { kind: 'me'; guest: GuestId; talk: About; choices: SayId[]; answer: SayId }
  | { kind: 'ask'; guest: GuestId; line: CardLine; choices: SayId[]; answer: SayId }
  | { kind: 'help'; guest: GuestId; choices: SayId[]; answer: SayId };
export const segmentOfRound = (r: DeskRound): DeskSegmentId => r.kind;

type Rand = () => number;
function shuffle<T>(list: readonly T[], rand: Rand): T[] {
  const a = list.slice();
  for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rand() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
  return a;
}
const pick = <T,>(list: readonly T[], n: number, rand: Rand) => shuffle(list, rand).slice(0, n);

/** One morning at the desk: four polite talks, three questions about you, three questions to ask, one muddled guest. */
export function createDeskDay(rand: Rand = Math.random, lastGuest?: GuestId | null): DeskRound[] {
  const who = shuffle(guests.map((g) => g.id), rand);
  if (lastGuest && who[0] === lastGuest) who.push(who.shift()!);
  const answers = aboutTalks.map((a) => a.reply);
  const asks = cardLines.map((c) => c.ask as SayId);
  const lines = pick(cardLines, 3, rand).sort((a, b) => cardLines.indexOf(a) - cardLines.indexOf(b));
  const help = pick(['say-understand', 'say-again'] as const, 1, rand)[0];
  return [
    ...pick(politeTalks, 4, rand).map((talk, i): DeskRound => ({ kind: 'polite', guest: who[i % who.length], talk, answer: talk.reply, choices: shuffle([talk.reply, ...talk.wrong], rand) })),
    ...pick(aboutTalks, 3, rand).map((talk, i): DeskRound => ({ kind: 'me', guest: who[(i + 1) % who.length], talk, answer: talk.reply, choices: shuffle([talk.reply, ...pick(answers.filter((x) => x !== talk.reply && x !== talk.skip), 2, rand)], rand) })),
    // One guest fills in one card, so the same face stays for all three questions.
    ...lines.map((line): DeskRound => ({ kind: 'ask', guest: who[0], line, answer: line.ask, choices: shuffle([line.ask, ...pick(asks.filter((x) => x !== line.ask), 2, rand)], rand) })),
    { kind: 'help', guest: who[2], answer: help, choices: shuffle([help, ...pick(['say-night', 'say-yes', 'say-fine', 'say-welcome'] as const, 2, rand)], rand) },
  ];
}

export const clips = audioData.clips as readonly Clip[];
const clipPaths = Object.fromEntries(clips.map((c) => [c.id, c.path])) as Record<string, string>;
export const sayClip = (id: SayId): string => clipPaths[id];
/** What the guest says first, if anything can be understood. */
export const openingClip = (r: DeskRound): string | null => (r.kind === 'polite' || r.kind === 'me' ? clipPaths[r.talk.id] : null);
/** The right words, then the guest's answer to them. */
export const winClips = (r: DeskRound): string[] => [clipPaths[r.answer], ...(r.kind === 'ask' ? [clipPaths[r.line.id]] : r.kind === 'help' ? [clipPaths[mumbleClear.id]] : [])];
/** Everything that needs a recording, with the exact words it must say. */
export const clipTexts: Record<string, string> = Object.fromEntries([
  ...Object.entries(says), ...politeTalks.map((t) => [t.id, t.line]), ...aboutTalks.map((t) => [t.id, t.line]), ...cardLines.map((c) => [c.id, c.line]), [mumbleClear.id, mumbleClear.line],
]);
