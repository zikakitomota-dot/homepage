// The Wobbly Hotel: the Bahasa Inggeris Tahun 1 (SK) world. One room per area of the KP2027 Dokumen Kurikulum:
// the four skills, Language Arts and Language Awareness. Room Service (1.0 Listening) has its content in this file; the
// others have their own: front-desk.ts, breakfast-room.ts, post-room.ts, music-room.ts and lost-and-found.ts. Progress for every room lives here.
// The activity is in English, because that is the skill being taught; text for grown-ups switches between BM and EN.
import { bi, type Bi } from './lang';
import { malaysiaCurriculumPath } from './curriculum';
import audioData from './room-service-audio.json';

export const hotelPath = malaysiaCurriculumPath + '/primary/tahun-1/bahasa-inggeris';
export const roomServicePath = hotelPath + '/room-service';
export const frontDeskPath = hotelPath + '/front-desk';
export const breakfastRoomPath = hotelPath + '/breakfast-room';
export const postRoomPath = hotelPath + '/post-room';
export const musicRoomPath = hotelPath + '/music-room';
export const lostAndFoundPath = hotelPath + '/lost-and-found';
export const hotelRoutes = [hotelPath, roomServicePath, frontDeskPath, breakfastRoomPath, postRoomPath, musicRoomPath, lostAndFoundPath] as const;

export const dokumenInggeris = { title: 'Dokumen Kurikulum Bahasa Inggeris Sekolah Kebangsaan Tahun 1', publisher: 'Kementerian Pendidikan Malaysia', edition: 'Kurikulum Persekolahan 2027' };

export type RoomId = 'service' | 'desk' | 'breakfast' | 'post' | 'music' | 'lost';
/** What each storey of the hotel is made of. */
export type Storey = 'teapot' | 'suitcase' | 'toaster' | 'postbox' | 'drum' | 'boot';
export type Room = { id: RoomId; name: string; storey: Storey; skill: Bi; area: string; route: string };
/** Six rooms, in the order of the curriculum document. Room names stay in English in both languages. */
export const rooms: readonly Room[] = [
  { id: 'service', name: 'Room Service', storey: 'teapot', skill: bi('Mendengar', 'Listening'), area: '1.0 Listening Skill', route: roomServicePath },
  { id: 'desk', name: 'Front Desk', storey: 'suitcase', skill: bi('Bertutur', 'Speaking'), area: '2.0 Speaking Skill', route: frontDeskPath },
  { id: 'breakfast', name: 'Breakfast Room', storey: 'toaster', skill: bi('Membaca', 'Reading'), area: '3.0 Reading Skill', route: breakfastRoomPath },
  { id: 'post', name: 'Post Room', storey: 'postbox', skill: bi('Menulis', 'Writing'), area: '4.0 Writing Skill', route: postRoomPath },
  { id: 'music', name: 'Music Room', storey: 'drum', skill: bi('Lagu dan cerita', 'Songs and stories'), area: 'Language Arts', route: musicRoomPath },
  { id: 'lost', name: 'Lost and Found', storey: 'boot', skill: bi('Tatabahasa', 'Grammar and words'), area: 'Language Awareness', route: lostAndFoundPath },
];

