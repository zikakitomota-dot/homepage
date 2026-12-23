'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { ALAM_EVENT, isAdiwira, placeReport, places, readAlamProgress, type AlamProgress, type Place } from '@/lib/learning/alam-manusia';
import { useLang } from '../lang';
import { Adi, Badge, Building } from './art';
import './alam.css';

export function useAlamProgress() {
  const [progress, setProgress] = useState<AlamProgress | null>(null);
  useEffect(() => {
    const load = () => setProgress(readAlamProgress());
    load();
    window.addEventListener(ALAM_EVENT, load);
    window.addEventListener('storage', load);
    return () => { window.removeEventListener(ALAM_EVENT, load); window.removeEventListener('storage', load); };
  }, []);
  return progress;
}

const ROAD = 'M60 610C200 600 240 560 330 560S520 580 600 520 640 400 560 360 420 300 470 240 640 200 760 220 880 330 880 430';
/** Where each sign sits, as % of the map, and which way it hangs from that point. */
const signs: Record<Place['id'], { left: number; top: number; anchor: string }> = {
  rumah: { left: 14.3, top: 62, anchor: 'translate(-50%,-100%)' },
  klinik: { left: 38, top: 69, anchor: 'translate(-50%,-100%)' },
  balai: { left: 65.6, top: 59, anchor: 'translate(-50%,-100%)' },
  taman: { left: 40, top: 26, anchor: 'translate(-50%,-100%)' },
  menara: { left: 76, top: 19, anchor: 'none' },
  markas: { left: 90, top: 71, anchor: 'translate(-50%,0)' },
};

/** Kampung Adiwira: one place per Alam dan Manusia theme, and a cape that collects a badge per place. */
export function KampungMap() {
  const lang = useLang();
  const p = useAlamProgress();
  const L = (ms: string, en: string) => (lang === 'en' ? en : ms);
  const name = (pl: Place) => (lang === 'en' ? pl.nameEn : pl.name);
  const status = (pl: Place) => {
    if (!p) return '…';
    return p.badges.includes(pl.id) ? L(`Lencana diperoleh · ★ ${placeReport(pl.id, p).bestStars}`, `Badge earned · ★ ${placeReport(pl.id, p).bestStars}`) : L('Jom main!', 'Let’s play!');
  };
  const badgeCount = p?.badges.length ?? 0;
  const nextPlace = places.find((pl) => !p?.badges.includes(pl.id));
  const adiSays = !badgeCount ? L('Hai, saya Adi! Pilih mana-mana tempat. Setiap tempat ada satu misi dan satu lencana.', 'Hi, I’m Adi! Pick any place. Each one has a mission and a badge.')
    : nextPlace ? L(`Hebat! Jom ke ${nextPlace.name} untuk lencana seterusnya.`, `Great! Try ${nextPlace.nameEn} for your next badge.`)
      : L('Enam lencana lengkap! Kamu adiwira cilik kampung ini!', 'All six badges! You are this village’s little superhero!');
  const sign = (pl: Place, phone = false) => {
    const inner = <><span className="ka-theme">{L(`Tema ${pl.theme} · ${pl.themeName}`, `Theme ${pl.theme} · ${pl.themeNameEn}`)}</span><b>{name(pl)}</b><small>{status(pl)}</small></>;
    const style = phone ? undefined : { left: `${signs[pl.id].left}%`, top: `${signs[pl.id].top}%`, transform: signs[pl.id].anchor };
    return <Link href={pl.route} className="ka-sign ka-open" style={style}>{inner}</Link>;
  };
  const cape = <div className="ka-cape" aria-live="polite">
    <p className="ka-cape-head">{L('JUBAH ADIWIRA', 'SUPERHERO CAPE')}</p>
    <p className="ka-cape-big">{p ? L(`${badgeCount} daripada ${places.length} lencana`, `${badgeCount} of ${places.length} badges`) : '…'}</p>
    <div className="ka-badges">{places.map((pl) => <Badge key={pl.id} id={pl.id} on={!!p?.badges.includes(pl.id)} />)}</div>
    {isAdiwira(p) && <p className="ka-cape-hero">{L('ADIWIRA CILIK', 'LITTLE SUPERHERO')}</p>}
  </div>;

  return <div className="ka">
    <div className="ka-dj"><Adi /><p className="ka-say">{adiSays}</p></div>
    <div className="ka-map" role="group" aria-label={L('Peta Kampung Adiwira', 'Superhero Village map')}>
      <svg viewBox="0 0 1052 640" className="ka-svg" aria-hidden="true">
        <path d="M0 150Q260 110 520 140T1052 120V640H0Z" fill="#cfe8b9" />
        <path d="M0 260Q300 220 560 250T1052 230V640H0Z" fill="#bfe0a5" />
        <circle cx="960" cy="60" r="30" fill="#ffd66b" />
        <path d={ROAD} fill="none" stroke="#5b6066" strokeWidth="34" strokeLinecap="round" strokeLinejoin="round" />
        <path d={ROAD} fill="none" stroke="#ffffff" strokeWidth="3" strokeDasharray="14 12" />
        {places.map((pl) => <g key={pl.id} transform={`translate(${pl.x} ${pl.y})`}><Building id={pl.id} /></g>)}
      </svg>
      {places.map((pl) => <div key={pl.id}>{sign(pl)}</div>)}
      <div className="ka-cape-wrap">{cape}</div>
    </div>
    <div className="ka-phone">
      {cape}
      <ol className="ka-list">{places.map((pl) => <li key={pl.id}><svg viewBox="-70 -135 140 150" width="64" height="68" aria-hidden="true"><Building id={pl.id} /></svg>{sign(pl, true)}</li>)}</ol>
    </div>
  </div>;
}

/** Parent corner: progress by theme and learning standard, same shape as the other worlds. */
export function KampungParentCorner() {
  const p = useAlamProgress();
  const lang = useLang();
  const L = (ms: string, en: string) => (lang === 'en' ? en : ms);
  return <div className="ka ka-parent" lang={lang}>
    <table>
      <thead><tr><th scope="col">{L('Tempat dan tema', 'Place and theme')}</th><th scope="col">SP</th><th scope="col">{L('Status', 'Status')}</th></tr></thead>
      <tbody>{places.map((pl) => { const r = placeReport(pl.id, p ?? undefined); return <tr key={pl.id}>
        <th scope="row">{lang === 'en' ? pl.nameEn : pl.name}<small>{L(`Tema ${pl.theme} ${pl.themeName}`, `Theme ${pl.theme} ${pl.themeNameEn}`)}</small></th>
        <td>{r.segments.flatMap((s) => s.standards).join(', ')}</td>
        <td>{!p ? '…' : r.missions ? <>{L(`${r.missions} misi; bintang terbaik ${r.bestStars}`, `${r.missions} ${r.missions === 1 ? 'mission' : 'missions'}; best ${r.bestStars} ${r.bestStars === 1 ? 'star' : 'stars'}`)}<ul>{r.segments.map((s) => <li key={s.id}>{s.name[lang]}: {s.free ? L('sudah dicuba; semua pilihan diterima', 'tried; every choice is accepted') : L(`${s.tally.correct}/${s.tally.tries} betul pada cubaan pertama`, `${s.tally.correct}/${s.tally.tries} right first time`)}</li>)}</ul></> : L('Belum dicuba', 'Not tried yet')}</td>
      </tr>; })}</tbody>
    </table>
    <p className="ka-note">{L('Kemajuan disimpan dalam pelayar pada peranti ini sahaja.', 'Progress is kept in this browser on this device only.')}</p>
  </div>;
}
