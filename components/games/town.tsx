'use client';

// Life Skills as a little town: each game is a place (the clock tower for time, the shop for money)
// and finishing a game lights up that building's windows. Planned games stand in the street as
// buildings with a "Soon" sign until they are ready.
import { useEffect, useState, type ReactNode } from 'react';
import Link from 'next/link';
import { ArrowRight, Bell, Clock3, House, Scale, Store, ToyBrick, type LucideIcon } from 'lucide-react';
import { Chip, Stars, Sticker, TopBar } from '@/components/games/kit/kit';
import { STICKER_EVENT, readStickerBook } from '@/lib/games/stickers';
import '@/components/games/kit/game-kit.css';
import './town.css';

export type TownGame = { slug: string; title: string; description: string; detail: string; route: string };
export type TownPlanned = { slug: string; title: string };

/** One building per game; the sticker each game gives on its results screen uses the same colour and icon. */
export const townPlaces: Record<string, { name: string; colour: string; Icon: LucideIcon }> = {
  'time-detective': { name: 'Clock tower', colour: '#5b3a8a', Icon: Clock3 },
  'money-match': { name: 'Shop', colour: '#2f7d3c', Icon: Store },
  'daily-routine-builder': { name: 'Home', colour: '#b5462a', Icon: House },
  'needs-vs-wants': { name: 'Market', colour: '#1f6f8b', Icon: Scale },
  'ten-second-bell': { name: 'School', colour: '#3f5f1f', Icon: Bell },
  'money-match-level-2': { name: 'Toy shop', colour: '#a8327a', Icon: ToyBrick },
};

/** The building lighting up on a game's results screen. */
export function TownLight({ slug, isNew }: { slug: string; isNew: boolean }) {
  const place = townPlaces[slug];
  return <>
    <div className="tw-light" style={{ ['--tw-building' as string]: place.colour }}>
      <Sticker colour={place.colour} size="big" label={`${place.name} town sticker`}><place.Icon /></Sticker>
      <span className="tw-light-name">{place.name}</span>
    </div>
    <p className="tw-note">{isNew ? `Your ${place.name.toLowerCase()} lights up in town!` : `Your ${place.name.toLowerCase()} is already lit up in town.`}</p>
  </>;
}

/** The wooden sign hanging over each game's front door, used on the intro screen. */
export function TownSign({ icon, title, titleId, detail, headingRef }: { icon: ReactNode; title: string; titleId: string; detail: string; headingRef?: React.Ref<HTMLHeadingElement> }) {
  return <div className="tw-sign">
    <span className="tw-emblem">{icon}</span>
    <h2 id={titleId} ref={headingRef} tabIndex={headingRef ? -1 : undefined} className="tw-sign-title">{title}</h2>
    <p>{detail}</p>
  </div>;
}

const windowColour = (lit: boolean) => lit ? '#ffe27a' : '#b9c6cf';

