'use client';

import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { checkBasket, createOuting, dayPlaces, mixSteps, type DayChoice, type DayPlace, type DaySituation, type Option, type Outing, type Round, type Task } from '@/lib/learning/gebu-days';
import { dayStars, freshDayTally, gebuPath, readGebuProgress, recordOuting, type DayPlaceId } from '@/lib/learning/pekan-gebu';
import { ButtonArt, FluffSvg, StarArt, type Who } from './art';
import { DayScene, MirrorArt, Thing, isWho } from './day-art';
import { Feel, Go, Line, type Score } from './day-parts';
import './gebu.css';

type Part = 'fikir' | 'buat' | 'rasa';
const parts: readonly Part[] = ['fikir', 'buat', 'rasa'];
const partName: Record<Part, string> = { fikir: 'Fikir', buat: 'Buat', rasa: 'Rasa' };
type Done = { score: Score; next: () => void };
type Of<K extends Task['kind']> = Extract<Task, { kind: K }>;

/** Fikir: pick what to do, then watch what happens next. */
function Think({ place, situation, score, next }: { place: DayPlaceId; situation: DaySituation } & Done) {
  const [picked, setPicked] = useState<DayChoice | null>(null);
  const [tried, setTried] = useState<string[]>([]);
  const pick = (c: DayChoice) => { setPicked(c); if (c.good) score(!tried.length, tried.length); else setTried((t) => [...t, c.id]); };
  return <div className="pg-part">
    <Line key={tried.length + (picked ? 'x' : '')} focus={!picked}>{situation.text}</Line>
    <DayScene place={place} situation={situation} now={picked ?? undefined} />
    <p className={picked ? 'pg-next' : 'pg-ask'} role="status">{picked ? picked.next : 'Apa yang patut kamu buat?'}</p>
    {picked ? <Go onClick={picked.good ? next : () => setPicked(null)}>{picked.good ? 'Teruskan' : 'Cuba cara lain'}</Go>
      : <div className="pg-choices">{situation.choices.map((c) => <button key={c.id} type="button" disabled={tried.includes(c.id)} onClick={() => pick(c)}><Thing id={c.pic} /><span>{c.text}</span></button>)}</div>}
  </div>;
}

/** A few short questions with one answer each. Wrong picks go quiet and the child tries again. */
function Match({ rounds, score, next }: { rounds: readonly Round[] } & Done) {
  const [n, setN] = useState(0);
  const [tried, setTried] = useState<string[]>([]);
  const [right, setRight] = useState(false);
  const r = rounds[n], prize = r.options.find((o) => o.id === r.answer)!;
  const pick = (id: string) => { if (id === r.answer) { setRight(true); score(!tried.length, tried.length); } else setTried([...tried, id]); };
  const go = () => { if (n + 1 < rounds.length) { setN(n + 1); setTried([]); setRight(false); } else next(); };
  return <div className="pg-part">
    <Line key={`${n}-${tried.length}`} focus={!right}>{r.line}</Line>
    <div className="pg-meet pg-pair">{isWho(r.pic) ? <FluffSvg who={r.pic as Who} mood={right ? 'senang' : r.mood ?? 'tenang'} fluff={right ? 4 : 1} wave={right} /> : <Thing id={r.pic} className="pg-big" />}{right && <Thing id={prize.pic} className="pg-big pg-puff" />}</div>
    <p className={right || tried.length ? 'pg-next' : 'pg-ask'} role="status">{right ? r.done : tried.length ? 'Belum lagi. Cuba yang lain.' : `Pilih satu. (${n + 1}/${rounds.length})`}</p>
    {right ? <Go onClick={go}>Teruskan</Go> : <div className={`pg-choices${r.options.length === 4 ? ' pg-four' : ''}`}>{r.options.map((o) => <button key={o.id} type="button" disabled={tried.includes(o.id)} onClick={() => pick(o.id)}><Thing id={o.pic} /><span>{o.text}</span></button>)}</div>}
  </div>;
}

