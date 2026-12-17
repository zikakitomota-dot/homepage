'use client';

import { useEffect, useState } from 'react';
import { KONSERT_EVENT, readKonsertProgress, type KonsertProgress } from '@/lib/learning/pentas-konsert';
import { useLang } from '../lang';
import './radio-kata.css';

export function useKonsertProgress() {
  const [progress, setProgress] = useState<KonsertProgress | null>(null);
  useEffect(() => {
    const load = () => setProgress(readKonsertProgress());
    load();
    window.addEventListener(KONSERT_EVENT, load);
    window.addEventListener('storage', load);
    return () => { window.removeEventListener(KONSERT_EVENT, load); window.removeEventListener('storage', load); };
  }, []);
  return progress;
}

/** Pentas Konsert progress for the parent corner. */
export function KonsertParentNote() {
  const p = useKonsertProgress();
  const lang = useLang();
  const L = (ms: string, en: string) => (lang === 'en' ? en : ms);
  const tally = (t: { correct: number; tries: number } | undefined, what: [string, string]) => !p || !t ? '…' : t.tries ? L(`${t.correct}/${t.tries} ${what[0]} betul pada cubaan pertama`, `${t.correct}/${t.tries} ${what[1]} right first time`) : L('Belum dicuba', 'Not tried yet');
  return <div className="rk rk-parent" lang={lang}>
    <table>
      <thead><tr><th scope="col">{L('Babak', 'Act')}</th><th scope="col">SP</th><th scope="col">{L('Status', 'Status')}</th></tr></thead>
      <tbody>
        <tr><th scope="row"><span lang="ms">Lagu</span></th><td>SP 1.1.2, SP 3.1.1, SP 3.1.2</td><td>{tally(p?.acts.lagu, ['lirik', 'lyrics'])}</td></tr>
        <tr><th scope="row"><span lang="ms">Cerita</span></th><td>SP 2.3.2, SP 3.2.2, SP 3.2.3</td><td>{tally(p?.acts.cerita, ['jawapan', 'answers'])}</td></tr>
        <tr><th scope="row"><span lang="ms">Lakonan</span></th><td>SP 2.3.3, SP 3.2.3</td><td>{tally(p?.acts.lakonan, ['pilihan', 'choices'])}{p && p.performed ? L(` · berlakon ${p.performed} kali${p.adultWatched ? `, ${p.adultWatched} kali dengan penonton dewasa` : ''}`, ` · acted ${p.performed} ${p.performed === 1 ? 'time' : 'times'}${p.adultWatched ? `, ${p.adultWatched} with a grown-up watching` : ''}`) : ''}</td></tr>
      </tbody>
    </table>
    <p className="rk-note">{!p ? '' : p.shows ? L(`${p.shows} persembahan selesai. Bintang terbaik: ${p.bestStars}. `, `${p.shows} ${p.shows === 1 ? 'show' : 'shows'} finished. Best stars: ${p.bestStars}. `) : ''}{L('Nyanyian dan lakonan anak tidak dirakam. Kemajuan disimpan dalam pelayar pada peranti ini sahaja.', 'Your child’s singing and acting are not recorded. Progress is kept in this browser on this device only.')}</p>
  </div>;
}
