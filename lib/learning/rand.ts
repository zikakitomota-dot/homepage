// Small helpers for the seeded round generators. Pass a seeded `rand` in tests.
export type Rand = () => number;
export const between = (rand: Rand, lo: number, hi: number) => lo + Math.floor(rand() * (hi - lo + 1));
export const pick = <T,>(list: readonly T[], rand: Rand) => list[Math.floor(rand() * list.length)];
export function shuffle<T>(items: readonly T[], rand: Rand): T[] {
  const a = items.slice();
  for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rand() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
  return a;
}
export const sample = <T,>(items: readonly T[], count: number, rand: Rand) => shuffle(items, rand).slice(0, count);
export const range = (lo: number, hi: number) => Array.from({ length: Math.max(0, hi - lo + 1) }, (_, i) => lo + i);
/** Three different choices with the answer among them. `misses` are tried in order and must pass `ok`. */
export function threeChoices(answer: number, misses: readonly number[], ok: (n: number) => boolean, rand: Rand): number[] {
  const set = new Set([answer]);
  for (const m of misses) { if (set.size === 3) break; if (ok(m)) set.add(m); }
  return shuffle(Array.from(set), rand);
}