// ---- Room Service: listen to a guest, then bring the right thing or do the right thing in the room.
export type SegmentId = 'words' | 'instructions' | 'questions';
export type Segment<Id extends string = string> = { id: Id; name: Bi; standards: readonly string[] };
export const serviceSegments: readonly Segment<SegmentId>[] = [
  { id: 'words', name: bi('Perkataan dan nombor', 'Words and numbers'), standards: ['1.2.1', '1.3.1'] },
  { id: 'instructions', name: bi('Arahan mudah', 'Simple instructions'), standards: ['1.2.2'] },
  { id: 'questions', name: bi('Soalan dan pernyataan', 'Questions and statements'), standards: ['1.2.3'] },
];
export const serviceStandards = serviceSegments.flatMap((s) => s.standards);
export type BreakfastSegmentId = 'words' | 'orders' | 'menu';
export const breakfastSegments: readonly Segment<BreakfastSegmentId>[] = [
  { id: 'words', name: bi('Bina perkataan', 'Build a word'), standards: ['3.1.2', '3.1.3', '3.1.4'] },
  { id: 'orders', name: bi('Baca pesanan', 'Read an order'), standards: ['3.3.1'] },
  { id: 'menu', name: bi('Baca menu', 'Read the menu'), standards: ['3.2.1', '3.2.2'] },
];
export type DeskSegmentId = 'polite' | 'me' | 'ask' | 'help';
export const deskSegments: readonly Segment<DeskSegmentId>[] = [
  { id: 'polite', name: bi('Sapaan dan kata sopan', 'Greetings and polite words'), standards: ['2.2.1'] },
  { id: 'me', name: bi('Cerita tentang diri', 'Talk about yourself'), standards: ['2.1.1'] },
  { id: 'ask', name: bi('Tanya tetamu', 'Ask the guest'), standards: ['2.2.2'] },
  { id: 'help', name: bi('Apabila tidak faham', 'When you don’t understand'), standards: ['2.4.1'] },
];

export type PostSegmentId = 'letters' | 'names' | 'spelling' | 'messages';
export const postSegments: readonly Segment<PostSegmentId>[] = [
  { id: 'letters', name: bi('Surih huruf', 'Trace letters'), standards: ['4.1.2'] },
  { id: 'names', name: bi('Huruf besar pada nama', 'Capital letters in names'), standards: ['4.2.1'] },
  { id: 'spelling', name: bi('Eja perkataan', 'Spell a word'), standards: ['4.2.2'] },
  { id: 'messages', name: bi('Susun ayat poskad', 'Build a postcard message'), standards: ['4.2.3', '4.3.3'] },
];
// The document gives Language Arts and Language Awareness a numbered list of content instead of SP codes.
export type MusicSegmentId = 'chant' | 'things' | 'feelings' | 'order';
export const musicSegments: readonly Segment<MusicSegmentId>[] = [
  { id: 'chant', name: bi('Rentak dan gerak', 'Action chant'), standards: ['Arts 5'] },
  { id: 'things', name: bi('Namakan benda dalam cerita', 'Name things in a story'), standards: ['Arts 1'] },
  { id: 'feelings', name: bi('Perasaan dalam cerita', 'Feelings in a story'), standards: ['Arts 2', 'Arts 3'] },
  { id: 'order', name: bi('Susun cerita', 'Put the story in order'), standards: ['Arts 4'] },
];
export type LostSegmentId = 'places' | 'tags' | 'owners';
export const lostSegments: readonly Segment<LostSegmentId>[] = [
  { id: 'places', name: bi('In, on, under', 'In, on, under'), standards: ['Awareness 7', 'Awareness 11'] },
  { id: 'tags', name: bi('A, an, saiz, warna, is dan are', 'A, an, sizes, colours, is and are'), standards: ['Awareness 1', 'Awareness 8', 'Awareness 9'] },
  { id: 'owners', name: bi('My, his, her, their', 'My, his, her, their'), standards: ['Awareness 6'] },
];

export type Colour = 'red' | 'blue' | 'yellow' | 'green';
export type ItemKind = 'apple' | 'banana' | 'egg' | 'fish' | 'umbrella' | 'hat' | 'cup' | 'book' | 'ball' | 'sock';
export type Fixture = 'window' | 'lamp' | 'box';
/** One thing on the tray. A plain colour is the thing's usual one. */
export type Item = { kind: ItemKind; colour: Colour; count: 1 | 2 | 3 | 4 };
export const usualColour: Record<ItemKind, Colour> = { apple: 'red', banana: 'yellow', egg: 'yellow', fish: 'blue', umbrella: 'red', hat: 'blue', cup: 'green', book: 'red', ball: 'yellow', sock: 'blue' };
const plural: Record<ItemKind, string> = { apple: 'apples', banana: 'bananas', egg: 'eggs', fish: 'fish', umbrella: 'umbrellas', hat: 'hats', cup: 'cups', book: 'books', ball: 'balls', sock: 'socks' };
const numberWord = { 1: 'one', 2: 'two', 3: 'three', 4: 'four' } as const;
/** Things that are drawn in any colour, so a colour request always has fair wrong answers. */
export const colourKinds: readonly ItemKind[] = ['hat', 'cup', 'book', 'ball', 'sock'];
export const itemKinds = Object.keys(usualColour) as ItemKind[];
export const itemKey = (i: Item) => `${i.count}-${i.colour}-${i.kind}`;
const one = (kind: ItemKind): Item => ({ kind, colour: usualColour[kind], count: 1 });

