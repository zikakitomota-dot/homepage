'use client';

// Geography as a travel passport: the hub is the open passport with one trip per game, and each
// finished trip presses a stamp (the game's sticker) into the passport.
import { useEffect, useState, type ReactNode } from 'react';
import Link from 'next/link';
import { ArrowRight, Flag, Globe2, Landmark, Waves, type LucideIcon } from 'lucide-react';
import { Stars, Sticker } from '@/components/games/kit/kit';
import { STICKER_EVENT, readStickerBook } from '@/lib/games/stickers';
import '@/components/games/kit/game-kit.css';
import './passport.css';

export type PassportGame = { slug: string; title: string; description: string; detail: string; route: string };

/** One stamp per trip, matching the sticker each game gives on its results screen. */
export const geographyStamps: Record<string, { name: string; colour: string; Icon: LucideIcon }> = {
  'continent-explorer': { name: 'Continents', colour: '#b5462a', Icon: Globe2 },
  'ocean-explorer': { name: 'Oceans', colour: '#1f6f8b', Icon: Waves },
  'flag-detective': { name: 'Flags', colour: '#6b3fa0', Icon: Flag },
  'landmark-explorer': { name: 'Landmarks', colour: '#8a5a1f', Icon: Landmark },
};

/** The stamp shown on a game's results screen. */
export function PassportStamp({ slug, isNew }: { slug: string; isNew: boolean }) {
  const stamp = geographyStamps[slug];
  return <>
    <div className="pp-stamp">
      <Sticker colour={stamp.colour} size="big" label={`${stamp.name} passport stamp`}><stamp.Icon /></Sticker>
      <span className="pp-stamp-name">{stamp.name}</span>
    </div>
    <p className="pp-sticker-note">{isNew ? 'New stamp for your passport!' : 'This stamp is already in your passport.'}</p>
  </>;
}

/** The passport cover used on each game's intro screen. */
export function PassportCover({ icon, title, titleId, detail }: { icon: ReactNode; title: string; titleId: string; detail: string }) {
  return <div className="pp-cover">
    <span className="pp-cover-word">PASSPORT</span>
    <span className="pp-emblem">{icon}</span>
    <h2 id={titleId} className="pp-heading">{title}</h2>
    <p>{detail}</p>
  </div>;
}

export function PassportHub({ games }: { games: readonly PassportGame[] }) {
  const [earned, setEarned] = useState<Record<string, number>>({});
  useEffect(() => {
    const update = () => {
      const shelf = readStickerBook().geography ?? {};
      setEarned(Object.fromEntries(Object.entries(shelf).map(([slug, record]) => [slug, record.stars])));
    };
    update();
    window.addEventListener(STICKER_EVENT, update);
    window.addEventListener('storage', update);
    return () => { window.removeEventListener(STICKER_EVENT, update); window.removeEventListener('storage', update); };
  }, []);

  const count = games.filter((game) => earned[game.slug]).length;
  return <div className="gk gk-passport gk-frame pp-book" data-theme-keep="">
    <div className="pp-book-inner">
      <div className="pp-cover">
        <span className="pp-cover-word">PASSPORT</span>
        <span className="pp-emblem"><Globe2 aria-hidden="true" /></span>
        <h3>My Passport</h3>
        <p>{games.length} trips · no timers</p>
        <span className="pp-count">{count} of {games.length} stamps</span>
      </div>
      <ul className="pp-page pp-trips">
        {games.map((game) => {
          const stars = earned[game.slug] ?? 0;
          const stamp = geographyStamps[game.slug];
          return <li key={game.slug}>
            <Link href={game.route} className="pp-trip" data-ga-event="game_launch" data-ga-label={game.slug}>
              <Sticker colour={stamp?.colour ?? '#1f5f8a'} earned={stars > 0} label={stars > 0 ? `${stamp?.name ?? game.title} stamp collected` : `${stamp?.name ?? game.title} stamp not collected yet`}>{stamp ? <stamp.Icon /> : null}</Sticker>
              <span>
                <strong>{game.title}</strong>
                <span className="pp-desc">{game.description}</span>
                <span className="pp-desc">{game.detail}</span>
                <span className="pp-play-tag">Travel<ArrowRight aria-hidden="true" /></span>
              </span>
              <span className="pp-meta">{stars > 0 ? <Stars count={stars} label={`${stars} of 3 stars`} /> : 'New'}</span>
            </Link>
          </li>;
        })}
      </ul>
    </div>
  </div>;
}