/** Tap the steps in the right order; each one takes its numbered place. */
function Order({ task, score, next }: { task: Of<'order'> } & Done) {
  const [tiles] = useState(() => mixSteps(task.steps));
  const [at, setAt] = useState(0);
  const [slips, setSlips] = useState(0);
  const [say, setSay] = useState('');
  const all = at === task.steps.length;
  const tap = (o: Option) => {
    if (all || task.steps.findIndex((s) => s.id === o.id) < at) return;
    if (task.steps[at].id !== o.id) { setSlips(slips + 1); setSay(at ? `Belum. Apa selepas “${task.steps[at - 1].text}”?` : 'Belum. Apa yang paling awal?'); return; }
    setAt(at + 1); setSay('');
    if (at + 1 === task.steps.length) score(!slips, slips);
  };
  return <div className="pg-part">
    <Line>{task.ask}</Line>
    <ol className="pg-slots">{task.steps.map((s, n) => <li key={s.id} className={n < at ? 'pg-full' : undefined}><b>{n + 1}</b>{n < at && <><Thing id={s.pic} /><span>{s.text}</span></>}</li>)}</ol>
    <p className={say || all ? 'pg-next' : 'pg-ask'} role="status">{all ? task.end : say || `${at} daripada ${task.steps.length}`}</p>
    {all ? <Go onClick={next}>Teruskan</Go> : <div className="pg-choices pg-four">{tiles.map((o) => { const used = task.steps.findIndex((s) => s.id === o.id) < at; return <button key={o.id} type="button" disabled={used} onClick={() => tap(o)}><Thing id={o.pic} /><span>{o.text}</span></button>; })}</div>}
  </div>;
}

/** Tap everything on show to find out about it, then two quick questions for the places that have them. */
function Gather({ task, score, next }: { task: Of<'gather'> } & Done) {
  const [seen, setSeen] = useState<string[]>([]);
  const [now, setNow] = useState('');
  const [quiz, setQuiz] = useState(false);
  const all = seen.length === task.cards.length, card = task.cards.find((c) => c.id === now);
  const tap = (id: string) => { setNow(id); if (!seen.includes(id)) { setSeen([...seen, id]); if (seen.length + 1 === task.cards.length && !task.quiz) score(true, 0); } };
  if (quiz && task.quiz) return <Match rounds={task.quiz} score={score} next={next} />;
  return <div className="pg-part">
    <Line>{task.ask}</Line>
    <div className="pg-quilt">{task.cards.map((c) => { const on = seen.includes(c.id); return <button key={c.id} type="button" className={on ? 'pg-sewn' : undefined} aria-pressed={on} onClick={() => tap(c.id)}><Thing id={c.pic} className="pg-big" /><span>{on || !c.text ? c.title : '?'}</span></button>; })}</div>
    <p className={card ? 'pg-next' : 'pg-ask'} role="status">{card && (card.text ? <><b>{card.title}</b>{card.text}</> : <b>{card.title}</b>)}{all ? <small>{task.end}</small> : card ? <small>{seen.length} daripada {task.cards.length}</small> : `0 daripada ${task.cards.length}`}</p>
    {all && <Go onClick={task.quiz ? () => setQuiz(true) : next}>Teruskan</Go>}
  </div>;
}

/** Your own mirror: a colour and something you like. Every answer is right, and nothing is kept. */
function Mirror({ task, score, next }: { task: Of<'mirror'> } & Done) {
  const [coat, setCoat] = useState('');
  const [like, setLike] = useState('');
  const done = !!coat && !!like;
  return <div className="pg-part">
    <Line>{task.ask}</Line>
    <MirrorArt coat={task.coats.find((c) => c.id === coat)?.colour} like={task.likes.find((l) => l.id === like)?.pic} />
    <p className={done ? 'pg-next' : 'pg-ask'} role="status">{done ? task.end : !coat ? 'Warna mana kamu suka?' : 'Apa yang kamu suka buat?'}</p>
    <div className="pg-choices pg-four" role="group" aria-label="Warna kesukaan">{task.coats.map((c) => <button key={c.id} type="button" aria-pressed={coat === c.id} onClick={() => setCoat(c.id)}><i className="pg-dot" style={{ background: c.colour }} /><span>{c.text}</span></button>)}</div>
    <div className="pg-choices pg-four" role="group" aria-label="Kesukaan">{task.likes.map((l) => <button key={l.id} type="button" aria-pressed={like === l.id} onClick={() => setLike(l.id)}><Thing id={l.pic} /><span>{l.text}</span></button>)}</div>
    {done && <button type="button" className="pg-go" onClick={() => { score(true, 0); next(); }}>Teruskan</button>}
  </div>;
}

