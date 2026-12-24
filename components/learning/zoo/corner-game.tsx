'use client';

import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { cheer, morningStars, shuffle, wave } from '@/lib/learning/bangun-zoo';
import { HOUSES, STORE, cornerDays, createVisit, dirNames, heading, shapeNames, slantDirs, sowTo, straightDirs, type Dir, type Move, type Order, type Pick, type Sow, type Steps, type Toy, type Trail, type TrailShape } from '@/lib/learning/zoo-days';
import { readZooProgress, recordVisit, zooPath, type CornerDayId } from '@/lib/learning/zoo-gerak-geri';
import { bi } from '@/lib/learning/lang';
import { T } from '../lang';
import { Jojo, SleeperArt, StarArt } from './art';
import { DirArt, Seeds, ShapeArt, StepField, TrailBoard, ZooIcon, ZooScene, housePlace } from './corner-art';
import { JojoShow, useReducedMotion, useShow, type Count } from './jojo-show';
import './zoo.css';

/** One question answered: how many wrong turns it took. */
type Score = (wrong: number) => void;
type Done = { score: Score; next: () => void };
const SETS = 4, SHOW_SETS = 2;
const setsOf = (way: Move['stand'], beat: number, seated: boolean, sets: number): Count[] => Array.from({ length: sets * 4 }, (_, i) => ({ way, pose: way.poses[i % 4], ms: beat, n: (i % 4) + 1, seated }));

/** The words at the top of a picture. They take the focus when a question is new or a hint appears. */
function Say({ children, focus }: { children: React.ReactNode; focus?: string | number }) {
  const ref = useRef<HTMLParagraphElement>(null);
  useEffect(() => { if (focus !== undefined) ref.current?.focus({ preventScroll: true }); }, [focus]);
  return <p ref={ref} tabIndex={-1} className="zg-bubble" aria-live="polite">{children}</p>;
}
function Next({ onClick, children = 'Seterusnya' }: { onClick: () => void; children?: React.ReactNode }) {
  const ref = useRef<HTMLButtonElement>(null);
  useEffect(() => { ref.current?.focus({ preventScroll: true }); }, []);
  return <button ref={ref} type="button" className="zg-go" onClick={onClick}>{children}</button>;
}

function TrailToy({ toy, score, next }: { toy: Trail } & Done) {
  const [step, setStep] = useState(0);
  const [slips, setSlips] = useState(0);
  const [wrong, setWrong] = useState<TrailShape[]>([]);
  const [right, setRight] = useState(false);
  const last = toy.points.length - 1, there = step === last, dirs = toy.shape === 'zigzag' ? slantDirs : straightDirs;
  const go = (dir: Dir) => {
    if (dir !== heading(toy.points[step], toy.points[step + 1])) { setSlips(slips + 1); return; }
    setStep(step + 1);
    if (step + 1 === last) score(slips);
  };
  const name = (x: TrailShape) => { if (x === toy.shape) { setRight(true); score(wrong.length); } else setWrong([...wrong, x]); };
  return <>
    <div className="zg-stage">
      <Say focus={there ? `n${wrong.length}${right}` : `s${slips}`}>{right ? <><b>Betul!</b> Laluan {shapeNames[toy.shape]}.</> : there ? <>{wrong.length > 0 && 'Belum. '}<b>Ular lalu laluan apa?</b></> : slips && step < last ? <>Ikut denai. <b>Bulatan merah di arah mana?</b></> : <b>Bawa ular ke epal!</b>}</Say>
      <TrailBoard points={toy.points} shape={toy.shape} step={step} />
      <p className="sr-only" aria-live="polite">{there ? 'Ular sudah sampai.' : `Selekoh seterusnya: ${dirNames[heading(toy.points[step], toy.points[step + 1])]}.`}</p>
    </div>
    <div className="zg-tray">{right ? <Next onClick={next} /> : there
      ? <div className="zg-choices zg-four">{(Object.keys(shapeNames) as TrailShape[]).map((x) => <button key={x} type="button" disabled={wrong.includes(x)} onClick={() => name(x)}><ShapeArt shape={x} /><span>{shapeNames[x]}</span></button>)}</div>
      : <div className="zg-choices zg-four">{dirs.map((d) => <button key={d} type="button" aria-label={dirNames[d]} onClick={() => go(d)}><DirArt dir={d} /><span aria-hidden="true">{d.includes('-') ? 'serong' : d}</span></button>)}</div>}</div>
  </>;
}

