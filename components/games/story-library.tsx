'use client';

// The English hub as a story library: one shelf per topic, one book per game. A finished game's
// book turns from plain paper to full colour.
import { useEffect, useState, type CSSProperties } from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { GameIcon } from '@/components/games/game-icon';
import { Owl } from '@/components/games/kit/art';
import { Chip, Say, Stars, TopBar } from '@/components/games/kit/kit';
import { getOverallBestScore, readProgress } from '@/lib/games/progress';
import { STICKER_EVENT, readStickerBook, starsForScore } from '@/lib/games/stickers';
import { englishShelves, stickerColour } from '@/lib/games/storybook';
import type { GameSummary } from '@/lib/games/types';
import '@/components/games/kit/game-kit.css';
import './storybook.css';

type Earned = Record<string, number>;
type Book = Pick<GameSummary, 'slug' | 'title' | 'shortDescription'>;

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

/** Things that fill the empty end of a shelf. */
function ShelfThing({ kind }: { kind: string }) {
  const props = { viewBox: '0 0 140 130', 'aria-hidden': true as const, focusable: 'false' as const };
  if (kind === 'phonics') return <svg {...props}><g stroke="rgba(0,0,0,.18)" strokeWidth="2"><rect x="8" y="82" width="48" height="48" rx="6" fill="#2f80ed" /><rect x="60" y="82" width="48" height="48" rx="6" fill="#f4b63f" /><rect x="35" y="32" width="48" height="48" rx="6" fill="#c2412d" /></g><g fontFamily="var(--z-font-display),sans-serif" fontWeight="700" fontSize="32" textAnchor="middle"><text x="32" y="117" fill="#fff">b</text><text x="84" y="117" fill="#1b2a3a">c</text><text x="59" y="67" fill="#fff">a</text></g></svg>;
  if (kind === 'sentences') return <svg {...props}><path d="M70 84C64 54 46 42 26 44c4 24 20 36 44 40ZM70 84c2-34 16-54 42-58 2 30-14 50-42 58ZM70 86C62 60 62 34 72 12c14 22 14 48-2 74Z" fill="#3c8d5a" /><path d="M42 82h56l-8 48H50Z" fill="#c2612d" /><rect x="38" y="76" width="64" height="14" rx="4" fill="#a34d20" /></svg>;
  return <svg {...props}><circle cx="68" cy="58" r="40" fill="#5aa9dc" /><path d="M42 42c10-16 24-14 28-6s-8 10-6 20-12 14-18 6-8-12-4-20ZM78 60c10-6 22 0 20 10s-14 20-20 14-8-18 0-24Z" fill="#6bb35c" /><path d="M96 20a50 50 0 0 1-34 88" fill="none" stroke="#7d531c" strokeWidth="6" strokeLinecap="round" /><path d="M66 106v14M42 126h50" stroke="#7d531c" strokeWidth="9" strokeLinecap="round" /></svg>;
}

export function StoryLibrary({ games }: { games: readonly Book[] }) {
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
  const tip = count === games.length ? 'Every book is in full colour! Play any one again to earn more stars.'
    : count === 0 ? 'Welcome! Finish a game and its book fills with colour.'
    : `${count} ${count === 1 ? 'book is' : 'books are'} in full colour. Which one is next?`;
  return <div className="gk gk-story gk-frame sb-library" data-theme-keep="">
    <TopBar title="Story Library"><Chip>{count} of {games.length} books finished</Chip></TopBar>
    <div className="sb-lib-body">
      <Say guide={<Owl />}><p>{tip}</p></Say>
      <div className="sb-case">
        {englishShelves.map((shelf) => <section key={shelf.id} className={`sb-bay sb-bay-${shelf.id}`} aria-labelledby={`shelf-${shelf.id}`}>
          <h3 id={`shelf-${shelf.id}`} className="sb-bay-head"><span className="sb-area">{shelf.area}</span>{' '}{shelf.topic}</h3>
          <ul className="sb-books">
            {shelf.slugs.map((slug) => {
              const game = games.find((item) => item.slug === slug);
              if (!game) return null;
              const stars = earned[slug] ?? 0;
              return <li key={slug}>
                <Link href={`/games/english/${slug}`} className={stars > 0 ? 'sb-vol sb-vol-done' : 'sb-vol'} style={{ '--sb-book': stickerColour(slug) } as CSSProperties} data-ga-event="game_launch" data-ga-label={slug}>
                  <span className="sb-vol-icon"><GameIcon id={slug} /></span>
                  <strong>{game.title}</strong>
                  <span className="sb-vol-desc">{game.shortDescription}</span>
                  <span className="sb-vol-state">{stars > 0 ? <Stars count={stars} label={`Finished, ${stars} of 3 stars`} /> : <>Play<ArrowRight aria-hidden="true" /></>}</span>
                </Link>
              </li>;
            })}
            {shelf.slugs.length % 2 === 1 && <li className={shelf.id === 'phonics' ? 'sb-decor' : 'sb-decor sb-decor-small'} aria-hidden="true"><ShelfThing kind={shelf.id} /></li>}
          </ul>
        </section>)}
      </div>
    </div>
  </div>;
}
