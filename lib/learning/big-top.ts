// The Big Top: Bahasa Inggeris Tahun 2 (SK), KSSR (Semakan 2017). Ten circus tents. Every activity is in English.
// Only the SP codes and the order of the sounds come from the DSKP; the words, stories and rhymes are our own.
import { bi, type Bi } from './lang';
import { orderRound, sortRound, type LevelInfo, type OrderRound, type SortItem, type SortRound } from './play-rounds';
import { range, sample, shuffle, type Rand } from './rand';
import { sarkasPath, type GameId, type Level } from './tahun-2';
import audio from './tahun-2-bi-audio.json';
import { mixCards, one, type ChainRound, type DressRound, type FixRound, type GapRound, type MakeRound, type Outfit, type PickRound, type ReadRound, type SceneRound, type Slot, type Spot, type VerseRound, type Voice } from './word-rounds';

export const dskpBI2 = { title: 'Dokumen Standard Kurikulum dan Pentaksiran Bahasa Inggeris Tahun 2 (SK)', publisher: 'Bahagian Pembangunan Kurikulum, Kementerian Pendidikan Malaysia', edition: 'KSSR (Semakan 2017)' } as const;

export const sarkasStandards: Record<string, Bi> = {
  '1.1.1': bi('Mengecam bunyi bahasa Inggeris', 'Recognising the sounds of English'),
  '1.2.1': bi('Memahami idea utama ayat yang didengar', 'Main idea of sentences you hear'),
  '1.2.3': bi('Memahami cerita pendek yang didengar', 'Understanding a very short story you hear'),
  '1.2.4': bi('Mengikut arahan mudah', 'Following simple instructions'),
  '2.1.2': bi('Bertanya soalan mudah', 'Asking simple questions'),
  '2.1.4': bi('Bertanya dan menyatakan kebolehan', 'Asking about and saying what one can do'),
  '2.1.5': bi('Menerangkan objek', 'Describing objects'),
  '3.1.2': bi('Mengecam bunyi awal, tengah dan akhir', 'Sounds at the start, middle and end of a word'),
  '3.1.3': bi('Menggabungkan bunyi menjadi perkataan', 'Blending sounds into words'),
  '3.1.4': bi('Menceraikan bunyi dalam perkataan', 'Splitting words into sounds'),
  '3.2.1': bi('Memahami idea utama ayat mudah', 'Main idea of simple sentences'),
  '3.2.2': bi('Memahami maklumat dalam ayat mudah', 'Details in simple sentences'),
  '3.2.4': bi('Mencari dan mengumpulkan perkataan dalam kamus bergambar', 'Finding and sorting words in a picture dictionary'),
  '4.2.1': bi('Menulis tentang diri sendiri', 'Writing about yourself'),
  '4.2.2': bi('Menulis tentang kebolehan', 'Writing about what one can do'),
  '4.2.3': bi('Menulis arahan pendek', 'Writing short instructions'),
  '4.2.4': bi('Menulis untuk menerangkan objek', 'Writing to describe objects'),
  '4.2.5': bi('Menyambung perkataan dengan and, but dan or', 'Joining words with and, but and or'),
  '4.3.1': bi('Huruf besar dan noktah', 'Capital letters and full stops'),
  '4.3.3': bi('Menulis ayat mudah', 'Writing simple sentences'),
  '5.1.2': bi('Menyebut rima dan rentak', 'Saying rhymes and chants'),
  '5.2.1': bi('Menamakan benda dalam rima', 'Naming things in a rhyme'),
  '5.3.1': bi('Mencipta rentak pendek', 'Making a short chant'),
};

export type TentId = Extract<GameId, 'sounds' | 'blend' | 'ring' | 'trunk' | 'acts' | 'caravan' | 'tour' | 'diary' | 'poster' | 'drums'>;
export type Tent = { id: TentId; game: TentId; name: Bi; text: Bi; route: string; icon: string; cloth: string };
const tn = (id: TentId, slug: string, name: Bi, text: Bi, icon: string, cloth: string): Tent => ({ id, game: id, name, text, route: `${sarkasPath}/${slug}`, icon, cloth });
export const tents: readonly Tent[] = [
  tn('sounds', 'sound-cannon', bi('Meriam Bunyi', 'Sound Cannon'), bi('Huruf yang berbunyi bersama', 'Letters that make one sound'), 'cannon', '#d8412f'),
  tn('blend', 'word-trapeze', bi('Trapez Perkataan', 'Word Trapeze'), bi('Cantum bunyi menjadi perkataan', 'Swing sounds into words'), 'trapeze', '#1f7fa8'),
  tn('ring', 'main-ring', bi('Gelanggang Utama', 'The Main Ring'), bi('Dengar dan buat', 'Listen and do'), 'ring', '#e08a1a'),
  tn('trunk', 'costume-trunk', bi('Peti Kostum', 'Costume Trunk'), bi('Pakaian dan warna', 'Clothes and colours'), 'trunk', '#b23a6e'),
  tn('acts', 'star-acts', bi('Aksi Bintang', 'Star Acts'), bi('Can dan can’t', 'Can and can’t'), 'unicycle', '#2f8a5b'),
  tn('caravan', 'caravan-home', bi('Karavan', 'Caravan Home'), bi('There is, there are dan bilik', 'There is, there are and rooms'), 'caravan', '#3f6fc0'),
  tn('tour', 'world-tour', bi('Jelajah Dunia', 'World Tour'), bi('Haiwan, tempat dan kamus', 'Animals, places and a dictionary'), 'globe', '#1f8a86'),
  tn('diary', 'circus-diary', bi('Diari Sarkas', 'Circus Diary'), bi('Hari dan masa lapang', 'Days and free time'), 'diary', '#a5482a'),
  tn('poster', 'poster-wall', bi('Dinding Poster', 'Poster Wall'), bi('Tulis ayat yang kemas', 'Write tidy sentences'), 'easel', '#7a5a1f'),
  tn('drums', 'drum-show', bi('Persembahan Dram', 'Drum Show'), bi('Rima dan rentak', 'Rhymes and chants'), 'drum', '#c22f4a'),
];

