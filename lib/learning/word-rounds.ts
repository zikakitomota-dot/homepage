// Round shapes shared by the two Tahun 2 language worlds (Perpustakaan Ajaib and The Big Top).
// The activities stay in the language being learned, so most words here are plain text in one language.
import { bi, type Bi } from './lang';
import { sample, shuffle, type Rand } from './rand';

/** The same words whichever language the grown-ups read. */
export const one = (text: string): Bi => bi(text, text);
/** A voice clip and what it says (shown when the sound cannot play, or after a mistake). */
export type Voice = { src: string; text: string };
export type Face = { id: string; text?: string; icon?: string };

/** Pick one answer. */
export type PickRound = { kind: 'pick'; code: string; ask: Bi; say?: Voice; show?: { text?: string; icon?: string; doll?: Outfit }; options: Face[]; answer: string; clue: Bi; fact: Bi };
/** Drag the missing word into a sentence, or the missing letters into a word (`glue`). */
export type GapRound = { kind: 'gap'; code: string; ask: Bi; before: string; after: string; glue?: boolean; icon?: string; count?: number; say?: Voice; options: string[]; answer: string; clue: Bi; fact: Bi };
/** Put cards in a row: words into a sentence, or letters and syllables into a word (`glue`). `mixed` holds the cards. */
export type ChainRound = { kind: 'chain'; code: string; ask: Bi; words: string[]; mixed: string[]; end?: string; glue?: boolean; show?: string; icon?: string; doll?: Outfit; say?: Voice; clue: Bi; fact: Bi };
export type Spot = 'on' | 'in' | 'under' | 'left' | 'right' | 'next';
/** Do what the sentence says: put things in the right spots around a box and a table. */
export type SceneRound = { kind: 'scene'; code: string; ask: Bi; say?: Voice; moves: { thing: string; spot: Spot }[]; things: string[]; clue: Bi; fact: Bi };
/** A short text. Tap the line that answers, or pick an answer when there are options. */
export type ReadRound = { kind: 'read'; code: string; ask: Bi; title: string; lines: readonly string[]; line?: number; options?: string[]; answer?: string; clue: Bi; fact: Bi };
/** Find the mistake in a sentence, then mend it. */
export type FixRound = { kind: 'fix'; code: string; ask: Bi; parts: string[]; bad: number; options: string[]; answer: string; clue: Bi; fact: Bi };
/** Fix a word part onto a root and watch the new word come out. */
export type JoinRound = { kind: 'join'; code: string; ask: Bi; root: string; side: 'pre' | 'post'; options: string[]; answer: string; result: string; line: readonly [string, string]; icon?: string; clue: Bi; fact: Bi };
/** A verse with one line or one last word missing. Lines in the same `rhyme` group end with the same sound. */
export type VerseRound = { kind: 'verse'; code: string; ask: Bi; lines: string[]; gap: number; options: string[]; rhyme: number[]; clue: Bi; fact: Bi };
/** Free writing: every choice is right. Numbers in a line stand for a slot. Nothing is kept or sent. */
export type MakeRound = { kind: 'make'; code: string; ask: Bi; title: string; lines: (string | number)[][]; slots: string[][]; beat?: boolean; fact: Bi };
export type Slot = 'head' | 'body' | 'legs' | 'feet';
export type Outfit = Partial<Record<Slot, string>>; // clothes ids
/** Dress the clown to match the words. */
export type DressRound = { kind: 'dress'; code: string; ask: Bi; wants: Outfit; rail: string[]; clue: Bi; fact: Bi };

export type WordRound = PickRound | GapRound | ChainRound | SceneRound | ReadRound | FixRound | JoinRound | VerseRound | MakeRound | DressRound;

/** Cards for a chain in a new order: never already right. */
export function mixCards(words: readonly string[], extra: readonly string[], rand: Rand): string[] {
  const all = [...words, ...extra];
  for (let i = 0; i < 12; i++) { const m = shuffle(all, rand); if (words.some((w, k) => m[k] !== w)) return m; }
  return [...all].reverse();
}
/** `n` rounds from a pool, each with its options in a new order. */
export const pickRounds = <T extends { options: readonly unknown[] }>(pool: readonly T[], n: number, rand: Rand): T[] => sample(pool, n, rand).map((r) => ({ ...r, options: shuffle(r.options, rand) }));
