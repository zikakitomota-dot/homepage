'use client';

// The Geography hub as a world map: a route joins the numbered pins, one per game, with a boarding pass
// for each trip below. Finishing a trip stamps its boarding pass, the same stamp the passport keeps.
import Link from 'next/link';
import { ArrowRight, Check, Plane } from 'lucide-react';
import { Penguin } from '@/components/games/kit/art';
import { Chip, Say, Stars, TopBar } from '@/components/games/kit/kit';
import { geographyStamps } from '@/components/games/passport';
import { useEarnedStars } from '@/hooks/use-earned-stars';
import '@/components/games/kit/game-kit.css';
import './world-map-hub.css';

export type TripGame = { slug: string; title: string; description: string; detail: string; route: string };

/** Where each pin stands on the 864 × 360 map: North America, the South Atlantic, Southeast Asia, western Europe, Australia and Madagascar. */
const pins: Record<string, { x: number; y: number }> = {
  'continent-explorer': { x: 192, y: 112 },
  'ocean-explorer': { x: 376, y: 276 },
  'flag-detective': { x: 676, y: 208 },
  'landmark-explorer': { x: 440, y: 102 },
  'flag-flash': { x: 776, y: 296 },
  'treasure-steps': { x: 552, y: 262 },
};
const route = 'M192 112C190 220 280 290 376 276S600 300 676 208S560 40 440 102C540 20 800 60 776 296C744 346 620 344 552 262';

export function WorldMapHub({ games }: { games: readonly TripGame[] }) {
  const earned = useEarnedStars('geography');
  const count = games.filter((game) => earned[game.slug]).length;
  const tip = count === 0 ? 'Pick a pin or a ticket. Finish a trip to stamp its ticket.'
    : count === games.length ? 'You have been everywhere! Travel again to earn more stars.'
    : `${count} ${count === 1 ? 'trip' : 'trips'} done. Where to next?`;
  return <div className="gk gk-passport gk-frame wm-hub" data-theme-keep="">
    <TopBar title="World Map"><Chip>{count} of {games.length} stamps</Chip></TopBar>
    <div className="wm-map">
      {/* eslint-disable-next-line @next/next/no-img-element -- a small static SVG needs no image optimisation */}
      <img src="/images/games/world-map.svg" alt="" width={864} height={360} />
      <svg viewBox="0 0 864 360" className="wm-route" aria-hidden="true"><path d={route} /></svg>
      {games.map((game, index) => {
        const pin = pins[game.slug]; const stamp = geographyStamps[game.slug];
        if (!pin || !stamp) return null;
        // The ticket below is the same link, so the pin is left out of the tab order and screen readers.
        return <Link key={game.slug} href={game.route} tabIndex={-1} aria-hidden="true" className="wm-pin" style={{ left: `${pin.x / 8.64}%`, top: `${pin.y / 3.6}%`, ['--wm-colour' as string]: stamp.colour }} data-ga-event="game_launch" data-ga-label={game.slug}>
          <span className="wm-pin-head">{earned[game.slug] ? <Check /> : <span>{index + 1}</span>}</span>
          <span className="wm-pin-name">{stamp.name}</span>
        </Link>;
      })}
    </div>
    <div className="wm-body">
      <Say guide={<Penguin />}><p>{tip}</p></Say>
      <ol className="wm-tickets">
        {games.map((game, index) => {
          const stars = earned[game.slug] ?? 0;
          const stamp = geographyStamps[game.slug];
          return <li key={game.slug}>
            <Link href={game.route} className="wm-ticket" style={{ ['--wm-colour' as string]: stamp?.colour ?? '#1f5f8a' }} data-ga-event="game_launch" data-ga-label={game.slug}>
              <span className="wm-strip"><Plane aria-hidden="true" />Trip {index + 1}<span className="wm-strip-to">{stamp?.name}</span></span>
              <span className="wm-main">
                <strong>{game.title}</strong>
                <span className="wm-desc">{game.description}</span>
                <span className="wm-small">{game.detail}</span>
                <span className="wm-go">Travel<ArrowRight aria-hidden="true" /></span>
              </span>
              <span className="wm-stub">
                <span className={stars > 0 ? 'wm-stamp wm-stamped' : 'wm-stamp'} role="img" aria-label={stars > 0 ? `${stamp?.name ?? game.title} stamp collected` : 'Not stamped yet'}>{stamp && <stamp.Icon />}</span>
                {stars > 0 ? <Stars count={stars} label={`${stars} of 3 stars`} /> : <span className="wm-small" aria-hidden="true">Stamp here</span>}
              </span>
            </Link>
          </li>;
        })}
      </ol>
    </div>
  </div>;
}