const lv = (level: Level, ms: string, en: string, codes: readonly string[]): LevelInfo => ({ level, name: bi(ms, en), codes });
const ROUNDS = 5;
const voice = (id: string): Voice => { const c = audio.clips.find((x) => x.id === id)!; return { src: c.path, text: c.text }; };
const Cap = (s: string) => s[0].toUpperCase() + s.slice(1);
type G = readonly [string, string, string, string, string, string]; // before, after, answer, two others ('' for none), fact
const gap = (code: string, ask: string, clue: string, pool: readonly G[], n: number, rand: Rand): GapRound[] => sample(pool, n, rand).map(([before, after, answer, b, c, fact]) => ({ kind: 'gap', code, ask: one(ask), before, after, options: shuffle([answer, b, c].filter(Boolean), rand), answer, clue: one(clue), fact: one(fact) }));
const chain = (code: string, ask: string, clue: string, s: string, extra: readonly string[], fact: string, rand: Rand, more: Partial<ChainRound> = {}): ChainRound => { const words = s.split('|'); return { kind: 'chain', code, ask: one(ask), words, mixed: mixCards(words, extra, rand), end: '.', clue: one(clue), fact: one(fact), ...more }; };
const it = (bin: string, names: string): SortItem[] => names.split(',').map((n) => { const [name, icon] = n.split(':'); return { id: name, name: one(name), bin, icon }; });
const faces = (list: readonly string[]) => list.map((x) => ({ id: x, text: x }));

// ---- 1. Sound Cannon: the 25 letter teams, in the order of the DSKP table ----
export const soundsLevels = [lv(1, 'ear, air, er, ay, ou …', 'ear, air, er, ay, ou …', ['1.1.1', '3.1.2']), lv(2, 'oy, ir, wh, ph, ew …', 'oy, ir, wh, ph, ew …', ['1.1.1', '3.1.2']), lv(3, 'a-e, i-e, o-e, u-e', 'a-e, i-e, o-e, u-e', ['1.1.1', '3.1.2'])] as const;
/** [word, before, letter team, after, has a picture]. For the split teams the gap holds "a-e". */
export const soundWords: Record<Level, readonly (readonly [string, string, string, string, boolean])[]> = {
  1: [['ear', '', 'ear', '', true], ['chair', 'ch', 'air', '', true], ['hair', 'h', 'air', '', true], ['pure', 'p', 'ure', '', false], ['ladder', 'ladd', 'er', '', true], ['flower', 'flow', 'er', '', true], ['play', 'pl', 'ay', '', false], ['tray', 'tr', 'ay', '', false], ['cloud', 'cl', 'ou', 'd', true], ['house', 'h', 'ou', 'se', true], ['pie', 'p', 'ie', '', true], ['tie', 't', 'ie', '', true], ['sea', 's', 'ea', '', true], ['leaf', 'l', 'ea', 'f', true]],
  2: [['toy', 't', 'oy', '', false], ['boy', 'b', 'oy', '', false], ['bird', 'b', 'ir', 'd', true], ['girl', 'g', 'ir', 'l', false], ['blue', 'bl', 'ue', '', false], ['glue', 'gl', 'ue', '', true], ['paw', 'p', 'aw', '', true], ['saw', 's', 'aw', '', true], ['wheel', '', 'wh', 'eel', true], ['whale', '', 'wh', 'ale', true], ['phone', '', 'ph', 'one', true], ['dolphin', 'dol', 'ph', 'in', true], ['chew', 'ch', 'ew', '', false], ['screw', 'scr', 'ew', '', true], ['toe', 't', 'oe', '', true], ['sauce', 's', 'au', 'ce', true]],
  3: [['cake', 'c', 'a-e', 'k', true], ['snake', 'sn', 'a-e', 'k', true], ['these', 'th', 'e-e', 's', false], ['bike', 'b', 'i-e', 'k', true], ['kite', 'k', 'i-e', 't', true], ['bone', 'b', 'o-e', 'n', true], ['rope', 'r', 'o-e', 'p', true], ['cube', 'c', 'u-e', 'b', true], ['flute', 'fl', 'u-e', 't', true]],
};
/** Teams that can say the same sound are never offered together. */
const alike: readonly (readonly string[])[] = [['ue', 'ew', 'u-e', 'ure'], ['aw', 'au'], ['ir', 'er', 'ur'], ['ay', 'a-e'], ['ie', 'i-e'], ['oe', 'o-e'], ['ea', 'e-e']];
const clash = (a: string, b: string) => a === b || alike.some((s) => s.includes(a) && s.includes(b));
export function soundsVisit(level: Level, rand: Rand): GapRound[] {
  const pool = soundWords[level], teams = Array.from(new Set(pool.map((w) => w[2])));
  return sample(pool, 6, rand).map(([word, before, team, after, pic], i): GapRound => {
    const others: string[] = [];
    for (const t of shuffle(teams, rand)) if (others.length < 2 && !clash(t, team) && !others.some((o) => clash(o, t))) others.push(t);
    return { kind: 'gap', code: i % 2 ? '1.1.1' : '3.1.2', glue: true, ask: one('Listen to the last word. Load its missing letters.'), say: voice(word), icon: pic ? word : undefined, before, after, options: shuffle([team, ...others], rand), answer: team, clue: one('Listen again. Say the word slowly.'), fact: one(team.includes('-') ? `${word}: the e at the end changes the sound of ${team[0]}.` : `${word}: “${team}” makes one sound.`) };
  });
}

