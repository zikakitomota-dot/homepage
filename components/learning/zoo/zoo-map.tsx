'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { ready, wave } from '@/lib/learning/bangun-zoo';
import { ZOO_EVENT, animalIds, bangunSegments, corners, movedStandards, readZooProgress, type Corner, type CornerDayId, type ZooProgress } from '@/lib/learning/zoo-gerak-geri';
import { cornerDays } from '@/lib/learning/zoo-days';
import { useLang } from '../lang';
import { AnimalArt, Jojo, SleeperArt } from './art';
import './zoo.css';

export function useZooProgress() {
  const [progress, setProgress] = useState<ZooProgress | null>(null);
  useEffect(() => {
    const load = () => setProgress(readZooProgress());
    load();
    window.addEventListener(ZOO_EVENT, load);
    window.addEventListener('storage', load);
    return () => { window.removeEventListener(ZOO_EVENT, load); window.removeEventListener('storage', load); };
  }, []);
  return progress;
}

/** The zoo at dawn: Bangun, Zoo! in the sun, and an animal in each other corner that sleeps until the child plays there. */
export function ZooMap() {
  const lang = useLang();
  const p = useZooProgress();
  const L = (ms: string, en: string) => (lang === 'en' ? en : ms);
  const open = corners.find((c) => c.id === 'bangun')!, up = p?.awake.length ?? 0;
  const den = (c: Corner) => { const d = p?.days[c.id as CornerDayId]; return <li key={c.id}><Link href={c.route} className="zg-den">
    <SleeperArt id={c.id} awake={!!d?.visits} />
    <div><b>{L(c.name, c.nameEn)}</b><span>{c.idea[lang]}</span><small>{d?.visits ? `★ ${d.bestStars}/3` : L('Main', 'Play')}</small></div>
  </Link></li>; };
  const sleepers = corners.filter((c) => c.id !== 'bangun');
  return <div className="zg zg-scene" lang={lang} role="group" aria-label={L('Zoo Gerak-Geri', 'The Copycat Zoo')}>
    <section className="zg-yard" aria-label={L(open.name, open.nameEn)}>
      <p className="zg-say">{!up ? L('Semua haiwan masih tidur. Jom kejutkan!', 'All the animals are asleep. Let’s wake them!') : up < animalIds.length ? L('Ada yang masih tidur. Jom lagi!', 'Some are still asleep. Come on!') : L('Semua sudah bangun! Jom gerak lagi.', 'Everyone is up! Let’s move again.')}</p>
      <svg viewBox="0 0 300 300" className="zg-host" aria-hidden="true"><Jojo pose={up ? wave[0] : { ...ready, rh: [212, 96] }} /></svg>
      <ul className="zg-herd" aria-label={L('Haiwan di zoo', 'Animals in the zoo')}>{animalIds.map((id) => { const awake = !!p?.awake.includes(id); return <li key={id} className={awake ? 'zg-up' : undefined}><AnimalArt id={id} asleep={!awake} /><span className="sr-only"><span lang="ms">{id}</span>: {awake ? L('sudah bangun', 'awake') : L('tidur', 'asleep')}</span></li>; })}</ul>
      <Link href={open.route} className="zg-gate">
        <b>{L(open.name, open.nameEn)}</b><span>{open.idea[lang]}</span>
        <small>{p ? <>{L(`${up} daripada ${animalIds.length} haiwan bangun`, `${up} of ${animalIds.length} animals awake`)}{p.mornings > 0 && ` · ★ ${p.bestStars}/3`}</> : '…'}</small>
        <em>{L('Main', 'Play')}</em>
      </Link>
    </section>
    <ul className="zg-dens">{sleepers.slice(0, 3).map(den)}</ul>
    <ul className="zg-dens zg-right">{sleepers.slice(3).map(den)}</ul>
  </div>;
}

/** Parent corner: progress by corner and learning standard, the same shape as the other worlds. */
export function ZooParentCorner() {
  const p = useZooProgress();
  const lang = useLang();
  const L = (ms: string, en: string) => (lang === 'en' ? en : ms);
  const visits = (all: ZooProgress, id: CornerDayId) => { const d = all.days[id]; return d.visits ? <>{L(`${d.visits} kali; bintang terbaik ${d.bestStars}`, `${d.visits} ${d.visits === 1 ? 'visit' : 'visits'}; best ${d.bestStars} ${d.bestStars === 1 ? 'star' : 'stars'}`)}<ul><li>{L(`Soalan: ${d.correct}/${d.tries} betul pada cubaan pertama`, `Questions: ${d.correct}/${d.tries} right first time`)}</li><li>{L('Pergerakan: tidak disemak', 'Movements: not checked')}</li></ul></> : L('Belum dicuba', 'Not tried yet'); };
  return <div className="zg-parent" lang={lang}>
    <table>
      <thead><tr><th scope="col">{L('Sudut zoo', 'Corner')}</th><th scope="col">SP</th><th scope="col">Status</th></tr></thead>
      <tbody>{corners.map((c) => <tr key={c.id}>
        <th scope="row">{L(c.name, c.nameEn)}<small lang="ms">{c.area}</small></th>
        <td>{(c.id === 'bangun' ? [...bangunSegments.flatMap((s) => s.standards), ...movedStandards] : [...cornerDays[c.id].answered, ...cornerDays[c.id].moved]).join(', ')}</td>
        <td>{!p ? '…' : c.id !== 'bangun' ? visits(p, c.id) : p.mornings ? <>{L(`${p.mornings} pagi; bintang terbaik ${p.bestStars}`, `${p.mornings} ${p.mornings === 1 ? 'morning' : 'mornings'}; best ${p.bestStars} ${p.bestStars === 1 ? 'star' : 'stars'}`)}<ul>{bangunSegments.map((s) => <li key={s.id}>{s.name[lang]}: {L(`${p.bangun[s.id].correct}/${p.bangun[s.id].tries} betul pada cubaan pertama`, `${p.bangun[s.id].correct}/${p.bangun[s.id].tries} right first time`)}</li>)}<li>{L('Pergerakan: tidak disemak', 'Movements: not checked')}</li></ul></> : L('Belum dicuba', 'Not tried yet')}</td>
      </tr>)}</tbody>
    </table>
    <p>{L('Kemajuan disimpan dalam pelayar pada peranti ini sahaja.', 'Progress is kept in this browser on this device only.')}</p>
  </div>;
}