export type CallKind = 'bring' | 'count' | 'colour' | 'question' | 'action';
export type Call = { id: string; kind: CallKind; text: string } & ({ item: Item; fixture?: undefined } | { fixture: Fixture; item?: undefined });
const bring = (kind: ItemKind, text: string): Call => ({ id: `bring-${kind}`, kind: 'bring', text, item: one(kind) });
// “Four eggs, please.” sounds like “more eggs” on its own, so four comes in a longer sentence.
const count = (n: 2 | 3 | 4, kind: ItemKind): Call => ({ id: `count-${n}-${kind}`, kind: 'count', text: n === 4 ? `I need four ${plural[kind]}, please.` : `${numberWord[n].charAt(0).toUpperCase() + numberWord[n].slice(1)} ${plural[kind]}, please.`, item: { ...one(kind), count: n } });
const coloured = (colour: Colour, kind: ItemKind, start = 'The'): Call => ({ id: `colour-${colour}-${kind}`, kind: 'colour', text: `${start} ${colour} ${kind}, please.`, item: { kind, colour, count: 1 } });
const ask = (kind: ItemKind, text: string): Call => ({ id: `question-${kind}`, kind: 'question', text, item: one(kind) });
const act = (fixture: Fixture, text: string): Call => ({ id: `action-${fixture}`, kind: 'action', text, fixture });

/** Every request a guest can make. Each has one recorded clip with the same id. */
export const calls: readonly Call[] = [
  bring('apple', 'An apple, please.'), bring('banana', 'A banana, please.'), bring('egg', 'An egg, please.'), bring('fish', 'A fish, please.'),
  bring('umbrella', 'An umbrella, please.'), bring('cup', 'A cup, please.'), bring('book', 'A book, please.'), bring('ball', 'A ball, please.'),
  count(2, 'egg'), count(3, 'apple'), count(4, 'banana'), count(2, 'sock'), count(3, 'ball'), count(4, 'egg'),
  coloured('red', 'hat'), coloured('blue', 'cup', 'I need the'), coloured('green', 'book'), coloured('yellow', 'ball'), coloured('blue', 'sock'), coloured('green', 'hat'),
  ask('hat', 'I am cold. Where is my hat?'), ask('umbrella', 'It is raining. Where is my umbrella?'), ask('banana', 'I am hungry. Where is my banana?'), ask('book', 'It is bedtime. Where is my book?'),
  act('window', 'Open the window, please.'), act('lamp', 'Turn off the lamp, please.'), act('box', 'Open the box, please.'),
];
/** What a guest says back. These have clips too. */
export const replies = { thanks: 'Oh, thank you!', hat: 'Is this a hat?', oops: 'Oh no! Listen again.', night: 'Good night!' } as const;
export type ReplyId = keyof typeof replies;

export type Clip = { id: string; text: string; path: string; approval: string };
export const clips = audioData.clips as readonly Clip[];
const clipPaths = Object.fromEntries(clips.map((c) => [c.id, c.path])) as Record<string, string>;
export const callClip = (call: Call) => clipPaths[call.id];
export const replyClip = (id: ReplyId) => clipPaths[`reply-${id}`];

export function itemName(i: Item, withColour = false): string {
  if (i.count > 1) return `${numberWord[i.count]} ${plural[i.kind]}`;
  return withColour ? `${i.colour} ${i.kind}` : i.kind;
}
export const segmentOf = (kind: CallKind): SegmentId => (kind === 'action' ? 'instructions' : kind === 'question' ? 'questions' : 'words');