// ---- 2. Word Trapeze ----
export const blendLevels = [lv(1, 'Tiga bunyi', 'Three sounds', ['3.1.3']), lv(2, 'Empat bunyi', 'Four sounds', ['3.1.3', '3.1.4']), lv(3, 'Bunyi berpasangan', 'Letter teams', ['3.1.4'])] as const;
const swings: Record<Level, readonly (readonly [string, string, string])[]> = {
  1: [['mud', 'm-u-d', 'b'], ['map', 'm-a-p', 'e'], ['leg', 'l-e-g', 'i'], ['hat', 'h-a-t', 'u'], ['sun', 's-u-n', 'a']],
  2: [['frog', 'f-r-o-g', 'l'], ['flag', 'f-l-a-g', 'r'], ['crab', 'c-r-a-b', 'p'], ['drum', 'd-r-u-m', 'n'], ['clap', 'c-l-a-p', 'b']],
  3: [['cloud', 'c-l-ou-d', 'ow'], ['bird', 'b-ir-d', 'er'], ['leaf', 'l-ea-f', 'ee'], ['paw', 'p-aw', 'au'], ['chair', 'ch-air', 'sh'], ['toe', 't-oe', 'ow'], ['house', 'h-ou-se', 'ow']],
};
export const blendVisit = (level: Level, rand: Rand): ChainRound[] => sample(swings[level], ROUNDS, rand).map(([word, split, extra], i) => chain(level === 1 || (level === 2 && i % 2) ? '3.1.3' : '3.1.4', 'Listen to the last word. Catch its sounds in order.', 'Say the word slowly. Which sound comes next?', split.replaceAll('-', '|'), [extra], `${split.replaceAll('-', ' + ')} = ${word}`, rand, { glue: true, end: undefined, say: voice(word), icon: word === 'clap' ? 'tepuk' : word }));

// ---- 3. The Main Ring ----
export const ringLevels = [lv(1, 'Ikut arahan', 'Follow the ringmaster', ['1.2.4']), lv(2, 'Siapakah itu?', 'Who is it?', ['1.2.1']), lv(3, 'Cerita pendek', 'Short stories', ['1.2.3'])] as const;
export type RingRound = SceneRound | PickRound;
const props = ['ball', 'hat', 'cat', 'drum', 'flag', 'cake'] as const;
const calls: readonly [string, string, Spot][] = [['i-ball-in', 'ball', 'in'], ['i-hat-on', 'hat', 'on'], ['i-cat-under', 'cat', 'under'], ['i-drum-under', 'drum', 'under'], ['i-flag-on', 'flag', 'on'], ['i-cake-in', 'cake', 'in'], ['i-ball-next', 'ball', 'next'], ['i-hat-next', 'hat', 'next']];
export const englishSpots: Partial<Record<Spot, string>> = { on: 'on the box', in: 'in the box', under: 'under the table', next: 'next to the table' };
const riddles: readonly [string, string, string, string][] = [['g-parrot', 'parrot', 'shark', 'camel'], ['g-camel', 'camel', 'penguin', 'frog'], ['g-shark', 'shark', 'parrot', 'cow'], ['g-frog', 'frog', 'elephant', 'whale'], ['g-penguin', 'penguin', 'parrot', 'snake']];
const tales: readonly [string, ...[string, string, string, string][]][] = [
  ['n-sam', ['What does Sam eat?', 'An ice cream', 'A cake', 'A pie'], ['Where does it fall?', 'On his shoe', 'On his hat', 'On a chair']],
  ['n-lily', ['What colour is the kite?', 'Red', 'Blue', 'Yellow'], ['Where is the kite at the end?', 'In a tree', 'In a box', 'In the sea']],
  ['n-robot', ['What can the robot do?', 'It can dance', 'It can swim', 'It can sing'], ['What happens at the end?', 'It falls down', 'It goes home', 'It eats a cake']],
];
export function ringVisit(level: Level, rand: Rand): RingRound[] {
  if (level === 1) return sample(calls, ROUNDS, rand).map(([id, thing, spot]) => ({ kind: 'scene', code: '1.2.4', ask: one('Listen to the ringmaster and do it.'), say: voice(id), moves: [{ thing, spot }], things: shuffle([thing, ...sample(props.filter((x) => x !== thing), 3, rand)], rand), clue: one('Listen again. What is it, and where does it go?'), fact: one(`The ${thing} is ${englishSpots[spot]}. Well done!`) }));
  if (level === 2) return shuffle(riddles, rand).map(([id, a, b, c]) => ({ kind: 'pick', code: '1.2.1', ask: one('Listen. Which animal is it?'), say: voice(id), options: shuffle([a, b, c].map((x) => ({ id: x, icon: x, text: x })), rand), answer: a, clue: one('Listen again for the important words.'), fact: one(`Yes, it is a ${a}!`) }));
  return shuffle(tales, rand).flatMap(([id, ...qs]) => qs.map(([ask, a, b, c]): PickRound => ({ kind: 'pick', code: '1.2.3', ask: one(ask), say: voice(id), options: shuffle(faces([a, b, c]), rand), answer: a, clue: one('Listen to the story again.'), fact: one(`Yes. ${a}!`) })));
}

