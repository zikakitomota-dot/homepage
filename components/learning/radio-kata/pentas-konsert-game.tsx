'use client';

import Link from 'next/link';
import { Fragment, useEffect, useRef, useState } from 'react';
import { bahasaMelayuPath } from '@/lib/learning/curriculum';
import { KONSERT_EVENT, acts, characters, createShow, feelings, konsertStars, midiToHz, readKonsertProgress, recordShow, syllableText, type ActId, type AskedChoice, type Feeling, type KonsertProgress, type Show, type Tally } from '@/lib/learning/pentas-konsert';
import { FeelingFace, StoryPanel } from './konsert-art';
import './pentas-konsert.css';

type Stage = 'intro' | 'sing' | 'song-q' | 'read' | 'order' | 'story-q' | 'feel' | 'reply' | 'results';
const freshTally = (): Record<ActId, Tally> => ({ lagu: { correct: 0, tries: 0 }, cerita: { correct: 0, tries: 0 }, lakonan: { correct: 0, tries: 0 } });

function Mic() {
  return <svg viewBox="0 0 40 40" width="32" height="32" aria-hidden="true"><circle cx="20" cy="12" r="8" fill="#c9d3db" stroke="#1d2b36" strokeWidth="2.5" /><path d="M16 19l-4 17h16l-4-17" fill="#c2412d" stroke="#1d2b36" strokeWidth="2.5" strokeLinejoin="round" /></svg>;
}
function Star({ on }: { on: boolean }) {
  return <svg viewBox="0 0 24 24" width="40" height="40" aria-hidden="true"><path d="M12 2l3 7 7 .6-5.4 4.6L18.2 22 12 18.1 5.8 22l1.6-7.8L2 9.6 9 9z" fill={on ? '#ffce00' : '#e2e2e2'} stroke="#1d2b36" strokeWidth="1.5" strokeLinejoin="round" /></svg>;
}

/** Plays a song's tune with the Web Audio API and reports which syllable is being sung. */
function useTune() {
  const ctx = useRef<AudioContext | null>(null);
  const timers = useRef<number[]>([]);
  const [at, setAt] = useState<{ line: number; syl: number } | null>(null);
  const stop = () => { timers.current.forEach((t) => window.clearTimeout(t)); timers.current = []; ctx.current?.close().catch(() => {}); ctx.current = null; setAt(null); };
  useEffect(() => stop, []);
  const play = (show: Show, onEnd: () => void) => {
    stop();
    const beat = 60 / show.song.bpm;
    let audio: AudioContext | null = null;
    try { audio = new AudioContext(); ctx.current = audio; } catch { /* no sound available: the words still light up */ }
    const t0 = (audio?.currentTime ?? 0) + 0.15;
    let t = 0;
    show.song.lines.forEach((l, li) => l.syllables.forEach((_, si) => {
      const len = l.beats[si] * beat;
      if (audio) {
        const osc = audio.createOscillator(), gain = audio.createGain();
        osc.type = 'triangle'; osc.frequency.value = midiToHz(l.notes[si]);
        gain.gain.setValueAtTime(0.0001, t0 + t);
        gain.gain.exponentialRampToValueAtTime(0.2, t0 + t + 0.03);
        gain.gain.exponentialRampToValueAtTime(0.0001, t0 + t + len * 0.92);
        osc.connect(gain).connect(audio.destination); osc.start(t0 + t); osc.stop(t0 + t + len);
      }
      timers.current.push(window.setTimeout(() => setAt({ line: li, syl: si }), (0.15 + t) * 1000));
      t += len;
    }));
    timers.current.push(window.setTimeout(() => { stop(); onEnd(); }, (0.15 + t + 0.3) * 1000));
  };
  return { at, play, stop, playing: at !== null };
}

