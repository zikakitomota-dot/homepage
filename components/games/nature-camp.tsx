'use client';

// The Science hub as a nature camp: a trail winds down from the lookout hill to the camp store, with one
// game at each stop. Finishing a game wakes its stop up (the rainbow, the owl, the fire, the flower)
// and adds its specimen to the field notebook.
import type { ReactElement } from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { scienceSpecimens } from '@/components/games/field-notebook';
import { Frog } from '@/components/games/kit/art';
import { LivingPicture } from '@/components/games/science-pictures';
import { Chip, Say, Stars, Sticker, TopBar } from '@/components/games/kit/kit';
import { useEarnedStars } from '@/hooks/use-earned-stars';
import type { LivingId } from '@/lib/games/food-chains';
import '@/components/games/kit/game-kit.css';
import './nature-camp.css';

export type CampGame = { slug: string; title: string; description: string; detail: string; route: string };

const art = { viewBox: '0 0 320 200', 'aria-hidden': true as const, focusable: 'false' as const };

function LookoutHill({ on }: { on: boolean }) {
  return <svg {...art}>
    <rect width="320" height="200" fill={on ? '#bfe6f7' : '#c3d3da'} />
    {on ? <>
      <circle cx="262" cy="44" r="24" fill="#ffc727" />
      <g fill="none" strokeWidth="9"><path d="M30 170a120 120 0 0 1 240 0" stroke="#e8503a" /><path d="M39 170a111 111 0 0 1 222 0" stroke="#f4b63f" /><path d="M48 170a102 102 0 0 1 204 0" stroke="#5bb06a" /><path d="M57 170a93 93 0 0 1 186 0" stroke="#4a90d9" /></g>
    </> : <>
      <path d="M196 62c0-14 20-22 32-12 8-14 34-10 36 6 16-2 24 22 6 28h-70c-16-2-18-20-4-22z" fill="#7f929c" />
      <path d="M212 96l-6 16M234 96l-6 16M256 96l-6 16M223 118l-6 16M245 118l-6 16" stroke="#4a7fa8" strokeWidth="4" strokeLinecap="round" />
    </>}
    <path d="M0 160c60-46 130-46 190-14s90 20 130 4v50H0z" fill="#6aa84f" />
    <path d="M0 184c70-24 200-20 320 0v16H0z" fill="#4f8a3a" />
    <path d="M110 142V66" stroke="#7d531c" strokeWidth="7" strokeLinecap="round" />
    <path d="M110 68h44l-10 13 10 13h-44z" fill="#e8503a" />
    <path d="M84 142h52" stroke="#7d531c" strokeWidth="7" strokeLinecap="round" />
    <rect x="72" y="104" width="24" height="38" rx="4" fill="#fff" stroke="#55707c" strokeWidth="3" /><path d="M84 134v-18" stroke="#d64545" strokeWidth="5" strokeLinecap="round" />
  </svg>;
}

function OldTree({ on }: { on: boolean }) {
  return <svg {...art}>
    <rect width="320" height="200" fill="#cfeadb" />
    <path d="M0 150c80-30 240-30 320 0v50H0z" fill="#4f8a3a" />
    <path d="M134 184c10-40 6-80-4-112h62c-10 34-10 74 4 112z" fill="#8a5a3b" />
    <path d="M186 104c24-4 40-16 50-32" fill="none" stroke="#8a5a3b" strokeWidth="13" strokeLinecap="round" />
    <g fill="#3c8d5a"><circle cx="108" cy="54" r="40" /><circle cx="164" cy="36" r="46" /><circle cx="222" cy="54" r="38" /></g>
    <g fill="#2f7348"><circle cx="126" cy="66" r="16" /><circle cx="196" cy="62" r="18" /></g>
    <ellipse cx="161" cy="118" rx="22" ry="27" fill="#3d2414" />
    {on ? <g><path d="M144 134c0-20 6-30 17-30s17 10 17 30c-4 8-30 8-34 0z" fill="#c98a4b" /><path d="m146 104 6 8M176 104l-6 8" stroke="#c98a4b" strokeWidth="5" strokeLinecap="round" /><circle cx="154" cy="117" r="7" fill="#fff" /><circle cx="168" cy="117" r="7" fill="#fff" /><circle cx="155" cy="117" r="3.2" fill="#1d2b36" /><circle cx="167" cy="117" r="3.2" fill="#1d2b36" /><path d="m158 123 3 6 3-6z" fill="#f4b63f" /></g>
      : <g fill="#ffe27a"><circle cx="154" cy="117" r="3.4" /><circle cx="168" cy="117" r="3.4" /></g>}
    <path d="M222 82c-2 10 4 16 14 16s18-6 16-16z" fill="#a8742a" />
    {on && <g><circle cx="232" cy="76" r="8" fill="#4a90d9" /><circle cx="235" cy="74" r="1.8" fill="#1d2b36" /><path d="m239 76 8 2-8 3z" fill="#f4b63f" /></g>}
    {on && <g transform="translate(172 4)"><path d="M56 176c0-10 8-16 18-16h10c8 0 14 6 14 14v4H56z" fill="#c99a6b" /><circle cx="55" cy="172" r="6" fill="#fff" /><path d="M86 162V146M93 163l4-16" stroke="#c99a6b" strokeWidth="6" strokeLinecap="round" /><circle cx="90" cy="168" r="2" fill="#1d2b36" /></g>}
  </svg>;
}

