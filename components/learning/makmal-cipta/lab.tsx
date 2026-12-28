'use client';

import Link from 'next/link';
import { scienceStandards, stations } from '@/lib/learning/makmal-cipta';
import { gameStars, games } from '@/lib/learning/tahun-2';
import { useLang } from '../lang';
import { Icon, Zizi } from '../tahun-2/icons';
import { useTahun2 } from '../tahun-2/use-tahun-2';
import '../tahun-2/play.css';

/** The Science world: ten portholes joined by one pipe, one for each Sains Tahun 2 topic. */
export function Lab() {
  const lang = useLang(), progress = useTahun2();
  const L = (ms: string, en: string) => (lang === 'en' ? en : ms);
  return <div className="ml" lang={lang}>
    <div className="ml-sign"><Zizi /><div><h2>{L('Hai, saya Zizi!', 'Hi, I’m Zizi!')}</h2><p>{L('Pilih mana-mana tingkap. Bina, uji dan lihat apa jadi!', 'Pick any window. Build it, test it, see what happens!')}</p></div></div>
    <div className="ml-tank"><ul className="ml-list">{stations.map((s) => { const stars = gameStars(progress?.games[s.game]); return <li key={s.id}><Link href={s.route} className="ml-port"><span><Icon id={s.icon} /></span><b>{s.name[lang]}</b><small>{s.text[lang]}</small><strong>{stars ? L(`★ ${stars} daripada 9`, `★ ${stars} of 9`) : L('Main →', 'Play →')}</strong></Link></li>; })}</ul></div>
  </div>;
}

/** For grown-ups: answers so far for each learning standard the stations practise. */
export function LabProgress() {
  const lang = useLang(), progress = useTahun2();
  const L = (ms: string, en: string) => (lang === 'en' ? en : ms);
  return <ul lang={lang}>{stations.flatMap((s) => games[s.game].codes.map((code) => { const tally = progress?.games[s.game]?.standards[code]; return <li key={code}><b>SP {code}</b> {scienceStandards[code][lang]}: {tally ? L(`${tally.correct} betul daripada ${tally.tries} cubaan`, `${tally.correct} right out of ${tally.tries} tries`) : L('belum dicuba', 'not tried yet')}</li>; }))}</ul>;
}