function PickToy({ toy, score, next, reduced }: { toy: Pick; reduced: boolean } & Done) {
  const show = useShow<Count>(reduced);
  const [wrong, setWrong] = useState<string[]>([]);
  const [right, setRight] = useState(false);
  const act = () => { if (toy.jojo) show.start(setsOf(toy.jojo, toy.travel ? 700 : 950, false, SHOW_SETS)); };
  const first = useRef(act);
  useEffect(() => { first.current(); }, []);
  const still = !!toy.jojo && toy.jojo.poses.every((p) => p === toy.jojo!.poses[0] || JSON.stringify(p) === JSON.stringify(toy.jojo!.poses[0]));
  const pick = (id: string) => { if (id === toy.answer) { setRight(true); score(wrong.length); } else setWrong([...wrong, id]); };
  const at = show.at, moving = show.running && !!at;
  return <>
    <div className="zg-stage">
      <Say focus={`${wrong.length}${right}`}>{right ? <><b>Betul!</b> {toy.done}</> : <>{wrong.length > 0 && 'Belum. '}<b>{toy.line}</b></>}</Say>
      {toy.travel && <div className="zg-tracks" aria-hidden="true">{[0, 1, 2, 3, 4, 5].map((i) => <ZooIcon key={i} id="tapak" />)}</div>}
      {toy.jojo ? <div className={toy.travel && moving && !reduced ? 'zg-walker zg-travel' : 'zg-walker'}>{still ? <svg viewBox="0 0 300 300" className="zg-jojo" role="img" aria-label={toy.jojo.cue}><Jojo pose={toy.jojo.poses[0]} /></svg> : <JojoShow way={toy.jojo} seated={false} pose={moving ? at.pose : undefined} now={moving ? at.step.n : undefined} reduced={reduced} pincer={false} />}</div>
        : toy.pic && <ZooScene id={toy.pic} done={right} />}
    </div>
    <div className="zg-tray">{right ? <Next onClick={next} /> : <>
      <div className={toy.options.length === 2 ? 'zg-choices zg-two' : 'zg-choices'}>{toy.options.map((o) => <button key={o.id} type="button" disabled={wrong.includes(o.id)} onClick={() => pick(o.id)}><ZooIcon id={o.pic} /><span>{o.text}</span></button>)}</div>
      {toy.jojo && !still && <button type="button" className="zg-ghost" disabled={show.running} onClick={act}>Tengok lagi</button>}</>}</div>
  </>;
}

function SowToy({ toy, score, next }: { toy: Sow } & Done) {
  const path = sowTo(toy);
  const [sown, setSown] = useState(-1); // -1: the seeds are still in their house
  const [slips, setSlips] = useState(0);
  const done = sown === path.length, held = toy.seeds - Math.max(0, sown);
  const inHouse = (i: number) => (i === STORE ? 0 : i === toy.from && sown >= 0 ? 0 : i === toy.from ? toy.seeds : 2) + path.slice(0, Math.max(0, sown)).filter((x) => x === i).length;
  const tap = (i: number) => {
    if (done) return;
    if (i !== (sown < 0 ? toy.from : path[sown])) { setSlips(slips + 1); return; }
    setSown(sown + 1);
    if (sown + 1 === path.length) score(slips);
  };
  return <>
    <div className="zg-stage zg-low">
      <Say focus={slips}>{done ? <><b>Habis!</b> Satu biji di setiap lubang.</> : sown < 0 ? <b>Ambil semua biji di lubang yang bercahaya.</b> : <>{slips > 0 && 'Lubang sebelahnya, ikut anak panah. '}<b>Tabur satu, satu.</b></>}</Say>
      <div className="zg-congkak">
        {Array.from({ length: HOUSES }, (_, i) => <button key={i} type="button" className={i === STORE ? 'zg-store' : undefined} style={housePlace(i)} data-glow={(sown < 0 && i === toy.from) || undefined} aria-disabled={done} aria-label={`${i === STORE ? 'Rumah' : `Lubang ${i + 1}`}: ${inHouse(i)} biji`} onClick={() => tap(i)}><Seeds n={inHouse(i)} /></button>)}
        <svg viewBox="0 0 200 24" className="zg-flow" aria-hidden="true"><path d="M10 18H186M176 10L188 18 176 24M190 5H14M24 0L12 5 24 12" fill="none" stroke="#fff6e6" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" /></svg>
      </div>
    </div>
    <div className="zg-tray">{done ? <Next onClick={next} /> : <h2 aria-live="polite">{sown < 0 ? 'Tangan kosong' : `Di tangan: ${held} biji`}</h2>}</div>
  </>;
}

