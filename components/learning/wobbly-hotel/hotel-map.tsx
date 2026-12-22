'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { HOTEL_EVENT, openRooms, readHotelProgress, roomReport, rooms, type HotelProgress, type Room, type RoomId } from '@/lib/learning/wobbly-hotel';
import { useLang } from '../lang';
import { INK, KeyArt, RED, StoreyArt, Tuppy, YELLOW } from './art';
import './hotel.css';

export function useHotelProgress() {
  const [progress, setProgress] = useState<HotelProgress | null>(null);
  useEffect(() => {
    const load = () => setProgress(readHotelProgress());
    load();
    window.addEventListener(HOTEL_EVENT, load);
    window.addEventListener('storage', load);
    return () => { window.removeEventListener(HOTEL_EVENT, load); window.removeEventListener('storage', load); };
  }, []);
  return progress;
}

/** Where each storey stands on the 1200 x 760 picture (and its lean), and where its sign goes. */
const stand: Record<RoomId, { x: number; y: number; lean: number; left: number; top: number }> = {
  music: { x: 198, y: 246, lean: 4, left: 14, top: 300 },
  service: { x: 216, y: 391, lean: -3, left: 12, top: 420 },
  desk: { x: 210, y: 540, lean: 0, left: 14, top: 590 },
  breakfast: { x: 738, y: 248, lean: -4, left: 1006, top: 300 },
  lost: { x: 700, y: 392, lean: 2, left: 1006, top: 440 },
  post: { x: 710, y: 540, lean: 0, left: 1006, top: 590 },
};
/** Phones: the same six storeys as one tall tower, top to bottom. */
const tower: readonly { id: RoomId; lean: number; shift: number }[] = [
  { id: 'breakfast', lean: -4, shift: 6 }, { id: 'service', lean: 3, shift: -4 }, { id: 'music', lean: -3, shift: 10 }, { id: 'post', lean: 2, shift: -6 }, { id: 'lost', lean: -2, shift: 8 }, { id: 'desk', lean: 0, shift: -2 },
];
const byId = Object.fromEntries(rooms.map((r) => [r.id, r])) as Record<RoomId, Room>;

