'use client';

import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { careSpots, createDay, dayStars, emptyTally, feelings, gebuPath, greetings, people, readGebuProgress, recordDay, signs, stops, tapScenes, type Choice, type Day, type FeelingId, type GreetId, type PersonId, type SignId, type Situation, type TapScene } from '@/lib/learning/pekan-gebu';
import { BoardArt, ButtonArt, ChoiceIcon, FeelingArt, FluffSvg, RoomArt, SignArt, SituationArt, SpotArt, StarArt } from './art';
import './gebu.css';

type Stage = 'intro' | 'play' | 'results';
type Part = 'fikir' | 'buat' | 'rasa';
const parts: readonly Part[] = ['fikir', 'buat', 'rasa'];
const partName: Record<Part, string> = { fikir: 'Fikir', buat: 'Buat', rasa: 'Rasa' };
/** One finished question: right first time or not, and how many wrong turns it took. */
type Score = (firstTime: boolean, wrong: number) => void;

/** The button to go on; it takes the focus, because the button a child has just used is gone. */
function Go({ children, onClick }: { children: React.ReactNode; onClick: () => void }) {
  const ref = useRef<HTMLButtonElement>(null);
  useEffect(() => { ref.current?.focus({ preventScroll: true }); }, []);
  return <button ref={ref} type="button" className="pg-go" onClick={onClick}>{children}</button>;
}
/** The line at the top of each part. New questions take the focus so that they are read out. */
function Line({ children, focus = true }: { children: React.ReactNode; focus?: boolean }) {
  const ref = useRef<HTMLHeadingElement>(null);
  useEffect(() => { if (focus) ref.current?.focus({ preventScroll: true }); }, [focus]);
  return <h2 ref={ref} tabIndex={-1} className="pg-line">{children}</h2>;
}

/** Fikir: pick what to do, then watch what happens next. */
function Think({ situation, score, next }: { situation: Situation; score: Score; next: () => void }) {
  const [picked, setPicked] = useState<Choice | null>(null);
  const [tried, setTried] = useState<string[]>([]);
  const pick = (c: Choice) => {
    setPicked(c);
    if (c.good) score(!tried.length, tried.length); else setTried((t) => [...t, c.id]);
  };
  return <div className="pg-part">
    <Line key={tried.length + (picked ? 'x' : '')} focus={!picked}>{situation.text}</Line>
    <SituationArt id={situation.id} now={picked?.id ?? 'mula'} />
    <p className={picked ? 'pg-next' : 'pg-ask'} role="status">{picked ? picked.next : 'Apa yang patut kamu buat?'}</p>
    {picked ? <Go onClick={picked.good ? next : () => setPicked(null)}>{picked.good ? 'Teruskan' : 'Cuba cara lain'}</Go>
      : <div className="pg-choices">{situation.choices.map((c) => <button key={c.id} type="button" disabled={tried.includes(c.id)} onClick={() => pick(c)}><ChoiceIcon id={`${situation.id}-${c.id}`} /><span>{c.text}</span></button>)}</div>}
  </div>;
}

/** Buat, stops 1 and 2: tap everything in the room that needs care. */
function Tidy({ id, scene, score, next }: { id: 'jaga' | 'bersih'; scene: TapScene; score: Score; next: () => void }) {
  const [done, setDone] = useState<string[]>([]);
  const [left, setLeft] = useState<string[]>([]);
  const [say, setSay] = useState('');
  const need = careSpots(scene).length, all = done.length === need;
  const tap = (spot: TapScene['spots'][number]) => {
    if (all || done.includes(spot.id)) return;
    if (spot.leave) { setSay(spot.leave); setLeft((l) => (l.includes(spot.id) ? l : [...l, spot.id])); return; }
    setDone([...done, spot.id]);
    if (done.length + 1 === need) { setSay(scene.end); score(!left.length, left.length); } else setSay(spot.done ?? '');
  };
  return <div className="pg-part">
    <Line>{scene.ask}</Line>
    <div className="pg-room"><RoomArt id={id} />
      {scene.spots.map((s) => { const ok = done.includes(s.id), gone = ok && id === 'bersih'; return <button key={s.id} type="button" aria-label={s.name + (ok ? ', siap' : '')} aria-disabled={ok || all} className={`pg-spot${ok ? ' pg-ok' : ''}${gone ? ' pg-gone' : ''}`} style={{ left: `${s.x}%`, top: `${s.y}%` }} onClick={() => tap(s)}><SpotArt id={s.id} done={ok} /></button>; })}
    </div>
    <p className="pg-next" role="status">{say || `0 daripada ${need}`}{say && !all && <small>{done.length} daripada {need}</small>}</p>
    {all && <Go onClick={next}>Teruskan</Go>}
  </div>;
}