/** The canteen: spend on food and drink, and keep the change. */
function Shop({ task, score, next }: { task: Of<'shop'> } & Done) {
  const [basket, setBasket] = useState<string[]>([]);
  const [slips, setSlips] = useState(0);
  const [say, setSay] = useState('');
  const [paid, setPaid] = useState(false);
  const spent = task.goods.filter((g) => basket.includes(g.id)).reduce((n, g) => n + g.price, 0), left = task.money - spent;
  const tap = (id: string, price: number) => {
    if (paid) return;
    if (basket.includes(id)) { setBasket(basket.filter((x) => x !== id)); setSay(''); return; }
    if (price > left) { setSay('Duit tidak cukup. Pulangkan satu barang dahulu.'); return; }
    setBasket([...basket, id]); setSay('');
  };
  const pay = () => { const hint = checkBasket(task, basket); if (hint) { setSlips(slips + 1); setSay(hint); } else { setPaid(true); score(!slips, slips); } };
  return <div className="pg-part">
    <Line focus={!paid}>{task.ask}</Line>
    <div className="pg-purse" role="img" aria-label={`Baki RM${left}`}>{Array.from({ length: task.money }, (_, n) => <span key={n} className={n < left ? undefined : 'pg-spent'}>RM1</span>)}<b>Baki RM{left}</b></div>
    <p className={say || paid ? 'pg-next' : 'pg-ask'} role="status">{paid ? task.end : say || 'Tekan untuk pilih. Tekan lagi untuk pulangkan.'}</p>
    <div className="pg-choices pg-four">{task.goods.map((g) => <button key={g.id} type="button" aria-pressed={basket.includes(g.id)} aria-disabled={paid} onClick={() => tap(g.id, g.price)}><Thing id={g.pic} /><span>{g.text}<small>RM{g.price}</small></span></button>)}</div>
    {paid ? <Go onClick={next}>Teruskan</Go> : <button type="button" className="pg-go" disabled={!basket.length} onClick={pay}>Bayar</button>}
  </div>;
}

/** Chores: any person can take any job, as long as everyone gets one. */
function Share({ task, score, next }: { task: Of<'share'> } & Done) {
  const [given, setGiven] = useState<string[]>([]);
  const [slips, setSlips] = useState(0);
  const [say, setSay] = useState('');
  const all = given.length === task.jobs.length, job = task.jobs[given.length];
  const give = (id: string, name: string) => {
    if (all) return;
    if (given.includes(id)) { setSlips(slips + 1); setSay(`${name} sudah ada kerja. Siapa lagi boleh tolong?`); return; }
    setGiven([...given, id]); setSay('');
    if (given.length + 1 === task.jobs.length) score(!slips, slips);
  };
  return <div className="pg-part">
    <Line key={given.length} focus={!all}>{all ? task.end : `Siapa mahu ${job.text.toLowerCase()}?`}</Line>
    {!all && <Thing id={job.pic} className="pg-big" />}
    <p className={say ? 'pg-next' : 'pg-ask'} role="status">{say || (all ? 'Semua dapat satu kerja.' : task.ask)}</p>
    <div className="pg-choices pg-four pg-folk">{task.people.map((p) => { const has = given.indexOf(p.id); return <button key={p.id} type="button" aria-pressed={has >= 0} aria-disabled={all} onClick={() => give(p.id, p.name)}><FluffSvg who={p.id as Who} fluff={has >= 0 ? 4 : 1} wave={all} className="pg-icon" /><span>{p.name}<small>{has >= 0 ? task.jobs[has].text : 'Belum ada kerja'}</small></span></button>; })}</div>
    {all && <Go onClick={next}>Teruskan</Go>}
  </div>;
}

/** Things a family may do together. Any pick is fine, and none is scored or kept. */
function AnyOf({ task, score, next }: { task: Of<'any'> } & Done) {
  const [picked, setPicked] = useState<string[]>([]);
  return <div className="pg-part">
    <Line>{task.ask}</Line>
    <div className="pg-meet"><FluffSvg who="ayah" /><FluffSvg wave={!!picked.length} fluff={1 + picked.length} /><FluffSvg who="ibu" /></div>
    <p className={picked.length ? 'pg-next' : 'pg-ask'} role="status">{picked.length ? task.end : 'Semua jawapan diterima.'}</p>
    <div className="pg-choices pg-four">{task.options.map((o) => <button key={o.id} type="button" aria-pressed={picked.includes(o.id)} onClick={() => setPicked((p) => (p.includes(o.id) ? p.filter((x) => x !== o.id) : [...p, o.id]))}><Thing id={o.pic} /><span>{o.text}</span></button>)}</div>
    <button type="button" className="pg-go" onClick={() => { score(true, 0); next(); }}>Teruskan</button>
  </div>;
}