// ---- 4. Costume Trunk ----
export const trunkLevels = [lv(1, 'Baca dan pakaikan', 'Read and dress', ['3.2.2']), lv(2, 'Lebih banyak pakaian', 'More clothes', ['3.2.2', '2.1.5']), lv(3, 'Tulis tentang pakaian', 'Write about clothes', ['4.2.4', '2.1.5'])] as const;
export type TrunkRound = DressRound | PickRound | GapRound | ChainRound;
export const wardrobe: Record<Slot, readonly string[]> = { head: ['cap', 'hat', 'helmet'], body: ['T-shirt', 'sweater', 'jacket'], legs: ['jeans', 'skirt', 'shorts'], feet: ['shoes', 'socks'] };
export const clothColours = { red: '#d8412f', blue: '#2f6fc0', yellow: '#f2b61f', green: '#3f9a4b', brown: '#8a5a34' } as const;
export type Colour = keyof typeof clothColours;
const colours = Object.keys(clothColours) as Colour[];
/** Clothes ids are "red cap". */
export const slotOf = (id: string) => (Object.keys(wardrobe) as Slot[]).find((s) => wardrobe[s].includes(id.split(' ')[1]))!;
const many = (id: string) => /jeans|shorts|shoes|socks/.test(id);
const a = (id: string) => (many(id) ? id : `a ${id}`);
const listOf = (l: string[]) => (l.length < 2 ? l.join('') : `${l.slice(0, -1).join(', ')} and ${l[l.length - 1]}`);
export const wearing = (o: Outfit) => listOf((['head', 'body', 'legs', 'feet'] as const).flatMap((s) => (o[s] ? [a(o[s]!)] : [])));
const outfit = (slots: readonly Slot[], rand: Rand): Outfit => { const c = shuffle(colours, rand); return Object.fromEntries(slots.map((s, i) => [s, `${c[i]} ${sample(wardrobe[s], 1, rand)[0]}`])); };
function dress(slots: readonly Slot[], code: string, rand: Rand): DressRound {
  const wants = outfit(slots, rand), rail = new Set(Object.values(wants));
  for (const s of slots) { const [c, w] = wants[s]!.split(' '); rail.add(`${sample(colours.filter((x) => x !== c), 1, rand)[0]} ${w}`); if (slots.length < 3) rail.add(`${c} ${wardrobe[s].find((x) => x !== w)}`); }
  const who = rand() < 0.5 ? 'He' : 'She';
  return { kind: 'dress', code, ask: one(`${who} is wearing ${wearing(wants)}.`), wants, rail: shuffle(Array.from(rail), rand), clue: one('Read the sentence again. Check the colour and the clothes.'), fact: one(`${who} looks super in ${wearing(wants)}!`) };
}
const fond: readonly G[] = [['Do you like', 'hat?', 'this', 'these', '', 'One hat: we say “this”.'], ['Do you like', 'shoes?', 'these', 'this', '', 'Two shoes: we say “these”.'], ['Do you like', 'jeans?', 'these', 'this', '', 'We say “these jeans”.'], ['Do you like', 'jacket?', 'this', 'these', '', 'One jacket: we say “this”.'], ['Do you like', 'socks?', 'these', 'this', '', 'Two socks: we say “these”.']];
export function trunkVisit(level: Level, rand: Rand): TrunkRound[] {
  if (level === 1) return range(1, 4).map((i) => dress(i % 2 ? ['head', 'body'] : ['body', 'legs'], '3.2.2', rand));
  const doll = outfit(['head', 'body', 'legs', 'feet'], rand), yes = rand() < 0.5, [c, w] = doll.body!.split(' ');
  const said = yes ? doll.body! : `${colours.find((x) => x !== c)} ${w}`;
  if (level === 2) return [...range(1, 3).map(() => dress(['head', 'body', 'legs', 'feet'], '3.2.2', rand)), { kind: 'pick', code: '2.1.5', ask: one(`Is he wearing ${a(said)}?`), show: { doll }, options: faces(['Yes, he is.', 'No, he isn’t.']), answer: yes ? 'Yes, he is.' : 'No, he isn’t.', clue: one('Look at the picture. Check the colour.'), fact: one(`He is wearing ${a(doll.body!)}.`) }];
  return [...gap('2.1.5', 'Pick “this” or “these”.', 'Is it one thing, or two and more?', fond, 3, rand), ...range(1, 3).map((): ChainRound => {
    const o = outfit(rand() < 0.5 ? ['body'] : ['head'], rand), id = Object.values(o)[0], [col, thing] = id.split(' ');
    return chain('4.2.4', 'Look at the clown. Write the sentence.', 'Start with “She”. The colour comes before the clothes.', `She|is wearing|a|${col}|${thing}`, [colours.find((x) => x !== col)!], `The colour comes first: a ${id}.`, rand, { doll: o });
  })];
}