/** Buat, stop 3: greet three people. Every greeting is a good one. */
function Greet({ list, score, next }: { list: PersonId[]; score: Score; next: () => void }) {
  const [n, setN] = useState(0);
  const [picked, setPicked] = useState<GreetId | null>(null);
  const who = people.find((p) => p.id === list[n])!, reply = greetings.find((g) => g.id === picked);
  const go = () => { if (n + 1 < list.length) { setN(n + 1); setPicked(null); } else { score(true, 0); next(); } };
  return <div className="pg-part">
    <Line key={n}>{who.name} lalu di hadapan kamu.</Line>
    <div className="pg-meet"><FluffSvg wave={picked === 'lambai'} fluff={3} /><FluffSvg who={who.id} mood={picked ? 'senang' : 'tenang'} wave={picked === 'lambai'} fluff={picked ? 4 : 1} />{picked === 'sapa' && <b aria-hidden="true">Selamat pagi!</b>}</div>
    <p className={picked ? 'pg-next' : 'pg-ask'} role="status">{reply ? `${who.name} ${reply.reply}` : 'Bagaimana kamu mahu menyapa?'}</p>
    {picked ? <Go onClick={go}>Teruskan</Go> : <div className="pg-choices">{greetings.map((g) => <button key={g.id} type="button" onClick={() => setPicked(g.id)}><ChoiceIcon id={g.id} /><span>{g.text}</span></button>)}</div>}
  </div>;
}

/** Buat, stop 4: hang the right notice in three places. */
function Boards({ list, score, next }: { list: Day['signs']; score: Score; next: () => void }) {
  const [n, setN] = useState(0);
  const [up, setUp] = useState(false);
  const [tried, setTried] = useState<SignId[]>([]);
  const sign = signs.find((s) => s.id === list[n].place)!, last = signs.find((s) => s.id === tried[tried.length - 1]);
  const pick = (id: SignId) => { if (id === sign.id) { setUp(true); score(!tried.length, tried.length); } else setTried([...tried, id]); };
  const go = () => { if (n + 1 < list.length) { setN(n + 1); setUp(false); setTried([]); } else next(); };
  return <div className="pg-part">
    <Line key={`${n}-${tried.length}`}>Papan tanda apa untuk {sign.place}?</Line>
    <BoardArt place={sign.id} up={up} />
    <p className={up || last ? 'pg-next' : 'pg-ask'} role="status">{up ? sign.done : last ? `“${last.text}” sesuai untuk ${last.place}. Cuba lagi.` : 'Pilih satu papan tanda.'}</p>
    {up ? <Go onClick={go}>Teruskan</Go> : <div className="pg-choices">{list[n].options.map((id) => <button key={id} type="button" disabled={tried.includes(id)} onClick={() => pick(id)}><SignArt id={id} /><span>{signs.find((s) => s.id === id)!.text}</span></button>)}</div>}
  </div>;
}

/** Rasa: say how it feels. Every feeling is accepted. */
function Feel({ line, fluff, next }: { line: string; fluff: number; next: () => void }) {
  const [picked, setPicked] = useState<FeelingId | null>(null);
  return <div className="pg-part">
    <Line>{line}</Line>
    <div className="pg-meet"><FluffSvg fluff={picked ? fluff : fluff - 1} wave={!!picked} mood={picked === 'tenang' ? 'tenang' : 'senang'} className={picked ? 'pg-puff' : undefined} /></div>
    <p className={picked ? 'pg-next' : 'pg-ask'} role="status">{picked ? feelings.find((f) => f.id === picked)!.reply : 'Apa perasaan kamu?'}</p>
    {picked ? <Go onClick={next}>Teruskan</Go> : <div className="pg-choices pg-four">{feelings.map((f) => <button key={f.id} type="button" onClick={() => setPicked(f.id)}><FeelingArt id={f.id} /><span>{f.text}</span></button>)}</div>}
  </div>;
}