function StepsToy({ toy, score, next }: { toy: Steps } & Done) {
  const [n, setN] = useState(0);
  const [slips, setSlips] = useState(0);
  const [say, setSay] = useState('');
  const [done, setDone] = useState(false);
  const check = () => { if (n === toy.hour) { setDone(true); score(slips); return; } setSlips(slips + 1); setSay(n < toy.hour ? 'Kurang lagi. Kira semula!' : 'Terlebih! Mula semula dari garisan.'); if (n > toy.hour) setN(0); };
  return <>
    <div className="zg-stage">
      <Say focus={slips}>{done ? <><b>Betul!</b> Pukul {toy.hour}, {toy.hour} langkah.</> : say ? <>{say} <b>Pukul {toy.hour}.</b></> : <>“Pukul berapa, Datuk Harimau?” <b>“Pukul {toy.hour}!”</b></>}</Say>
      <StepField hour={toy.hour} steps={n} />
    </div>
    <div className="zg-tray">{done ? <Next onClick={next} /> : <><h2 aria-live="polite">{n} langkah</h2><div className="zg-row"><button type="button" className="zg-go" disabled={n >= 7} onClick={() => setN(n + 1)}>Langkah</button><button type="button" className="zg-ghost" disabled={!n} onClick={check}>Berhenti</button></div></>}</div>
  </>;
}

function OrderToy({ toy, score, next }: { toy: Order } & Done) {
  const [tiles] = useState(() => { const m = shuffle(toy.steps, Math.random); return m.every((x, i) => x === toy.steps[i]) ? [...m].reverse() : m; });
  const [at, setAt] = useState(0);
  const [slips, setSlips] = useState(0);
  const done = at === toy.steps.length;
  const tap = (id: string) => { if (toy.steps[at].id !== id) { setSlips(slips + 1); return; } setAt(at + 1); if (at + 1 === toy.steps.length) score(slips); };
  return <>
    <div className="zg-stage">
      <Say focus={slips}>{done ? <b>{toy.done}</b> : <>{slips > 0 && 'Belum. '}<b>{slips > 0 ? `Apa yang ${at ? 'seterusnya' : 'paling awal'}?` : toy.ask}</b></>}</Say>
      <ol className="zg-climb">{toy.steps.map((x, i) => <li key={x.id} className={i < at ? 'zg-on' : undefined}>{i < at ? <><ZooIcon id={x.pic} /><span>{x.text}</span></> : <b>{i + 1}</b>}</li>)}</ol>
    </div>
    <div className="zg-tray">{done ? <Next onClick={next} /> : <div className="zg-choices">{tiles.map((x) => <button key={x.id} type="button" disabled={toy.steps.findIndex((y) => y.id === x.id) < at} onClick={() => tap(x.id)}><ZooIcon id={x.pic} /><span>{x.text}</span></button>)}</div>}</div>
  </>;
}

function Play({ toy, reduced, ...done }: { toy: Toy; reduced: boolean } & Done) {
  switch (toy.kind) {
    case 'trail': return <TrailToy toy={toy} {...done} />;
    case 'pick': return <PickToy toy={toy} reduced={reduced} {...done} />;
    case 'sow': return <SowToy toy={toy} {...done} />;
    case 'steps': return <StepsToy toy={toy} {...done} />;
    case 'order': return <OrderToy toy={toy} {...done} />;
  }
}

/** One movement to copy from Jojo. Nothing here is checked. */
function Copy({ move, reduced, seated, setSeated, beatOn, next }: { move: Move; reduced: boolean; seated: boolean; setSeated: (s: boolean) => void; beatOn: { current: boolean }; next: () => void }) {
  const show = useShow<Count>(reduced);
  const [moved, setMoved] = useState(false);
  const forward = useRef<HTMLButtonElement>(null);
  useEffect(() => { forward.current?.focus({ preventScroll: true }); }, [show.running]);
  const way = seated ? move.seated : move.stand, at = show.at, n = show.running ? at?.step.n : undefined;
  const start = () => show.start([...setsOf(way, 800, seated, 1).map((c) => ({ ...c, pose: way.poses[0], n: 0 })), ...setsOf(way, move.beat, seated, SETS)], { sound: () => beatOn.current, onEnd: () => setMoved(true) });
  const on = () => { show.stop(); next(); };
  return <>
    <div className="zg-stage">
      <p className="zg-bubble" aria-live="polite"><b>{moved && !show.running ? 'Hebat!' : `${move.name}.`}</b> {way.cue}</p>
      <JojoShow way={way} seated={seated} pose={show.running && at?.step.way === way ? at.pose : undefined} now={n} reduced={reduced} pincer={false} />
      {show.running && <div className={n ? 'zg-count' : 'zg-count zg-soon'} aria-hidden="true">{n ? n : 'Sedia'}</div>}
    </div>
    <div className="zg-tray">
      {show.running ? <><h2>Ikut Jojo!</h2><button ref={forward} type="button" className="zg-ghost" onClick={show.stop}>Rehat</button></>
        : moved ? <><h2>Sudah tiru?</h2><div className="zg-row"><button ref={forward} type="button" className="zg-go" onClick={on}>Sudah!</button><button type="button" className="zg-ghost" onClick={start}>Lagi sekali</button></div></>
          : <><h2>Giliran kamu. Bangun!</h2><div className="zg-ways" role="group" aria-label="Cara bergerak">{[false, true].map((s) => <button key={String(s)} type="button" aria-pressed={seated === s} onClick={() => setSeated(s)}>{s ? 'Duduk' : 'Biasa'}</button>)}</div><div className="zg-row"><button ref={forward} type="button" className="zg-go" onClick={start}>Mula</button><button type="button" className="zg-ghost" onClick={on}>Langkau</button></div></>}
    </div>
  </>;
}

