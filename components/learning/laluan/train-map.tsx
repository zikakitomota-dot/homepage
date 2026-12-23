'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { LOOP, openSubjects, subjects, ticket, type Subject, type SubjectId, type SubjectStamp } from '@/lib/learning/laluan';
import { CURRICULUM_EVENT, readCurriculumProgress } from '@/lib/learning/progress';
import { BERITA_EVENT, readBeritaProgress } from '@/lib/learning/bilik-berita';
import { POSTER_EVENT, readPosterProgress } from '@/lib/learning/studio-poster';
import { KONSERT_EVENT, readKonsertProgress } from '@/lib/learning/pentas-konsert';
import { MATEMATIK_EVENT, readMatematikProgress } from '@/lib/learning/matematik';
import { ALAM_EVENT, alamTotals, readAlamProgress } from '@/lib/learning/alam-manusia';
import { HOTEL_EVENT, hotelTotals, readHotelProgress } from '@/lib/learning/wobbly-hotel';
import { POKOK_EVENT, pokokTotals, readPokokProgress } from '@/lib/learning/rumah-pokok';
import { GEBU_EVENT, gebuTotals, readGebuProgress } from '@/lib/learning/pekan-gebu';
import { ZOO_EVENT, readZooProgress, zooTotals } from '@/lib/learning/zoo-gerak-geri';
import { useLang } from '../lang';
import './laluan.css';

const EVENTS = [CURRICULUM_EVENT, BERITA_EVENT, POSTER_EVENT, KONSERT_EVENT, MATEMATIK_EVENT, ALAM_EVENT, HOTEL_EVENT, POKOK_EVENT, GEBU_EVENT, ZOO_EVENT, 'storage'];

/** Stamps for the ticket, read from each world's own progress on this device. */
function readStamps(): Partial<Record<SubjectId, SubjectStamp>> {
  const c = readCurriculumProgress(), b = readBeritaProgress(), p = readPosterProgress(), k = readKonsertProgress(), m = readMatematikProgress(), a = alamTotals(readAlamProgress());
  const h = hotelTotals(readHotelProgress());
  const pokok = pokokTotals(readPokokProgress());
  const g = gebuTotals(readGebuProgress());
  const z = zooTotals(readZooProgress());
  const matStars = Object.values(m.stars).reduce((n, levels) => n + Object.values(levels ?? {}).reduce((a, s) => a + (s ?? 0), 0), 0);
  return {
    bm: { played: c.sessions.length + b.sessions + p.posters + k.shows > 0, stars: b.bestStars + p.bestStars + k.bestStars },
    bi: { played: h.visits > 0, stars: h.stars },
    mat: { played: m.trips > 0, stars: matStars },
    adm: { played: a.missions > 0, stars: a.stars },
    pi: { played: pokok.visits > 0, stars: pokok.stars },
    pm: { played: g.visits > 0, stars: g.stars },
    pj: { played: z.visits > 0, stars: z.stars },
  };
}

function useStamps() {
  const [stamps, setStamps] = useState<Partial<Record<SubjectId, SubjectStamp>> | null>(null);
  useEffect(() => {
    const load = () => setStamps(readStamps());
    load();
    EVENTS.forEach((e) => window.addEventListener(e, load));
    return () => EVENTS.forEach((e) => window.removeEventListener(e, load));
  }, []);
  return stamps;
}

function useReducedMotion() {
  const [reduced, setReduced] = useState(true);
  useEffect(() => {
    const q = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => setReduced(q.matches);
    update();
    q.addEventListener('change', update);
    return () => q.removeEventListener('change', update);
  }, []);
  return reduced;
}

function Train({ moving }: { moving: boolean }) {
  // A three-car train drawn around (0, 0), facing right; it follows the loop when motion is allowed.
  const cars = <g>
    {[-62, -31, 0].map((x, i) => <g key={x} transform={`translate(${x} -13)`}>
      <rect width="28" height="26" rx={i === 2 ? 10 : 6} fill={i === 2 ? '#a3361a' : '#ffce00'} stroke="#1a1a1a" strokeWidth="3" />
      <rect x="6" y="6" width="14" height="9" rx="2" fill="#cfeef5" />
    </g>)}
    <circle cx="24" cy="0" r="3.5" fill="#ffe27a" stroke="#1a1a1a" strokeWidth="1.5" />
  </g>;
  if (!moving) return <g transform="translate(120 290) rotate(-90)">{cars}</g>;
  return <g>{cars}<animateMotion dur="48s" repeatCount="indefinite" rotate="auto" path={LOOP} /></g>;
}

function stationText(s: Subject, lang: 'ms' | 'en', stamp: SubjectStamp | undefined, loading: boolean) {
  if (!s.world) return lang === 'en' ? 'Coming soon' : 'Akan datang';
  if (loading) return '…';
  if (!stamp?.played) return lang === 'en' ? 'New for you' : 'Baharu untuk kamu';
  return lang === 'en' ? `Ticket stamped · ★ ${stamp.stars}` : `Tiket dicop · ★ ${stamp.stars}`;
}