// ---- 5. Star Acts ----
export const actsLevels = [lv(1, 'Boleh atau tidak?', 'Can or can’t?', ['2.1.4']), lv(2, 'Tanya dan jawab', 'Ask and answer', ['2.1.4']), lv(3, 'Tulis dengan can', 'Write with can', ['4.2.2'])] as const;
export type ActsRound = SortRound | PickRound | GapRound | ChainRound;
const able: Record<string, [string, string]> = { penguin: ['swim,walk,dive,eat fish', 'fly,ride a bike,speak'], frog: ['jump,swim,catch flies', 'fly,sing a song,read'], parrot: ['fly,eat fruit,climb', 'swim,drive a car,write'], elephant: ['walk,eat,drink', 'fly,jump up high,climb a tree'] };
const abilities: readonly [string, string, boolean][] = [['fish', 'swim', true], ['cow', 'fly', false], ['bird', 'fly', true], ['snake', 'run', false], ['cat', 'climb', true], ['crab', 'sing', false], ['camel', 'walk', true], ['whale', 'dance on land', false]];
const skills: readonly [string, string, string][] = [['I|can|ride|a bike', 'cans', 'After “can”, the action word stays the same.'], ['She|can’t|play|the piano', 'plays', 'We say “can’t play”, not “can’t plays”.'], ['He|can|jump|up high', 'jumps', 'We say “can jump”, not “can jumps”.'], ['Can|you|stand on|one leg', 'are', 'A question starts with “Can”.'], ['I can skip|but|I can’t|swim', 'or', '“But” joins two different ideas.'], ['A robot|can|dance|and sing', 'cans', 'One “can” is enough for two actions.']];
export function actsVisit(level: Level, rand: Rand): ActsRound[] {
  if (level === 1) return sample(Object.keys(able), 3, rand).map((who) => sortRound('2.1.4', one(`${who === 'elephant' ? 'An' : 'A'} ${who}! What can it do?`), [{ id: 'can', name: one('It can'), why: one(`Think again. A real ${who} is able to do that.`) }, { id: 'cant', name: one('It can’t'), why: one(`Think again. A real ${who} is not able to do that.`) }], [...it('can', able[who][0]), ...it('cant', able[who][1])], 2, one(`A ${who} can ${able[who][0].split(',')[0]}, but it can’t ${able[who][1].split(',')[0]}.`.replace('A elephant', 'An elephant')), rand));
  if (level === 2) return sample(abilities, ROUNDS, rand).map(([who, act, yes], i): PickRound | GapRound => i % 2 ? { kind: 'gap', code: '2.1.4', ask: one('Finish the sentence.'), before: `A ${who}`, after: `${act}.`, icon: who, options: ['can', 'can’t'], answer: yes ? 'can' : 'can’t', clue: one(`Think about a real ${who}.`), fact: one(`A ${who} ${yes ? 'can' : 'can’t'} ${act}.`) } : { kind: 'pick', code: '2.1.4', ask: one(`Can a ${who} ${act}?`), show: { icon: who }, options: faces(['Yes, it can.', 'No, it can’t.']), answer: yes ? 'Yes, it can.' : 'No, it can’t.', clue: one(`Think about a real ${who}.`), fact: one(`A ${who} ${yes ? 'can' : 'can’t'} ${act}.`) });
  return sample(skills, ROUNDS, rand).map(([s, extra, fact]) => chain('4.2.2', 'Put the words in order.', 'Which card has a capital letter? It goes first.', s, [extra], fact, rand, { end: s.startsWith('Can') ? '?' : '.' }));
}

// ---- 6. Caravan Home ----
export const caravanLevels = [lv(1, 'There is, there are', 'There is, there are', ['2.1.5']), lv(2, 'Bilik di rumah', 'Rooms at home', ['3.2.4']), lv(3, 'Karavan Bobo', 'Bobo’s caravan', ['3.2.1', '3.2.2'])] as const;
export type CaravanRound = GapRound | SortRound | ReadRound;
const counts: readonly [string, number, string, string][] = [['cat', 3, 'cats', 'three'], ['hat', 1, 'hat', 'a'], ['drum', 1, 'drum', 'a'], ['kite', 4, 'kites', 'four'], ['ball', 5, 'balls', 'five'], ['chair', 2, 'chairs', 'two'], ['ladder', 1, 'ladder', 'a'], ['flag', 4, 'flags', 'four']];
const rooms: readonly SortItem[] = [...it('kitchen', 'cook dinner,wash the plates,bake a cake'), ...it('bathroom', 'have a shower,brush your teeth,wash your hair'), ...it('bedroom', 'sleep,put on pyjamas,make the bed')];
const homes: readonly { title: string; lines: readonly string[]; find: readonly [string, number, string][]; idea: readonly [string, string, string] }[] = [
  { title: 'My caravan', lines: ['My name is Bobo and I live in a caravan.', 'There are two small beds in the bedroom.', 'My cat sleeps in the kitchen.', 'There isn’t a bathroom.', 'I like my home!'], find: [['How many beds are there?', 1, 'two small beds'], ['Where does the cat sleep?', 2, 'in the kitchen'], ['Is there a bathroom?', 3, 'No, there isn’t.']], idea: ['Bobo’s home', 'Bobo’s hat', 'A cat in a tree'] },
  { title: 'The old house', lines: ['Lulu finds an old house in the forest.', 'There is a big spider on the stairs.', 'There are three rats in the kitchen.', 'A parrot says “Hello!” in the hall.', 'Lulu runs home fast.'], find: [['Where is the spider?', 1, 'on the stairs'], ['How many rats are there?', 2, 'three rats'], ['Who says “Hello!”?', 3, 'a parrot']], idea: ['Lulu visits an old house', 'Lulu buys a parrot', 'Three rats cook dinner'] },
];
export function caravanVisit(level: Level, rand: Rand): CaravanRound[] {
  if (level === 1) return sample(counts, ROUNDS, rand).map(([icon, count, noun, num]) => ({ kind: 'gap', code: '2.1.5', ask: one('How many are there? Pick “is” or “are”.'), before: 'There', after: `${num} ${noun}.`, icon, count, options: ['is', 'are'], answer: count === 1 ? 'is' : 'are', clue: one('Count them. Use “is” for one and “are” for two or more.'), fact: one(`There ${count === 1 ? 'is' : 'are'} ${num} ${noun}.`) }));
  if (level === 2) return range(1, 2).map(() => sortRound('3.2.4', one('Where do you do this at home?'), [{ id: 'kitchen', name: one('kitchen'), why: one('That is about food and plates. Which room is for cooking?') }, { id: 'bathroom', name: one('bathroom'), why: one('That needs water and soap. Which room is for washing?') }, { id: 'bedroom', name: one('bedroom'), why: one('That is for bedtime. Which room has a bed?') }], rooms, 2, one('We cook in the kitchen, wash in the bathroom and sleep in the bedroom.'), rand));
  return shuffle(homes, rand).flatMap((h): ReadRound[] => [...sample(h.find, 2, rand).map(([ask, line, reply]): ReadRound => ({ kind: 'read', code: '3.2.2', ask: one(`${ask} Tap the line that tells you.`), title: h.title, lines: h.lines, line, clue: one('Look for a word from the question.'), fact: one(`${Cap(reply)}${reply.endsWith('.') ? '' : '.'}`) })), { kind: 'read', code: '3.2.1', ask: one('What is this story about?'), title: h.title, lines: h.lines, options: shuffle(h.idea, rand), answer: h.idea[0], clue: one('Think about the whole story, not just one line.'), fact: one(`Yes, it is about this: ${h.idea[0]}.`) }]);
}

