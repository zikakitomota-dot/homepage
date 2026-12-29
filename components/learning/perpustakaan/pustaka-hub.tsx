'use client';

import Link from 'next/link';
import type { CSSProperties } from 'react';
import { books, pustakaStandards } from '@/lib/learning/perpustakaan';
import { gameStars, games } from '@/lib/learning/tahun-2';
import { useLang } from '../lang';
import { Cico } from '../tahun-2/helpers';
import { Icon } from '../tahun-2/icons';
import { useTahun2 } from '../tahun-2/use-tahun-2';
import '../tahun-2/word-worlds.css';

/** The Bahasa Melayu world: ten magic books on two shelves. */
export function PustakaHub() {
  const lang = useLang(), progress = useTahun2();
  const L = (ms: string, en: string) => (lang === 'en' ? en : ms);
  return <div className="pl" lang={lang}>
    <div className="pl-sign"><Cico /><div><h2>{L('Hai, saya Cico!', 'Hi, I’m Cico!')}</h2><p>{L('Tarik satu buku dan masuk ke dalamnya.', 'Pull out a book and step inside.')}</p></div></div>
    <ul className="pl-shelf">{books.map((s) => { const stars = gameStars(progress?.games[s.game]); return <li key={s.id}><Link href={s.route} className="pl-book" style={{ '--cover': s.cover } as CSSProperties}><span><Icon id={s.icon} /></span><b>{s.name[lang]}</b><small>{s.text[lang]}</small><strong>{stars ? L(`★ ${stars} daripada 9`, `★ ${stars} of 9`) : L('Main →', 'Play →')}</strong></Link></li>; })}</ul>
  </div>;
}

/** For grown-ups: answers so far for each learning standard. */
export function PustakaProgress() {
  const lang = useLang(), progress = useTahun2();
  const L = (ms: string, en: string) => (lang === 'en' ? en : ms);
  return <ul lang={lang}>{books.flatMap((s) => games[s.game].codes.map((code) => { const tally = progress?.games[s.game]?.standards[code]; return <li key={s.id + code}><b>{s.name[lang]} · SP {code}</b> {pustakaStandards[code][lang]}: {tally ? L(`${tally.correct} betul daripada ${tally.tries} cubaan`, `${tally.correct} right out of ${tally.tries} tries`) : L('belum dicuba', 'not tried yet')}</li>; }))}</ul>;
}