/** The Laluan Tahun 1 train map: one station per subject, a ticket that collects a stamp per subject played. */
export function TrainMap() {
  const lang = useLang();
  const stamps = useStamps();
  const reduced = useReducedMotion();
  const t = ticket(stamps ?? {});
  const L = (ms: string, en: string) => (lang === 'en' ? en : ms);
  const label = (s: Subject) => <>
    {s.world && <span className="lt-line" style={{ background: s.colour, color: s.id === 'mat' || s.id === 'pj' ? '#1a1a1a' : '#ffffff' }} lang={lang}>{L(s.name, s.nameEn)}</span>}
    <b lang={s.id === 'bi' && s.world ? 'en' : lang}>{s.world ? L(s.world.name, s.world.nameEn) : L(s.name, s.nameEn)}</b>
    {s.note && <small>{s.note[lang]}</small>}
    <small>{stationText(s, lang, stamps?.[s.id], !stamps)}</small>
  </>;

  const Ticket = <div className="lt-ticket" aria-live="polite">
    <p className="lt-ticket-head">{L('TIKET SAYA · TAHUN 1', 'MY TICKET · YEAR 1')}</p>
    <p className="lt-ticket-big">{stamps ? L(`${t.stamped} daripada ${t.total} subjek dicop`, `${t.stamped} of ${t.total} subjects stamped`) : '…'}</p>
    <div className="lt-stamps" aria-hidden="true">{subjects.map((s) => {
      const st = stamps?.[s.id];
      return <span key={s.id} className={st?.played ? 'lt-stamp lt-stamp-on' : s.world ? 'lt-stamp lt-stamp-open' : 'lt-stamp'} style={st?.played ? { background: s.colour } : s.world ? { borderColor: s.colour } : undefined} />;
    })}</div>
    <p className="lt-ticket-small">{stamps ? (t.stars ? L(`★ ${t.stars} bintang dikumpul`, `★ ${t.stars} stars collected`) : L('Naik kereta api dan main untuk dapatkan cop!', 'Ride the train and play to get a stamp!')) : ''}</p>
  </div>;

  return <div className="lt">
    <div className="lt-map" role="group" aria-label={L('Peta laluan kereta api Tahun 1', 'Year 1 train map')}>
      <svg viewBox="0 0 1000 560" className="lt-svg" aria-hidden="true">
        <g stroke="#e6e6e0" strokeWidth="1"><path d="M0 70H1000M0 140H1000M0 210H1000M0 280H1000M0 350H1000M0 420H1000M0 490H1000" /></g>
        <path d={LOOP} fill="none" stroke="#1a1a1a" strokeWidth="14" />
        <path d={LOOP} fill="none" stroke="#ffffff" strokeWidth="3" strokeDasharray="10 10" />
        <Train moving={!reduced} />
        <g strokeWidth="7" fill="#ffffff">{subjects.map((s) => <circle key={s.id} cx={s.x} cy={s.y} r={s.world ? 15 : 12} stroke={s.colour} />)}</g>
      </svg>
      <ul className="lt-stations">
        {subjects.map((s) => <li key={s.id} className={`lt-pos lt-${s.side}`} style={{ left: `${s.x / 10}%`, top: `${(s.y / 560) * 100}%` }}>
          {s.world ? <Link href={s.world.route} className="lt-sign lt-open">{label(s)}</Link> : <div className="lt-sign lt-soon">{label(s)}</div>}
        </li>)}
      </ul>
      <div className="lt-ticket-wrap">{Ticket}</div>
      <p className="lt-either">{L('Murid mengikuti salah satu: Pendidikan Islam atau Pendidikan Moral', 'Pupils take one of these: Islamic Education or Moral Education')}</p>
    </div>

    {/* Phones: the same line, drawn top to bottom. */}
    <div className="lt-phone">
      {Ticket}
      <ol className="lt-vline" aria-label={L('Stesen Tahun 1', 'Year 1 stations')}>
        {subjects.map((s) => <li key={s.id} style={{ ['--c' as string]: s.colour }} className={s.world ? 'lt-v-open' : 'lt-v-soon'}>
          <span className="lt-dot" aria-hidden="true" />
          {s.world ? <Link href={s.world.route} className="lt-sign lt-open">{label(s)}</Link> : <div className="lt-sign lt-soon">{label(s)}</div>}
        </li>)}
      </ol>
      <p className="lt-either">{L('Murid mengikuti salah satu: Pendidikan Islam atau Pendidikan Moral', 'Pupils take one of these: Islamic Education or Moral Education')}</p>
    </div>

    <div className="lt-key">
      <span><i className="lt-key-open" aria-hidden="true" />{L('Stesen dibuka: tekan untuk masuk', 'Open station: tap to go in')}</span>
      {openSubjects.length < subjects.length && <span><i className="lt-key-soon" aria-hidden="true" />{L('Stesen akan datang', 'Coming-soon station')}</span>}
    </div>
  </div>;
}
