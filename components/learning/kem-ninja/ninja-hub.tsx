'use client';

import Link from 'next/link';
import { ninjaStandards, stones, type Stone } from '@/lib/learning/kem-ninja';
import { gameStars, games } from '@/lib/learning/tahun-2';
import { useLang } from '../lang';
import { Icon } from '../tahun-2/icons';
import { useTahun2 } from '../tahun-2/use-tahun-2';
import { Tengi } from './ninja-art';
import '../tahun-2/act-worlds.css';

/** The PE and Health world: stepping stones through a bamboo grove, seven for Jasmani and four for Kesihatan. */
export function NinjaHub() {
  const lang = useLang(), progress = useTahun2();
  const L = (ms: string, en: string) => (lang === 'en' ? en : ms);
  const stone = (s: Stone) => { const stars = gameStars(progress?.games[s.game]); return <li key={s.id}><Link href={s.route} className="nj-stone"><span><Icon id={s.icon} /></span><b>{s.name[lang]}</b><small>{s.text[lang]}</small><strong>{stars ? L(`★ ${stars} daripada 9`, `★ ${stars} of 9`) : L('Main →', 'Play →')}</strong></Link></li>; };
  return <div className="nj" lang={lang}>
    <div className="nj-sign"><Tengi /><div><h2>{L('Hai, saya Tengi!', 'Hi, I’m Tengi!')}</h2><p>{L('Pijak satu batu untuk mula berlatih.', 'Step on a stone to start training.')}</p></div></div>
    <h3>{L('Jasmani', 'PE')}</h3>
    <ul className="nj-path">{stones.filter((s) => s.part === 'PJ').map(stone)}</ul>
    <h3>{L('Kesihatan', 'Health')}</h3>
    <ul className="nj-path">{stones.filter((s) => s.part === 'PK').map(stone)}</ul>
  </div>;
}

/** For grown-ups: answers so far for each learning standard. */
export function NinjaProgress() {
  const lang = useLang(), progress = useTahun2();
  const L = (ms: string, en: string) => (lang === 'en' ? en : ms);
  return <ul lang={lang}>{stones.flatMap((s) => games[s.game].codes.map((code) => { const tally = progress?.games[s.game]?.standards[code]; return <li key={s.id + code}><b>{s.name[lang]} · SP {code}</b> {ninjaStandards[code][lang]}: {tally ? L(`${tally.correct} betul daripada ${tally.tries} cubaan`, `${tally.correct} right out of ${tally.tries} tries`) : L('belum dicuba', 'not tried yet')}</li>; }))}</ul>;
}
