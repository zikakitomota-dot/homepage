// Geography as a travel passport: each finished trip presses a stamp (the game's sticker) into the
// passport. The hub is the world map (world-map-hub.tsx).
import type { ReactNode, Ref } from 'react';
import { Compass, Flag, Globe2, Landmark, LayoutGrid, Waves, type LucideIcon } from 'lucide-react';
import { Sticker } from '@/components/games/kit/kit';
import '@/components/games/kit/game-kit.css';
import './passport.css';

/** One stamp per trip, matching the sticker each game gives on its results screen. */
export const geographyStamps: Record<string, { name: string; colour: string; Icon: LucideIcon }> = {
  'continent-explorer': { name: 'Continents', colour: '#b5462a', Icon: Globe2 },
  'ocean-explorer': { name: 'Oceans', colour: '#1f6f8b', Icon: Waves },
  'flag-detective': { name: 'Flags', colour: '#6b3fa0', Icon: Flag },
  'landmark-explorer': { name: 'Landmarks', colour: '#8a5a1f', Icon: Landmark },
  'flag-flash': { name: 'Memory', colour: '#a8327a', Icon: LayoutGrid },
  'treasure-steps': { name: 'Treasure', colour: '#2f7348', Icon: Compass },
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
export function PassportCover({ icon, title, titleId, detail, headingRef }: { icon: ReactNode; title: string; titleId: string; detail: string; headingRef?: Ref<HTMLHeadingElement> }) {
  return <div className="pp-cover">
    <span className="pp-cover-word">PASSPORT</span>
    <span className="pp-emblem">{icon}</span>
    <h2 id={titleId} ref={headingRef} tabIndex={headingRef ? -1 : undefined} className="pp-heading">{title}</h2>
    <p>{detail}</p>
  </div>;
}
