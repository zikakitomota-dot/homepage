'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { POKOK_EVENT, emptyPokokProgress, jamuanStandards, parts, readPokokProgress, roomStars, rooms, type PokokProgress, type Room, type RoomPlayId } from '@/lib/learning/rumah-pokok';
import { roomPlays } from '@/lib/learning/pokok-rooms';
import { useLang } from '../lang';
import { Hut, Kelip, Lantern } from './art';
import './rumah-pokok.css';

export function usePokokProgress() {
  const [progress, setProgress] = useState<PokokProgress | null>(null);
  useEffect(() => {
    const load = () => setProgress(readPokokProgress());
    load();
    window.addEventListener(POKOK_EVENT, load);
    window.addEventListener('storage', load);
    return () => { window.removeEventListener(POKOK_EVENT, load); window.removeEventListener('storage', load); };
  }, []);
  return progress;
}

/** Rumah Pokok Kelip: one room per bidang, and a lantern that lights up for each room played. */
export function TreeMap() {
  const p = usePokokProgress();
  const lang = useLang();
  const L = (ms: string, en: string) => (lang === 'en' ? en : ms);
  const lit = p?.lanterns.length ?? 0;
  const sign = (r: Room, phone = false) => {
    const style = phone ? undefined : { left: `${(r.x / 1052) * 100}%`, top: `${((r.y + 10) / 740) * 100}%` };
    const status = !p ? '…' : p.lanterns.includes(r.id) ? L(`Pelita menyala · ★ ${roomStars(p, r.id)}`, `Lantern lit · ★ ${roomStars(p, r.id)}`) : L('Jom masuk!', 'Come in!');
    const inner = <><span className="rp-bidang">{L(r.bidangName, r.bidangEn)}</span><b>{L(r.name, r.nameEn)}</b><small>{status}</small></>;
    return <Link href={r.route} className="rp-sign rp-open" style={style}>{inner}</Link>;
  };
  const panel = <div className="rp-panel" aria-live="polite">
    <p>{p ? L(`${lit} daripada ${rooms.length} pelita menyala`, `${lit} of ${rooms.length} lanterns lit`) : '…'}</p>
    <div aria-hidden="true">{rooms.map((r) => <Lantern key={r.id} on={!!p?.lanterns.includes(r.id)} size={26} />)}</div>
  </div>;
  return <div className="rp" lang={lang}>
    <div className="rp-talk rp-hello"><Kelip /><p className="rp-say">{lit ? L('Terangnya! Jom ke bilik lain pula.', 'So bright! Let’s visit another room.') : L('Hai, saya Kelip! Pilih bilik dan nyalakan pelita pertama.', 'Hi, I’m Kelip! Pick a room and light the first lantern.')}</p></div>
    <div className="rp-map" role="group" aria-label={L('Rumah Pokok Kelip', 'Kelip’s Tree House')}>
      <svg viewBox="0 0 1052 740" className="rp-svg" aria-hidden="true">
        <g fill="#ffe9a8">{[[60, 40], [330, 36], [420, 90], [720, 48], [1010, 60], [300, 200], [760, 220], [40, 240], [1020, 260]].map(([x, y]) => <circle key={`${x}-${y}`} cx={x} cy={y} r="3" />)}</g>
        <circle cx="700" cy="110" r="26" fill="#fff3c4" />
        <path d="M0 690Q260 660 526 680T1052 686V740H0Z" fill="#2f6b45" />
        <g fill="#1f5a3c"><circle cx="526" cy="150" r="150" /><circle cx="380" cy="210" r="110" /><circle cx="672" cy="210" r="110" /><circle cx="250" cy="150" r="90" /><circle cx="802" cy="150" r="90" /></g>
        <g fill="#2b7350"><circle cx="470" cy="110" r="90" /><circle cx="600" cy="120" r="84" /><circle cx="350" cy="190" r="70" /><circle cx="710" cy="190" r="70" /></g>
        <path d="M450 700Q490 520 476 250H576Q562 520 602 700Z" fill="#7a4a1e" stroke="#1a1a1a" strokeWidth="3" />
        <g fill="none" stroke="#7a4a1e" strokeWidth="20" strokeLinecap="round"><path d="M500 300Q340 230 160 133" /><path d="M500 420Q320 410 140 353" /><path d="M496 600Q330 610 160 573" /><path d="M552 300Q712 230 892 133" /><path d="M552 420Q732 410 912 353" /><path d="M556 600Q722 610 892 573" /></g>
        {rooms.map((r) => <g key={r.id} transform={`translate(${r.x} ${r.y})`}><Hut id={r.id} on /></g>)}
      </svg>
      {rooms.map((r) => <div key={r.id}>{sign(r)}</div>)}
      <div className="rp-panel-wrap">{panel}</div>
    </div>
    <div className="rp-phone">
      {panel}
      <ol>{rooms.map((r) => <li key={r.id}><svg viewBox="-70 -124 140 132" width="66" height="62" aria-hidden="true"><Hut id={r.id} on /></svg>{sign(r, true)}</li>)}</ol>
    </div>
  </div>;
}

/** Parent corner: progress by bidang and learning standard. */
export function TreeParentCorner() {
  const p = usePokokProgress();
  const lang = useLang();
  const L = (ms: string, en: string) => (lang === 'en' ? en : ms);
  const data = p ?? emptyPokokProgress();
  const visits = (id: RoomPlayId) => { const d = data.rooms[id]; return d.visits ? <>{L(`${d.visits} kali; bintang terbaik ${d.bestStars}`, `${d.visits} ${d.visits === 1 ? 'visit' : 'visits'}; best stars ${d.bestStars}`)}<ul><li>{L(`${d.correct}/${d.tries} betul pada cubaan pertama`, `${d.correct}/${d.tries} right first time`)}</li></ul></> : L('Belum dicuba', 'Not tried yet'); };
  return <div className="rp rp-parent" lang={lang}>
    <table>
      <thead><tr><th scope="col">{L('Bilik dan bidang', 'Room and field')}</th><th scope="col">SP</th><th scope="col">Status</th></tr></thead>
      <tbody>{rooms.map((r) => <tr key={r.id}>
        <th scope="row">{L(r.name, r.nameEn)}<small lang="ms">Bidang {r.bidang} {r.bidangName}</small></th>
        <td>{(r.id === 'akhlak' ? jamuanStandards : roomPlays[r.id].standards).join(', ')}</td>
        <td>{!p ? '…' : r.id !== 'akhlak' ? visits(r.id) : !data.feasts ? L('Belum dicuba', 'Not tried yet') : <>{L(`${data.feasts} jamuan; bintang terbaik ${data.bestStars}`, `${data.feasts} ${data.feasts === 1 ? 'feast' : 'feasts'}; best stars ${data.bestStars}`)}<ul>{parts.map((x) => <li key={x.id}>{x.name[lang]}: {L(`${data.parts[x.id].correct}/${data.parts[x.id].tries} betul pada cubaan pertama`, `${data.parts[x.id].correct}/${data.parts[x.id].tries} right first time`)}</li>)}</ul></>}</td>
      </tr>)}</tbody>
    </table>
    <p className="rp-note">{L('Kemajuan disimpan dalam pelayar pada peranti ini sahaja.', 'Progress is kept in this browser on this device only.')}</p>
  </div>;
}
