'use client';

// The English hub as a storybook: the cover, one page per game, and a shelf of stickers earned.
import { useEffect, useState } from 'react';
import Link from 'next/link';
import { BookOpen } from 'lucide-react';
import { GameIcon } from '@/components/games/game-icon';
import { Stars, Sticker } from '@/components/games/kit/kit';
import { getOverallBestScore, readProgress } from '@/lib/games/progress';
import { STICKER_EVENT, readStickerBook, starsForScore } from '@/lib/games/stickers';
import { stickerColour } from '@/lib/games/storybook';
import type { GameSummary } from '@/lib/games/types';
import '@/components/games/kit/game-kit.css';
import './storybook.css';

type Earned = Record<string, number>;

/** Stars per game: the sticker record, or (for rounds played before stickers existed) the best score. */
function readEarned(slugs: readonly string[]): Earned {
  const book = readStickerBook().english ?? {};
  const progress = readProgress();
  const earned: Earned = {};
  for (const slug of slugs) {
    const best = getOverallBestScore(progress, slug);
    const stars = Math.max(book[slug]?.stars ?? 0, best > 0 ? starsForScore(best) : 0);
    if (stars > 0) earned[slug] = stars;
  }
  return earned;
}

export function StoryBookshelf({ games, title = 'My Story Book' }: { games: readonly Pick<GameSummary, 'slug' | 'title' | 'shortDescription'>[]; title?: string }) {
  const [earned, setEarned] = useState<Earned>({});
  useEffect(() => {
    const slugs = games.map((game) => game.slug);
    const update = () => setEarned(readEarned(slugs));
    update();
    window.addEventListener(STICKER_EVENT, update);
    window.addEventListener('storage', update);
    return () => { window.removeEventListener(STICKER_EVENT, update); window.removeEventListener('storage', update); };
  }, [games]);

  const count = Object.keys(earned).length;
  return <div className="gk gk-story gk-frame sb-shelf-wrap">
    <div className="sb-book">
      <div className="sb-cover" style={{ background: '#b8392a' }}>
        <span className="sb-cover-icon"><BookOpen aria-hidden="true" /></span>
        <h3 className="sb-cover-title">{title}</h3>
        <p>{games.length} stories · pick any page</p>
        <span className="sb-cover-count">{count} of {games.length} stickers</span>
      </div>
      <div>
        <ul className="sb-pages">
          {games.map((game) => {
            const stars = earned[game.slug] ?? 0;
            return <li key={game.slug}>
              <Link href={`/games/english/${game.slug}`} className="sb-pagelink" data-ga-event="game_launch" data-ga-label={game.slug}>
                <Sticker colour={stickerColour(game.slug)} earned={stars > 0} label={stars > 0 ? `${game.title} sticker earned` : `${game.title} sticker not earned yet`}><GameIcon id={game.slug} /></Sticker>
                <span><strong>{game.title}</strong><span className="sb-desc">{game.shortDescription}</span></span>
                <span className="sb-meta">{stars > 0 ? <Stars count={stars} label={`${stars} of 3 stars`} /> : 'New page'}</span>
              </Link>
            </li>;
          })}
        </ul>
        <p className="sb-shelf-title" style={{ marginTop: 16 }}>Sticker shelf</p>
        <div className="sb-shelf" aria-label={`Sticker shelf: ${count} of ${games.length} earned`}>
          {games.map((game) => <Sticker key={game.slug} colour={stickerColour(game.slug)} earned={!!earned[game.slug]} label={earned[game.slug] ? `${game.title} sticker` : `${game.title}: not earned yet`}><GameIcon id={game.slug} /></Sticker>)}
        </div>
      </div>
    </div>
  </div>;
}