// ---- 7. World Tour ----
export const tourLevels = [lv(1, 'Di mana haiwan tinggal?', 'Where do animals live?', ['3.2.4']), lv(2, 'Susunan abjad', 'ABC order', ['3.2.4']), lv(3, 'Cari dalam kamus', 'Use the dictionary', ['3.2.4'])] as const;
export type TourRound = SortRound | OrderRound | PickRound;
const wild: readonly SortItem[] = [...it('ocean', 'shark:shark,whale:whale,jellyfish:jellyfish,crab:crab'), ...it('jungle', 'parrot:parrot,monkey:monkey,snake:snake,frog:frog')];
const cold: readonly SortItem[] = [...it('polar', 'penguin:penguin,polar bear:polarbear'), ...it('desert', 'camel:camel,scorpion:scorpion'), ...it('farm', 'cow:cow,sheep:sheep')];
const abc: readonly string[] = ['ant,bear,cow,duck', 'cap,hat,jacket,skirt', 'desert,forest,lake,sea', 'arm,foot,hand,leg', 'camel,goat,koala,whale', 'kitchen,map,robot,window'];
const pagesOf = ['A–F', 'G–L', 'M–R', 'S–Z'] as const;
const lookUps: readonly [string, number, string][] = [['jungle', 1, 'jungle'], ['penguin', 2, 'penguin'], ['desert', 0, 'camel'], ['whale', 3, 'whale'], ['robot', 2, 'robot'], ['ladder', 1, 'ladder'], ['snake', 3, 'snake'], ['cloud', 0, 'cloud']];
const groups: readonly [string, string, string, string][] = [['Clothes', 'jacket', 'kitchen', 'camel'], ['The body', 'knee', 'skirt', 'sofa'], ['The home', 'stairs', 'shark', 'elbow'], ['Habitats', 'forest', 'helmet', 'Friday'], ['Days of the week', 'Tuesday', 'today', 'sunny'], ['Weather', 'cloudy', 'funny', 'sweater']];
export function tourVisit(level: Level, rand: Rand): TourRound[] {
  if (level === 1) return [sortRound('3.2.4', one('Take every animal home.'), [{ id: 'ocean', name: one('ocean'), why: one('This animal lives in the sea.') }, { id: 'jungle', name: one('jungle'), why: one('This animal lives among the trees.') }], wild, 3, one('Sharks and whales live in the ocean. Parrots and monkeys live in the jungle.'), rand), sortRound('3.2.4', one('Where do they live?'), [{ id: 'polar', name: one('polar region'), why: one('This animal lives where it is very cold.') }, { id: 'desert', name: one('desert'), why: one('This animal lives where it is hot and dry.') }, { id: 'farm', name: one('farm'), why: one('Farmers look after this animal.') }], cold, 2, one('A habitat is the place where an animal lives.'), rand)];
  if (level === 2) return sample(abc, 4, rand).map((s) => ({ ...orderRound('3.2.4', one('Put these words in ABC order.'), s.split(',').map((w) => ({ id: w, name: one(w) })), one('A dictionary keeps its words in this order.'), rand), clue: one('Look at the first letter of each word. Sing the ABC song.') }));
  return [...sample(lookUps, 3, rand).map(([word, page, icon]): PickRound => ({ kind: 'pick', code: '3.2.4', ask: one(`Which page has the word “${word}”?`), show: { icon }, options: faces(pagesOf), answer: pagesOf[page], clue: one(`“${Cap(word)}” starts with the letter ${word[0].toUpperCase()}.`), fact: one(`The letter ${word[0].toUpperCase()} is on page ${pagesOf[page]}.`) })), ...sample(groups, 3, rand).map(([group, x, y, z]): PickRound => ({ kind: 'pick', code: '3.2.4', ask: one(`Which word belongs on the page “${group}”?`), options: shuffle(faces([x, y, z]), rand), answer: x, clue: one('Say each word. What does it mean?'), fact: one(`“${Cap(x)}” belongs with ${group}.`) }))];
}

