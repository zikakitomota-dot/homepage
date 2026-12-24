'use client';

import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { animals, answerNames, cheer, createMorning, morningStars, wave, type Answer, type Turn } from '@/lib/learning/bangun-zoo';
import { emptyTally, readZooProgress, recordMorning, zooPath, type AnimalId, type SegmentId } from '@/lib/learning/zoo-gerak-geri';
import { bi } from '@/lib/learning/lang';
import { T } from '../lang';
import { AnimalArt, AnswerArt, Jojo, StarArt } from './art';
import { JojoShow, useReducedMotion, useShow, type Count } from './jojo-show';
import './zoo.css';

type Stage = 'intro' | 'guess' | 'move' | 'riddle' | 'parade' | 'results';
type Step = Count & { animal: AnimalId };

const READY = 4, SETS = 4, SHOW_SETS = 2, PARADE_SETS = 2;
const setsOf = (id: AnimalId, seated: boolean, sets: number): Step[] => {
  const way = seated ? animals[id].seated : animals[id].stand;
  return Array.from({ length: sets * 4 }, (_, i) => ({ way, pose: way.poses[i % 4], ms: animals[id].beat, n: (i % 4) + 1, animal: id, seated }));
};
const getReady = (id: AnimalId, seated: boolean): Step[] => setsOf(id, seated, 1).slice(0, READY).map((s) => ({ ...s, pose: s.way.poses[0], ms: 800, n: 0 }));

const capital = (s: string) => s[0].toUpperCase() + s.slice(1);

