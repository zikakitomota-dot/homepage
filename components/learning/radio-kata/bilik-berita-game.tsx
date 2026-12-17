'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { bahasaMelayuPath } from '@/lib/learning/curriculum';
import { BERITA_EVENT, createBeritaSession, readBeritaProgress, recordBeritaSession, segments, starsFor, tapSyllable, type BeritaProgress, type BeritaSession, type ChoiceQuestion, type SegmentId, type Tally } from '@/lib/learning/bilik-berita';
import { DeskMic, WordPicture } from './berita-art';
import './bilik-berita.css';

type Stage = 'intro' | 'letters' | 'words' | 'read' | 'news' | 'results';
const freshTally = (): Record<SegmentId, Tally> => ({ abjad: { correct: 0, tries: 0 }, 'suku-kata': { correct: 0, tries: 0 }, berita: { correct: 0, tries: 0 } });

function Star({ on }: { on: boolean }) {
  return <svg viewBox="0 0 24 24" width="40" height="40" aria-hidden="true"><path d="M12 2l3 7 7 .6-5.4 4.6L18.2 22 12 18.1 5.8 22l1.6-7.8L2 9.6 9 9z" fill={on ? '#ffce00' : '#e2e2e2'} stroke="#1d2b36" strokeWidth="1.5" strokeLinejoin="round" /></svg>;
}

