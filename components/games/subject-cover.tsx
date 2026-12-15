'use client';

// The world's cover in the subject band, with how many of its stickers this device has collected.
import { useEffect, useState, type ReactNode } from 'react';
import { STICKER_EVENT, readStickerBook, type GameWorld } from '@/lib/games/stickers';

export function SubjectCover({ world, kicker, name, unit, slugs, icon }: { world: GameWorld; kicker: string; name: string; unit?: string; slugs: readonly string[]; icon: ReactNode }) {
  const [earned, setEarned] = useState(0);
  useEffect(() => {
    const update = () => {
      const shelf = readStickerBook()[world] ?? {};
      setEarned(slugs.filter(slug => shelf[slug]).length);
    };
    update();
    window.addEventListener(STICKER_EVENT, update);
    window.addEventListener('storage', update);
    return () => { window.removeEventListener(STICKER_EVENT, update); window.removeEventListener('storage', update); };
  }, [world, slugs]);

  return <div className="sp-cover">
    <span className="sp-cover-kicker">{kicker}</span>
    <span className="sp-cover-icon">{icon}</span>
    <p className="sp-cover-name">{name}</p>
    <span className="sp-cover-count">{slugs.length} games inside</span>
    {unit && <span className="sp-cover-pill">{earned} of {slugs.length} {unit}</span>}
  </div>;
}