function Campfire({ on }: { on: boolean }) {
  return <svg {...art}>
    <rect width="320" height="200" fill="#2d4a6b" />
    <g fill="#ffe9a8"><circle cx="40" cy="30" r="2.5" /><circle cx="92" cy="52" r="2" /><circle cx="150" cy="22" r="2.5" /><circle cx="214" cy="44" r="2" /><circle cx="188" cy="74" r="2" /></g>
    <circle cx="278" cy="38" r="17" fill="#f6eecb" />
    <path d="M0 122 34 76l26 34 30-48 34 52 30-36 36 44 34-52 34 50 28-34 34 46v80H0z" fill="#1f4a36" />
    <path d="M0 148c80-14 240-14 320 0v52H0z" fill="#3f6b3a" />
    <path d="M28 168 84 92l56 76z" fill="#e88a2f" /><path d="M84 92 66 168h36z" fill="#7d3a10" /><path d="M84 92 28 168h38z" fill="#f4a94a" />
    {on && <ellipse cx="226" cy="168" rx="66" ry="17" fill="#f4b63f" opacity=".35" />}
    {on ? <g><path d="M226 98c22 22 32 36 28 52-4 14-14 18-28 18s-26-6-28-20c-2-14 10-20 10-32 8 4 10 8 12 14 6-8 8-20 6-32z" fill="#e8503a" /><path d="M228 126c12 12 15 20 12 29-3 8-8 11-15 11s-13-4-14-12c0-8 6-11 6-17 5 2 6 5 7 8 3-6 5-12 4-19z" fill="#ffc727" /></g>
      : <path d="M226 142c-8-10 8-16 0-28" fill="none" stroke="#c9d3da" strokeWidth="4" strokeLinecap="round" opacity=".7" />}
    <path d="m196 160 60 16M256 160l-60 16" stroke="#8a5a3b" strokeWidth="12" strokeLinecap="round" />
  </svg>;
}