/** Sekolah Topi: one school day in Pekan Gebu (3.0 Hubungan Saya dengan Sekolah). The activity is in Malay. */
export function SekolahTopiGame() {
  const [stage, setStage] = useState<Stage>('intro');
  const [day, setDay] = useState<Day | null>(null);
  const [step, setStep] = useState(0);
  const [tally, setTally] = useState(emptyTally);
  const [mistakes, setMistakes] = useState(0);
  const frameRef = useRef<HTMLDivElement>(null);
  const total = stops.length * parts.length;
  const stop = stops[Math.floor(step / parts.length)], part = parts[step % parts.length];

  // On a phone the next button sits low on the page, so bring the new picture back into view.
  useEffect(() => { const el = frameRef.current; if (stage !== 'intro' && el && el.getBoundingClientRect().top < 0) el.scrollIntoView({ block: 'start' }); }, [stage, step]);

  const begin = () => { setDay(createDay(Math.random, readGebuProgress().sekolah.last)); setTally(emptyTally()); setMistakes(0); setStep(0); setStage('play'); };
  const score: Score = (first, wrong) => {
    setTally((t) => ({ ...t, [stop.id]: { correct: t[stop.id].correct + (first ? 1 : 0), tries: t[stop.id].tries + 1 } }));
    setMistakes((m) => m + wrong);
  };
  const next = () => {
    if (step + 1 < total) { setStep(step + 1); return; }
    setStage('results');
    if (day) recordDay({ stars: dayStars(mistakes), situations: day.situations.map((s) => s.id), segments: tally });
  };

  const body = () => {
    if (stage === 'intro' || !day) return <div className="pg-card">
      <FluffSvg fluff={1} wave className="pg-host" />
      <h2>Jom ke sekolah dengan Moli!</h2>
      <p>Setiap perbuatan baik buat Moli lebih gebu.</p>
      <button type="button" className="pg-go" onClick={begin}>Mula</button>
    </div>;
    if (stage === 'results') { const stars = dayStars(mistakes); return <div className="pg-card">
      <FluffSvg fluff={5} wave className="pg-host" />
      <h2>Moli gebu sepenuhnya!</h2>
      <div className="pg-stars" role="img" aria-label={`${stars} daripada 3 bintang`}>{[1, 2, 3].map((n) => <StarArt key={n} on={n <= stars} />)}</div>
      <p className="pg-prize"><ButtonArt on />Kamu dapat butang Sekolah Topi</p>
      <p className="pg-real"><b>Misi sebenar</b>{day.mission}</p>
      <div className="pg-row"><Go onClick={begin}>Main lagi</Go><Link href={gebuPath} className="pg-ghost">Balik ke pekan</Link></div>
    </div>; }
    if (part === 'fikir') return <Think key={step} situation={day.situations[Math.floor(step / parts.length)]} score={score} next={next} />;
    if (part === 'rasa') return <Feel key={step} line={stop.feel} fluff={Math.floor(step / parts.length) + 2} next={next} />;
    if (stop.id === 'hormat') return <Greet key={step} list={day.people} score={score} next={next} />;
    if (stop.id === 'peraturan') return <Boards key={step} list={day.signs} score={score} next={next} />;
    return <Tidy key={step} id={stop.id} scene={tapScenes[stop.id]} score={score} next={next} />;
  };

  return <div ref={frameRef} className="pg pg-game" lang="ms" data-game-phase={stage}>
    <div className="pg-top"><strong>Sekolah Topi</strong>{stage === 'play' ? <button type="button" onClick={() => setStage('intro')}>Berhenti</button> : <Link href={gebuPath}>Pekan</Link>}</div>
    {stage === 'play' && <div className="pg-steps">
      <ol aria-label={`Bahagian: ${partName[part]}`}>{parts.map((p) => <li key={p} aria-current={p === part ? 'step' : undefined}>{partName[p]}</li>)}</ol>
      <div className="pg-thread" role="progressbar" aria-label="Kemajuan" aria-valuemin={0} aria-valuemax={total} aria-valuenow={step}><span style={{ width: `${(step / total) * 100}%` }} /></div>
    </div>}
    {body()}
  </div>;
}
