// Word Bakery: a free phonics and spelling game. Children fill a missing letter, spell whole words,
// change one letter to make a new word, and read a word to find its picture. Step 3 uses letter teams
// (sh, ch, ck, ng, ll), where two letters make one sound, so a team is always one biscuit.
import audioData from './word-bakery-audio.json';
import breakfastAudio from '../learning/breakfast-room-audio.json';

export const BAKERY_GAME_ID = 'word-bakery';
export const BAKERY_ROUNDS = 8;

/** Each word split into its sounds. */
const soundsOf = {
  cat: ['c', 'a', 't'], hat: ['h', 'a', 't'], map: ['m', 'a', 'p'], van: ['v', 'a', 'n'], can: ['c', 'a', 'n'], pan: ['p', 'a', 'n'], bag: ['b', 'a', 'g'], jam: ['j', 'a', 'm'],
  net: ['n', 'e', 't'], pen: ['p', 'e', 'n'], hen: ['h', 'e', 'n'], bed: ['b', 'e', 'd'], web: ['w', 'e', 'b'],
  pig: ['p', 'i', 'g'], pin: ['p', 'i', 'n'], dog: ['d', 'o', 'g'], log: ['l', 'o', 'g'], fox: ['f', 'o', 'x'], box: ['b', 'o', 'x'],
  bus: ['b', 'u', 's'], sun: ['s', 'u', 'n'], bun: ['b', 'u', 'n'], cup: ['c', 'u', 'p'], mug: ['m', 'u', 'g'], jug: ['j', 'u', 'g'],
  ship: ['sh', 'i', 'p'], shop: ['sh', 'o', 'p'], fish: ['f', 'i', 'sh'], shell: ['sh', 'e', 'll'], chick: ['ch', 'i', 'ck'],
  duck: ['d', 'u', 'ck'], sock: ['s', 'o', 'ck'], lock: ['l', 'o', 'ck'], ring: ['r', 'i', 'ng'], king: ['k', 'i', 'ng'],
} as const;
export type BakeryWord = keyof typeof soundsOf;
export const sounds = (word: BakeryWord): readonly string[] => soundsOf[word];
export const allWords = Object.keys(soundsOf) as BakeryWord[];
export const teams: readonly string[] = ['sh', 'ch', 'ck', 'ng', 'll'];
const isTeam = (s: string) => teams.includes(s);
export const teamWords = allWords.filter((w) => sounds(w).some(isTeam));
export const shortWords = allWords.filter((w) => !sounds(w).some(isTeam));
export const wordSentence = (w: BakeryWord) => (w === 'sun' ? 'This is the sun.' : w === 'jam' ? 'This is jam.' : w === 'hen' ? 'This is a brown hen.' : w === 'chick' ? 'This is a baby chick.' : `This is a ${w}.`);

export type Step = 1 | 2 | 3;
export const steps: readonly { step: Step; name: string; example: string }[] = [
  { step: 1, name: 'One letter', example: 'c _ t' },
  { step: 2, name: 'Whole words', example: 'c a t' },
  { step: 3, name: 'Letter teams', example: 'sh i p' },
];

/** spell: put biscuits in the gaps. `from` is set when the round changes one letter of another word. */
export type SpellRound = { kind: 'spell'; word: BakeryWord; from?: BakeryWord; gaps: number[]; tiles: string[] };
export type ReadRound = { kind: 'read'; word: BakeryWord; pictures: BakeryWord[] };
export type BakeryRound = SpellRound | ReadRound;

type Rand = () => number;
function shuffle<T>(list: readonly T[], rand: Rand): T[] {
  const a = list.slice();
  for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rand() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
  return a;
}

const vowels: readonly string[] = ['a', 'e', 'i', 'o', 'u'];
// No c, k, q or x as a wrong choice: c and k sound the same, and x is two sounds.
const consonants: readonly string[] = ['s', 't', 'p', 'n', 'm', 'd', 'g', 'r', 'h', 'b', 'f', 'l', 'j', 'v', 'w'];
/** Wrong biscuits of the same kind as the right one, never a sound already in the word. */
const spare = (like: string, word: BakeryWord, n: number, rand: Rand) =>
  shuffle((vowels.includes(like) ? vowels : isTeam(like) ? teams : consonants).filter((s) => !sounds(word).includes(s)), rand).slice(0, n);