/** Bilik Berita: the child reads the news. Child-facing text stays in Bahasa Melayu. */
export function BilikBeritaGame() {
  const [stage, setStage] = useState<Stage>('intro');
  const [session, setSession] = useState<BeritaSession | null>(null);
  const [index, setIndex] = useState(0);
  const [wrong, setWrong] = useState<string[]>([]);      // choices already tried on this question
  const [solved, setSolved] = useState(false);
  const [usedTiles, setUsedTiles] = useState<number[]>([]); // tile positions placed so far, in order
  const [line, setLine] = useState(0);                   // teleprompter: how many sentences are lit
  const [adultHeard, setAdultHeard] = useState(false);
  const [readAloud, setReadAloud] = useState(false);
  const [tally, setTally] = useState(freshTally);
  const [mistakes, setMistakes] = useState(0);
  const [progress, setProgress] = useState<BeritaProgress | null>(null);
  const [say, setSay] = useState('');

  useEffect(() => {
    const load = () => setProgress(readBeritaProgress());
    load();
    window.addEventListener(BERITA_EVENT, load);
    return () => window.removeEventListener(BERITA_EVENT, load);
  }, []);

  const reset = () => { setWrong([]); setSolved(false); setUsedTiles([]); };
  const begin = () => {
    const s = createBeritaSession(Math.random, readBeritaProgress().lastNews ?? undefined);
    setSession(s); setIndex(0); reset(); setTally(freshTally()); setMistakes(0); setLine(0); setAdultHeard(false); setReadAloud(false);
    setStage('letters'); setSay(`Segmen 1: ${segments[0].name}. Cari pasangan huruf ini.`);
  };
  // Score a question once, on its first answer.
  const score = (seg: SegmentId, firstTryRight: boolean) => setTally((t) => ({ ...t, [seg]: { correct: t[seg].correct + (firstTryRight ? 1 : 0), tries: t[seg].tries + 1 } }));

  if (stage === 'intro' || !session) return <div className="bb bb-shell" data-game-phase="intro" lang="ms">
    <div className="bb-top"><DeskMic /><strong>Bilik Berita</strong><Link href={bahasaMelayuPath} className="bb-chip">Radio Kata</Link></div>
    <div className="bb-body">
      <p className="bb-say">Selamat datang ke Bilik Berita! Hari ini kamu pembaca berita. Ada tiga segmen: huruf, suku kata, dan berita pendek.</p>
      <ol className="bb-plan">{segments.map((s, i) => <li key={s.id}><span className="bb-num">{i + 1}</span><span><strong>{s.name}</strong><small>{s.standards.join(', ')}</small></span></li>)}</ol>
      {progress && progress.sessions > 0 && <p className="bb-muted">Kamu sudah membaca berita {progress.sessions} kali. Bintang terbaik: {progress.bestStars}.</p>}
      <button type="button" className="bb-go" onClick={begin}>Mula siaran</button>
    </div>
  </div>;

  const total = session.letters.length + session.words.length + session.newsQuestions.length;
  const done = stage === 'letters' ? index : stage === 'words' ? session.letters.length + index : stage === 'read' ? session.letters.length + session.words.length : stage === 'news' ? session.letters.length + session.words.length + index : total;

  if (stage === 'results') {
    const stars = starsFor(mistakes);
    return <div className="bb bb-shell" data-game-phase="results" lang="ms">
      <div className="bb-top"><DeskMic /><strong>Bilik Berita</strong><Link href={bahasaMelayuPath} className="bb-chip">Radio Kata</Link></div>
      <div className="bb-body bb-center">
        <h2>Siaran tamat. Syabas, pembaca berita!</h2>
        <div className="bb-stars" role="img" aria-label={`${stars} bintang`}>{[1, 2, 3].map((n) => <Star key={n} on={n <= stars} />)}</div>
        <ul className="bb-summary">{segments.map((s) => <li key={s.id}><strong>{s.name}</strong> {tally[s.id].correct}/{tally[s.id].tries} betul pada cubaan pertama</li>)}
          <li><strong>Baca kuat</strong> {readAloud ? (adultHeard ? 'sudah, dan pendamping mendengar' : 'sudah') : 'belum kali ini'}</li></ul>
        <div className="bb-row"><button type="button" className="bb-go" onClick={begin}>Baca berita lain</button><Link href={bahasaMelayuPath} className="bb-ghost">Kembali ke Radio Kata</Link></div>
      </div>
    </div>;
  }

  const header = <div className="bb-top"><DeskMic /><strong>Bilik Berita</strong><span className="bb-chip" aria-label={`Soalan ${Math.min(done + 1, total)} daripada ${total}`}>{Math.min(done + 1, total)}/{total}</span></div>;
  const bar = <div className="bb-bar" aria-hidden="true"><span style={{ width: `${(done / total) * 100}%` }} /></div>;

  const choose = (seg: SegmentId, answer: string, choice: string, onRight: string, onWrong: string) => {
    if (solved || wrong.includes(choice)) return;
    if (choice === answer) { if (!wrong.length) score(seg, true); setSolved(true); setSay(onRight); }
    else { if (!wrong.length) { score(seg, false); } setMistakes((m) => m + 1); setWrong((w) => [...w, choice]); setSay(onWrong); }
  };
  const next = (last: number, after: () => void, nextSay: string) => {
    reset();
    if (index + 1 < last) { setIndex(index + 1); setSay(nextSay); } else { setIndex(0); after(); }
  };

  if (stage === 'letters') {
    const q = session.letters[index];
    return <div className="bb bb-shell" data-game-phase="playing" data-segment="abjad" lang="ms">{header}{bar}
      <div className="bb-body">
        <p className="bb-seg">Segmen 1 · {segments[0].name}</p>
        <p className="bb-say" aria-live="polite">{say}</p>
        <p className="bb-q">{q.toCapital ? 'Cari huruf besar untuk' : 'Cari huruf kecil untuk'}</p>
        <div className="bb-card bb-letter" aria-label={`huruf ${q.show}`}>{q.show}</div>
        <div className="bb-choices">{q.choices.map((c) => <button key={c} type="button" className={`bb-btn bb-big ${solved && c === q.answer ? 'bb-right' : wrong.includes(c) ? 'bb-wrong' : ''}`} aria-pressed={solved && c === q.answer} onClick={() => choose('abjad', q.answer, c, `Betul! ${q.show} dan ${q.answer} ialah huruf yang sama.`, `Hampir! Lihat bentuk huruf itu sekali lagi.`)}>{c}</button>)}</div>
        {solved && <button type="button" className="bb-go" onClick={() => next(session.letters.length, () => { setStage('words'); setSay(`Segmen 2: ${segments[1].name}. Tekan suku kata mengikut urutan untuk membina perkataan gambar ini.`); }, 'Huruf seterusnya. Cari pasangannya!')}>Seterusnya</button>}
      </div></div>;
  }

  if (stage === 'words') {
    const q = session.words[index];
    const built = usedTiles.map((i) => q.tiles[i]);
    const complete = built.length === q.syllables.length;
    const tap = (tile: string, i: number) => {
      if (complete || usedTiles.includes(i)) return;
      const result = tapSyllable(q, built, tile);
      if (result) {
        setUsedTiles([...usedTiles, i]);
        // A tile that was wrong earlier may be the right next syllable now: clear the red marks but remember the miss.
        if (wrong.length) setWrong(['missed']);
        if (result.length === q.syllables.length) { if (!wrong.length) score('suku-kata', true); setSay(`Betul! ${q.syllables.join(' + ')} = ${q.word}. Baca perkataan itu dengan kuat.`); }
      } else {
        if (!wrong.length) score('suku-kata', false);
        setMistakes((m) => m + 1); setWrong((w) => [...w, `${i}`]);
        setSay(built.length ? `Hampir! Perkataan ini bermula dengan ${built.join('')}… Apakah suku kata seterusnya?` : 'Hampir! Mulakan dengan suku kata pertama. Sebut nama gambar perlahan-lahan.');
      }
    };
    const used = (i: number) => usedTiles.includes(i);
    return <div className="bb bb-shell" data-game-phase="playing" data-segment="suku-kata" lang="ms">{header}{bar}
      <div className="bb-body">
        <p className="bb-seg">Segmen 2 · {segments[1].name}</p>
        <p className="bb-say" aria-live="polite">{say}</p>
        <div className="bb-word"><WordPicture id={q.word} size={112} />
          <div className="bb-slots" aria-label={complete ? q.word : `perkataan dengan ${q.syllables.length} suku kata`}>{q.syllables.map((_, i) => <span key={i} className={`bb-slot ${built[i] ? 'bb-filled' : ''}`}>{built[i] ?? ''}</span>)}</div>
        </div>
        <div className="bb-choices bb-tiles">{q.tiles.map((t, i) => <button key={i} type="button" className={`bb-btn ${used(i) ? 'bb-used' : wrong.includes(`${i}`) ? 'bb-wrong' : ''}`} disabled={used(i) || complete} onClick={() => tap(t, i)}>{t}</button>)}</div>
        {complete && <button type="button" className="bb-go" onClick={() => next(session.words.length, () => { setStage('read'); setLine(1); setSay('Segmen 3: Baca Berita. Kamu pembaca berita! Baca setiap ayat dengan kuat, kemudian tekan Ayat seterusnya.'); }, 'Gambar seterusnya. Bina perkataannya!')}>Seterusnya</button>}
      </div></div>;
  }

  if (stage === 'read') {
    const n = session.news;
    const all = line >= n.sentences.length;
    return <div className="bb bb-shell" data-game-phase="playing" data-segment="berita" lang="ms">{header}{bar}
      <div className="bb-body">
        <p className="bb-seg">Segmen 3 · {segments[2].name}</p>
        <p className="bb-say" aria-live="polite">{say}</p>
        <div className="bb-prompter"><p className="bb-onair"><span aria-hidden="true" />ON AIR</p><h2>{n.headline}</h2>
          {n.sentences.map((s, i) => <p key={i} className={i < line ? (i === line - 1 ? 'bb-now' : 'bb-read') : 'bb-later'} aria-hidden={i >= line}>{s}</p>)}
        </div>
        {!all ? <button type="button" className="bb-go" onClick={() => setLine(line + 1)}>Ayat seterusnya</button> : <>
          <label className="bb-check"><input type="checkbox" checked={adultHeard} onChange={(e) => setAdultHeard(e.target.checked)} /> Pendamping mendengar saya membaca (pilihan)</label>
          <div className="bb-row">
            <button type="button" className="bb-go" onClick={() => { setReadAloud(true); setStage('news'); setIndex(0); reset(); setSay('Bagus! Sekarang jawab soalan tentang berita tadi.'); }}>Saya sudah baca dengan kuat</button>
            <button type="button" className="bb-ghost" onClick={() => { setReadAloud(false); setAdultHeard(false); setStage('news'); setIndex(0); reset(); setSay('Tidak mengapa. Jawab soalan tentang berita tadi.'); }}>Teruskan tanpa baca kuat</button>
          </div></>}
      </div></div>;
  }

  // stage === 'news': one question about the news, then a polite reply.
  const q: ChoiceQuestion = session.newsQuestions[index];
  const finish = () => {
    const stars = starsFor(mistakes);
    setProgress(recordBeritaSession({ stars, news: session.news.id, segments: tally, readAloud, adultHeard }));
    setStage('results');
  };
  return <div className="bb bb-shell" data-game-phase="playing" data-segment="berita" lang="ms">{header}{bar}
    <div className="bb-body">
      <p className="bb-seg">Segmen 3 · {q.kind === 'news' ? 'Faham berita' : 'Respons sopan'}</p>
      <p className="bb-say" aria-live="polite">{say}</p>
      {q.kind === 'news' && <details className="bb-recap"><summary>Lihat berita sekali lagi</summary>{session.news.sentences.map((s, i) => <p key={i}>{s}</p>)}</details>}
      <p className="bb-q">{q.kind === 'reply' ? <>{q.prompt} <span className="bb-qline">Apakah respons yang sopan?</span></> : q.prompt}</p>
      <div className="bb-choices bb-stack">{q.choices.map((c) => <button key={c} type="button" className={`bb-btn bb-text ${solved && c === q.answer ? 'bb-right' : wrong.includes(c) ? 'bb-wrong' : ''}`} aria-pressed={solved && c === q.answer} onClick={() => choose('berita', q.answer, c, q.kind === 'news' ? 'Betul! Kamu faham berita itu.' : 'Betul! Itu respons yang sopan.', q.kind === 'news' ? 'Hampir! Baca semula berita itu, kemudian cuba lagi.' : 'Hampir! Pilih kata-kata yang sopan untuk situasi ini.')}>{c}</button>)}</div>
      {solved && (index === 0
        ? <button type="button" className="bb-go" onClick={() => { setIndex(1); reset(); setSay('Soalan terakhir: pilih respons yang sopan.'); }}>Seterusnya</button>
        : <button type="button" className="bb-go" onClick={finish}>Lihat bintang</button>)}
    </div></div>;
}
