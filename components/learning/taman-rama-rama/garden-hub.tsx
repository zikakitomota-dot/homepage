'use client';

import Link from 'next/link';
import { bi } from '@/lib/learning/lang';
import { gameStars, games } from '@/lib/learning/tahun-2';
import { beds, islamStandards, type Bed } from '@/lib/learning/taman-rama-rama';
import { useLang } from '../lang';
import { Icon } from '../tahun-2/icons';
import { useTahun2 } from '../tahun-2/use-tahun-2';
import { Bloom, Bug, Riri } from './garden-art';
import '../tahun-2/act-worlds.css';

const rows: { title: ReturnType<typeof bi>; list: readonly Bed[] }[] = [
  { title: bi('Adab, amanah dan solat', 'Manners, trust and solat'), list: beds.slice(0, 4) },
  { title: bi('Jawi', 'Jawi'), list: beds.slice(4) },
];
/** The Pendidikan Islam world: two long beds of big flowers, one flower for each game. */
export function TamanHub() {
  const lang = useLang(), progress = useTahun2();
  const L = (ms: string, en: string) => (lang === 'en' ? en : ms);
  return <div className="tm" lang={lang}>
    <div className="tm-sign"><Riri /><div><h2>{L('Selamat datang ke taman!', 'Welcome to the garden!')}</h2><p>{L('Saya Riri. Pilih satu bunga dan mula belajar.', 'I’m Riri. Pick a flower and start learning.')}</p></div></div>
    {rows.map(({ title, list }, i) => <section key={title.ms} className="tm-bed"><h3>{title[lang]}</h3>
      <ul data-n={list.length}>{list.map((s) => { const stars = gameStars(progress?.games[s.game]); return <li key={s.id}><Link href={s.route} className="tm-flower"><span><Bloom /><Icon id={s.icon} /></span><b>{s.name[lang]}</b><small>{s.text[lang]}</small><strong>{stars ? L(`★ ${stars} daripada 9`, `★ ${stars} of 9`) : L('Main →', 'Play →')}</strong></Link></li>; })}</ul>
      <div className="tm-soil" aria-hidden="true"><Bug who={i ? 'bibi' : 'uli'} /><Bug who={i ? 'kumbi' : 'kiko'} /></div></section>)}
  </div>;
}

/** For grown-ups: answers so far for each learning standard. */
export function TamanProgress() {
  const lang = useLang(), progress = useTahun2();
  const L = (ms: string, en: string) => (lang === 'en' ? en : ms);
  return <ul lang={lang}>{beds.flatMap((s) => games[s.game].codes.map((code) => { const tally = progress?.games[s.game]?.standards[code]; return <li key={s.id + code}><b>{s.name[lang]} · SP {code}</b> {islamStandards[code][lang]}: {tally ? L(`${tally.correct} betul daripada ${tally.tries} cubaan`, `${tally.correct} right out of ${tally.tries} tries`) : L('belum dicuba', 'not tried yet')}</li>; }))}</ul>;
}
