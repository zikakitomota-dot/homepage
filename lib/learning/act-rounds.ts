// Round shapes shared by the Tahun 2 Moral and PE/Health worlds: a small story with a choice, things to spot,
// things to pack, things to wipe clean, something for each person, and a jar to fill. All words are ours.
import { bi, type Bi } from './lang';
import { sample, shuffle, type Rand } from './rand';

/** `after` is what happens when the child picks a choice that is not the right one. */
export type StoryChoice = { id: string; text: Bi; after: Bi };
export type StoryRound = { kind: 'kisah'; code: string; who: string; story: Bi; ask: Bi; options: StoryChoice[]; answer: string; fact: Bi; /** Small pictures beside the story. */ show?: string[]; /** A figure in this pose instead of a face. */ pose?: string };
export type SpotItem = { id: string; icon: string; name: Bi; hit: boolean };
export type SpotRound = { kind: 'spot'; code: string; look: 'senyap' | 'bahaya'; ask: Bi; items: SpotItem[]; miss: Bi; fact: Bi };
export type Thing = { id: string; icon: string; name: Bi };
export type PackRound = { kind: 'pack'; code: string; look: 'bakul' | 'beg'; story: Bi; ask: Bi; need: string[]; shelf: Thing[]; fact: Bi };
export type WipeRound = { kind: 'lap'; code: string; look: 'dek' | 'tangan'; ask: Bi; spots: number[]; fact: Bi };
/** Every target wants exactly one of the things in the tray. */
export type Target = { id: string; who?: string; icon?: string; text: Bi };
export type GiveRound = { kind: 'beri'; code: string; ask: Bi; targets: Target[]; tray: { id: string; icon?: string; name: Bi }[]; clue: Bi; fact: Bi };
export type JarRound = { kind: 'balang'; code: string; ask: Bi; cards: { id: string; name: Bi; good: boolean }[]; miss: Bi; fact: Bi };

export const WHAT = bi('Apa yang patut dibuat?', 'What is the right thing to do?');
export const WHY = bi('Kenapa?', 'Why?');
export const THEN = bi('Apa akan jadi?', 'What will happen?');

/** One story: who, what happened, the right choice, what follows, then the other choices and what each would lead to. */
export type Tale = { who: string; story: Bi; ask: Bi; right: Bi; fact: Bi; wrong: [Bi, Bi][]; pose?: string };
export const tale = (who: string, story: Bi, right: Bi, fact: Bi, a: [Bi, Bi], b: [Bi, Bi], ask: Bi = WHAT, pose?: string): Tale => ({ who, story, ask, right, fact, wrong: [a, b], pose });
export function storyRound(code: string, t: Tale, rand: Rand): StoryRound {
  const options = shuffle([{ id: 'a', text: t.right, after: t.fact }, ...t.wrong.map(([text, after], i) => ({ id: 'bc'[i], text, after }))], rand);
  return { kind: 'kisah', code, who: t.who, story: t.story, ask: t.ask, options, answer: 'a', fact: t.fact, ...(t.pose ? { pose: t.pose } : {}) };
}
/** `count` different stories for one code. */
export const stories = (code: string, pool: readonly Tale[], count: number, rand: Rand) => sample(pool, count, rand).map((t) => storyRound(code, t, rand));

/** Pairs of a target and the thing it wants, with a few extra things in the tray. */
export type Pair = { target: Target; thing: { id: string; icon?: string; name: Bi } };
export function giveRound(code: string, ask: Bi, pool: readonly Pair[], count: number, extra: number, clue: Bi, fact: Bi, rand: Rand): GiveRound {
  const all = sample(pool, count + extra, rand), chosen = all.slice(0, count);
  return { kind: 'beri', code, ask, targets: chosen.map((x) => ({ ...x.target, id: x.thing.id })), tray: shuffle(all.map((x) => x.thing), rand), clue, fact };
}
export function jarRound(code: string, ask: Bi, good: readonly Bi[], bad: readonly Bi[], miss: Bi, fact: Bi, rand: Rand): JarRound {
  const make = (list: readonly Bi[], ok: boolean, n: number) => sample(list.map((name, i) => ({ id: `${ok ? 'y' : 'n'}${i}`, name, good: ok })), n, rand);
  return { kind: 'balang', code, ask, cards: shuffle([...make(good, true, 4), ...make(bad, false, 2)], rand), miss, fact };
}
/** Muddy places on a board of 12 squares. */
export const wipeRound = (code: string, look: WipeRound['look'], ask: Bi, count: number, fact: Bi, rand: Rand): WipeRound => ({ kind: 'lap', code, look, ask, spots: sample(Array.from({ length: 12 }, (_, i) => i), count, rand).sort((a, b) => a - b), fact });
export function spotRound(code: string, look: SpotRound['look'], ask: Bi, pool: readonly SpotItem[], hits: number, others: number, miss: Bi, fact: Bi, rand: Rand): SpotRound {
  return { kind: 'spot', code, look, ask, items: shuffle([...sample(pool.filter((x) => x.hit), hits, rand), ...sample(pool.filter((x) => !x.hit), others, rand)], rand), miss, fact };
}