export type GuestId = 'bear' | 'turtle' | 'bird' | 'tiger';
export const guests: readonly { id: GuestId; name: string }[] = [{ id: 'bear', name: 'Bear' }, { id: 'turtle', name: 'Turtle' }, { id: 'bird', name: 'Bird' }, { id: 'tiger', name: 'Tiger' }];
export type Request = { call: Call; tray: Item[] };
export type Visit = { guest: GuestId; requests: Request[] };
export const GUESTS_PER_SHIFT = 3;
export const REQUESTS_PER_GUEST = 3;
const plan: readonly (readonly CallKind[])[] = [['bring', 'count', 'action'], ['colour', 'question', 'action'], ['count', 'colour', 'question']];

type Rand = () => number;
function shuffle<T>(list: readonly T[], rand: Rand): T[] {
  const a = [...list];
  for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rand() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
  return a;
}
const pick = <T,>(list: readonly T[], n: number, rand: Rand) => shuffle(list, rand).slice(0, n);

/** Four things for the tray: the right one and three that differ in what the child must listen for. */
export function trayFor(call: Call, rand: Rand): Item[] {
  if (!call.item) return [];
  const want = call.item;
  const others = itemKinds.filter((k) => k !== want.kind);
  let wrong: Item[];
  if (call.kind === 'count') {
    const counts = ([1, 2, 3, 4] as const).filter((n) => n !== want.count);
    const other = pick(others.filter((k) => ['apple', 'banana', 'egg', 'ball', 'sock'].includes(k)), 1, rand)[0];
    wrong = [...pick(counts, 2, rand).map((n) => ({ ...want, count: n })), { ...one(other), count: want.count }];
  } else if (call.kind === 'colour') {
    const colours = (['red', 'blue', 'yellow', 'green'] as const).filter((c) => c !== want.colour);
    const other = pick(colourKinds.filter((k) => k !== want.kind), 1, rand)[0];
    wrong = [...pick(colours, 2, rand).map((c) => ({ ...want, colour: c })), { kind: other, colour: want.colour, count: 1 }];
  } else wrong = pick(others, 3, rand).map(one);
  return shuffle([want, ...wrong], rand);
}

/** One shift: three guests with three requests each, never the same request twice. */
export function createShift(rand: Rand = Math.random, lastGuest?: GuestId | null): Visit[] {
  const order = shuffle(guests.map((g) => g.id), rand);
  // The guest who finished the last shift does not open this one.
  if (lastGuest && order[0] === lastGuest) order.push(order.shift()!);
  const used = new Set<string>();
  return order.slice(0, GUESTS_PER_SHIFT).map((guest, v) => ({
    guest,
    requests: plan[v].map((kind) => {
      const call = pick(calls.filter((c) => c.kind === kind && !used.has(c.id)), 1, rand)[0];
      used.add(call.id);
      return { call, tray: trayFor(call, rand) };
    }),
  }));
}
export const isRight = (call: Call, answer: Item | Fixture) => (typeof answer === 'string' ? call.fixture === answer : !!call.item && itemKey(call.item) === itemKey(answer));
export const shiftStars = (mistakes: number): 1 | 2 | 3 => (mistakes === 0 ? 3 : mistakes <= 3 ? 2 : 1);

// ---- Progress, kept in this browser only.
export const HOTEL_STORAGE_KEY = 'zalea-wobbly-hotel-v1';
export const HOTEL_EVENT = 'zalea-wobbly-hotel-changed';
export type Tally = { correct: number; tries: number };
export type RoomProgress<Id extends string> = { visits: number; bestStars: number; segments: Record<Id, Tally> };
export type DeskProgress = RoomProgress<DeskSegmentId>;
export type BreakfastProgress = RoomProgress<BreakfastSegmentId>;
export type PostProgress = RoomProgress<PostSegmentId>;
export type MusicProgress = RoomProgress<MusicSegmentId>;
export type LostProgress = RoomProgress<LostSegmentId>;
/** The top-level shifts, bestStars and service tallies are Room Service's: it was the only room when version 1 was first
 * saved. Rooms opened later keep theirs under their own key, so older progress still reads as it did. */