export const differences = (a: BakeryWord, b: BakeryWord) => sounds(a).flatMap((s, i) => (sounds(b)[i] === s ? [] : [i]));
/** Words that become `word` when one letter changes. */
export const swapsInto = (word: BakeryWord) => shortWords.filter((w) => w !== word && differences(w, word).length === 1);

function gapRound(word: BakeryWord, gap: number, rand: Rand, from?: BakeryWord): SpellRound {
  const right = sounds(word)[gap];
  const wrong = spare(right, word, 3, rand).filter((s) => !from || s !== sounds(from)[gap]).slice(0, 2);
  return { kind: 'spell', word, from, gaps: [gap], tiles: shuffle([right, ...wrong], rand) };
}
function wholeRound(word: BakeryWord, rand: Rand): SpellRound {
  const all = sounds(word), team = all.find(isTeam), other = all.find((s) => !vowels.includes(s) && !isTeam(s));
  const extra = [...spare('a', word, 1, rand), ...spare(team ?? other!, word, 1, rand)];
  let tiles = shuffle([...all, ...extra], rand);
  if (tiles.join('').startsWith(all.join(''))) tiles = tiles.slice().reverse(); // never already spelled
  return { kind: 'spell', word, gaps: [0, 1, 2], tiles };
}
// These pictures are too alike to be choices for each other.
const alike: readonly (readonly BakeryWord[])[] = [['cup', 'mug'], ['hen', 'chick'], ['pan', 'can']];
function readRound(word: BakeryWord, pool: readonly BakeryWord[], rand: Rand): ReadRound {
  // The closest words make the child look at every letter.
  const near = shuffle(pool.filter((w) => w !== word && !alike.some((pair) => pair.includes(w) && pair.includes(word))), rand)
    .sort((a, b) => differences(a, word).length - differences(b, word).length);
  const first = near[0], second = near.slice(1).find((w) => !alike.some((pair) => pair.includes(w) && pair.includes(first)))!;
  return { kind: 'read', word, pictures: shuffle([word, first, second], rand) };
}

/** Eight rounds with eight different words. */
export function createBatch(step: Step, rand: Rand = Math.random): BakeryRound[] {
  if (step === 3) {
    const w = shuffle(teamWords, rand), teamAt = (word: BakeryWord) => sounds(word).findIndex(isTeam);
    return [gapRound(w[0], teamAt(w[0]), rand), gapRound(w[1], teamAt(w[1]), rand), readRound(w[2], teamWords, rand), gapRound(w[3], teamAt(w[3]), rand), wholeRound(w[4], rand), wholeRound(w[5], rand), readRound(w[6], teamWords, rand), wholeRound(w[7], rand)];
  }
  const w = shuffle(shortWords, rand);
  // x only ever ends a word, so it is never the letter to find.
  const endable = w.filter((x) => sounds(x)[2] !== 'x'), swappable = w.filter((x) => swapsInto(x).length > 0);
  const used = new Set<BakeryWord>();
  const take = (list: readonly BakeryWord[]) => { const word = list.find((x) => !used.has(x))!; used.add(word); return word; };
  if (step === 1) return [
    gapRound(take(w), 0, rand), gapRound(take(w), 0, rand), readRound(take(w), shortWords, rand), gapRound(take(endable), 2, rand),
    gapRound(take(endable), 2, rand), readRound(take(w), shortWords, rand), gapRound(take(w), 1, rand), gapRound(take(w), 1, rand),
  ];
  const swap = () => { const word = take(swappable), from = shuffle(swapsInto(word), rand)[0]; return gapRound(word, differences(from, word)[0], rand, from); };
  const a = swap(), b = swap();
  return [wholeRound(take(w), rand), wholeRound(take(w), rand), a, readRound(take(w), shortWords, rand), wholeRound(take(w), rand), b, wholeRound(take(w), rand), readRound(take(w), shortWords, rand)];
}

type BakeryClip = { id: string; text: string; path: string };
export const bakeryClips = audioData.clips as readonly BakeryClip[];
/** Seven words are already recorded and approved for Breakfast Room. */
const sharedClips = (breakfastAudio.clips as readonly BakeryClip[]).filter((c) => c.id.startsWith('word-')).map((c) => ({ ...c, id: c.id.slice(5) }));
export const clipFor = (word: BakeryWord): BakeryClip | undefined => bakeryClips.find((c) => c.id === word) ?? sharedClips.find((c) => c.id === word);
