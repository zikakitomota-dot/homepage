'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { bahasaMelayuPath } from '@/lib/learning/curriculum';
import { POSTER_EVENT, createPosterSession, isNextWord, posterSegments, posterStars, readPosterProgress, recordPoster, type PosterProgress, type PosterSession } from '@/lib/learning/studio-poster';
import { WordPicture } from './berita-art';
import { TraceBoard } from './trace-board';
import './studio-poster.css';

type Stage = 'intro' | 'corak' | 'huruf' | 'ayat' | 'poster';

function Brush() {
  return <svg viewBox="0 0 40 40" width="32" height="32" aria-hidden="true"><path d="M28 4l8 8-14 14-8-8z" fill="#ffce00" stroke="#1d2b36" strokeWidth="2.5" strokeLinejoin="round" /><path d="M14 18c-6 0-9 4-9 9 0 3-1 5-3 7 8 1 16-2 16-9z" fill="#c2412d" stroke="#1d2b36" strokeWidth="2.5" strokeLinejoin="round" /></svg>;
}
function Star({ on }: { on: boolean }) {
  return <svg viewBox="0 0 24 24" width="40" height="40" aria-hidden="true"><path d="M12 2l3 7 7 .6-5.4 4.6L18.2 22 12 18.1 5.8 22l1.6-7.8L2 9.6 9 9z" fill={on ? '#ffce00' : '#e2e2e2'} stroke="#1d2b36" strokeWidth="1.5" strokeLinejoin="round" /></svg>;
}