/** Any of the six corners: four toys on the screen, then three movements to copy. In Malay. */
export function CornerGame({ id }: { id: CornerDayId }) {
  const d = cornerDays[id], reduced = useReducedMotion();
  const [stage, setStage] = useState<'intro' | 'play' | 'results'>('intro');
  const [toys, setToys] = useState<Toy[]>([]);
  const [k, setK] = useState(0);
  const [tally, setTally] = useState({ correct: 0, tries: 0 });
  const [mistakes, setMistakes] = useState(0);
  const [seated, setSeated] = useState(false);
  const [beat, setBeat] = useState(true);
  const beatOn = useRef(true);
  const box = useRef<HTMLDivElement>(null);
  const total = toys.length + d.moves.length, moving = k >= toys.length;
  useEffect(() => { const el = box.current; if (stage !== 'intro' && el && el.getBoundingClientRect().top < 0) el.scrollIntoView({ block: 'start' }); }, [stage, k]);

  const begin = () => {
    setToys(createVisit(d, Math.random, readZooProgress().days[id].last)); setTally({ correct: 0, tries: 0 }); setMistakes(0); setK(0); setStage('play');
    box.current?.scrollIntoView({ block: 'start', behavior: reduced ? 'auto' : 'smooth' });
  };
  const score: Score = (wrong) => { setTally((t) => ({ correct: t.correct + (wrong ? 0 : 1), tries: t.tries + 1 })); setMistakes((m) => m + wrong); };
  const next = () => {
    if (k + 1 < total) { setK(k + 1); return; }
    setStage('results');
    recordVisit(id, { stars: morningStars(mistakes), toys: toys.map((t) => t.id), tally });
  };
  const stars = morningStars(mistakes), dawn = stage === 'intro' ? 0 : stage === 'results' ? 4 : Math.min(4, Math.floor((k / total) * 5));
  return <div ref={box} className="zg zg-game" lang="ms" data-game-phase={stage} data-dawn={dawn}>
    <div className="zg-top">
      <strong>{d.name}</strong>
      {stage === 'play' && moving && <button type="button" aria-pressed={beat} onClick={() => { beatOn.current = !beat; setBeat(!beat); }}>{beat ? 'Bunyi: ada' : 'Bunyi: tiada'}</button>}
      {stage === 'play' ? <button type="button" onClick={() => setStage('intro')}>Berhenti</button> : <Link href={zooPath}>Zoo</Link>}
    </div>
    {stage === 'play' && <ol className="zg-dots" role="img" aria-label={`${k + 1} daripada ${total}`}>{Array.from({ length: total }, (_, i) => <li key={i} className={i < k ? 'zg-past' : i === k ? 'zg-here' : undefined} data-move={i >= toys.length || undefined} />)}</ol>}
    {stage === 'intro' && <div className="zg-card">
      <div className="zg-duo"><svg viewBox="0 0 300 300" className="zg-big" aria-hidden="true"><Jojo pose={wave[0]} /></svg><SleeperArt id={id} /></div>
      <h2>{d.hello}</h2><p>Main dahulu. Kemudian, tiru Jojo!</p>
      <button type="button" className="zg-go" onClick={begin}>Mula</button>
    </div>}
    {stage === 'play' && (moving ? <Copy key={k} move={d.moves[k - toys.length]} reduced={reduced} seated={seated} setSeated={setSeated} beatOn={beatOn} next={next} /> : <Play key={k} toy={toys[k]} reduced={reduced} score={score} next={next} />)}
    {stage === 'results' && <div className="zg-card">
      <div className="zg-duo"><svg viewBox="0 0 300 300" className="zg-big" aria-hidden="true"><Jojo pose={cheer[0]} /></svg><SleeperArt id={id} awake /></div>
      <h2>{d.win}</h2>
      <div className="zg-stars" role="img" aria-label={`${stars} daripada 3 bintang untuk soalan`}>{[1, 2, 3].map((n) => <StarArt key={n} on={n <= stars} />)}</div>
      <div className="zg-row"><Next onClick={begin}>Main lagi</Next><Link href={zooPath} className="zg-ghost">Balik ke zoo</Link></div>
    </div>}
    <p className="zg-safe"><T t={bi('Untuk orang dewasa: lapangkan ruang, temani anak, dan berhenti jika terasa sakit.', 'For grown-ups: clear some space, stay close, and stop if anything hurts.')} /></p>
  </div>;
}