export type HotelProgress = { version: 1; keys: RoomId[]; shifts: number; bestStars: number; lastGuest: GuestId | null; service: Record<SegmentId, Tally>; desk: DeskProgress; breakfast: BreakfastProgress; post: PostProgress; music: MusicProgress; lost: LostProgress };
type StorageLike = Pick<Storage, 'getItem' | 'setItem'>;
export const emptyTally = (): Record<SegmentId, Tally> => ({ words: { correct: 0, tries: 0 }, instructions: { correct: 0, tries: 0 }, questions: { correct: 0, tries: 0 } });
export const emptyBreakfastTally = (): Record<BreakfastSegmentId, Tally> => ({ words: { correct: 0, tries: 0 }, orders: { correct: 0, tries: 0 }, menu: { correct: 0, tries: 0 } });
export const emptyDeskTally = (): Record<DeskSegmentId, Tally> => ({ polite: { correct: 0, tries: 0 }, me: { correct: 0, tries: 0 }, ask: { correct: 0, tries: 0 }, help: { correct: 0, tries: 0 } });
const zeros = <Id extends string>(parts: readonly Segment<Id>[]) => Object.fromEntries(parts.map((s) => [s.id, { correct: 0, tries: 0 }])) as Record<Id, Tally>;
export const emptyPostTally = () => zeros(postSegments);
export const emptyMusicTally = () => zeros(musicSegments);
export const emptyLostTally = () => zeros(lostSegments);
const newRoom = <Id extends string>(segments: Record<Id, Tally>): RoomProgress<Id> => ({ visits: 0, bestStars: 0, segments });
export const emptyHotelProgress = (): HotelProgress => ({ version: 1, keys: [], shifts: 0, bestStars: 0, lastGuest: null, service: emptyTally(), desk: { visits: 0, bestStars: 0, segments: emptyDeskTally() }, breakfast: { visits: 0, bestStars: 0, segments: emptyBreakfastTally() }, post: newRoom(emptyPostTally()), music: newRoom(emptyMusicTally()), lost: newRoom(emptyLostTally()) });
const whole = (n: unknown, max = 100000) => (typeof n === 'number' && Number.isInteger(n) && n >= 0 && n <= max ? n : 0);
const roomIds = rooms.map((r) => r.id);

