'use client';

import Link from 'next/link';
import { decks, moralStandards } from '@/lib/learning/bot-memerang';
import { gameStars, games } from '@/lib/learning/tahun-2';
import { useLang } from '../lang';
import { Icon } from '../tahun-2/icons';
import { useTahun2 } from '../tahun-2/use-tahun-2';
import { Memo, Otter } from './otters';
import '../tahun-2/act-worlds.css';

/** The Pendidikan Moral world: an otter family's houseboat, cut open to show its ten rooms. */
export function BotHub() {
  const lang = useLang(), progress = useTahun2();
  const L = (ms: string, en: string) => (lang === 'en' ? en : ms);
  return <div className="bo" lang={lang}>
    <div className="bo-sign"><Memo /><div><h2>{L('Hai, saya Memo!', 'Hi, I’m Memo!')}</h2><p>{L('Naik ke bot kami. Pilih satu bilik dan bantu.', 'Come aboard. Pick a room and lend a hand.')}</p></div></div>
    <div className="bo-boat"><div className="bo-roof" aria-hidden="true"><i /><i /><i /><i /><i /></div>
      <ul>{decks.map((s) => { const stars = gameStars(progress?.games[s.game]); return <li key={s.id}><Link href={s.route} className="bo-room"><span><Icon id={s.icon} /></span><b>{s.name[lang]}</b><small>{s.text[lang]}</small><strong>{stars ? L(`★ ${stars} daripada 9`, `★ ${stars} of 9`) : L('Main →', 'Play →')}</strong></Link></li>; })}</ul>
      <div className="bo-hull" aria-hidden="true"><Otter who="pipi" /><Otter who="ayah" /><Otter who="nenek" /></div></div>
    <div className="bo-water" aria-hidden="true" />
  </div>;
}

/** For grown-ups: answers so far for each learning standard. */
export function BotProgress() {
  const lang = useLang(), progress = useTahun2();
  const L = (ms: string, en: string) => (lang === 'en' ? en : ms);
  return <ul lang={lang}>{decks.flatMap((s) => games[s.game].codes.map((code) => { const tally = progress?.games[s.game]?.standards[code]; return <li key={s.id + code}><b>{s.name[lang]} · SP {code}</b> {moralStandards[code][lang]}: {tally ? L(`${tally.correct} betul daripada ${tally.tries} cubaan`, `${tally.correct} right out of ${tally.tries} tries`) : L('belum dicuba', 'not tried yet')}</li>; }))}</ul>;
}
