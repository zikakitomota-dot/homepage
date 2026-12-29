// Letter Ladder: change one letter at a time to turn the first word into the last one.
// Every step must be a word from the lists below, and the letters on offer always include a shortest way.
import { shuffle, type LogicDifficulty } from './logic-levels';

export const LETTER_LADDER_ID = 'letter-ladder';
export const LETTER_LADDER_STARS_KEY = 'zalea-letter-ladder-v1';
export const LADDERS_PER_GAME = 3;

export type Ladder = { start: string; goal: string; letters: readonly string[] };

export const ladderLevels: Record<LogicDifficulty, { size: 3 | 4; changes: number; letters: number }> = {
  easy: { size: 3, changes: 2, letters: 4 },
  medium: { size: 3, changes: 3, letters: 6 },
  hard: { size: 4, changes: 3, letters: 6 },
};

const words = (text: string): readonly string[] => text.trim().split(/\s+/);
/** Common words a child can meet. A real word may be missing, so the game says "not in our word book". */
export const wordBook: Record<3 | 4, ReadonlySet<string>> = {
  3: new Set(words(`bad bag bat bay bed beg bet bib big bin bit bog bow box boy bud bug bun bus but cab can cap car cat cob cod cog cot cow cry cub cup cut
    dab dad dam day den dew did dig dim dip dog dot dry dug ear eat egg fan far fat fed few fig fin fit fix fog fox fry fun fur gap gas get got gum
    had ham has hat hay hen her hid him hip his hit hob hog hop hot how hug hum hut jab jam jar jaw jet jig job jog jot jug keg key kid kit
    lab lad lap law lay leg let lid lie lip lit log lot low mad man map mat may men met mix mop mow mud mug nag nap net new nod not now nut
    our pad pan pat paw pay pea peg pen pet pie pig pin pit pod pop pot pup put rag ram ran rap rat raw ray red rib rid rim rip rob rod rot row rub rug run
    sad sag sap sat saw say sea set sip sit six sob son sow sun tab tag tan tap tar tax tea ten tie tin tip toe ton top tow toy tub tug van vat vet
    wag was wax way web wet wig win won yam yes yet zip`)),
  4: new Set(words(`ball bell bill bull call fall fell fill full hall hill mall mill pull sell tall tell wall well will yell bald
    bake cake lake make take wake rake lace race face pace late gate date game name came same cave wave save gave cage page
    line mine nine pine fine vine lane cane mane hide ride side wide tide time lime bone cone zone tone hole mole pole rope hope home come some nose rose hose
    boat coat goat book cook hook look took food good wood hood moon soon noon boot root foot pool cool tool wool
    band hand land sand bank tank ring king sing wing song long pink sink wink camp lamp damp bump jump pump lump duck luck tuck back pack sack rock sock lock
    kick lick pick sick tick nest best rest test west vest lost post most fast last past cast list mist fist dust must rust just corn horn born torn worn
    card hard yard cart dart part bark dark park fork pork farm warm harm fish dish wish wash cash dash bush push rush bath path
    read bead bear dear fear gear hear near pear rear tear year wear beat heat meat neat seat bean lean mean seal meal real deal beak leak peak
    feed need seed weed feel heel peel keep deep feet meet week been seen ship shop shot chip chop slip slap clap drip drop trip trap flap flag snap
    step stop star stay play clay tray slow snow show flow glow grow blow crow mail nail sail tail rail rain pain main hair fair pair
    wind kind find mind mint tent sent went bent send mend bend lift gift left soft town down gown cold gold hold told bold fold sold roll doll
    word work worm form wild mild walk talk burn turn tube cube cute tune bike hike like bite kite five dive hive live give fire tire wire hire`)),
};

/** Things a child can picture, so the first and last words mean something. */
export const ladderEnds: Record<3 | 4, readonly string[]> = {
  3: words('bag bat bed bin box boy bug bun bus cap car cat cot cow cub cup dog egg fan fig fin fox hat hen hut jam jar jet jug key leg lid log man map mat mop mud mug net nut pan paw pen pet pie pig pin pot rat rug sea sun tap tea toe toy tub van wax web wig'),
  4: words('ball bell bull hill wall cake lake rake gate cave wave cage bone cone rope nose rose boat coat goat book hook wood moon boot foot pool wool hand sand ring king lamp duck sack rock sock nest vest corn horn card cart park fork farm fish dish bath bear pear seat bean seal seed ship shop chip flag star tray snow crow nail sail tail rain tent gift town gold doll worm tube cube bike kite hive fire'),
};

export const wordAfter = (word: string, place: number, letter: string) => word.slice(0, place) + letter + word.slice(place + 1);
export const isInBook = (word: string) => word.length === 3 || word.length === 4 ? wordBook[word.length].has(word) : false;

/** The words one change away, using only the letters on offer (or any letter when none are given). */
export function nextWords(word: string, letters: readonly string[] = 'abcdefghijklmnopqrstuvwxyz'.split('')) {
  const list: string[] = [];
  for (let place = 0; place < word.length; place += 1) for (const letter of letters) {
    const next = wordAfter(word, place, letter);
    if (next !== word && isInBook(next)) list.push(next);
  }
  return list;
}

/** A shortest way from one word to another, without the first word, or null when there is none. */
export function climb(from: string, to: string, letters?: readonly string[]): readonly string[] | null {
  const before = new Map<string, string | null>([[from, null]]);
  const queue = [from];
  for (let i = 0; i < queue.length; i += 1) {
    if (queue[i] === to) {
      const way: string[] = [];
      for (let word: string | null = to; word && word !== from; word = before.get(word)!) way.unshift(word);
      return way;
    }
    for (const next of nextWords(queue[i], letters)) if (!before.has(next)) { before.set(next, queue[i]); queue.push(next); }
  }
  return null;
}

/** The one letter that changed between two neighbouring words. */
export function changedLetter(from: string, to: string) {
  const place = Array.from(to).findIndex((letter, i) => letter !== from[i]);
  return { place, letter: to[place] };
}

export function createLadder(difficulty: LogicDifficulty, random: () => number = Math.random, used: readonly string[] = []): Ladder {
  const { size, changes, letters: count } = ladderLevels[difficulty];
  const ends = ladderEnds[size].filter((word) => !used.includes(word));
  for (;;) {
    const [start, goal] = shuffle(ends, random);
    const way = climb(start, goal);
    if (way?.length !== changes) continue;
    const needed = new Set(way.map((word, i) => changedLetter(i ? way[i - 1] : start, word).letter));
    // The spare letters each make at least one real word from the first word, so they are worth trying.
    const spare = shuffle(Array.from(new Set(nextWords(start).map((word) => changedLetter(start, word).letter))), random).filter((letter) => !needed.has(letter));
    if (needed.size + spare.length < count) continue;
    return { start, goal, letters: [...Array.from(needed), ...spare].slice(0, count).sort() };
  }
}
