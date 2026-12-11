'use client';

// The Logic hub as an open puzzle box: the lid, and a tray holding one puzzle per game with its sticker.
import { useEffect, useState } from 'react';
import Link from 'next/link';
import { ArrowRight, Brain } from 'lucide-react';
import { GameIcon } from '@/components/games/game-icon';
import { Stars, Sticker } from '@/components/games/kit/kit';
import { STICKER_EVENT, readStickerBook } from '@/lib/games/stickers';
import '@/components/games/kit/game-kit.css';
import './puzzle-box.css';

export type PuzzleBoxGame = { slug: string; title: string; description: string; detail: string; route: string };

// One colour per puzzle, matching the sticker each game gives on its results screen.
export const logicStickerColours: Record<string, string> = { 'pattern-detective': '#b5462a', 'memory-match': '#1f6f8b', 'car-park-escape': '#6b3fa0' };

export function PuzzleBoxHub({ games }: { games: readonly PuzzleBoxGame[] }) {
  const [earned, setEarned] = useState<Record<string, number>>({});
  useEffect(() => {
    const update = () => {
      const shelf = readStickerBook().logic ?? {};
      setEarned(Object.fromEntries(Object.entries(shelf).map(([slug, record]) => [slug, record.stars])));
    };
    update();
    window.addEventListener(STICKER_EVENT, update);
    window.addEventListener('storage', update);
    return () => { window.removeEventListener(STICKER_EVENT, update); window.removeEventListener('storage', update); };
  }, []);

  const count = games.filter((game) => earned[game.slug]).length;
  return <div className="gk gk-puzzle gk-frame pb-box" data-theme-keep="">
    <div className="pb-box-inner">
      <div className="pb-lid">
        <span className="pb-lid-icon"><Brain aria-hidden="true" /></span>
        <h3 className="pb-box-lidtitle">The Puzzle Box</h3>
        <p>{games.length} puzzles · no timers</p>
        <span className="pb-box-count">{count} of {games.length} stickers</span>
      </div>
      <ul className="pb-tray">
        {games.map((game) => {
          const stars = earned[game.slug] ?? 0;
          return <li key={game.slug}>
            <Link href={game.route} className="pb-traylink" data-ga-event="game_launch" data-ga-label={game.slug}>
              <Sticker colour={logicStickerColours[game.slug] ?? '#6b3fa0'} earned={stars > 0} label={stars > 0 ? `${game.title} sticker earned` : `${game.title} sticker not earned yet`}><GameIcon id={game.slug} /></Sticker>
              <span>
                <strong>{game.title}</strong>
                <span className="pb-desc">{game.description}</span>
                <span className="pb-desc">{game.detail}</span>
                <span className="pb-play-tag">Play<ArrowRight aria-hidden="true" /></span>
              </span>
              <span className="pb-meta">{stars > 0 ? <Stars count={stars} label={`${stars} of 3 stars`} /> : 'New'}</span>
            </Link>
          </li>;
        })}
      </ul>
    </div>
  </div>;
}