/** The street: home, clock tower, shop, market, school and toy shop, with lit windows for finished games. */
function Street({ lit, ready }: { lit: Record<string, boolean>; ready: Record<string, boolean> }) {
  const home = lit['daily-routine-builder'] ?? false; const tower = lit['time-detective'] ?? false;
  const shop = lit['money-match'] ?? false; const market = lit['needs-vs-wants'] ?? false; const school = lit['ten-second-bell'] ?? false; const toys = lit['money-match-level-2'] ?? false;
  const soon = (slug: string) => ready[slug] ? undefined : 'tw-soon';
  return <svg viewBox="0 0 960 260" className="tw-street-art" aria-hidden="true" focusable="false">
    <circle cx="600" cy="44" r="22" fill="#f4d58d" />
    <path d="M40 60c10-12 30-12 38 0 12-4 22 4 20 14H32c-4-8 0-14 8-14z" fill="#fff" opacity=".85" />
    <path d="M380 40c8-10 24-10 31 0 10-3 18 3 16 11h-53c-3-6 0-11 6-11z" fill="#fff" opacity=".85" />
    <g className={soon('daily-routine-builder')}>
      <rect x="28" y="118" width="116" height="102" fill="#e8503a" /><path d="M20 122 86 76l66 46z" fill="#9c2f1f" />
      <rect x="44" y="140" width="24" height="24" fill={windowColour(home)} className={home ? 'tw-glow' : undefined} /><rect x="104" y="140" width="24" height="24" fill={windowColour(home)} className={home ? 'tw-glow' : undefined} />
      <rect x="72" y="176" width="28" height="44" fill="#7d2813" />
    </g>
    <g className={soon('time-detective')}>
      <rect x="184" y="62" width="76" height="158" fill="#6b45a8" /><path d="M176 66 222 20l46 46z" fill="#4a2c7a" />
      <circle cx="222" cy="100" r="24" fill="#fff" stroke="#4a2c7a" strokeWidth="4" /><path d="M222 100V84M222 100h12" stroke="#1b2a3a" strokeWidth="4" strokeLinecap="round" />
      <rect x="200" y="140" width="18" height="24" fill={windowColour(tower)} className={tower ? 'tw-glow' : undefined} /><rect x="226" y="140" width="18" height="24" fill={windowColour(tower)} className={tower ? 'tw-glow' : undefined} />
      <rect x="208" y="182" width="28" height="38" fill="#3a2260" />
    </g>
    <g className={soon('money-match')}>
      <rect x="292" y="112" width="148" height="108" fill="#27ae60" />
      <path d="M284 112h164l-8 26H292z" fill="#fff" /><path d="M292 112h20l-4 26h-16zM332 112h20l-2 26h-18zM372 112h20v26h-20zM412 112h20l4 26h-20z" fill="#d64545" />
      <rect x="306" y="152" width="50" height="40" fill={windowColour(shop)} className={shop ? 'tw-glow' : undefined} /><rect x="376" y="152" width="50" height="68" fill="#1d6b3c" />
      <rect x="382" y="160" width="38" height="26" fill={windowColour(shop)} className={shop ? 'tw-glow' : undefined} />
    </g>
    <g className={soon('needs-vs-wants')}>
      <path d="M472 132h148l-10-30H482z" fill="#1f6f8b" /><path d="M482 102h20l-4 30h-26zM522 102h22v30h-24zM564 102h20l8 30h-24z" fill="#fff" />
      <rect x="482" y="132" width="128" height="88" fill="#f3d3a6" /><rect x="478" y="170" width="136" height="14" fill="#a8742a" />
      <circle cx="502" cy="164" r="7" fill="#d64545" /><circle cx="520" cy="164" r="7" fill="#f4b63f" /><circle cx="538" cy="164" r="7" fill="#6aa84f" />
      <rect x="560" y="146" width="36" height="22" fill={windowColour(market)} className={market ? 'tw-glow' : undefined} />
    </g>
    <g className={soon('ten-second-bell')}>
      <rect x="650" y="124" width="132" height="96" fill="#f4b63f" /><path d="M642 128h148l-14-22H656z" fill="#3f5f1f" />
      <rect x="696" y="66" width="40" height="42" fill="#fff6e6" /><path d="M688 70 716 38l28 32z" fill="#3f5f1f" />
      <path d="M706 98c4-4 3-18 10-18s6 14 10 18z" fill={school ? '#ffc727' : '#b9c6cf'} stroke="#7d531c" strokeWidth="2" /><circle cx="716" cy="101" r="3" fill="#7d531c" />
      <rect x="662" y="146" width="28" height="26" fill={windowColour(school)} className={school ? 'tw-glow' : undefined} /><rect x="742" y="146" width="28" height="26" fill={windowColour(school)} className={school ? 'tw-glow' : undefined} />
      <rect x="700" y="164" width="32" height="56" fill="#3f5f1f" />
    </g>
    <g className={soon('money-match-level-2')}>
      <rect x="812" y="104" width="130" height="116" fill="#d9579f" /><path d="M804 104h146l-8 24H812z" fill="#ffd96b" /><path d="M804 104h24l-3 24h-13zM853 104h24v24h-24zM902 104h24l5 24h-26z" fill="#a8327a" />
      <circle cx="877" cy="74" r="20" fill="#c98b5a" /><circle cx="861" cy="57" r="8" fill="#c98b5a" /><circle cx="893" cy="57" r="8" fill="#c98b5a" /><ellipse cx="877" cy="81" rx="9" ry="7" fill="#f3d9bd" /><circle cx="869" cy="71" r="3" fill="#1b2a3a" /><circle cx="885" cy="71" r="3" fill="#1b2a3a" /><path d="M873 79h8l-4 4z" fill="#1b2a3a" /><path d="M855 104c0-14 44-14 44 0z" fill="#c98b5a" />
      <rect x="824" y="142" width="56" height="44" fill={windowColour(toys)} className={toys ? 'tw-glow' : undefined} /><rect x="832" y="170" width="16" height="16" fill="#e8503a" /><rect x="848" y="170" width="16" height="16" fill="#2f80ed" /><rect x="840" y="154" width="16" height="16" fill="#27ae60" />
      <rect x="894" y="150" width="34" height="70" fill="#7a2059" /><rect x="900" y="158" width="22" height="24" fill={windowColour(toys)} className={toys ? 'tw-glow' : undefined} />
    </g>
    <rect x="0" y="220" width="960" height="40" fill="#8a8f96" /><path d="M0 240h960" stroke="#fff" strokeWidth="3" strokeDasharray="16 12" />
  </svg>;
}

