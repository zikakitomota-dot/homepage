'use client';

import Link from 'next/link';
import type { Bi } from '@/lib/learning/lang';
import { games, shipRooms, standards3, tahun3Store, whaleRooms, type GameId } from '@/lib/learning/tahun-3';
import { gameStars } from '@/lib/learning/year-progress';
import { bi } from '@/lib/learning/lang';
import { useLang } from '../lang';
import { useYearProgress } from '../tahun-2/use-tahun-2';
import { Crab, Octopus, RoomArt, Ship, Whale } from './sea-art';
import { Bubbles, Weed } from './sea-hub';
import './sea.css';

export type World = 'kapal' | 'paus';
const hello: Record<World, Bi> = {
  kapal: bi('Saya Kapten Kurita! Bantu saya baiki kapal ini. Bilik yang malap belum dibuka.', 'I’m Captain Octopus! Help me mend this ship. The dim rooms are not open yet.'),
  paus: bi('Saya Ketam! Ini stesen sains kami. Bilik yang malap belum dibuka.', 'I’m Crab! This is our science station. The dim rooms are not open yet.'),
};

/** Inside one place on the sea bed: one room per topic. */
export function SeaWorld({ world }: { world: World }) {
  const lang = useLang(), progress = useYearProgress(tahun3Store), ship = world === 'kapal';
  const L = (ms: string, en: string) => (lang === 'en' ? en : ms);
  return <div className="t3" lang={lang}>
    <svg className="t3-view" viewBox="0 0 600 240" aria-hidden="true">
      <path d="M0 0h600v240H0z" fill="#2c89a5" /><path d="M0 90q150-26 300 0t300-6v156H0z" fill="#1b6f8f" /><path d="M0 206q150-26 300-6t300-6v46H0z" fill="#f2d9a0" />
      <Bubbles n={6} x={40} y={190} /><Bubbles n={4} x={500} y={170} /><Weed x={60} y={224} /><Weed x={540} y={222} red />
      <g transform="translate(300 142) scale(1.5)">{ship ? <Ship /> : <Whale />}</g>
    </svg>
    <div className="t3-in">
      <div className="t3-hello">{ship ? <Octopus /> : <Crab />}<p>{hello[world][lang]}</p></div>
      <ul className="t3-rooms">{(ship ? shipRooms : whaleRooms).map((r) => {
        const stars = r.game ? gameStars(progress?.games[r.game]) : 0;
        return <li key={r.id}>{r.route ? <Link href={r.route} className="t3-card"><RoomArt id={r.id} /><span><b>{r.name[lang]}</b><i>{stars ? <><span aria-hidden="true">★ {stars}/9</span><span className="sr-only">{L(`${stars} daripada 9 bintang`, `${stars} of 9 stars`)}</span></> : `${L('Main', 'Play')} ›`}</i></span></Link>
          : <div className="t3-card t3-shut"><RoomArt id={r.id} /><span><b>{r.name[lang]}</b><span className="sr-only">{L('Akan datang', 'Coming soon')}</span></span></div>}</li>;
      })}</ul>
    </div>
  </div>;
}

/** For grown-ups: answers so far for each learning standard of one world. */
export function SeaProgress({ world }: { world: World }) {
  const lang = useLang(), progress = useYearProgress(tahun3Store);
  const L = (ms: string, en: string) => (lang === 'en' ? en : ms);
  const rows = (Object.keys(games) as GameId[]).filter((id) => games[id].place === (world === 'kapal' ? 'mat' : 'sn')).flatMap((id) => games[id].codes.map((code) => ({ code, title: standards3[id][code], tally: progress?.games[id]?.standards[code] })));
  return <ul lang={lang}>{rows.map(({ code, title, tally }) => <li key={code}><b>SP {code}</b> {title[lang]}: {tally ? L(`${tally.correct} betul daripada ${tally.tries} cubaan`, `${tally.correct} right out of ${tally.tries} tries`) : L('belum dicuba', 'not tried yet')}</li>)}</ul>;
}
