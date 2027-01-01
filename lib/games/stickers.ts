// Sticker collection shared by every game world. One sticker per game, kept with its best star count.
// Stored on this device only, with no names or personal details.

export type GameWorld = 'english' | 'maths' | 'science' | 'geography' | 'logic' | 'life-skills' | 'art-music';
export type StickerRecord = { stars: number; plays: number };
export type StickerBook = Partial<Record<GameWorld, Record<string, StickerRecord>>>;

export const STICKER_KEY = 'zalea-game-stickers-v1';
export const STICKER_EVENT = 'zalea-game-stickers-changed';
const worlds: readonly GameWorld[] = ['english', 'maths', 'science', 'geography', 'logic', 'life-skills', 'art-music'];

type StorageLike = Pick<Storage, 'getItem' | 'setItem'>;
const storage = (): StorageLike | null => (typeof window === 'undefined' ? null : window.localStorage);

/** Stars for a 10-question round: 9–10 earns three, 6–8 two, anything finished one. */
export function starsForScore(score: number, total = 10) {
  const ratio = total > 0 ? score / total : 0;
  return ratio >= 0.9 ? 3 : ratio >= 0.6 ? 2 : 1;
}

export function parseStickerBook(raw: string | null): StickerBook {
  if (!raw) return {};
  try {
    const value = JSON.parse(raw) as unknown;
    if (!value || typeof value !== 'object') return {};
    const book: StickerBook = {};
    for (const world of worlds) {
      const entries = (value as Record<string, unknown>)[world];
      if (!entries || typeof entries !== 'object') continue;
      const clean: Record<string, StickerRecord> = {};
      for (const [slug, record] of Object.entries(entries as Record<string, unknown>)) {
        const r = record as Partial<StickerRecord> | null;
        if (!r || typeof r.stars !== 'number' || typeof r.plays !== 'number') continue;
        clean[slug] = { stars: Math.max(0, Math.min(3, Math.round(r.stars))), plays: Math.max(0, Math.round(r.plays)) };
      }
      book[world] = clean;
    }
    return book;
  } catch {
    return {};
  }
}

export function readStickerBook(store: StorageLike | null = storage()): StickerBook {
  try { return parseStickerBook(store?.getItem(STICKER_KEY) ?? null); } catch { return {}; }
}

/** Records a finished game. Returns the updated book and whether this was a new sticker. */
export function recordSticker(world: GameWorld, slug: string, stars: number, store: StorageLike | null = storage()) {
  const book = readStickerBook(store);
  const shelf = { ...(book[world] ?? {}) };
  const before = shelf[slug];
  shelf[slug] = { stars: Math.max(before?.stars ?? 0, Math.min(3, stars)), plays: (before?.plays ?? 0) + 1 };
  const next: StickerBook = { ...book, [world]: shelf };
  try {
    store?.setItem(STICKER_KEY, JSON.stringify(next));
    if (typeof window !== 'undefined') window.dispatchEvent(new Event(STICKER_EVENT));
  } catch {
    // A full or blocked storage area must never stop a child from playing.
  }
  return { book: next, isNew: !before };
}