function MossyLog({ on }: { on: boolean }) {
  return <svg {...art}>
    <rect width="320" height="200" fill="#dff0c8" />
    <path d="M0 126c100-26 220-26 320 0v74H0z" fill="#6aa84f" />
    <path d="M320 146c-60 4-86 20-150 26s-110 6-170 28h320z" fill="#6cb7dc" /><path d="M200 182c20-6 40-8 60-14M242 192c16-4 30-6 44-10" stroke="#fff" strokeWidth="3" strokeLinecap="round" fill="none" />
    <rect x="42" y="106" width="150" height="46" rx="23" fill="#8a5a3b" /><ellipse cx="178" cy="129" rx="16" ry="23" fill="#e2bd8a" /><ellipse cx="178" cy="129" rx="8" ry="12" fill="none" stroke="#a8742a" strokeWidth="3" />
    <path d="M48 112c20-12 76-12 92-4-8 12-16 2-24 10s-18-4-28 4-20 4-40-10z" fill="#4f9a40" />
    <path d="M234 156c0-14 12-22 26-22s28 8 28 22z" fill="#8f9ba3" /><path d="M244 148c4-6 10-8 16-8" stroke="#c9d3da" strokeWidth="4" strokeLinecap="round" fill="none" />
    {on ? <g><path d="M92 108V62" stroke="#2f7348" strokeWidth="6" strokeLinecap="round" /><path d="M92 92c-16 0-24-8-26-18 16 0 24 6 26 18Z" fill="#3c8d5a" /><g fill="#e0608f"><circle cx="92" cy="36" r="12" /><circle cx="78" cy="48" r="12" /><circle cx="106" cy="48" r="12" /><circle cx="84" cy="62" r="12" /><circle cx="100" cy="62" r="12" /></g><circle cx="92" cy="50" r="9" fill="#ffc727" />
      <circle cx="140" cy="100" r="11" fill="#d64545" /><path d="M140 89v22" stroke="#1d2b36" strokeWidth="2" /><circle cx="151" cy="100" r="5" fill="#1d2b36" /><circle cx="135" cy="97" r="2" fill="#1d2b36" /><circle cx="136" cy="105" r="2" fill="#1d2b36" /></g>
      : <g><path d="M92 108V90" stroke="#2f7348" strokeWidth="6" strokeLinecap="round" /><path d="M92 92c-12 0-18-6-20-14 12 0 18 4 20 14ZM92 92c12 0 18-6 20-14-12 0-18 4-20 14Z" fill="#3c8d5a" /></g>}
  </svg>;
}

function CampStore({ on }: { on: boolean }) {
  const lean = on ? 0 : 9;
  return <svg {...art}>
    <rect width="320" height="200" fill={on ? '#fbe3b5' : '#cfe3ea'} />
    <path d="M0 150c80-20 240-20 320 0v50H0z" fill="#6aa84f" />
    <path d="M40 68h240v104H40z" fill="#a8742a" /><path d="M40 94h240M40 120h240M40 146h240" stroke="#8a5a24" strokeWidth="3" />
    <path d="M22 72 52 26h216l30 46z" fill="#2f6b4f" /><path d="M22 72h276v8H22z" fill="#1f4a36" />
    <rect x="66" y="88" width="188" height="66" rx="6" fill={on ? '#fff3cf' : '#5b4a3a'} />
    <g stroke={on ? '#1f4a36' : '#c9b79a'} strokeWidth="5" strokeLinecap="round" fill="none"><path d="M160 152V104" /><g transform={`rotate(${lean} 160 106)`}><path d="M112 106h96" /></g></g>
    <g fill="#d9a566" stroke="#7d531c" strokeWidth="2.5"><rect x="101" y={102 - lean * 2.2} width="22" height="22" rx="4" /><rect x="197" y={102 + lean * 1.4} width="22" height="22" rx="4" /></g>
    <rect x="54" y="152" width="212" height="12" rx="4" fill="#7d531c" />
    <path d="M268 80v14" stroke="#4d2c0d" strokeWidth="3" /><rect x="260" y="94" width="17" height="22" rx="5" fill={on ? '#ffc727' : '#8b9aa0'} stroke="#4d2c0d" strokeWidth="3" />
    {on && <><circle cx="268" cy="105" r="22" fill="#ffc727" opacity=".35" /><path d="M20 182 26 164l16-8 17 6 7 20z" fill="#8f9aa0" stroke="#55606b" strokeWidth="3" strokeLinejoin="round" /></>}
  </svg>;
}

