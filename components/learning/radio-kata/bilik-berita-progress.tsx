'use client';

import { useEffect, useState } from 'react';
import { BERITA_EVENT, readBeritaProgress, segments, type BeritaProgress } from '@/lib/learning/bilik-berita';
import { useLang } from '../lang';
import './radio-kata.css';

export function useBeritaProgress() {
  const [progress, setProgress] = useState<BeritaProgress | null>(null);
  useEffect(() => {
    const load = () => setProgress(readBeritaProgress());
    load();
    window.addEventListener(BERITA_EVENT, load);
    window.addEventListener('storage', load);
    return () => { window.removeEventListener(BERITA_EVENT, load); window.removeEventListener('storage', load); };
  }, []);
  return progress;
}

/** Bilik Berita progress by segment, for the parent corner. */
export function BeritaParentNote() {
  const p = useBeritaProgress();
  const lang = useLang();
  const L = (ms: string, en: string) => (lang === 'en' ? en : ms);
  return <div className="rk rk-parent" lang={lang}>
    <table>
      <thead><tr><th scope="col">{L('Segmen', 'Segment')}</th><th scope="col">SP</th><th scope="col">{L('Betul pada cubaan pertama', 'Right first time')}</th></tr></thead>
      <tbody>
        {segments.map((s) => { const t = p?.segments[s.id]; return <tr key={s.id}>
          <th scope="row"><span lang="ms">{s.name}</span></th>
          <td>{s.standards.join(', ')}</td>
          <td>{!p ? '…' : t && t.tries ? `${t.correct}/${t.tries} (${Math.round((t.correct / t.tries) * 100)}%)` : L('Belum dicuba', 'Not tried yet')}</td>
        </tr>; })}
        <tr><th scope="row">{L('Baca kuat', 'Reading aloud')}</th><td>SP 3.1.3, SP 3.2.1</td><td>{!p ? '…' : p.readAloud ? L(`${p.readAloud} kali; pendamping mendengar ${p.adultHeard} kali`, `${p.readAloud} ${p.readAloud === 1 ? 'time' : 'times'}; a grown-up listened ${p.adultHeard} ${p.adultHeard === 1 ? 'time' : 'times'}`) : L('Belum dicuba', 'Not tried yet')}</td></tr>
      </tbody>
    </table>
    <p className="rk-note">{!p ? '' : p.sessions ? L(`${p.sessions} siaran selesai. Bintang terbaik: ${p.bestStars}. `, `${p.sessions} ${p.sessions === 1 ? 'broadcast' : 'broadcasts'} finished. Best stars: ${p.bestStars}. `) : ''}{L('Kemajuan disimpan dalam pelayar pada peranti ini sahaja.', 'Progress is kept in this browser on this device only.')}</p>
  </div>;
}
