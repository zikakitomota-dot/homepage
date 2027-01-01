// Science as an explorer's field notebook: each finished game pastes a specimen card (its sticker) into
// the notebook. The hub is the nature camp (nature-camp.tsx).
import type { ReactNode, Ref } from 'react';
import { Droplet, Feather, Gem, Leaf, Mountain, PawPrint, Sailboat, Shell, type LucideIcon } from 'lucide-react';
import { Sticker } from '@/components/games/kit/kit';
import '@/components/games/kit/game-kit.css';
import './field-notebook.css';

/** One specimen per expedition, matching the sticker each game gives on its results screen. */
export const scienceSpecimens: Record<string, { name: string; colour: string; Icon: LucideIcon }> = {
  'animal-habitats': { name: 'Feather', colour: '#8a5a1f', Icon: Feather },
  'living-or-non-living': { name: 'Leaf', colour: '#3f7d3a', Icon: Leaf },
  'five-senses-explorer': { name: 'Shell', colour: '#1f6f8b', Icon: Shell },
  'weather-explorer': { name: 'Raindrop', colour: '#2f5ea8', Icon: Droplet },
  'weigh-it-up': { name: 'Rock', colour: '#5f6b75', Icon: Mountain },
  'mirror-maze': { name: 'Crystal', colour: '#7a4aa0', Icon: Gem },
  'float-or-sink': { name: 'Toy boat', colour: '#b5462a', Icon: Sailboat },
  'food-chains': { name: 'Paw print', colour: '#7d531c', Icon: PawPrint },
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
export function NotebookCover({ icon, title, titleId, detail, headingRef }: { icon: ReactNode; title: string; titleId: string; detail: string; headingRef?: Ref<HTMLHeadingElement> }) {
  return <div className="nb-cover">
    <span className="nb-cover-icon">{icon}</span>
    <span className="nb-label"><h2 id={titleId} ref={headingRef} tabIndex={headingRef ? -1 : undefined} className="nb-heading">{title}</h2></span>
    <p>{detail}</p>
  </div>;
}