function CrystalCave({ on }: { on: boolean }) {
  return <svg {...art}>
    <rect width="320" height="200" fill="#dcebc9" />
    <path d="M0 200V96C40 30 100 14 160 14s124 16 160 82v104z" fill="#8f9aa0" /><path d="M30 60c20 4 30 16 34 30M262 40c-16 8-24 18-26 32" stroke="#6b7a86" strokeWidth="5" strokeLinecap="round" fill="none" />
    <path d="M48 200c-6-90 44-150 112-150s118 60 112 150z" fill="#1f3447" />
    {on && <><path d="M48 126 160 92 226 158" fill="none" stroke="#ffe14d" strokeOpacity=".35" strokeWidth="20" strokeLinejoin="round" /><path d="M48 126 160 92 226 158" fill="none" stroke="#ffe14d" strokeWidth="7" strokeLinejoin="round" /></>}
    <path d="M128 84h64" stroke="#0f2230" strokeWidth="14" strokeLinecap="round" /><path d="M128 84h64" stroke={on ? '#e8f8ff' : '#7f95a5'} strokeWidth="8" strokeLinecap="round" />
    <g stroke="#0f2230" strokeWidth="3" strokeLinejoin="round" fill={on ? '#c79be8' : '#5f5a78'}><path d="M140 196l-8-34 10-16 12 16-4 34zM162 196l-4-20 8-12 9 12-3 20z" /><path d="M258 196l-4-24 8-12 9 12-3 24z" /></g>
    <path d="M226 196v-32" stroke="#3c8d5a" strokeWidth="6" strokeLinecap="round" />
    {on ? <g fill="#ff9ec0">{[0, 60, 120, 180, 240, 300].map((a) => <ellipse key={a} cx="226" cy="142" rx="9" ry="12" transform={`rotate(${a} 226 156)`} />)}<circle cx="226" cy="156" r="8" fill="#ffc727" /></g> : <path d="M226 144c12 6 10 20 0 24-10-4-12-18 0-24z" fill="#9a8aad" />}
    <path d="M20 118h26l12-9v34l-12-9H20z" fill="#ef5b3f" stroke="#0f2230" strokeWidth="3" strokeLinejoin="round" />
  </svg>;
}

function LakeJetty({ on }: { on: boolean }) {
  return <svg {...art}>
    <rect width="320" height="200" fill={on ? '#cfeefa' : '#c9d9df'} />
    <path d="M0 78 54 34l44 36 50-50 60 54 44-32 68 46v22H0z" fill="#5f9a6a" /><path d="M0 88h320v112H0z" fill={on ? '#5fb0d6' : '#7f9fae'} />
    <path d="M14 106h40M84 98h30M250 104h44M30 168h34M150 184h40" stroke="#fff" strokeWidth="4" strokeLinecap="round" opacity=".7" />
    <path d="M206 200v-52M304 200v-52M254 200v-52" stroke="#5f3c15" strokeWidth="11" /><path d="M186 138h134v16H186z" fill="#a8742a" stroke="#5f3c15" strokeWidth="3" />
    <g stroke="#5f3c15" strokeWidth="2.5"><rect x="238" y="112" width="27" height="26" rx="4" fill="#d9a566" /><rect x="268" y="112" width="27" height="26" rx="4" fill="#d9a566" /><rect x="253" y="86" width="27" height="26" rx="4" fill="#edc894" /></g>
    {on ? <g transform="translate(24 -12)" stroke="#1f2a22" strokeWidth="3" strokeLinejoin="round"><path d="M98 138V50" strokeWidth="5" /><path d="M104 52v72h50z" fill="#fff" /><path d="M92 66v58H56z" fill="#ffc727" /><path d="M46 134h112l-18 32H64z" fill="#e8503a" /></g>
      : <g transform="translate(50 -14)"><path d="M98 190V126" stroke="#5f3c15" strokeWidth="6" /><path d="m98 128 26 30H98z" fill="#c9d3da" /><g fill="none" stroke="#fff" strokeWidth="3"><circle cx="76" cy="130" r="6" /><circle cx="64" cy="112" r="4" /><circle cx="84" cy="108" r="5" /></g></g>}
    <path d="M0 176c40-10 100-6 196 4v20H0z" fill={on ? '#4a9cc4' : '#6f8f9e'} opacity=".75" />
  </svg>;
}

function SunnyMeadow({ on }: { on: boolean }) {
  const put = (x: number, y: number, size: number, id: LivingId) => <svg x={x} y={y} width={size} height={size}><LivingPicture id={id} /></svg>;
  return <svg {...art}>
    <rect width="320" height="200" fill={on ? '#cdeaf7' : '#f3dcc0'} /><circle cx="44" cy={on ? 42 : 92} r="24" fill="#ffc727" />
    <path d="M0 104c70-34 120-22 180-8s100 0 140-14v118H0z" fill="#8fc46a" /><path d="M0 142c90-26 210-20 320-4v62H0z" fill="#6aa84f" />
    {put(10, 124, 62, 'grass')}{put(70, 142, 46, 'grass')}{put(266, 138, 52, 'grass')}
    {on ? <>{put(140, 110, 60, 'rabbit')}{put(206, 98, 72, 'fox')}{put(206, 6, 78, 'eagle')}</> : <><g transform="translate(8 -24)"><path d="M140 176c0-26 46-26 46 0zM224 176c0-26 46-26 46 0z" fill="#3d2414" /><g fill="#ffe27a"><circle cx="156" cy="168" r="3" /><circle cx="168" cy="168" r="3" /><circle cx="240" cy="168" r="3" /><circle cx="252" cy="168" r="3" /></g></g></>}
  </svg>;
}

