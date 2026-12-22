'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { MATEMATIK_EVENT, openPlaces, places, readMatematikProgress, topics, type MatematikProgress } from '@/lib/learning/matematik';
import { Star } from './art';
import { useLang } from '../lang';
import './pulau-nombor.css';

// Fixed decoration, seeded so the server and browser draw the same trees.
let seed = 7;
const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
const trees = Array.from({ length: 16 }, () => [Math.round(90 + rnd() * 220), Math.round(110 + rnd() * 320)]);
const waves = Array.from({ length: 12 }, (_, i) => `M${(i * 37) % 360} ${30 + i * 44} q10 -8 20 0 t20 0`);

function useProgress() {
  const [p, setP] = useState<MatematikProgress | null>(null);
  useEffect(() => {
    const load = () => setP(readMatematikProgress());
    load();
    window.addEventListener(MATEMATIK_EVENT, load);
    window.addEventListener('storage', load);
    return () => { window.removeEventListener(MATEMATIK_EVENT, load); window.removeEventListener('storage', load); };
  }, []);
  return p;
}

const list = (names: string[], and: string) => `${names.slice(0, -1).join(', ')} ${and} ${names[names.length - 1]}`;

/** The island map: one place per topic. Open places link to their game; the rest say when they come. */
export function PulauNomborMap() {
  const progress = useProgress();
  const lang = useLang();
  const L = (ms: string, en: string) => (lang === 'en' ? en : ms);
  const [toast, setToast] = useState('');
  useEffect(() => { if (!toast) return; const t = setTimeout(() => setToast(''), 2200); return () => clearTimeout(t); }, [toast]);
  const totalStars = Object.values(progress?.stars ?? {}).reduce((sum, lv) => sum + Object.values(lv ?? {}).reduce((a, b) => a + (b ?? 0), 0), 0);
  return <div className="pn pn-shell" lang={lang}>
    <div className="pn-top"><strong>{L('Pulau Nombor', 'Number Island')}</strong><span className="pn-chip" aria-label={L(`${totalStars} bintang`, `${totalStars} stars`)}><Star />{totalStars}</span></div>
    <div className="pn-map">
      <svg viewBox="0 0 400 500" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        <g stroke="#fff" strokeOpacity=".45" strokeWidth="3" fill="none" strokeLinecap="round">{waves.map((d) => <path key={d} d={d} />)}</g>
        <path d="M70 110C120 30 300 30 340 110 380 190 370 280 340 350 310 430 210 480 130 440 50 400 20 300 40 230 50 180 40 150 70 110Z" fill="#f7e3b0" />
        <path d="M86 122C130 56 290 56 322 122 352 190 346 272 318 336 292 404 208 442 140 412 74 382 50 300 66 238 76 194 66 162 86 122Z" fill="#9fd49a" />
        <path d="M110 390C150 330 120 280 180 250 240 220 230 170 290 150" fill="none" stroke="#d9c89a" strokeWidth="16" strokeLinecap="round" />
        <path d="M110 390C150 330 120 280 180 250 240 220 230 170 290 150" fill="none" stroke="#fff" strokeWidth="2" strokeDasharray="8 10" />
        {trees.map(([x, y]) => <g key={`${x}-${y}`} transform={`translate(${x} ${y})`}><rect x="-2" y="0" width="4" height="12" fill="#8a6a40" /><circle r="10" fill="#4f9a40" /><circle cx="-3" cy="-3" r="4" fill="#7cc36b" /></g>)}
      </svg>
      {places.map((p) => {
        const topic = topics.find((t) => t.id === p.topicId)!;
        const stars = Object.values(progress?.stars[p.id] ?? {}).reduce((a, b) => a + (b ?? 0), 0);
        const style = { left: `${p.x}%`, top: `${p.y}%` };
        const inner = <><span className="pn-drop"><span>{p.route ? (stars ? '★' : p.sign) : '?'}</span></span><em>{L(p.name, p.nameEn)}<small>{L(topic.title, topic.titleEn)}</small></em></>;
        return p.route
          ? <Link key={p.id} href={p.route} className={`pn-pin pn-open${stars ? ' pn-done' : ''}`} style={style} aria-label={L(`${p.name}: ${topic.title}${stars ? `, ${stars} bintang` : ''}`, `${p.nameEn}: ${topic.titleEn}${stars ? `, ${stars} stars` : ''}`)}>{inner}</Link>
          : <button key={p.id} type="button" className="pn-pin" style={style} onClick={() => setToast(L(`${p.name} (${topic.title}) akan datang`, `${p.nameEn} (${topic.titleEn}) is coming soon`))} aria-label={L(`${p.name}: ${topic.title}, akan datang`, `${p.nameEn}: ${topic.titleEn}, coming soon`)}>{inner}</button>;
      })}
      {toast && <div className="pn-toast" role="status">{toast}</div>}
    </div>
    <p className="pn-mapnote">{lang === 'en' ? <><b>Tap {list(openPlaces.map((p) => p.nameEn), 'or')}</b> to play.</> : <><b>Tekan {list(openPlaces.map((p) => p.name), 'atau')}</b> untuk bermain.</>}</p>
  </div>;
}