/** Pentas Konsert: a three-act show. Child-facing text stays in Bahasa Melayu. */
export function PentasKonsertGame() {
  const [stage, setStage] = useState<Stage>('intro');
  const [show, setShow] = useState<Show | null>(null);
  const [index, setIndex] = useState(0);
  const [wrong, setWrong] = useState<string[]>([]);
  const [solved, setSolved] = useState(false);
  const [placed, setPlaced] = useState<number[]>([]);
  const [orderMissed, setOrderMissed] = useState(false);
  const [sung, setSung] = useState(false);
  const [performed, setPerformed] = useState(false);
  const [actedThis, setActedThis] = useState(false);
  const [adultWatched, setAdultWatched] = useState(false);
  const [tally, setTally] = useState(freshTally);
  const [mistakes, setMistakes] = useState(0);
  const [stars, setStars] = useState(0);
  const [progress, setProgress] = useState<KonsertProgress | null>(null);
  const [say, setSay] = useState('');
  const tune = useTune();

  useEffect(() => {
    const load = () => setProgress(readKonsertProgress());
    load();
    window.addEventListener(KONSERT_EVENT, load);
    return () => window.removeEventListener(KONSERT_EVENT, load);
  }, []);

  const reset = () => { setWrong([]); setSolved(false); };
  const score = (act: ActId, firstTry: boolean) => setTally((t) => ({ ...t, [act]: { correct: t[act].correct + (firstTry ? 1 : 0), tries: t[act].tries + 1 } }));
  const begin = () => {
    const p = readKonsertProgress();
    setShow(createShow(Math.random, { song: p.lastSong ?? undefined, story: p.lastStory ?? undefined }));
    setIndex(0); reset(); setPlaced([]); setOrderMissed(false); setSung(false); setPerformed(false); setActedThis(false); setAdultWatched(false); setTally(freshTally()); setMistakes(0);
    setStage('sing'); setSay('Babak 1: Lagu. Tekan Main lagu dan nyanyi bersama. Ikut suku kata yang menyala!');
  };
  const top = (right: React.ReactNode) => <div className="pk-top"><Mic /><strong>Pentas Konsert</strong>{right}</div>;
  const back = <Link href={bahasaMelayuPath} className="pk-chip">Radio Kata</Link>;

  if (stage === 'intro' || !show) return <div className="pk pk-shell" data-game-phase="intro" lang="ms">
    {top(back)}
    <div className="pk-body">
      <p className="pk-say">Selamat datang ke Pentas Konsert! Malam ini kamu bintang pentas. Ada tiga babak: lagu, cerita dan lakonan.</p>
      <ol className="pk-plan">{acts.map((a, i) => <li key={a.id}><span className="pk-num">{i + 1}</span><span><strong>{a.name}</strong><small>{a.standards.join(', ')}</small></span></li>)}</ol>
      <p className="pk-muted">Ajak ahli keluarga menjadi penonton!</p>
      {progress && progress.shows > 0 && <p className="pk-muted">Kamu sudah membuat {progress.shows} persembahan. Bintang terbaik: {progress.bestStars}.</p>}
      <button type="button" className="pk-go" onClick={begin}>Buka tirai</button>
    </div>
  </div>;

  const steps = 10;
  const done = { sing: 0, 'song-q': 1 + index, read: 4, order: 4, 'story-q': 5 + index, feel: 8, reply: 9, results: 10, intro: 0 }[stage];
  const head = (act: number, label: string) => <>{top(<span className="pk-chip">Babak {act}/3</span>)}<div className="pk-bar" aria-hidden="true"><span style={{ width: `${(Math.min(done, steps) / steps) * 100}%` }} /></div><p className="pk-seg">{label}</p><p className="pk-say" aria-live="polite">{say}</p></>;

  // A multiple-choice question; `after` runs when the child presses Seterusnya.
  const choiceBlock = (act: ActId, q: AskedChoice, after: () => void, rightSay: string, wrongSay: string, last = false) => <>
    <p className="pk-q">{q.prompt}</p>
    <div className="pk-choices">{q.choices.map((c) => <button key={c} type="button" className={`pk-btn ${solved && c === q.answer ? 'pk-right' : wrong.includes(c) ? 'pk-wrong' : ''}`} aria-pressed={solved && c === q.answer}
      onClick={() => { if (solved || wrong.includes(c)) return; if (c === q.answer) { if (!wrong.length) score(act, true); setSolved(true); setSay(rightSay); } else { if (!wrong.length) score(act, false); setMistakes((m) => m + 1); setWrong((w) => [...w, c]); setSay(wrongSay); } }}>{c}</button>)}</div>
    {solved && <button type="button" className="pk-go" onClick={() => { reset(); after(); }}>{last ? 'Tamat persembahan' : 'Seterusnya'}</button>}
  </>;

  if (stage === 'sing') return <div className="pk pk-shell" data-game-phase="playing" data-act="lagu" lang="ms"><div className="pk-body">{head(1, `Babak 1 · Lagu: ${show.song.title}`)}
    <div className="pk-lyrics" aria-label={`Lirik lagu ${show.song.title}`}>
      {show.song.lines.map((l, li) => <p key={li}>{l.syllables.map((s, si) => <Fragment key={si}><span className={tune.at?.line === li && tune.at.syl === si ? 'pk-now' : tune.at && (li < tune.at.line || (li === tune.at.line && si < tune.at.syl)) ? 'pk-sung' : ''}>{syllableText(s)}</span>{/[~-]$/.test(s) || si === l.syllables.length - 1 ? '' : ' '}</Fragment>)}</p>)}
    </div>
    <p className="pk-value">Nilai: {show.song.value}</p>
    <div className="pk-row">
      {tune.playing ? <button type="button" className="pk-ghost" onClick={() => tune.stop()}>Berhenti</button>
        : <button type="button" className="pk-go" onClick={() => { setSung(true); setSay('Nyanyi bersama! Ikut suku kata yang menyala.'); tune.play(show, () => setSay('Hebat! Mahu nyanyi lagi, atau teruskan ke soalan lirik?')); }}>{sung ? 'Main lagu sekali lagi' : 'Main lagu'}</button>}
      <button type="button" className={sung ? 'pk-go' : 'pk-ghost'} onClick={() => { tune.stop(); setIndex(0); setStage('song-q'); setSay('Lengkapkan lirik lagu tadi. Pilih perkataan yang betul.'); }}>Teruskan</button>
    </div>
  </div></div>;

  if (stage === 'song-q') return <div className="pk pk-shell" data-game-phase="playing" data-act="lagu" lang="ms"><div className="pk-body">{head(1, `Babak 1 · Lengkapkan lirik (${index + 1}/3)`)}
    {choiceBlock('lagu', show.songQuestions[index], () => {
      if (index < 2) { setIndex(index + 1); setSay('Lirik seterusnya.'); }
      else { setIndex(0); setStage('read'); setSay(`Babak 2: Cerita. Baca cerita “${show.story.title}” bersama penonton. Tekan Seterusnya untuk gambar berikutnya.`); }
    }, 'Betul! Sekarang nyanyikan baris itu.', 'Hampir! Nyanyikan baris itu perlahan-lahan dalam hati, kemudian cuba lagi.')}
  </div></div>;

  if (stage === 'read') {
    const panel = show.story.panels[index];
    return <div className="pk pk-shell" data-game-phase="playing" data-act="cerita" lang="ms"><div className="pk-body">{head(2, `Babak 2 · Cerita: ${show.story.title} (${index + 1}/4)`)}
      <StoryPanel panel={panel} label={`Gambar ${index + 1}`} />
      <p className="pk-storytext">{panel.text}</p>
      <div className="pk-row">
        {index > 0 && <button type="button" className="pk-ghost" onClick={() => setIndex(index - 1)}>Sebelum</button>}
        <button type="button" className="pk-go" onClick={() => { if (index < 3) setIndex(index + 1); else { setIndex(0); setPlaced([]); setStage('order'); setSay('Susun gambar mengikut urutan cerita. Tekan gambar yang berlaku dahulu.'); } }}>Seterusnya</button>
      </div>
    </div></div>;
  }

  if (stage === 'order') {
    const complete = placed.length === 4;
    return <div className="pk pk-shell" data-game-phase="playing" data-act="cerita" lang="ms"><div className="pk-body">{head(2, 'Babak 2 · Susun cerita')}
      <div className="pk-order">{show.order.map((p) => { const pos = placed.indexOf(p); return <button key={p} type="button" className={`pk-card ${pos >= 0 ? 'pk-placed' : ''}`} disabled={pos >= 0 || complete} aria-label={pos >= 0 ? `Gambar ke-${pos + 1}: ${show.story.panels[p].text}` : 'Gambar cerita'}
        onClick={() => {
          if (p === placed.length) { const now = [...placed, p]; setPlaced(now); if (now.length === 4) { score('cerita', !orderMissed); setSay('Betul! Sekarang ceritakan semula kepada penonton menggunakan ayat kamu sendiri.'); } else setSay('Betul! Apa yang berlaku selepas itu?'); }
          else { if (!orderMissed) setMistakes((m) => m + 1); setOrderMissed(true); setSay('Hampir! Fikir semula: apa yang berlaku dahulu?'); }
        }}><StoryPanel panel={show.story.panels[p]} />{pos >= 0 && <span className="pk-badge">{pos + 1}</span>}</button>; })}</div>
      {complete && <button type="button" className="pk-go" onClick={() => { setIndex(0); reset(); setStage('story-q'); setSay('Jawab soalan tentang cerita tadi.'); }}>Seterusnya</button>}
    </div></div>;
  }

  if (stage === 'story-q') return <div className="pk pk-shell" data-game-phase="playing" data-act="cerita" lang="ms"><div className="pk-body">{head(2, `Babak 2 · Soalan cerita (${index + 1}/3)`)}
    {choiceBlock('cerita', show.storyQuestions[index], () => {
      if (index < 2) { setIndex(index + 1); setSay('Soalan seterusnya.'); }
      else { setIndex(0); setActedThis(false); setStage('feel'); setSay(`Babak 3: Lakonan. Kamu berlakon sebagai ${characters[show.story.lines[0].who].name}. Pilih perasaan yang sesuai untuk ayat ini.`); }
    }, 'Betul!', 'Hampir! Lihat semula gambar cerita dalam fikiran kamu.')}
  </div></div>;

  if (stage === 'feel') {
    const l = show.story.lines[index];
    const name = characters[l.who].name;
    return <div className="pk pk-shell" data-game-phase="playing" data-act="lakonan" lang="ms"><div className="pk-body">{head(3, `Babak 3 · Lakonan (${index + 1}/2)`)}
      <div className="pk-script"><span className="pk-role">{name}:</span> “{l.line}”</div>
      <p className="pk-q">Bagaimanakah perasaan {name}?</p>
      <div className="pk-feelings">{feelings.map((f) => <button key={f.id} type="button" className={`pk-feel ${solved && f.id === l.feeling ? 'pk-right' : wrong.includes(f.id) ? 'pk-wrong' : ''}`} aria-pressed={solved && f.id === l.feeling}
        onClick={() => { if (solved || wrong.includes(f.id)) return; if (f.id === l.feeling) { if (!wrong.length) score('lakonan', true); setSolved(true); setSay(`Betul! Sekarang lakonkan ayat itu dengan suara yang ${l.feeling}. Tunjukkan mimik muka juga!`); } else { if (!wrong.length) score('lakonan', false); setMistakes((m) => m + 1); setWrong((w) => [...w, f.id]); setSay('Hampir! Baca ayat itu semula. Apakah yang berlaku kepada watak itu?'); } }}>
        <FeelingFace feeling={f.id as Feeling} /><span>{f.id}</span></button>)}</div>
      {solved && <>
        {!actedThis ? <button type="button" className="pk-go" onClick={() => { setActedThis(true); setPerformed(true); setSay('Tepukan gemuruh! Lakonan yang hebat.'); }}>Saya sudah berlakon</button>
          : <button type="button" className="pk-go" onClick={() => { reset(); setActedThis(false); if (index === 0) { setIndex(1); setSay('Ayat seterusnya. Pilih perasaan yang sesuai.'); } else { setIndex(0); setStage('reply'); setSay('Pilih respons yang sopan untuk babak terakhir.'); } }}>Seterusnya</button>}
        <label className="pk-check"><input type="checkbox" checked={adultWatched} onChange={(e) => setAdultWatched(e.target.checked)} /> Penonton dewasa melihat lakonan saya (pilihan)</label>
      </>}
    </div></div>;
  }

  if (stage === 'reply') return <div className="pk pk-shell" data-game-phase="playing" data-act="lakonan" lang="ms"><div className="pk-body">{head(3, 'Babak 3 · Respons sopan')}
    {choiceBlock('lakonan', show.reply, () => {
      const s = konsertStars(mistakes); setStars(s);
      setProgress(recordShow({ stars: s, song: show.song.id, story: show.story.id, acts: tally, performed, adultWatched }));
      setStage('results');
    }, 'Betul! Itu respons yang sopan. Lakonkan ayat itu juga!', 'Hampir! Pilih kata-kata yang sopan untuk situasi ini.', true)}
  </div></div>;

  return <div className="pk pk-shell" data-game-phase="results" lang="ms">{top(back)}
    <div className="pk-body pk-center">
      <h2>Tepukan gemuruh! Persembahan tamat.</h2>
      <div className="pk-stars" role="img" aria-label={`${stars} bintang`}>{[1, 2, 3].map((n) => <Star key={n} on={n <= stars} />)}</div>
      <ul className="pk-summary">{acts.map((a) => <li key={a.id}><strong>{a.name}</strong> {tally[a.id].correct}/{tally[a.id].tries} betul pada cubaan pertama</li>)}
        <li><strong>Berlakon</strong> {performed ? (adultWatched ? 'sudah, dan penonton dewasa melihat' : 'sudah') : 'belum kali ini'}</li></ul>
      <p className="pk-value">Lagu: {show.song.title} · Cerita: {show.story.title} ({show.story.value.toLowerCase()})</p>
      <div className="pk-row"><button type="button" className="pk-go" onClick={begin}>Persembahan baharu</button><Link href={bahasaMelayuPath} className="pk-ghost">Kembali ke Radio Kata</Link></div>
    </div>
  </div>;
}
