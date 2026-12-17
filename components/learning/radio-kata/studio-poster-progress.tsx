'use client';

import { useEffect, useState } from 'react';
import { POSTER_EVENT, letters, readPosterProgress, type PosterProgress } from '@/lib/learning/studio-poster';
import { useLang } from '../lang';
import './radio-kata.css';

export function usePosterProgress() {
  const [progress, setProgress] = useState<PosterProgress | null>(null);
  useEffect(() => {
    const load = () => setProgress(readPosterProgress());
    load();
    window.addEventListener(POSTER_EVENT, load);
    window.addEventListener('storage', load);
    return () => { window.removeEventListener(POSTER_EVENT, load); window.removeEventListener('storage', load); };
  }, []);
  return progress;
}

/** Studio Poster progress for the parent corner. */
export function PosterParentNote() {
  const p = usePosterProgress();
  const lang = useLang();
  const L = (ms: string, en: string) => (lang === 'en' ? en : ms);
  const traced = p ? letters.filter((l) => p.letters[l.id]) : [];
  return <div className="rk rk-parent" lang={lang}>
    <table>
      <thead><tr><th scope="col">{L('Kemahiran', 'Skill')}</th><th scope="col">SP</th><th scope="col">{L('Status', 'Status')}</th></tr></thead>
      <tbody>
        <tr><th scope="row"><span lang="ms">Lakar Corak</span></th><td>SP 4.1.1</td><td>{!p ? '…' : p.patterns ? L(`${p.patterns} corak dilukis`, `${p.patterns} ${p.patterns === 1 ? 'pattern' : 'patterns'} drawn`) : L('Belum dicuba', 'Not tried yet')}</td></tr>
        <tr><th scope="row"><span lang="ms">Tekap Huruf</span></th><td>SP 4.1.2</td><td>{!p ? '…' : traced.length ? <>{L(`${traced.length} daripada ${letters.length} huruf sudah ditekap: `, `${traced.length} of ${letters.length} letters traced: `)}<span lang="ms">{traced.map((l) => l.name).join(', ')}</span></> : L('Belum dicuba', 'Not tried yet')}</td></tr>
        <tr><th scope="row"><span lang="ms">Bina Ayat</span></th><td>SP 4.2.1, SP 4.2.2</td><td>{!p ? '…' : p.sentences.tries ? L(`${p.sentences.correct}/${p.sentences.tries} ayat betul pada cubaan pertama`, `${p.sentences.correct}/${p.sentences.tries} sentences right first time`) : L('Belum dicuba', 'Not tried yet')}</td></tr>
        <tr><th scope="row"><span lang="ms">Salin ayat</span></th><td>SP 4.1.3</td><td>{L('Di atas kertas, pada poster yang dicetak. Semak bersama anak.', 'On paper, on the printed poster. Check it together with your child.')}</td></tr>
      </tbody>
    </table>
    <p className="rk-note">{!p ? '' : p.posters ? L(`${p.posters} poster siap. Bintang terbaik: ${p.bestStars}. `, `${p.posters} ${p.posters === 1 ? 'poster' : 'posters'} finished. Best stars: ${p.bestStars}. `) : ''}{L('Kemajuan disimpan dalam pelayar pada peranti ini sahaja.', 'Progress is kept in this browser on this device only.')}</p>
  </div>;
}