/** The stops from the hilltop down. `woken` is what appears there once the game is finished. */
const stops: readonly { slug: string; place: string; woken: string; Art: (props: { on: boolean }) => ReactElement }[] = [
  { slug: 'weather-explorer', place: 'Lookout hill', woken: 'A rainbow is out', Art: LookoutHill },
  { slug: 'animal-habitats', place: 'The old tree', woken: 'The owl is awake', Art: OldTree },
  { slug: 'five-senses-explorer', place: 'Campfire', woken: 'The fire is lit', Art: Campfire },
  { slug: 'living-or-non-living', place: 'Mossy log', woken: 'The flower is open', Art: MossyLog },
  { slug: 'weigh-it-up', place: 'Camp store', woken: 'The store is open', Art: CampStore },
  { slug: 'mirror-maze', place: 'Crystal cave', woken: 'The cave is glowing', Art: CrystalCave },
  { slug: 'food-chains', place: 'Sunny meadow', woken: 'The animals are out', Art: SunnyMeadow },
  { slug: 'float-or-sink', place: 'Lake jetty', woken: 'The boat is afloat', Art: LakeJetty },
];

export function NatureCamp({ games }: { games: readonly CampGame[] }) {
  const earned = useEarnedStars('science');
  const trail = [...games].sort((a, b) => stops.findIndex((stop) => stop.slug === a.slug) - stops.findIndex((stop) => stop.slug === b.slug));
  const count = games.filter((game) => earned[game.slug]).length;
  const tip = count === 0 ? 'Welcome to camp! Finish a game and something wakes up at that stop.'
    : count === games.length ? 'The whole camp is awake! Visit any stop again to earn more stars.'
    : `${count} ${count === 1 ? 'stop is' : 'stops are'} awake. Where shall we walk next?`;
  return <div className="gk gk-notebook gk-frame nc-camp" data-theme-keep="">
    <TopBar title="Nature Camp"><Chip>{count} of {games.length} specimens</Chip></TopBar>
    <div className="nc-body">
      <Say guide={<Frog />}><p>{tip}</p></Say>
      <ol className="nc-trail">
        {trail.map((game, index) => {
          const stars = earned[game.slug] ?? 0;
          const stop = stops.find((item) => item.slug === game.slug);
          const specimen = scienceSpecimens[game.slug];
          return <li key={game.slug} className="nc-row">
              {index > 0 && <svg className="nc-path" viewBox="0 0 100 20" preserveAspectRatio="none" aria-hidden="true"><path d="M25 0c0 12 50 8 50 20" vectorEffect="non-scaling-stroke" /></svg>}
              <Link href={game.route} className={stars > 0 ? 'nc-stop nc-awake' : 'nc-stop'} data-ga-event="game_launch" data-ga-label={game.slug}>
                {stop && <span className="nc-art"><stop.Art on={stars > 0} /><span className="nc-place">{stars > 0 ? stop.woken : stop.place}</span></span>}
                <span className="nc-sign">
                  <strong>{game.title}</strong>
                  <span className="nc-desc">{game.description}</span>
                  <span className="nc-small">{game.detail}</span>
                  <span className="nc-foot">
                    <span className="nc-go">Explore<ArrowRight aria-hidden="true" /></span>
                    {stars > 0 && specimen && <span className="nc-got"><Stars count={stars} label={`Finished, ${stars} of 3 stars`} /><Sticker colour={specimen.colour} label={`${specimen.name} specimen collected`}><specimen.Icon /></Sticker></span>}
                  </span>
                </span>
              </Link>
          </li>;
        })}
      </ol>
    </div>
  </div>;
}
