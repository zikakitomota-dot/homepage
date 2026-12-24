// Science as an explorer's field notebook: each finished game pastes a specimen card (its sticker) into
// the notebook. The hub is the nature camp (nature-camp.tsx).
import type { ReactNode } from 'react';
import { Droplet, Feather, Leaf, Shell, type LucideIcon } from 'lucide-react';
import { Sticker } from '@/components/games/kit/kit';
import '@/components/games/kit/game-kit.css';
import './field-notebook.css';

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
