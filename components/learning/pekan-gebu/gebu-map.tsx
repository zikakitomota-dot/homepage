'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { GEBU_EVENT, places, readGebuProgress, stops, type GebuProgress, type Place, type PlaceId } from '@/lib/learning/pekan-gebu';
import { useLang } from '../lang';
import { ButtonArt, Fluff, FluffSvg, INK, PlaceArt } from './art';
import './gebu.css';

export function useGebuProgress() {
  const [progress, setProgress] = useState<GebuProgress | null>(null);
  useEffect(() => {
    const load = () => setProgress(readGebuProgress());
    load();
    window.addEventListener(GEBU_EVENT, load);
    window.addEventListener('storage', load);
    return () => { window.removeEventListener(GEBU_EVENT, load); window.removeEventListener('storage', load); };
  }, []);
  return progress;
}

/** Where each building stands on the 1200 x 720 picture: middle, floor and size. Its sign hangs just below. */
const stand: Record<PlaceId, { x: number; y: number; s: number }> = {
  cermin: { x: 190, y: 236, s: 1 }, dataran: { x: 1010, y: 236, s: 1 }, rumah: { x: 190, y: 570, s: 1 }, taman: { x: 1010, y: 570, s: 1 }, sekolah: { x: 620, y: 520, s: 1.5 },
};

/** Pekan Gebu: a town made of wool, one place per Bidang Pembelajaran, and a scarf that gets a button from each. */
export function GebuMap() {
  const lang = useLang();
  const p = useGebuProgress();
  const L = (ms: string, en: string) => (lang === 'en' ? en : ms);
  const sign = (pl: Place, style?: React.CSSProperties) => {
    const label = <><b>{L(pl.name, pl.nameEn)}</b><span>{lang === 'en' ? pl.areaEn : pl.area}</span></>;
    if (!pl.route) return <div className="pg-sign" style={style}>{label}<small>{L('Akan datang', 'Coming soon')}</small></div>;
    return <Link href={pl.route} className="pg-sign pg-open" style={style}>{label}{p?.buttons.includes(pl.id) && <small>★ {p.sekolah.bestStars}/3</small>}<em>{L('Main', 'Play')}</em></Link>;
  };
  const held = p?.buttons.length ?? 0;
  const scarf = <div className="pg-scarf" aria-live="polite"><p>{p ? L(`${held} daripada ${places.length} butang`, `${held} of ${places.length} buttons`) : '…'}</p><div>{places.map((x) => <ButtonArt key={x.id} on={!!p?.buttons.includes(x.id)} />)}</div></div>;
  const say = held ? L('Wah, cantiknya butang kamu!', 'Wow, what a lovely button!') : L('Hai, saya Moli! Jom ke sekolah.', 'Hi, I’m Moli! Let’s go to school.');

  return <div className="pg" lang={lang}>
    <div className="pg-scene" role="group" aria-label={L('Pekan Gebu', 'Fluffy Town')}>
      <svg viewBox="0 0 1200 720" className="pg-svg" aria-hidden="true">
        <path d="M0 210Q190 130 420 220T820 210T1200 200V720H0Z" fill="#bfe9d6" /><path d="M0 540Q260 460 600 500T1200 530V720H0Z" fill="#98d9bd" />
        <path d="M290 250Q420 300 470 420M910 250Q800 300 770 420M300 560Q380 590 470 520M900 560Q830 590 770 520" fill="none" stroke={INK} strokeWidth="10" strokeLinecap="round" /><path d="M290 250Q420 300 470 420M910 250Q800 300 770 420M300 560Q380 590 470 520M900 560Q830 590 770 520" fill="none" stroke="#ee6c7d" strokeWidth="5" strokeLinecap="round" />
        {places.map(({ id }) => { const { x, y, s } = stand[id]; return <g key={id} transform={`translate(${x} ${y}) scale(${s}) translate(-100 -186)`}><PlaceArt id={id} /></g>; })}
        <g transform="translate(362 400) scale(.95)"><Fluff fluff={held ? 4 : 2} wave /></g>
      </svg>
      <div className="pg-scarf-wrap">{scarf}</div>
      <p className="pg-say">{say}</p>
      {places.map((pl) => <div key={pl.id}>{sign(pl, { left: `${stand[pl.id].x / 12}%`, top: `${(stand[pl.id].y + 6) / 7.2}%` })}</div>)}
    </div>

    <div className="pg-phone">
      <div className="pg-hello"><FluffSvg fluff={held ? 4 : 2} wave /><p className="pg-say">{say}</p></div>
      {scarf}
      <ol className="pg-street">{[...places].sort((a, b) => Number(!!b.route) - Number(!!a.route)).map((pl) => <li key={pl.id}><svg viewBox="0 0 200 190" aria-hidden="true"><PlaceArt id={pl.id} /></svg>{sign(pl)}</li>)}</ol>
    </div>
  </div>;
}

/** Parent corner: progress by place and learning standard, the same shape as the other worlds. */
export function GebuParentCorner() {
  const p = useGebuProgress();
  const lang = useLang();
  const L = (ms: string, en: string) => (lang === 'en' ? en : ms);
  return <div className="pg-parent" lang={lang}>
    <table>
      <thead><tr><th scope="col">{L('Tempat', 'Place')}</th><th scope="col">SP</th><th scope="col">Status</th></tr></thead>
      <tbody>{places.map((pl) => <tr key={pl.id}>
        <th scope="row">{L(pl.name, pl.nameEn)}<small>{pl.code} {lang === 'en' ? pl.areaEn : pl.area}</small></th>
        <td>{pl.route ? stops.flatMap((s) => s.standards).join(', ') : '—'}</td>
        <td>{!pl.route ? L('Akan datang', 'Coming soon') : !p ? '…' : p.sekolah.visits ? <>{L(`${p.sekolah.visits} hari; bintang terbaik ${p.sekolah.bestStars}`, `${p.sekolah.visits} ${p.sekolah.visits === 1 ? 'day' : 'days'}; best ${p.sekolah.bestStars} ${p.sekolah.bestStars === 1 ? 'star' : 'stars'}`)}<ul>{stops.map((s) => { const t = p.sekolah.segments[s.id]; return <li key={s.id}>{s.name[lang]}: {L(`${t.correct}/${t.tries} pada cubaan pertama`, `${t.correct}/${t.tries} first time`)}</li>; })}</ul></> : L('Belum dicuba', 'Not tried yet')}</td>
      </tr>)}</tbody>
    </table>
    <p>{L('Kemajuan disimpan dalam pelayar pada peranti ini sahaja.', 'Progress is kept in this browser on this device only.')}</p>
  </div>;
}