/** Bangun, Zoo!: guess the animal Jojo is acting out, copy him on a count of four, answer a riddle. In Malay. */
export function BangunZooGame() {
  const reduced = useReducedMotion();
  const show = useShow<Step>(reduced);
  const [stage, setStage] = useState<Stage>('intro');
  const [morning, setMorning] = useState<Turn[]>([]);
  const [k, setK] = useState(0);
  const [wrong, setWrong] = useState<string[]>([]);
  const [right, setRight] = useState(false);
  const [moved, setMoved] = useState(false);
  const [seated, setSeated] = useState(false);
  const [beat, setBeat] = useState(true);
  const beatOn = useRef(true);
  const [tally, setTally] = useState(emptyTally);
  const [mistakes, setMistakes] = useState(0);
  const [stars, setStars] = useState(0);
  const forward = useRef<HTMLButtonElement>(null);
  const words = useRef<HTMLParagraphElement>(null);
  const box = useRef<HTMLDivElement>(null);

  const turn = morning[k], a = turn && animals[turn.animal];
  const woken = stage === 'results' || stage === 'parade' ? morning.length : k + (stage === 'riddle' && right ? 1 : 0);

  // The button a child has just used disappears, so move focus: to the words of a new question, or to the next button.
  useEffect(() => { if (stage === 'guess' || (stage === 'riddle' && !right)) words.current?.focus({ preventScroll: true }); }, [stage, k, right]);
  useEffect(() => { if (stage === 'results' || (stage === 'riddle' && right) || stage === 'move' || stage === 'parade') forward.current?.focus({ preventScroll: true }); }, [stage, right, show.running]);

  // The charade is always the full movement; the seated way is for copying.
  const act = (id: AnimalId) => show.start(setsOf(id, false, SHOW_SETS));
  const guessing = (m: Turn[], i: number) => { setK(i); setWrong([]); setRight(false); setMoved(false); setStage('guess'); act(m[i].animal); };
  const begin = () => {
    const m = createMorning(Math.random, readZooProgress().last);
    setMorning(m); setTally(emptyTally()); setMistakes(0);
    guessing(m, 0);
    // Bring the whole game into view: the child is about to step away from the screen.
    box.current?.scrollIntoView({ block: 'start', behavior: reduced ? 'auto' : 'smooth' });
  };
  const mark = (seg: SegmentId, ok: boolean) => { if (!wrong.length) setTally((t) => ({ ...t, [seg]: { correct: t[seg].correct + (ok ? 1 : 0), tries: t[seg].tries + 1 } })); if (!ok) { setMistakes((n) => n + 1); words.current?.focus({ preventScroll: true }); } }; // the wrong button goes inactive, so focus moves to the hint
  const guess = (id: AnimalId) => {
    const ok = id === turn.animal;
    mark('teka', ok);
    if (!ok) { setWrong((w) => [...w, id]); act(turn.animal); return; }
    show.stop(); setWrong([]); setStage('move');
  };
  const sound = () => beatOn.current;
  const copy = () => show.start([...getReady(turn.animal, seated), ...setsOf(turn.animal, seated, SETS)], { sound, onEnd: () => setMoved(true) });
  const riddle = () => { show.stop(); setWrong([]); setRight(false); setStage('riddle'); };
  const answer = (x: Answer) => { const ok = x === a.answer; mark('idea', ok); if (ok) setRight(true); else setWrong((w) => [...w, x]); };
  const next = () => { if (k + 1 < morning.length) { guessing(morning, k + 1); return; } setMoved(false); setStage('parade'); };
  const parade = () => show.start([...getReady(morning[0].animal, seated), ...morning.flatMap((t) => setsOf(t.animal, seated, PARADE_SETS))], { sound, onEnd: () => setMoved(true) });
  const finish = () => {
    const n = morningStars(mistakes);
    show.stop(); setStars(n); setStage('results');
    recordMorning({ stars: n, animals: morning.map((t) => t.animal), segments: tally });
  };
  const exit = () => { show.stop(); setStage('intro'); };
  const pickWay = (s: boolean) => { show.stop(); setSeated(s); setMoved(false); };

  const frame = (body: React.ReactNode) => <div ref={box} className="zg zg-game" lang="ms" data-game-phase={stage} data-dawn={stage === 'intro' ? 0 : woken}>
    <div className="zg-top">
      <strong>Bangun, Zoo!</strong>
      {(stage === 'move' || stage === 'parade') && <button type="button" aria-pressed={beat} onClick={() => { beatOn.current = !beat; setBeat(!beat); }}>{beat ? 'Bunyi: ada' : 'Bunyi: tiada'}</button>}
      {stage === 'intro' || stage === 'results' ? <Link href={zooPath}>Zoo</Link> : <button type="button" onClick={exit}>Berhenti</button>}
    </div>
    {stage !== 'intro' && stage !== 'results' && <ol className="zg-line" role="img" aria-label={`${woken} daripada ${morning.length} haiwan bangun`}>{morning.map((t, i) => <li key={t.animal} className={i < woken ? 'zg-up' : i === k ? 'zg-next' : undefined}>{i < woken || (i === k && stage !== 'guess') ? <AnimalArt id={t.animal} asleep={i >= woken} /> : <span>?</span>}</li>)}</ol>}
    {body}
    <p className="zg-safe"><T t={bi('Untuk orang dewasa: lapangkan ruang, temani anak, dan berhenti jika terasa sakit.', 'For grown-ups: clear some space, stay close, and stop if anything hurts.')} /></p>
  </div>;

  if (stage === 'intro' || !turn || !a) return frame(<div className="zg-card">
    <svg viewBox="0 0 300 300" className="zg-big" aria-hidden="true"><Jojo pose={wave[0]} /></svg>
    <h2>Teka gaya Jojo. Kemudian, tiru!</h2>
    <button type="button" className="zg-go" onClick={begin}>Mula</button>
  </div>);

  if (stage === 'results') return frame(<div className="zg-card">
    <svg viewBox="0 0 300 300" className="zg-big" aria-hidden="true"><Jojo pose={cheer[0]} /></svg>
    <h2>Selamat pagi, zoo!</h2>
    <div className="zg-row">{morning.map((t) => <div key={t.animal} className="zg-awake"><AnimalArt id={t.animal} /><span>{animals[t.animal].name}</span></div>)}</div>
    <div className="zg-stars" role="img" aria-label={`${stars} daripada 3 bintang untuk teka-teki`}>{[1, 2, 3].map((n) => <StarArt key={n} on={n <= stars} />)}</div>
    <div className="zg-row"><button ref={forward} type="button" className="zg-go" onClick={begin}>Main lagi</button><Link href={zooPath} className="zg-ghost">Balik ke zoo</Link></div>
  </div>);

  const at = show.at, n = show.running ? at?.step.n : undefined;
  const ways = <div className="zg-ways" role="group" aria-label="Cara bergerak">{[false, true].map((s) => <button key={String(s)} type="button" aria-pressed={seated === s} onClick={() => pickWay(s)}>{s ? 'Duduk' : 'Biasa'}</button>)}</div>;
  const stageBox = (id: AnimalId, line: React.ReactNode) => { const sitting = seated && stage !== 'guess', way = sitting ? animals[id].seated : animals[id].stand; return <div className="zg-stage">
    <p ref={words} tabIndex={-1} className="zg-bubble" aria-live="polite">{line}</p>
    <JojoShow way={way} seated={sitting} pose={show.running && at?.step.way === way ? at.pose : undefined} now={n} reduced={reduced} pincer={id === 'ketam'} />
    {(stage === 'move' || stage === 'parade') && show.running && <div className={n ? 'zg-count' : 'zg-count zg-soon'} aria-hidden="true">{n ? n : 'Sedia'}</div>}
  </div>; };

  if (stage === 'guess') return frame(<>
    {stageBox(turn.animal, wrong.length ? a.hint : <>{a.sound} <b>Saya haiwan apa?</b></>)}
    <div className="zg-tray">
      <div className="zg-choices">{turn.guesses.map((id) => <button key={id} type="button" disabled={wrong.includes(id)} onClick={() => guess(id)}><AnimalArt id={id} asleep /><span>{animals[id].name}</span></button>)}</div>
      <button type="button" className="zg-ghost" disabled={show.running} onClick={() => act(turn.animal)}>Tengok lagi</button>
    </div>
  </>);

  if (stage === 'move') return frame(<>
    {stageBox(turn.animal, <><b>{moved ? 'Hebat!' : `Ya, ${a.name}!`}</b> {(seated ? a.seated : a.stand).cue}</>)}
    <div className="zg-tray">
      {show.running ? <><h2>Ikut Jojo!</h2><button ref={forward} type="button" className="zg-ghost" onClick={show.stop}>Rehat</button></>
        : moved ? <><h2>Sudah tiru?</h2><div className="zg-row"><button ref={forward} type="button" className="zg-go" onClick={riddle}>Sudah!</button><button type="button" className="zg-ghost" onClick={copy}>Lagi sekali</button></div></>
          : <><h2>Giliran kamu. Bangun!</h2>{ways}<div className="zg-row"><button ref={forward} type="button" className="zg-go" onClick={copy}>Mula</button><button type="button" className="zg-ghost" onClick={riddle}>Langkau</button></div></>}
    </div>
  </>);

  if (stage === 'riddle') return frame(<>
    <div className="zg-stage">
      <p ref={words} tabIndex={-1} className="zg-bubble" aria-live="polite">{right ? <><b>Betul!</b> {a.because} Selamat pagi, {a.name}!</> : <>{wrong.length > 0 && 'Belum. '}<b>{a.question}</b></>}</p>
      <div className={right ? 'zg-hero zg-hop' : 'zg-hero'}><AnimalArt id={turn.animal} asleep={!right} /></div>
    </div>
    <div className="zg-tray">{right ? <button ref={forward} type="button" className="zg-go" onClick={next}>{k + 1 < morning.length ? 'Seterusnya' : 'Ke perarakan'}</button>
      : <div className={a.choices.length === 2 ? 'zg-choices zg-two' : 'zg-choices'}>{a.choices.map((x) => <button key={x} type="button" disabled={wrong.includes(x)} onClick={() => answer(x)}><AnswerArt id={x} /><span>{answerNames[x]}</span></button>)}</div>}</div>
  </>);

  const now = show.running && at ? at.step.animal : morning[0].animal;
  return frame(<>
    {stageBox(now, show.running ? <><b>{capital(animals[now].name)}!</b> {(seated ? animals[now].seated : animals[now].stand).cue}</> : moved ? <b>Semua sudah bangun!</b> : <b>Perarakan zoo! Tiru semua haiwan.</b>)}
    <div className="zg-tray">
      {show.running ? <><h2>Ikut Jojo!</h2><button ref={forward} type="button" className="zg-ghost" onClick={show.stop}>Rehat</button></>
        : moved ? <div className="zg-row"><button ref={forward} type="button" className="zg-go" onClick={finish}>Selesai</button><button type="button" className="zg-ghost" onClick={parade}>Lagi sekali</button></div>
          : <>{ways}<div className="zg-row"><button ref={forward} type="button" className="zg-go" onClick={parade}>Mula</button><button type="button" className="zg-ghost" onClick={finish}>Langkau</button></div></>}
    </div>
  </>);
}
