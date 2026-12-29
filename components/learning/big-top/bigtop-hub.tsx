'use client';

import Link from 'next/link';
import type { CSSProperties } from 'react';
import { tents, sarkasStandards } from '@/lib/learning/big-top';
import { gameStars, games } from '@/lib/learning/tahun-2';
import { useLang } from '../lang';
import { Hugo } from '../tahun-2/helpers';
import { Icon } from '../tahun-2/icons';
import { useTahun2 } from '../tahun-2/use-tahun-2';
import '../tahun-2/word-worlds.css';

/** The Bahasa Inggeris world: ten circus tents on a green field. */
export function BigTopHub() {
  const lang = useLang(), progress = useTahun2();
  const L = (ms: string, en: string) => (lang === 'en' ? en : ms);
  return <div className="bt" lang={lang}>
    <div className="bt-flags" aria-hidden="true">{Array.from({ length: 24 }, (_, i) => <i key={i} />)}</div>
    <div className="bt-sign"><Hugo /><div><h2>{L('Selamat datang ke sarkas!', 'Welcome to the circus!')}</h2><p>{L('Saya Hugo. Pilih satu khemah!', 'I’m Hugo. Pick a tent!')}</p></div></div>
    <ul className="bt-field">{tents.map((s) => { const stars = gameStars(progress?.games[s.game]); return <li key={s.id}><Link href={s.route} className="bt-tent" style={{ '--cloth': s.cloth } as CSSProperties}>
      <span><svg viewBox="0 0 120 104" aria-hidden="true"><path d="M60 14V2l17 5-17 6" fill="#ffc531" stroke="#7a4a22" strokeWidth="2.5" /><path d="M60 12Q50 38 6 48h108Q70 38 60 12z" fill="var(--cloth)" /><path d="M60 12Q58 36 42 48h36Q62 36 60 12z" fill="#fff6e2" /><path d="M12 48h96v54H12z" fill="#fff6e2" /><path d="M12 48h16v54H12zM92 48h16v54H92z" fill="var(--cloth)" /><path d="M6 46h108v5q-9 12-18 0-9 12-18 0-9 12-18 0-9 12-18 0-9 12-18 0-9 12-18 0z" fill="#ffc531" /></svg><Icon id={s.icon} /></span>
      <b>{s.name[lang]}</b><small>{s.text[lang]}</small><strong>{stars ? L(`★ ${stars} daripada 9`, `★ ${stars} of 9`) : L('Main →', 'Play →')}</strong></Link></li>; })}</ul>
  </div>;
}

/** For grown-ups: answers so far for each learning standard. */
export function BigTopProgress() {
  const lang = useLang(), progress = useTahun2();
  const L = (ms: string, en: string) => (lang === 'en' ? en : ms);
  return <ul lang={lang}>{tents.flatMap((s) => games[s.game].codes.map((code) => { const tally = progress?.games[s.game]?.standards[code]; return <li key={s.id + code}><b>{s.name[lang]} · SP {code}</b> {sarkasStandards[code][lang]}: {tally ? L(`${tally.correct} betul daripada ${tally.tries} cubaan`, `${tally.correct} right out of ${tally.tries} tries`) : L('belum dicuba', 'not tried yet')}</li>; }))}</ul>;
}
