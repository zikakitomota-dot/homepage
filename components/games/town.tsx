'use client';

// Life Skills as a little town: each game is a place (the clock tower for time, the shop for money)
// and finishing a game lights up that building's windows. Planned games stand in the street as
// buildings with a "Soon" sign until they are ready.
import { useEffect, useState, type ReactNode } from 'react';
import Link from 'next/link';
import { ArrowRight, Backpack, Bell, Clock3, House, Scale, Store, ToyBrick, TrafficCone, type LucideIcon } from 'lucide-react';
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
  'pack-the-school-bag': { name: 'Bus stop', colour: '#8a5300', Icon: Backpack },
  'cross-the-road': { name: 'Crossing', colour: '#374a5c', Icon: TrafficCone },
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

/** The street is one long picture in two halves: side by side on computers, one above the other on phones. */
const halves = [{ from: 0, width: 636 }, { from: 636, width: 636 }] as const;

/** Home, clock tower, shop and market, then school, toy shop, bus stop and crossing, lit up for finished games. */
function Street({ half, lit, ready }: { half: number; lit: Record<string, boolean>; ready: Record<string, boolean> }) {
  const home = lit['daily-routine-builder'] ?? false; const tower = lit['time-detective'] ?? false;
  const shop = lit['money-match'] ?? false; const market = lit['needs-vs-wants'] ?? false; const school = lit['ten-second-bell'] ?? false; const toys = lit['money-match-level-2'] ?? false; const stop = lit['pack-the-school-bag'] ?? false; const crossing = lit['cross-the-road'] ?? false;
  const soon = (slug: string) => ready[slug] ? undefined : 'tw-soon';
  return <svg viewBox={`${halves[half].from} 0 ${halves[half].width} 260`} className="tw-street-art" aria-hidden="true" focusable="false">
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
    <path d="M1010 52c9-11 27-11 34 0 11-3 20 4 18 13h-59c-3-7 1-13 7-13z" fill="#fff" opacity=".85" />
    <rect x="0" y="220" width="1272" height="40" fill="#8a8f96" /><path d="M0 240h1272" stroke="#fff" strokeWidth="3" strokeDasharray="16 12" />
    <g className={soon('pack-the-school-bag')}>
      <path d="M984 134v86M1096 134v86" stroke="#55606b" strokeWidth="7" /><rect x="990" y="142" width="100" height="58" fill={windowColour(stop)} className={stop ? 'tw-glow' : undefined} opacity=".8" /><path d="M972 136l14-24h108l14 24z" fill="#8a5300" /><rect x="998" y="190" width="84" height="9" fill="#7d531c" /><path d="M1006 199v21M1074 199v21" stroke="#7d531c" strokeWidth="6" />
      <path d="M1034 166c0-9 14-9 14 0" fill="none" stroke="#1b2a3a" strokeWidth="3" /><rect x="1026" y="165" width="30" height="27" rx="7" fill="#e8503a" stroke="#1b2a3a" strokeWidth="2" /><rect x="1031" y="178" width="20" height="10" rx="3" fill="#ffd96b" />
      <path d="M1116 220V112" stroke="#55606b" strokeWidth="5" /><circle cx="1116" cy="104" r="16" fill="#f4b63f" stroke="#7d531c" strokeWidth="3" /><rect x="1108" y="98" width="16" height="11" rx="2" fill="#fff" /><path d="M1108 105h16" stroke="#7d531c" strokeWidth="2" />
    </g>
    <g className={soon('cross-the-road')}>
      {[0, 1, 2, 3, 4].map((i) => <rect key={i} x={1154 + i * 19} y="221" width="11" height="38" fill="#fff" />)}
      <path d="M1152 220V96" stroke="#374a5c" strokeWidth="7" /><rect x="1134" y="42" width="36" height="66" rx="8" fill="#1b2a3a" stroke="#fff" strokeWidth="2" /><g fill={crossing ? '#4b5661' : '#ff6b57'} stroke={crossing ? '#4b5661' : '#ff6b57'} strokeWidth="5" strokeLinecap="round"><circle cx="1152" cy="52" r="3" /><path d="M1152 59v8M1149 69v3M1155 69v3" /></g><g fill={crossing ? '#5ff08a' : '#4b5661'} stroke={crossing ? '#5ff08a' : '#4b5661'} strokeWidth="5" strokeLinecap="round" className={crossing ? 'tw-glow' : undefined}><circle cx="1152" cy="82" r="3" /><path d="M1152 88v5M1150 95l-5 7M1153 95l6 6" /></g>
      <circle cx="1222" cy="134" r="34" fill="#4f9a40" /><circle cx="1244" cy="118" r="24" fill="#3c8d5a" /><path d="M1228 150v70" stroke="#7d531c" strokeWidth="10" />
    </g>
  </svg>;
}

/** Where each building sits: which half of the street, then its box in the picture, for the tap targets and name signs. */
const spots: Record<string, { half: number; x: number; y: number; width: number; height: number }> = {
  'daily-routine-builder': { half: 0, x: 18, y: 74, width: 136, height: 146 },
  'time-detective': { half: 0, x: 174, y: 18, width: 96, height: 202 },
  'money-match': { half: 0, x: 284, y: 110, width: 162, height: 110 },
  'needs-vs-wants': { half: 0, x: 470, y: 98, width: 152, height: 122 },
  'ten-second-bell': { half: 1, x: 642, y: 36, width: 148, height: 184 },
  'money-match-level-2': { half: 1, x: 804, y: 50, width: 146, height: 170 },
  'pack-the-school-bag': { half: 1, x: 970, y: 86, width: 164, height: 134 },
  'cross-the-road': { half: 1, x: 1134, y: 40, width: 130, height: 218 },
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
      {halves.map(({ from, width }, half) => <div key={from} className="tw-half">
        <Street half={half} lit={lit} ready={ready} />
        {[...games.map((game) => ({ slug: game.slug, route: game.route })), ...planned.map((game) => ({ slug: game.slug, route: null }))].map(({ slug, route }) => {
          const spot = spots[slug]; const place = townPlaces[slug];
          if (!spot || !place || spot.half !== half) return null;
          const left = (spot.x - from) / width * 100, wide = spot.width / width * 100;
          return <span key={slug}>
            {route && <Link href={route} className="tw-hit" tabIndex={-1} aria-hidden="true" style={{ left: `${left}%`, top: `${spot.y / 2.6}%`, width: `${wide}%`, height: `${spot.height / 2.6}%` }} data-ga-event="game_launch" data-ga-label={slug} />}
            <span className={`tw-label${route ? '' : ' tw-label-soon'}`} style={{ left: `${left + wide / 2}%` }} aria-hidden="true">{place.name}{route ? '' : ' · Soon'}</span>
          </span>;
        })}
      </div>)}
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
