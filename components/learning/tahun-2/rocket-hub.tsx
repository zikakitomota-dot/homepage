'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useEffect, useRef, useState, type CSSProperties, type MouseEvent } from 'react';
import { badges, flightPath, planets, rocketSpot } from '@/lib/learning/tahun-2';
import { useLang } from '../lang';
import { PlanetArt, Rocket } from './planet-art';
import { useTahun2 } from './use-tahun-2';
import './tahun-2.css';

const skies = { wide: [1000, 600], phone: [360, 1190] } as const;
const pc = (n: number, of: number) => `${Math.round((n / of) * 10000) / 100}%`;
/** One spot in both skies; the stylesheet picks the pair that fits the screen. */
const spot = (wide: readonly number[], phone: readonly number[]) => ({ '--wx': pc(wide[0], 1000), '--wy': pc(wide[1], 600), '--px': pc(phone[0], 360), '--py': pc(phone[1], 1190) });

function Sky({ view }: { view: 'wide' | 'phone' }) {
  const [w, h] = skies[view], wide = view === 'wide';
  return <svg viewBox={`0 0 ${w} ${h}`} preserveAspectRatio="none" className={`m2-back m2-${view}`} aria-hidden="true">
    <g fill="#17505f">{wide ? <path d="M0 330Q240 210 520 300T1000 190V420Q700 330 480 450T0 480Z" /> : <><path d="M0 260Q200 200 360 330V620Q180 520 0 640Z" /><path d="M0 860Q160 780 360 900V1190H0Z" /></>}</g>
    <g fill="#fff6e2">{Array.from({ length: 70 }, (_, k) => k + 1).map((i) => <circle key={i} cx={(i * 137.5) % w} cy={Math.round((i * i * 31.7 + i * 53) % h)} r={i % 9 ? 1.6 : 3} opacity={i % 3 ? 0.55 : 0.95} />)}</g>
    {wide && <><ellipse cx="60" cy="640" rx="230" ry="110" fill="#2f8f5b" /><ellipse cx="20" cy="640" rx="190" ry="84" fill="#4aa8d8" /></>}
    <path d={flightPath(view)} fill="none" stroke="#ffd45c" strokeWidth="4" strokeDasharray="2 13" strokeLinecap="round" />
  </svg>;
}

const FLIGHT = 650; // as long as the rocket's move in tahun-2.css
/** Misi Tahun 2: tap a planet, the rocket flies there and that subject's world opens. */
export function RocketHub() {
  const lang = useLang();
  const L = (ms: string, en: string) => (lang === 'en' ? en : ms);
  const progress = useTahun2();
  const [at, setAt] = useState<number | null>(null);
  const won = progress ? badges(progress) : [];
  const stop = rocketSpot(at);
  const router = useRouter(), landing = useRef<number | undefined>(undefined);
  useEffect(() => () => clearTimeout(landing.current), []);
  /** One tap opens the world, after a short flight. A second tap, a new tab or less motion skips the flight. */
  const fly = (e: MouseEvent, i: number, route: string) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    clearTimeout(landing.current);
    if (at === i || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    e.preventDefault(); setAt(i);
    landing.current = window.setTimeout(() => router.push(route), FLIGHT);
  };
  return <div className="m2" lang={lang}>
    <div className="m2-bar">
      <h2>{L('Pilih planet', 'Pick a planet')}</h2>
      <p className="m2-log"><span>{progress ? L(`${won.length} daripada ${planets.length} lencana`, `${won.length} of ${planets.length} badges`) : '…'}</span><span className="m2-pips" aria-hidden="true">{planets.map((p) => <i key={p.id} className={won.includes(p.id) ? 'm2-on' : undefined} />)}</span></p>
    </div>
    <div className="m2-sky">
      <Sky view="wide" /><Sky view="phone" />
      <ul>{planets.map((p, i) => {
        const face = <><PlanetArt id={p.id} /><b lang={p.id === 'bi' ? 'en' : undefined}>{p.world[lang]}</b><span>{p.subject[lang]}</span></>;
        return <li key={p.id} className="m2-spot" style={spot(p.wide, p.phone) as CSSProperties}>
          {p.route ? <Link href={p.route} className="m2-planet" data-here={at === i || undefined} onClick={(e) => fly(e, i, p.route!)}>{face}</Link>
            : <div className="m2-planet">{face}<small>{L('Akan datang', 'Coming soon')}</small></div>}
        </li>;
      })}</ul>
      <div className="m2-rocket" style={{ ...spot(stop.wide, stop.phone), '--wr': `${stop.wideTurn}deg`, '--pr': `${stop.phoneTurn}deg` } as CSSProperties}><Rocket /></div>
    </div>
  </div>;
}