/** The hotel: a tower of odd things, one storey per area of the Bahasa Inggeris document, and a rack with a key per room. */
export function HotelMap() {
  const lang = useLang();
  const p = useHotelProgress();
  const L = (ms: string, en: string) => (lang === 'en' ? en : ms);
  const sign = (r: Room, style?: React.CSSProperties) => {
    const label = <><b lang="en">{r.name}</b><span>{r.skill[lang]}</span></>;
    if (!r.route) return <div className="wh-sign wh-soon" style={style}>{label}<small>{L('Akan datang', 'Coming soon')}</small></div>;
    return <Link href={r.route} className="wh-sign wh-open" style={style}>{label}{p?.keys.includes(r.id) && <small>★ {roomReport(r.id, p)?.bestStars ?? 0}/3</small>}<em>{L('Main', 'Play')}</em></Link>;
  };
  const held = p?.keys.length ?? 0;
  const rack = <div className="wh-rack" aria-live="polite"><p>{p ? L(`${held} daripada ${rooms.length} kunci`, `${held} of ${rooms.length} keys`) : '…'}</p><div>{rooms.map((r) => <KeyArt key={r.id} on={!!p?.keys.includes(r.id)} />)}</div></div>;
  const nextRoom = openRooms.find((r) => !p?.keys.includes(r.id));
  const say = !held ? L('Kring, kring! Ada tetamu panggil Room Service.', 'Ring, ring! A guest needs Room Service.')
    : nextRoom ? L(`Bagus! Sekarang cuba ${nextRoom.name}.`, `Well done! Now try ${nextRoom.name}.`)
      : L('Bagus! Semua kunci yang ada sudah kamu dapat.', 'Well done! You have every key so far.');

  return <div className="wh" lang={lang}>
    <div className="wh-scene" role="group" aria-label="The Wobbly Hotel">
      <svg viewBox="0 0 1200 760" className="wh-svg" aria-hidden="true">
        <circle cx="600" cy="420" r="330" fill="#ffe07a" />
        <path d="M0 690Q300 664 600 684T1200 676V760H0Z" fill="#3d8b4f" />
        <path d="M556 118V686M644 118V686" stroke={INK} strokeWidth="5" /><path d="M470 118H730" stroke={INK} strokeWidth="12" strokeLinecap="round" />
        <path d="M478 536H752" stroke="#9a5a2b" strokeWidth="14" />
        {(['desk', 'service', 'music', 'post', 'lost', 'breakfast'] as RoomId[]).map((id) => <g key={id} transform={`translate(${stand[id].x} ${stand[id].y}) rotate(${stand[id].lean} 140 150)`}><StoreyArt id={byId[id].storey} open={!!byId[id].route} /></g>)}
        <g transform="translate(338 252) rotate(4)" stroke={INK} strokeLinejoin="round" strokeLinecap="round"><path d="M0 0V-96" strokeWidth="6" /><path d="M0 -96L70 -78 0 -56Z" fill={RED} strokeWidth="4" /></g>
        <g transform="translate(530 348)">
          <path d="M0 0H140V188H0Z" fill="#ffffff" stroke={INK} strokeWidth="6" />
          <g transform="translate(0 14)"><Tuppy /></g>
          <path d="M0 188V140H140V188Z" fill={RED} stroke={INK} strokeWidth="6" strokeLinejoin="round" />
          <path d="M24 143V185M47 143V185M70 143V185M93 143V185M116 143V185" stroke={YELLOW} strokeWidth="5" />
          <path d="M-6 0H146" stroke={INK} strokeWidth="12" strokeLinecap="round" />
        </g>
      </svg>
      <div className="wh-rack-wrap">{rack}</div>
      <p className="wh-say">{say}</p>
      {rooms.map((r) => <div key={r.id}>{sign(r, { left: `${stand[r.id].left / 12}%`, top: `${stand[r.id].top / 7.6}%` })}</div>)}
    </div>

    <div className="wh-phone">
      <div className="wh-hello"><svg viewBox="0 0 140 176" aria-hidden="true"><Tuppy /></svg><p className="wh-say">{say}</p></div>
      {rack}
      <ol className="wh-tower">{tower.map(({ id, lean, shift }) => <li key={id}><svg viewBox="0 0 280 150" aria-hidden="true" style={{ transform: `translateX(${shift}px) rotate(${lean}deg)` }}><StoreyArt id={byId[id].storey} open={!!byId[id].route} /></svg>{sign(byId[id])}</li>)}</ol>
    </div>
  </div>;
}

/** Parent corner: progress by room and learning standard, the same shape as the other worlds. */
export function HotelParentCorner() {
  const p = useHotelProgress();
  const lang = useLang();
  const L = (ms: string, en: string) => (lang === 'en' ? en : ms);
  return <div className="wh-parent" lang={lang}>
    <table>
      <thead><tr><th scope="col">{L('Bilik', 'Room')}</th><th scope="col">SP</th><th scope="col">Status</th></tr></thead>
      <tbody>{rooms.map((r) => { const report = r.route ? roomReport(r.id, p ?? undefined) : null; return <tr key={r.id}>
        <th scope="row"><span lang="en">{r.name}</span><small>{r.skill[lang]}</small></th>
        <td>{report ? report.segments.flatMap((s) => s.standards).join(', ') : '—'}</td>
        <td>{!report ? L('Akan datang', 'Coming soon') : !p ? '…' : report.visits ? <>{L(`${report.visits} syif; bintang terbaik ${report.bestStars}`, `${report.visits} ${report.visits === 1 ? 'shift' : 'shifts'}; best ${report.bestStars} ${report.bestStars === 1 ? 'star' : 'stars'}`)}<ul>{report.segments.map((s) => <li key={s.id}>{s.name[lang]}: {L(`${s.tally.correct}/${s.tally.tries} betul pada cubaan pertama`, `${s.tally.correct}/${s.tally.tries} right first time`)}</li>)}</ul></> : L('Belum dicuba', 'Not tried yet')}</td>
      </tr>; })}</tbody>
    </table>
    <p>{L('Kemajuan disimpan dalam pelayar pada peranti ini sahaja.', 'Progress is kept in this browser on this device only.')}</p>
  </div>;
}
