'use client';

// Science as an explorer's field notebook: the hub is the open notebook with one page entry per
// expedition, and each finished game pastes a specimen card (its sticker) into the notebook.
import { useEffect, useState, type ReactNode } from 'react';
import Link from 'next/link';
import { ArrowRight, Droplet, Feather, Leaf, Microscope, Shell, type LucideIcon } from 'lucide-react';
import { Stars, Sticker } from '@/components/games/kit/kit';
import { STICKER_EVENT, readStickerBook } from '@/lib/games/stickers';
import '@/components/games/kit/game-kit.css';
import './field-notebook.css';

export type NotebookGame = { slug: string; title: string; description: string; detail: string; route: string };

/** One specimen per expedition, matching the sticker each game gives on its results screen. */
export const scienceSpecimens: Record<string, { name: string; colour: string; Icon: LucideIcon }> = {
  'animal-habitats': { name: 'Feather', colour: '#8a5a1f', Icon: Feather },
  'living-or-non-living': { name: 'Leaf', colour: '#3f7d3a', Icon: Leaf },
  'five-senses-explorer': { name: 'Shell', colour: '#1f6f8b', Icon: Shell },
  'weather-explorer': { name: 'Raindrop', colour: '#2f5ea8', Icon: Droplet },
};

/** The specimen card shown on a game's results screen. */
export function SpecimenCard({ slug, isNew }: { slug: string; isNew: boolean }) {
  const specimen = scienceSpecimens[slug];
  return <>
    <div className="nb-specimen">
      <Sticker colour={specimen.colour} size="big" label={`${specimen.name} specimen card`}><specimen.Icon /></Sticker>
      <span className="nb-specimen-name">Specimen: {specimen.name}</span>
    </div>
    <p className="nb-sticker-note">{isNew ? 'New specimen for your field notebook!' : 'This specimen is already in your field notebook.'}</p>
  </>;
}

/** The notebook cover used on each game's intro screen. */
export function NotebookCover({ icon, title, titleId, detail }: { icon: ReactNode; title: string; titleId: string; detail: string }) {
  return <div className="nb-cover">
    <span className="nb-cover-icon">{icon}</span>
    <span className="nb-label"><h2 id={titleId} className="nb-heading">{title}</h2></span>
    <p>{detail}</p>
  </div>;
}

export function FieldNotebookHub({ games }: { games: readonly NotebookGame[] }) {
  const [earned, setEarned] = useState<Record<string, number>>({});
  useEffect(() => {
    const update = () => {
      const shelf = readStickerBook().science ?? {};
      setEarned(Object.fromEntries(Object.entries(shelf).map(([slug, record]) => [slug, record.stars])));
    };
    update();
    window.addEventListener(STICKER_EVENT, update);
    window.addEventListener('storage', update);
    return () => { window.removeEventListener(STICKER_EVENT, update); window.removeEventListener('storage', update); };
  }, []);

  const count = games.filter((game) => earned[game.slug]).length;
  return <div className="gk gk-notebook gk-frame nb-book" data-theme-keep="">
    <div className="nb-book-inner">
      <div className="nb-cover">
        <span className="nb-cover-icon"><Microscope aria-hidden="true" /></span>
        <span className="nb-label"><h3>Field Notebook</h3></span>
        <p>{games.length} expeditions · no timers</p>
        <span className="nb-count">{count} of {games.length} specimens</span>
      </div>
      <ul className="nb-page nb-entries">
        {games.map((game) => {
          const stars = earned[game.slug] ?? 0;
          const specimen = scienceSpecimens[game.slug];
          return <li key={game.slug}>
            <Link href={game.route} className="nb-entry" data-ga-event="game_launch" data-ga-label={game.slug}>
              <Sticker colour={specimen?.colour ?? '#2f6b4f'} earned={stars > 0} label={stars > 0 ? `${specimen?.name ?? game.title} specimen collected` : `${specimen?.name ?? game.title} specimen not collected yet`}>{specimen ? <specimen.Icon /> : null}</Sticker>
              <span>
                <strong>{game.title}</strong>
                <span className="nb-desc">{game.description}</span>
                <span className="nb-desc">{game.detail}</span>
                <span className="nb-play-tag">Explore<ArrowRight aria-hidden="true" /></span>
              </span>
              <span className="nb-meta">{stars > 0 ? <Stars count={stars} label={`${stars} of 3 stars`} /> : 'New'}</span>
            </Link>
          </li>;
        })}
      </ul>
    </div>
  </div>;
}
