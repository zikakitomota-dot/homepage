'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useEffect, useRef, useState, type MouseEvent } from 'react';
import { openSea, seaBadges, seaPlaces, tahun3Store } from '@/lib/learning/tahun-3';
import { useLang } from '../lang';
import { useYearProgress } from '../tahun-2/use-tahun-2';
import { farShapes, Ship, Sub, Whale } from './sea-art';
import './sea.css';

const DIVE = 900; // as long as the submarine's move in sea.css
const pc = (n: number) => `${Math.round(n / 0.06) / 100}%`;
export const Weed = ({ x, y, red = false }: { x: number; y: number; red?: boolean }) => <path className="t3-sway" d={`M${x} ${y}c-16-24 14-34 0-62M${x + 18} ${y}c-12-16 10-28 2-44`} fill="none" stroke={red ? '#d8432b' : '#2f8f6b'} strokeWidth="9" strokeLinecap="round" />;
export const Bubbles = ({ n, x, y }: { n: number; x: number; y: number }) => <>{Array.from({ length: n }, (_, i) => <circle key={i} className="t3-bub" cx={x + ((i * 37) % 70)} cy={y - ((i * 43) % 90)} r={4 + (i % 3) * 2} fill="none" stroke="#dff4f7" strokeWidth="3" />)}</>;

/** Selaman Tahun 3: tap a place on the sea bed, the submarine dives there and that subject's world opens. */
export function SeaHub() {
  const lang = useLang(), progress = useYearProgress(tahun3Store), router = useRouter();
  const L = (ms: string, en: string) => (lang === 'en' ? en : ms);
  const [at, setAt] = useState<string | null>(null), landing = useRef<number | undefined>(undefined);
  useEffect(() => () => clearTimeout(landing.current), []);
  const won = progress ? seaBadges(progress) : [];
  /** One tap opens the world after a short dive. A second tap, a new tab or less motion skips the dive. */
  const dive = (e: MouseEvent, id: string, route: string) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    clearTimeout(landing.current);
    if (at === id || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    e.preventDefault(); setAt(id);
    landing.current = window.setTimeout(() => router.push(route), DIVE);
  };
  const stop = openSea.find((p) => p.id === at);
  return <div className="t3 t3-hub" lang={lang}>
    <div className="t3-bar"><h2>{L('Selam ke mana?', 'Where shall we dive?')}</h2><p>{progress ? L(`${won.length} daripada ${openSea.length} lencana`, `${won.length} of ${openSea.length} badges`) : '…'}</p></div>
    <div className="t3-sea">
      <svg viewBox="0 0 600 600" aria-hidden="true">
        <path d="M0 0h600v600H0z" fill="#bfe8ee" /><circle cx="520" cy="44" r="26" fill="#ffc93c" />
        <path d="M0 74q25-14 50 0t50 0 50 0 50 0 50 0 50 0 50 0 50 0 50 0 50 0 50 0 50 0v530H0z" fill="#4fb0c0" />
        <path d="M0 176q80 24 200 4t220 8 180-6v420H0z" fill="#2c89a5" /><path d="M0 352q120-26 260 0t340-10v260H0z" fill="#1b6f8f" />
        <path d="M0 548q90-34 190-10t210-4 200 0v70H0z" fill="#f2d9a0" /><path d="M0 580q140-20 300-4t300-6v34H0z" fill="#dcb873" />
        <Bubbles n={5} x={270} y={500} /><Weed x={18} y={566} /><Weed x={560} y={560} /><Weed x={292} y={584} red />
        <g fill="#7cc3d2">{seaPlaces.filter((p) => !p.route).map((p) => <g key={p.id} transform={`translate(${p.at[0]} ${p.at[1]})`}>{farShapes[p.id]}</g>)}</g>
        <g fill="#ffc93c"><path d="M250 420c14-12 28-12 38 0-10 12-24 12-38 0l-12-9v18z" /><path d="M350 395c12-10 22-10 32 0-10 10-20 10-32 0l-10-7v14z" /></g>
        <g transform="translate(150 478) rotate(-6) scale(1.3)"><Ship /></g><g transform="translate(436 480) scale(1.15)"><Whale /></g>
        <g className="t3-sub" style={{ transform: stop ? `translate(${stop.at[0]}px,${stop.at[1] - 130}px)` : 'translate(300px,104px)' }}><Sub /></g>
      </svg>
      {seaPlaces.map((p) => <span key={p.id} className={`t3-name${p.route ? '' : ' t3-far'}`} style={{ left: pc(p.at[0]), top: pc(p.at[1] + p.name) }}>{p.subject[lang]}{!p.route && <span className="sr-only"> ({L('akan datang', 'coming soon')})</span>}</span>)}
      {openSea.map((p) => <Link key={p.id} href={p.route!} className="t3-spot" style={{ left: pc(p.at[0]), top: pc(p.at[1]) }} aria-label={p.subject[lang]} onClick={(e) => dive(e, p.id, p.route!)} />)}
    </div>
    <ul className="t3-worlds">{openSea.map((p) => <li key={p.id}><Link href={p.route!} className="t3-card" onClick={(e) => dive(e, p.id, p.route!)}>
      <svg viewBox="-112 -84 246 156" aria-hidden="true">{p.id === 'mat' ? <Ship /> : <Whale />}</svg>
      <span><b>{p.world![lang]}</b><span>{p.subject[lang]}</span><i>{won.includes(p.id) ? '★ ' : ''}{L('Selam', 'Dive')} ›</i></span>
    </Link></li>)}</ul>
  </div>;
}