/** Parent corner: progress per learning standard, saved on this device only. */
export function MatematikParentCorner() {
  const progress = useProgress();
  const lang = useLang();
  const L = (ms: string, en: string) => (lang === 'en' ? en : ms);
  const open = topics.filter((t) => openPlaces.some((p) => p.topicId === t.id));
  const tallies = open.flatMap((t) => t.standards.map((s) => ({ ...s, t: progress?.standards[s.code] })));
  const tried = tallies.filter((x) => x.t?.tries);
  const weakest = [...tried].sort((a, b) => a.t!.correct / a.t!.tries - b.t!.correct / b.t!.tries)[0];
  return <div className="pn pn-parent" lang={lang}>
    {tallies.map((x) => {
      const pct = x.t?.tries ? Math.round((x.t.correct / x.t.tries) * 100) : 0;
      return <div key={x.code} className="pn-std">
        <h3>SP {x.code} · {L(x.title, x.titleEn)}</h3>
        <div className="pn-meter" aria-hidden="true"><i style={{ width: `${pct}%` }} /></div>
        <p>{x.t?.tries ? L(`${x.t.correct} daripada ${x.t.tries} jawapan betul (${pct}%)`, `${x.t.correct} of ${x.t.tries} answers correct (${pct}%)`) : L('Belum dicuba.', 'Not tried yet.')}</p>
      </div>;
    })}
    <div className="pn-std"><h3>{L('Langkah seterusnya', 'Next step')}</h3><p>{!progress ? L('Memuatkan…', 'Loading…') : !tried.length ? L('Mulakan dengan Kedai Guli, Tahap 1.', 'Start with the Marble Shop, Level 1.') : weakest && weakest.t!.correct / weakest.t!.tries < 0.8 ? (weakest.code.startsWith('3.') ? L(`Ulang latihan untuk SP ${weakest.code}. Minta anak kira syiling atau wang kertas sebenar bersama anda.`, `Practise SP ${weakest.code} again. Count real coins or notes together.`) : weakest.code.startsWith('1.') ? L(`Ulang latihan untuk SP ${weakest.code}. Minta anak kira benda sebenar dalam kumpulan sepuluh.`, `Practise SP ${weakest.code} again. Ask your child to count real things in groups of ten.`) : L(`Ulang latihan untuk SP ${weakest.code}. Minta anak sebut ayat matematik dengan kuat, contohnya "12 tambah 5 sama dengan 17".`, `Practise SP ${weakest.code} again. Ask your child to say the number sentence out loud, for example "12 add 5 equals 17".`)) : L('Bagus. Cuba tahap seterusnya, atau gunakan benda sebenar di rumah untuk soalan yang serupa.', 'Well done. Try the next level, or use real objects at home for similar questions.')}</p></div>
    <p className="pn-muted">{L('Kemajuan disimpan pada peranti ini sahaja. Tiada akaun, nama atau data peribadi dihantar.', 'Progress is kept on this device only. No account, name or personal data is sent.')}</p>
  </div>;
}