/** Where each building sits in the street, as percentages of the picture, for the tap targets and name signs. */
const spots: Record<string, { left: number; top: number; width: number; height: number }> = {
  'daily-routine-builder': { left: 2.0, top: 29, width: 14.0, height: 56 },
  'time-detective': { left: 18.3, top: 7, width: 9.7, height: 78 },
  'money-match': { left: 29.7, top: 42, width: 16.7, height: 43 },
  'needs-vs-wants': { left: 48.7, top: 38, width: 16.0, height: 47 },
  'money-match-level-2': { left: 83.8, top: 20, width: 15.2, height: 65 },
  'ten-second-bell': { left: 67.1, top: 14, width: 15.0, height: 71 },
};

export function TownHub({ games, planned }: { games: readonly TownGame[]; planned: readonly TownPlanned[] }) {
  const [earned, setEarned] = useState<Record<string, number>>({});
  useEffect(() => {
    const update = () => {
      const shelf = readStickerBook()['life-skills'] ?? {};
      setEarned(Object.fromEntries(Object.entries(shelf).map(([slug, record]) => [slug, record.stars])));
    };
    update();
    window.addEventListener(STICKER_EVENT, update);
    window.addEventListener('storage', update);
    return () => { window.removeEventListener(STICKER_EVENT, update); window.removeEventListener('storage', update); };
  }, []);

  const lit = Object.fromEntries(games.map((game) => [game.slug, (earned[game.slug] ?? 0) > 0]));
  const ready = Object.fromEntries(games.map((game) => [game.slug, true]));
  const count = games.filter((game) => lit[game.slug]).length;
  return <div className="gk gk-town gk-frame tw-town" data-theme-keep="">
    <TopBar title="My Town"><Chip>{count} of {games.length} lights on</Chip></TopBar>
    <div className="tw-street">
      <Street lit={lit} ready={ready} />
      {games.map((game) => { const spot = spots[game.slug]; return spot ? <Link key={game.slug} href={game.route} className="tw-hit" tabIndex={-1} aria-hidden="true" style={{ left: `${spot.left}%`, top: `${spot.top}%`, width: `${spot.width}%`, height: `${spot.height}%` }} data-ga-event="game_launch" data-ga-label={game.slug} /> : null; })}
      {[...games.map((game) => ({ slug: game.slug, soon: false })), ...planned.map((game) => ({ slug: game.slug, soon: true }))].map(({ slug, soon }) => { const spot = spots[slug]; const place = townPlaces[slug]; return spot && place ? <span key={slug} className={`tw-label${soon ? ' tw-label-soon' : ''}`} style={{ left: `min(${spot.left + spot.width / 2}%, calc(100% - 44px))` }} aria-hidden="true">{place.name}{soon ? ' · Soon' : ''}</span> : null; })}
    </div>
    <ul className="tw-places">
      {games.map((game) => {
        const stars = earned[game.slug] ?? 0;
        const place = townPlaces[game.slug];
        return <li key={game.slug}>
          <Link href={game.route} className="tw-place" data-ga-event="game_launch" data-ga-label={game.slug}>
            <Sticker colour={place?.colour ?? '#a3361a'} earned={stars > 0} label={stars > 0 ? `${place?.name ?? game.title} lit up` : `${place?.name ?? game.title} not lit up yet`}>{place ? <place.Icon /> : null}</Sticker>
            <span>
              <span className="tw-place-where">{place?.name}</span>
              <strong>{game.title}</strong>
              <span className="tw-desc">{game.description}</span>
              <span className="tw-desc">{game.detail}</span>
              <span className="tw-visit">Visit<ArrowRight aria-hidden="true" /></span>
            </span>
            <span className="tw-meta">{stars > 0 ? <Stars count={stars} /> : <span className="tw-new">New</span>}</span>
          </Link>
        </li>;
      })}
    </ul>
  </div>;
}
