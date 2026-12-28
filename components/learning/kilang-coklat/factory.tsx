'use client';

import Link from 'next/link';
import { rooms, standards } from '@/lib/learning/kilang-coklat';
import { games, gameStars, type GameId } from '@/lib/learning/tahun-2';
import { useLang } from '../lang';
import { useTahun2 } from '../tahun-2/use-tahun-2';
import { Koko, Roof, RoomArt } from './art';
import './kilang-coklat.css';

/** The factory with its front wall off: one room per Matematik Tahun 2 topic. */
export function Factory() {
  const lang = useLang(), progress = useTahun2();
  const L = (ms: string, en: string) => (lang === 'en' ? en : ms);
  return <div className="kc kc-factory" lang={lang}>
    <Roof />
    <div className="kc-build">
      <div className="kc-sign"><Koko /><div><h2>{L('Selamat datang!', 'Welcome!')}</h2><p>{L('Saya Koko. Jom mula di Dulang Darab!', 'I’m Koko. Let’s start at Times Trays!')}</p></div></div>
      <ul className="kc-rooms">{rooms.map((r) => {
        const stars = r.game ? gameStars(progress?.games[r.game]) : 0;
        const label = <><b>{r.name[lang]}</b><span>{r.text[lang]}</span></>;
        return <li key={r.id}>{r.route
          ? <Link href={r.route} className="kc-room kc-open"><RoomArt id={r.id} /><div>{label}<strong>{stars ? L(`★ ${stars} daripada 9 bintang`, `★ ${stars} of 9 stars`) : L('Main →', 'Play →')}</strong></div></Link>
          : <div className="kc-room"><RoomArt id={r.id} /><div>{label}<small>{L('Akan datang', 'Coming soon')}</small></div></div>}</li>;
      })}</ul>
    </div>
    <div className="kc-ground" />
  </div>;
}

/** For grown-ups: answers so far for each learning standard the open games practise. */
export function FactoryProgress() {
  const lang = useLang(), progress = useTahun2();
  const L = (ms: string, en: string) => (lang === 'en' ? en : ms);
  const rows = (Object.keys(games) as GameId[]).filter((id) => games[id].planet === 'mat').flatMap((id) => games[id].codes.map((code) => ({ code, tally: progress?.games[id]?.standards[code] })));
  return <ul lang={lang}>{rows.map(({ code, tally }) => <li key={code}><b>SP {code}</b> {standards[code][lang]}: {tally ? L(`${tally.correct} betul daripada ${tally.tries} cubaan`, `${tally.correct} right out of ${tally.tries} tries`) : L('belum dicuba', 'not tried yet')}</li>)}</ul>;
}