export function parseHotelProgress(text: string): HotelProgress {
  const raw = JSON.parse(text);
  const p = emptyHotelProgress();
  if (raw?.version !== 1) return p;
  p.keys = Array.isArray(raw.keys) ? roomIds.filter((id) => raw.keys.includes(id)) : [];
  p.shifts = whole(raw.shifts);
  p.bestStars = whole(raw.bestStars, 3);
  p.lastGuest = guests.find((g) => g.id === raw.lastGuest)?.id ?? null;
  const tally = (t: Partial<Tally> | undefined): Tally => { const tries = whole(t?.tries), correct = whole(t?.correct); return correct <= tries ? { correct, tries } : { correct: 0, tries: 0 }; };
  for (const s of serviceSegments) p.service[s.id] = tally(raw.service?.[s.id]);
  const room = <Id extends string>(to: RoomProgress<Id>, from: Partial<RoomProgress<Id>> | undefined, parts: readonly Segment<Id>[]) => {
    to.visits = whole(from?.visits);
    to.bestStars = whole(from?.bestStars, 3);
    for (const s of parts) to.segments[s.id] = tally(from?.segments?.[s.id]);
  };
  room(p.desk, raw.desk, deskSegments);
  room(p.breakfast, raw.breakfast, breakfastSegments);
  room(p.post, raw.post, postSegments);
  room(p.music, raw.music, musicSegments);
  room(p.lost, raw.lost, lostSegments);
  return p;
}
function area(target?: StorageLike): StorageLike | null {
  if (target) return target;
  try { return typeof window !== 'undefined' ? window.localStorage : null; } catch { return null; }
}
export function readHotelProgress(target?: StorageLike): HotelProgress {
  try { const text = area(target)?.getItem(HOTEL_STORAGE_KEY); return text ? parseHotelProgress(text) : emptyHotelProgress(); } catch { return emptyHotelProgress(); }
}
const addTally = (a: Tally, b: Tally): Tally => ({ correct: a.correct + b.correct, tries: a.tries + b.tries });
/** Hangs the room's key on the rack and saves. */
function finish(p: HotelProgress, room: RoomId, target?: StorageLike): HotelProgress {
  p.keys = roomIds.filter((id) => id === room || p.keys.includes(id));
  try { area(target)?.setItem(HOTEL_STORAGE_KEY, JSON.stringify(p)); if (typeof window !== 'undefined') window.dispatchEvent(new Event(HOTEL_EVENT)); } catch { /* storage blocked: the room still works */ }
  return p;
}
export function recordShift(result: { stars: number; lastGuest: GuestId; segments: Record<SegmentId, Tally> }, target?: StorageLike): HotelProgress {
  const p = readHotelProgress(target);
  p.shifts += 1;
  p.bestStars = Math.max(p.bestStars, Math.min(3, result.stars));
  p.lastGuest = result.lastGuest;
  for (const s of serviceSegments) p.service[s.id] = addTally(p.service[s.id], result.segments[s.id]);
  return finish(p, 'service', target);
}
type RoomResult<Id extends string> = { stars: number; /** Rooms without a queue of guests leave this out. */ lastGuest?: GuestId; segments: Record<Id, Tally> };
function addVisit<Id extends string>(p: HotelProgress, to: RoomProgress<Id>, parts: readonly Segment<Id>[], result: RoomResult<Id>) {
  to.visits += 1;
  to.bestStars = Math.max(to.bestStars, Math.min(3, result.stars));
  if (result.lastGuest) p.lastGuest = result.lastGuest;
  for (const s of parts) to.segments[s.id] = addTally(to.segments[s.id], result.segments[s.id]);
}
export function recordDesk(result: RoomResult<DeskSegmentId>, target?: StorageLike): HotelProgress {
  const p = readHotelProgress(target);
  addVisit(p, p.desk, deskSegments, result);
  return finish(p, 'desk', target);
}
export function recordBreakfast(result: RoomResult<BreakfastSegmentId>, target?: StorageLike): HotelProgress {
  const p = readHotelProgress(target);
  addVisit(p, p.breakfast, breakfastSegments, result);
  return finish(p, 'breakfast', target);
}
export function recordPost(result: RoomResult<PostSegmentId>, target?: StorageLike): HotelProgress {
  const p = readHotelProgress(target);
  addVisit(p, p.post, postSegments, result);
  return finish(p, 'post', target);
}
export function recordMusic(result: RoomResult<MusicSegmentId>, target?: StorageLike): HotelProgress {
  const p = readHotelProgress(target);
  addVisit(p, p.music, musicSegments, result);
  return finish(p, 'music', target);
}
export function recordLost(result: RoomResult<LostSegmentId>, target?: StorageLike): HotelProgress {
  const p = readHotelProgress(target);
  addVisit(p, p.lost, lostSegments, result);
  return finish(p, 'lost', target);
}

export type RoomReport = { visits: number; bestStars: number; segments: (Segment & { tally: Tally })[] };
/** One room's parts, SP codes and progress. */
export function roomReport(id: RoomId, p: HotelProgress = emptyHotelProgress()): RoomReport {
  const report = <Id extends string>(room: RoomProgress<Id>, parts: readonly Segment<Id>[]): RoomReport => ({ visits: room.visits, bestStars: room.bestStars, segments: parts.map((s) => ({ ...s, tally: room.segments[s.id] })) });
  switch (id) {
    case 'service': return report({ visits: p.shifts, bestStars: p.bestStars, segments: p.service }, serviceSegments);
    case 'desk': return report(p.desk, deskSegments);
    case 'breakfast': return report(p.breakfast, breakfastSegments);
    case 'post': return report(p.post, postSegments);
    case 'music': return report(p.music, musicSegments);
    case 'lost': return report(p.lost, lostSegments);
  }
}
/** The whole hotel, for the subject's stamp on the Laluan Tahun 1 ticket. */
export const hotelTotals = (p: HotelProgress): { visits: number; stars: number } => rooms.map((r) => roomReport(r.id, p)).reduce((sum, r) => ({ visits: sum.visits + r.visits, stars: sum.stars + r.bestStars }), { visits: 0, stars: 0 });