function Do({ task, ...done }: { task: Task } & Done) {
  switch (task.kind) {
    case 'match': return <Match rounds={task.rounds} {...done} />;
    case 'order': return <Order task={task} {...done} />;
    case 'gather': return <Gather task={task} {...done} />;
    case 'mirror': return <Mirror task={task} {...done} />;
    case 'shop': return <Shop task={task} {...done} />;
    case 'share': return <Share task={task} {...done} />;
    case 'any': return <AnyOf task={task} {...done} />;
  }
}

/** One day out in Pekan Gebu: Kedai Cermin, Rumah Sarung Tangan, Taman Pompom or Dataran Perca. In Malay. */
export function DayGame({ id }: { id: DayPlaceId }) {
  const place: DayPlace = dayPlaces[id], total = place.stops.length * parts.length;
  const [stage, setStage] = useState<'intro' | 'play' | 'results'>('intro');
  const [day, setDay] = useState<Outing | null>(null);
  const [step, setStep] = useState(0);
  const [tally, setTally] = useState(() => freshDayTally(id));
  const [mistakes, setMistakes] = useState(0);
  const frameRef = useRef<HTMLDivElement>(null);
  const at = Math.floor(step / parts.length), stop = place.stops[at], part = parts[step % parts.length];

  // On a phone the next button sits low on the page, so bring the new picture back into view.
  useEffect(() => { const el = frameRef.current; if (stage !== 'intro' && el && el.getBoundingClientRect().top < 0) el.scrollIntoView({ block: 'start' }); }, [stage, step]);

  const begin = () => { setDay(createOuting(place, Math.random, readGebuProgress().days[id].last)); setTally(freshDayTally(id)); setMistakes(0); setStep(0); setStage('play'); };
  const score: Score = (first, wrong) => {
    setTally((t) => ({ ...t, [stop.id]: { correct: t[stop.id].correct + (first ? 1 : 0), tries: t[stop.id].tries + 1 } }));
    setMistakes((m) => m + wrong);
  };
  const next = () => {
    if (step + 1 < total) { setStep(step + 1); return; }
    setStage('results');
    if (day) recordOuting(id, { stars: dayStars(mistakes), situations: day.situations.map((s) => s.id), segments: tally });
  };
  const body = () => {
    if (stage === 'intro' || !day) return <div className="pg-card">
      <FluffSvg fluff={1} wave className="pg-host" />
      <h2>{place.hello}</h2>
      <p>{place.line}</p>
      <button type="button" className="pg-go" onClick={begin}>Mula</button>
    </div>;
    if (stage === 'results') { const stars = dayStars(mistakes); return <div className="pg-card">
      <FluffSvg fluff={5} wave className="pg-host" />
      <h2>{place.win}</h2>
      <div className="pg-stars" role="img" aria-label={`${stars} daripada 3 bintang`}>{[1, 2, 3].map((n) => <StarArt key={n} on={n <= stars} />)}</div>
      <p className="pg-prize"><ButtonArt on />Kamu dapat butang {place.name}</p>
      <p className="pg-real"><b>Misi sebenar</b>{day.mission}</p>
      <div className="pg-row"><Go onClick={begin}>Main lagi</Go><Link href={gebuPath} className="pg-ghost">Balik ke pekan</Link></div>
    </div>; }
    if (part === 'fikir') return <Think key={step} place={id} situation={day.situations[at]} score={score} next={next} />;
    if (part === 'rasa') return <Feel key={step} line={stop.feel} fluff={at + 2} next={next} />;
    return <Do key={step} task={day.tasks[at]} score={score} next={next} />;
  };
  return <div ref={frameRef} className="pg pg-game" lang="ms" data-game-phase={stage}>
    <div className="pg-top"><strong>{place.name}</strong>{stage === 'play' ? <button type="button" onClick={() => setStage('intro')}>Berhenti</button> : <Link href={gebuPath}>Pekan</Link>}</div>
    {stage === 'play' && <div className="pg-steps">
      <ol aria-label={`Bahagian: ${partName[part]}`}>{parts.map((p) => <li key={p} aria-current={p === part ? 'step' : undefined}>{partName[p]}</li>)}</ol>
      <div className="pg-thread" role="progressbar" aria-label="Kemajuan" aria-valuemin={0} aria-valuemax={total} aria-valuenow={step}><span style={{ width: `${(step / total) * 100}%` }} /></div>
    </div>}
    {body()}
  </div>;
}