/** Studio Poster: make a poster for Radio Kata. Child-facing text stays in Bahasa Melayu. */
export function StudioPosterGame() {
  const [stage, setStage] = useState<Stage>('intro');
  const [session, setSession] = useState<PosterSession | null>(null);
  const [letterIndex, setLetterIndex] = useState(0);
  const [traced, setTraced] = useState(false);
  const [placed, setPlaced] = useState(0);
  const [wrongTile, setWrongTile] = useState<number | null>(null);
  const [sentenceMissed, setSentenceMissed] = useState(false);
  const [mistakes, setMistakes] = useState(0);
  const [stars, setStars] = useState(0);
  const [progress, setProgress] = useState<PosterProgress | null>(null);
  const [say, setSay] = useState('');
  const [round, setRound] = useState(0); // remounts the trace board for each new shape

  useEffect(() => {
    const load = () => setProgress(readPosterProgress());
    load();
    window.addEventListener(POSTER_EVENT, load);
    return () => window.removeEventListener(POSTER_EVENT, load);
  }, []);

  const hint = (text: string, mistake: boolean) => { setSay(text); if (mistake) setMistakes((m) => m + 1); };
  const begin = () => {
    setSession(createPosterSession(Math.random, readPosterProgress().lastSentence ?? undefined));
    setLetterIndex(0); setTraced(false); setPlaced(0); setWrongTile(null); setSentenceMissed(false); setMistakes(0); setRound((r) => r + 1);
    setStage('corak'); setSay(`Segmen 1: ${posterSegments[0].name}. Letakkan jari di titik nombor 1, kemudian ikut garisan titik ke hujung.`);
  };
  const top = (right: React.ReactNode) => <div className="sp-top"><Brush /><strong>Studio Poster</strong>{right}</div>;

  if (stage === 'intro' || !session) return <div className="sp sp-shell" data-game-phase="intro" lang="ms">
    {top(<Link href={bahasaMelayuPath} className="sp-chip">Radio Kata</Link>)}
    <div className="sp-body">
      <p className="sp-say">Selamat datang ke Studio Poster! Jom buat poster untuk Radio Kata. Kamu akan melukis corak, menekap huruf dan membina ayat.</p>
      <ol className="sp-plan">{posterSegments.map((s, i) => <li key={s.id}><span className="sp-num">{i + 1}</span><span><strong>{s.name}</strong><small>{s.standards.join(', ')}</small></span></li>)}</ol>
      <p className="sp-muted">Kemudian cetak poster kamu dan salin ayatnya dengan pensel.</p>
      {progress && progress.posters > 0 && <p className="sp-muted">Kamu sudah membuat {progress.posters} poster. Bintang terbaik: {progress.bestStars}.</p>}
      <button type="button" className="sp-go" onClick={begin}>Mula melukis</button>
    </div>
  </div>;

  const steps = 1 + session.letters.length + 1;
  const done = stage === 'corak' ? 0 : stage === 'huruf' ? 1 + letterIndex : stage === 'ayat' ? 1 + session.letters.length : steps;
  const bar = <div className="sp-bar" aria-hidden="true"><span style={{ width: `${(done / steps) * 100}%` }} /></div>;
  const chip = <span className="sp-chip" aria-label={`Langkah ${Math.min(done + 1, steps)} daripada ${steps}`}>{Math.min(done + 1, steps)}/{steps}</span>;

  if (stage === 'corak' || stage === 'huruf') {
    const shape = stage === 'corak' ? session.pattern : session.letters[letterIndex];
    const isLetter = stage === 'huruf';
    const next = () => {
      setTraced(false); setRound((r) => r + 1);
      if (stage === 'corak') { setStage('huruf'); setLetterIndex(0); setSay(`Segmen 2: ${posterSegments[1].name}. Tekap huruf ${session.letters[0].name}. Mula di titik nombor 1 dan ikut anak panah.`); }
      else if (letterIndex + 1 < session.letters.length) { setLetterIndex(letterIndex + 1); setSay(`Huruf seterusnya: ${session.letters[letterIndex + 1].name}. Mula di titik nombor 1.`); }
      else { setStage('ayat'); setSay(`Segmen 3: ${posterSegments[2].name}. Tekan perkataan mengikut urutan untuk membina ayat poster kamu.`); }
    };
    return <div className="sp sp-shell" data-game-phase="playing" data-segment={stage} lang="ms">{top(chip)}{bar}
      <div className="sp-body">
        <p className="sp-seg">Segmen {isLetter ? 2 : 1} · {isLetter ? `${posterSegments[1].name}: ${shape.name}` : `${posterSegments[0].name}: ${shape.name}`}</p>
        <p className="sp-say" aria-live="polite">{say}</p>
        <TraceBoard key={round} shape={shape} lettered={isLetter} onHint={hint} onDone={() => { setTraced(true); setSay(isLetter ? `Cantik! Kamu sudah membentuk huruf ${shape.name}.` : 'Cantik! Corak kamu sudah siap.'); }} />
        <div className="sp-row">
          {traced ? <button type="button" className="sp-go" onClick={next}>Seterusnya</button>
            : <button type="button" className="sp-ghost" onClick={() => { setRound((r) => r + 1); setSay('Papan sudah dipadam. Mula semula di titik nombor 1.'); }}>Padam dan mula semula</button>}
        </div>
      </div></div>;
  }

  if (stage === 'ayat') {
    const words = session.sentence.words;
    const complete = placed === words.length;
    const tap = (w: number) => {
      if (complete || w < placed) return;
      if (isNextWord(placed, w)) {
        setWrongTile(null);
        const now = placed + 1; setPlaced(now);
        if (now === words.length) setSay(`Betul! “${words.join(' ')}” Ayat kamu bermula dengan huruf besar dan berakhir dengan noktah.`);
      } else {
        setWrongTile(w); setSentenceMissed(true); setMistakes((m) => m + 1);
        setSay(placed === 0 ? 'Hampir! Ayat bermula dengan perkataan yang ada huruf besar.' : 'Hampir! Baca ayat kamu setakat ini, kemudian fikir perkataan seterusnya.');
      }
    };
    const finish = () => {
      const s = posterStars(mistakes); setStars(s);
      setProgress(recordPoster({ stars: s, sentence: session.sentence.id, letters: session.letters.map((l) => l.id), sentenceFirstTry: !sentenceMissed }));
      setStage('poster'); setSay('Poster kamu sudah siap!');
    };
    return <div className="sp sp-shell" data-game-phase="playing" data-segment="ayat" lang="ms">{top(chip)}{bar}
      <div className="sp-body">
        <p className="sp-seg">Segmen 3 · {posterSegments[2].name}</p>
        <p className="sp-say" aria-live="polite">{say}</p>
        <div className="sp-picture"><WordPicture id={session.sentence.picture} size={104} /></div>
        <p className="sp-sentence" aria-label={complete ? words.join(' ') : `ayat dengan ${words.length} perkataan`}>{words.map((w, i) => <span key={i} className={`sp-slot ${i < placed ? 'sp-filled' : ''}`}>{i < placed ? w : ''}</span>)}</p>
        <div className="sp-tiles">{session.tiles.map((w) => <button key={w} type="button" className={`sp-btn ${w < placed ? 'sp-used' : wrongTile === w ? 'sp-wrong' : ''}`} disabled={w < placed || complete} onClick={() => tap(w)}>{words[w]}</button>)}</div>
        {complete && <button type="button" className="sp-go" onClick={finish}>Lihat poster saya</button>}
      </div></div>;
  }

  // The finished poster. Only .sp-print is printed.
  const sentence = session.sentence.words.join(' ');
  const printable = <div className="sp-print">
        <div className="sp-poster">
          <svg className="sp-border" viewBox="0 20 100 66" preserveAspectRatio="none" aria-hidden="true">{session.pattern.strokes.map((d, i) => <path key={i} d={d} />)}</svg>
          <svg className="sp-border sp-border-b" viewBox="0 20 100 66" preserveAspectRatio="none" aria-hidden="true">{session.pattern.strokes.map((d, i) => <path key={i} d={d} />)}</svg>
          <p className="sp-brand">RADIO KATA</p>
          <div className="sp-letters" aria-label={`Huruf: ${session.letters.map((l) => l.name).join(', ')}`}>{session.letters.map((l) => <svg key={l.id} viewBox="0 0 100 100" aria-hidden="true">{l.strokes.map((d, i) => <path key={i} d={d} />)}</svg>)}</div>
          <WordPicture id={session.sentence.picture} size={120} />
          <p className="sp-posterline">{sentence}</p>
        </div>
        <div className="sp-copy">
          <p>Salin ayat ini dengan tulisan kamu:</p>
          <div className="sp-writeline" /><div className="sp-writeline" />
          <p className="sp-credit">Studio Poster · Radio Kata · zaleastudio.com</p>
        </div>
      </div>;
  return <div className="sp sp-shell" data-game-phase="results" lang="ms">{top(<Link href={bahasaMelayuPath} className="sp-chip">Radio Kata</Link>)}
    <div className="sp-body sp-center">
      <h2>{say}</h2>
      <div className="sp-stars" role="img" aria-label={`${stars} bintang`}>{[1, 2, 3].map((n) => <Star key={n} on={n <= stars} />)}</div>
      {printable}
      <p className="sp-muted">Cetak poster ini, kemudian salin ayatnya dengan pensel di garisan bawah.</p>
      <div className="sp-row">
        <button type="button" className="sp-go" onClick={() => window.print()}>Cetak poster</button>
        <button type="button" className="sp-ghost" onClick={begin}>Buat poster lain</button>
        <Link href={bahasaMelayuPath} className="sp-ghost">Kembali ke Radio Kata</Link>
      </div>
    </div>
    {/* A copy straight under <body>, so printing hides the rest of the page completely and fits one A4 page. */}
    {createPortal(<div className="sp sp-print-root" lang="ms" aria-hidden="true">{printable}</div>, document.body)}
  </div>;
}