// ---- 8. Circus Diary ----
export const diaryLevels = [lv(1, 'Hari dalam seminggu', 'Days of the week', ['3.2.2']), lv(2, 'Tanya kawan', 'Ask a friend', ['2.1.2']), lv(3, 'Tulis tentang saya', 'Write about me', ['4.2.1'])] as const;
export type DiaryRound = GapRound | PickRound | OrderRound | ChainRound | MakeRound;
export const days = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'] as const;
const plan: readonly [string, string][] = [['Monday', 'play tennis'], ['Tuesday', 'go swimming'], ['Wednesday', 'play the piano'], ['Thursday', 'ride a bike'], ['Friday', 'paint a picture'], ['Saturday', 'play football']];
const chats: readonly [string, string, string, string][] = [['Do you play football on Saturdays?', 'Yes, I do.', 'Yes, I am.', 'On football.'], ['What’s your name?', 'My name is Aina.', 'I’m seven.', 'Yes, it is.'], ['How old are you?', 'I’m eight.', 'I’m fine.', 'My name is Raju.'], ['Do you like swimming?', 'No, I don’t.', 'No, it isn’t.', 'On Monday.'], ['Where do you live?', 'I live in Ipoh.', 'I like Ipoh.', 'Yes, I live.'], ['Is there a park here?', 'Yes, there is.', 'Yes, I do.', 'It is a dog.']];
export function diaryVisit(level: Level, rand: Rand): DiaryRound[] {
  if (level === 1) { const start = Math.floor(rand() * 4), four = days.slice(start, start + 4), page = sample(plan, 4, rand).sort((x, y) => days.indexOf(x[0] as never) - days.indexOf(y[0] as never));
    return [{ ...orderRound('3.2.2', one('Put the days in order.'), four.map((d) => ({ id: d, name: one(d) })), one(`${four.join(', ')}.`), rand), clue: one('Say the days from Sunday. Which day comes next?') },
      ...sample(range(0, 4), 2, rand).map((i): GapRound => ({ kind: 'gap', code: '3.2.2', ask: one('Which day comes next?'), before: `${days[i]}, ${days[i + 1]},`, after: '', options: shuffle([days[i + 2], ...sample(days.filter((d) => ![days[i], days[i + 1], days[i + 2]].includes(d)), 2, rand)], rand), answer: days[i + 2], clue: one('Say the days from Sunday.'), fact: one(`${days[i + 2]} comes after ${days[i + 1]}.`) })),
      ...sample(page, 2, rand).map(([day, act]): PickRound => ({ kind: 'pick', code: '3.2.2', ask: one(`When does Lulu ${act}?`), show: { text: page.map(([d, x]) => `${d}: ${x}`).join('\n') }, options: faces(shuffle([day, ...sample(page.map((x) => x[0]).filter((d) => d !== day), 2, rand)], rand)), answer: day, clue: one(`Find “${act}” in the diary.`), fact: one(`On ${day}.`) }))]; }
  if (level === 2) return [...sample(chats, 4, rand).map(([q, x, y, z]): PickRound => ({ kind: 'pick', code: '2.1.2', ask: one('Pick the best answer.'), show: { text: q }, options: shuffle(faces([x, y, z]), rand), answer: x, clue: one('Look at the first words of the question.'), fact: one(`“${q}” “${x}”`) })), ...sample(['Do|you|like|tennis', 'What’s|your|favourite|day', 'Where|do|you|live'], 2, rand).map((s) => chain('2.1.2', 'Build a question to ask a friend.', 'The question word goes first. It has a capital letter.', s, [], 'Now ask someone at home!', rand, { end: '?' }))];
  const activities = ['go swimming.', 'ride a bike.', 'read a book.'];
  return [{ kind: 'make', code: '4.2.1', ask: one('Write about you. Every choice is right. Nothing is saved.'), title: 'All about me', lines: [['I am', 0], ['I like', 1], ['On Saturdays, I', 2], ['I am', 3]], slots: [['seven years old.', 'eight years old.', 'nine years old.'], ['tennis.', 'football.', 'music.'], activities, ['happy.', 'funny.', 'fast.']], fact: one('Read it out loud to someone at home.') },
    { kind: 'make', code: '4.2.1', ask: one('Write a holiday postcard. Every choice is right.'), title: 'Hello from the beach!', lines: [['It is', 0], ['We', 1], ['I can see', 2], ['See you', 3]], slots: [['sunny.', 'cloudy.', 'raining.'], ['make a sandcastle.', 'look for shells.', 'eat ice cream.'], ['the sea.', 'a big crab.', 'a red kite.'], ['on Monday!', 'soon!', 'on Friday!']], fact: one('What a lovely postcard!') }];
}

// ---- 9. Poster Wall ----
export const posterLevels = [lv(1, 'Huruf besar dan noktah', 'Capitals and full stops', ['4.3.1']), lv(2, 'And, but, or', 'And, but, or', ['4.2.5']), lv(3, 'Tulis poster', 'Write the poster', ['4.2.3', '4.3.3'])] as const;
export type PosterRound = FixRound | GapRound | ChainRound | OrderRound;
const errors: readonly [string, number, string, string, string][] = [
  ['the|circus|is|here.', 0, 'The', 'tHe', 'A sentence starts with a capital letter.'], ['My|name|is|bobo.', 3, 'Bobo.', 'boBo.', 'A name starts with a capital letter.'], ['We|can|dance|and sing', 3, 'and sing.', 'and sing,', 'A sentence ends with a full stop.'], ['See|you|on|friday.', 3, 'Friday.', 'friDay.', 'A day starts with a capital letter.'], ['Lulu|and|i|can jump.', 2, 'I', 'ii', 'The word “I” is always a capital letter.'], ['I|live|in|malaysia.', 3, 'Malaysia.', 'malaySia.', 'A country starts with a capital letter.'], ['she|has|a|red hat.', 0, 'She', 'sHe', 'A sentence starts with a capital letter.'],
];
const joins: readonly G[] = [
  ['I like cats', 'dogs. I like them all!', 'and', 'but', 'or', '“And” adds one more thing.'], ['I can swim,', 'I can’t dive.', 'but', 'and', 'or', '“But” joins two different ideas.'], ['Is it red', 'blue? Pick one.', 'or', 'and', 'but', '“Or” gives a choice.'], ['The clown is small', 'very strong! What a surprise!', 'but', 'or', 'and', '“But” shows a surprise.'], ['Do you want tea', 'milk? You can have one.', 'or', 'but', 'and', '“Or” gives a choice.'], ['Bobo has a hat', 'a drum. He uses both.', 'and', 'or', 'but', '“And” adds one more thing.'],
];
const signs: readonly [string, string][] = [['The circus|is|in the park', 'Who or what comes first, then the rest.'], ['There are|two funny|clowns', '“There are” tells how many.'], ['The robot|can|dance', '“Can” comes before the action.'], ['We have|a big|drum', 'The word “big” comes before “drum”.'], ['Come|and see|the show', 'A poster can tell people what to do.'], ['Don’t|be|late', '“Don’t” tells people not to do something.']];
const howTo: readonly [string, string[], string][] = [['How to make a sandcastle', ['Find some wet sand', 'Fill a bucket with sand', 'Turn the bucket over', 'Lift the bucket up'], 'Short instructions start with an action word.'], ['How to wash your hands', ['Turn on the tap', 'Rub your hands with soap', 'Wash off the soap', 'Dry your hands'], 'Short instructions start with an action word.'], ['How to plant a seed', ['Put soil in a pot', 'Make a small hole', 'Put the seed in the hole', 'Water it'], 'Short instructions start with an action word.']];
export function posterVisit(level: Level, rand: Rand): PosterRound[] {
  if (level === 1) return sample(errors, ROUNDS, rand).map(([s, bad, answer, other, fact]) => { const parts = s.split('|'); return { kind: 'fix', code: '4.3.1', ask: one('Oh no, one mistake! Tap the wrong part.'), parts, bad, options: shuffle([answer, other, parts[bad]], rand), answer, clue: one('Check the capital letters. Then check the end of the sentence.'), fact: one(fact) }; });
  if (level === 2) return gap('4.2.5', 'Join the ideas.', 'Is it one more thing, a different idea, or a choice?', joins, ROUNDS, rand);
  return [...sample(signs, 3, rand).map(([s, fact]) => chain('4.3.3', 'Write a sentence for the poster.', 'The card with a capital letter goes first.', s, [], fact, rand)), ...sample(howTo, 2, rand).map(([ask, steps, fact]) => ({ ...orderRound('4.2.3', one(`${ask}. Put the steps in order.`), steps.map((s) => ({ id: s, name: one(s) })), one(fact), rand), clue: one('Think: what must you do before this?') }))];
}

