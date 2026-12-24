'use client';

import { useEffect, useState } from 'react';
import { STICKER_EVENT, readStickerBook, type GameWorld } from '@/lib/games/stickers';

/** Best stars per finished game in one subject, kept up to date while the page is open. Empty until the browser has loaded. */
export function useEarnedStars(world: GameWorld) {
  const [earned, setEarned] = useState<Record<string, number>>({});
  useEffect(() => {
    const update = () => setEarned(Object.fromEntries(Object.entries(readStickerBook()[world] ?? {}).map(([slug, record]) => [slug, record.stars])));
    update();
    window.addEventListener(STICKER_EVENT, update);
    window.addEventListener('storage', update);
    return () => { window.removeEventListener(STICKER_EVENT, update); window.removeEventListener('storage', update); };
  }, [world]);
  return earned;
}