// ---- 10. Drum Show ----
export const drumsLevels = [lv(1, 'Cari rima', 'Find the rhyme', ['5.2.1']), lv(2, 'Lengkapkan rentak', 'Finish the chant', ['5.1.2']), lv(3, 'Cipta rentak kamu', 'Make your own chant', ['5.3.1'])] as const;
export type DrumsRound = PickRound | VerseRound | MakeRound;
const rhymes: readonly [string, string, string, string][] = [['cat', 'hat', 'drum', 'kite'], ['snake', 'cake', 'ball', 'frog'], ['chair', 'hair', 'cloud', 'leg'], ['house', 'mouse', 'flower', 'crab'], ['bone', 'phone', 'flag', 'sun'], ['toe', 'snow', 'ladder', 'pie'], ['tie', 'pie', 'bird', 'map']];
export const chants: readonly { lines: readonly string[]; rhyme: readonly number[]; gap: number; others: readonly [string, string] }[] = [
  { lines: ['Clap your hands and touch the ground,', 'Stamp your feet and turn around!', 'Jump up high and wave to me,', 'Count together: one, two, three!'], rhyme: [0, 0, 1, 1], gap: 1, others: ['Stamp your feet and find your shoe!', 'Stamp your feet and drink some tea!'] },
  { lines: ['Bobo has a big red hat,', 'On the hat there sits a cat.', 'Off they go to see the show,', 'Beat the drum and say hello!'], rhyme: [0, 0, 1, 1], gap: 1, others: ['On the hat there sits a bird.', 'On the hat there is a frog.'] },
  { lines: ['Sun is up, the sky is blue,', 'Lulu waves and I wave too.', 'Rain comes down, we run inside,', 'Under the tent is where we hide.'], rhyme: [0, 0, 1, 1], gap: 3, others: ['Under the tent we eat some cake.', 'Under the tent we play a drum.'] },
  { lines: ['One small frog sat on a log,', 'Along came a big brown dog.', '“Can you jump?” said Dog to Frog,', '“Yes, I can!” and off the log!'], rhyme: [0, 0, 0, 0], gap: 1, others: ['Along came a big brown bear.', 'Along came a big brown cow.'] },
];
export function drumsVisit(level: Level, rand: Rand): DrumsRound[] {
  if (level === 1) return sample(rhymes, ROUNDS, rand).map(([word, x, y, z]) => ({ kind: 'pick', code: '5.2.1', ask: one(`Which word rhymes with “${word}”?`), show: { icon: word }, options: shuffle([x, y, z].map((w) => ({ id: w, icon: w, text: w })), rand), answer: x, clue: one(`Say each word with “${word}”. Listen to the end.`), fact: one(`${Cap(word)}, ${x}. They end with the same sound!`) }));
  if (level === 2) return shuffle(chants, rand).map((c): VerseRound => ({ kind: 'verse', code: '5.1.2', ask: one('Which line fits? Listen for the rhyme at the end.'), lines: [...c.lines], gap: c.gap, options: shuffle([c.lines[c.gap], ...c.others], rand), rhyme: [...c.rhyme], clue: one(`It must rhyme with “${c.lines[c.gap ^ 1].replace(/[^a-z ]/gi, '').split(' ').pop()}”.`), fact: one('Now say it out loud and clap the beat!') }));
  return [{ kind: 'make', beat: true, code: '5.3.1', ask: one('Make a chant! Every choice is right.'), title: 'My circus chant', lines: [['Boom, boom,', 0], ['I can', 1], ['Boom, boom,', 2], ['Clap your hands', 3]], slots: [['hear the drum!', 'here we come!'], ['jump, jump, jump!', 'dance, dance, dance!', 'skip, skip, skip!'], ['shout hooray!', 'time to play!'], ['and sing all day!', 'and stamp away!']], fact: one('Play the drum and say your chant!') },
    { kind: 'make', beat: true, code: '5.3.1', ask: one('One more! Pick your animal.'), title: 'Animal chant', lines: [['Look, look,', 0], ['It can', 1], ['Look, look,', 2], ['See you', 3]], slots: [['a big green frog!', 'a small white dog!'], ['run and jump!', 'hop and bump!'], ['it waves to you!', 'it waves to me too!'], ['at half past two!', 'at the big blue zoo!']], fact: one('Play the drum and say your chant!') }];
}
