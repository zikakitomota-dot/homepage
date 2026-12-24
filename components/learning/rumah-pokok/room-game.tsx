'use client';

import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { FIND, TOYS, roomPlays, type Belong, type Find, type Option, type Order, type Pair, type Pick, type Spell, type Toy } from '@/lib/learning/pokok-rooms';
import { feastStars, pokokPath, recordRoom, type RoomPlayId } from '@/lib/learning/rumah-pokok';
import { Kelip, Lantern, Stars } from './art';
import { BookScene, Glyph, RoomPic, StairScene } from './room-art';
import './rumah-pokok.css';

type Done = { score: (wrong: number) => void; next: () => void };

/** Kelip's words. They take the focus when a question is new, a hint appears or the answer is right. */
function Say({ children, focus }: { children: React.ReactNode; focus: string | number }) {
  const ref = useRef<HTMLParagraphElement>(null);
  useEffect(() => { ref.current?.focus({ preventScroll: true }); }, [focus]);
  return <div className="rp-talk"><Kelip size={56} /><p className="rp-say" ref={ref} tabIndex={-1} aria-live="polite">{children}</p></div>;
}
const Next = ({ onClick }: { onClick: () => void }) => <button type="button" className="rp-go" onClick={onClick}>Teruskan</button>;
const Face = ({ o }: { o: Option }) => <>{o.glyph && <Glyph>{o.glyph}</Glyph>}{o.pic && <RoomPic id={o.pic} />}{o.text && <span>{o.text}</span>}</>;

function PickToy({ toy, score, next }: { toy: Pick } & Done) {
  const [wrong, setWrong] = useState<string[]>([]);
  const [right, setRight] = useState(false);
  const pick = (id: string) => { if (id === toy.answer) { setRight(true); score(wrong.length); } else setWrong([...wrong, id]); };
  const shown = right && !toy.scene ? toy.options.find((o) => o.id === toy.answer)?.pic : undefined;
  return <>
    <Say focus={`${wrong.length}${right}`}>{right ? toy.done : wrong.length ? `Belum. ${toy.line}` : toy.line}</Say>
    {toy.scene && <StairScene scene={toy.scene} happy={right} />}
    {toy.story && <div className="rp-story"><BookScene /><div>{toy.story.map((s) => <p key={s}>{s}</p>)}</div></div>}
    {shown && <div className="rp-big rp-shown"><RoomPic id={shown} /></div>}
    {toy.glyph && <div className="rp-big"><Glyph>{toy.glyph}</Glyph></div>}
    {toy.row && <div className="rp-big rp-line" dir="rtl">{toy.row.map((g) => <Glyph key={g}>{g}</Glyph>)}{right ? <Glyph className="rp-new">{toy.answer}</Glyph> : <span className="rp-gap">?</span>}</div>}
    {right ? <Next onClick={next} /> : <div className={toy.options.length === 2 ? 'rp-tiles rp-two' : 'rp-tiles'}>{toy.options.map((o) => <button key={o.id} type="button" className="rp-tile" disabled={wrong.includes(o.id)} onClick={() => pick(o.id)}><Face o={o} /></button>)}</div>}
  </>;
}

function BelongToy({ toy, score, next }: { toy: Belong } & Done) {
  const [found, setFound] = useState<string[]>([]);
  const [wrong, setWrong] = useState<string[]>([]);
  const all = found.length === toy.right.length;
  const tap = (id: string) => {
    if (all || found.includes(id)) return;
    if (!toy.right.includes(id)) { setWrong([...wrong, id]); return; }
    setFound([...found, id]);
    if (found.length + 1 === toy.right.length) score(wrong.length);
  };
  return <>
    <Say focus={`${wrong.length}${all}`}>{all ? toy.done : <>{wrong.length > 0 && `Belum. ${toy.hint} `}{toy.line} <b className="rp-count">{found.length}/{toy.right.length}</b></>}</Say>
    <div className="rp-tiles rp-belong">{toy.tiles.map((o) => <button key={o.id} type="button" className={found.includes(o.id) ? 'rp-tile rp-on' : 'rp-tile'} disabled={wrong.includes(o.id) || (all && !found.includes(o.id))} aria-pressed={found.includes(o.id)} onClick={() => tap(o.id)}><Face o={o} /></button>)}</div>
    {all && <Next onClick={next} />}
  </>;
}

function FindToy({ toy, score, next }: { toy: Find } & Done) {
  const [found, setFound] = useState<number[]>([]);
  const [wrong, setWrong] = useState<number[]>([]);
  const all = found.length === FIND;
  const tap = (i: number) => {
    if (all || found.includes(i)) return;
    if (toy.tiles[i] !== toy.glyph) { if (!wrong.includes(i)) setWrong([...wrong, i]); return; }
    setFound([...found, i]);
    if (found.length + 1 === FIND) score(wrong.length);
  };
  return <>
    <Say focus={`${wrong.length}${all}`}>{all ? `Jumpa semua huruf ${toy.name}!` : <>{wrong.length > 0 && 'Belum. Tengok titik dan bentuknya. '}Cari {FIND} huruf {toy.name} yang sama.</>}</Say>
    <div className="rp-big"><Glyph>{toy.glyph}</Glyph><small>{found.length}/{FIND}</small></div>
    <div className="rp-tiles rp-letters">{toy.tiles.map((g, i) => <button key={i} type="button" className={found.includes(i) ? 'rp-tile rp-on' : 'rp-tile'} disabled={wrong.includes(i)} aria-pressed={found.includes(i)} onClick={() => tap(i)}><Glyph>{g}</Glyph></button>)}</div>
    {all && <Next onClick={next} />}
  </>;
}

function PairToy({ toy, score, next }: { toy: Pair } & Done) {
  const [at, setAt] = useState(0);
  const [wrong, setWrong] = useState<string[]>([]);
  const [slips, setSlips] = useState(0);
  const all = at === toy.pairs.length;
  const tap = (jawi: string) => {
    if (jawi !== toy.pairs[at].jawi) { setWrong([...wrong, jawi]); setSlips(slips + 1); return; }
    setAt(at + 1); setWrong([]);
    if (at + 1 === toy.pairs.length) score(slips);
  };
  return <>
    <Say focus={`${at}-${slips}`}>{all ? 'Semua sudah berpasangan!' : <>{wrong.length > 0 && 'Belum. '}Mana huruf Jawi untuk <b>{toy.pairs[at].rumi}</b>?</>}</Say>
    <ol className="rp-pairs">{toy.pairs.map((x, i) => <li key={x.rumi} className={i === at ? 'rp-now' : undefined}><b>{x.rumi}</b>{i < at ? <Glyph>{x.jawi}</Glyph> : <span className="rp-gap">?</span>}</li>)}</ol>
    {all ? <Next onClick={next} /> : <div className="rp-tiles rp-four">{toy.order.map((g) => { const used = toy.pairs.findIndex((x) => x.jawi === g) < at; return <button key={g} type="button" className="rp-tile" disabled={used || wrong.includes(g)} onClick={() => tap(g)}><Glyph>{g}</Glyph></button>; })}</div>}
  </>;
}

function SpellToy({ toy, score, next }: { toy: Spell } & Done) {
  const letters = Array.from(toy.word.jawi);
  const [used, setUsed] = useState<number[]>([]);
  const [slips, setSlips] = useState(0);
  const all = used.length === letters.length;
  const tap = (i: number) => { if (toy.tiles[i] !== letters[used.length]) { setSlips(slips + 1); return; } setUsed([...used, i]); if (used.length + 1 === letters.length) score(slips); };
  return <>
    <Say focus={`${slips}${all}`}>{all ? <>Ini <b>{toy.word.rumi}</b> dalam tulisan Jawi!</> : <>{slips > 0 && 'Belum. '}Bina perkataan <b>{toy.word.rumi}</b>. Mula dari kanan.</>}</Say>
    <div className="rp-word"><RoomPic id={toy.word.pic} />{all ? <Glyph className="rp-new">{toy.word.jawi}</Glyph> : <div dir="rtl" className="rp-slots">{letters.map((g, i) => <span key={i} className={i === used.length ? 'rp-now' : undefined}>{i < used.length ? <Glyph>{g}</Glyph> : ''}</span>)}</div>}</div>
    {all ? <Next onClick={next} /> : <div className="rp-tiles rp-four">{toy.tiles.map((g, i) => <button key={i} type="button" className="rp-tile" disabled={used.includes(i)} onClick={() => tap(i)}><Glyph>{g}</Glyph></button>)}</div>}
  </>;
}

function OrderToy({ toy, score, next }: { toy: Order } & Done) {
  const [at, setAt] = useState(0);
  const [slips, setSlips] = useState(0);
  const all = at === toy.steps.length, place = (o: Option) => toy.steps.findIndex((x) => x.id === o.id);
  const tap = (o: Option) => { if (all || place(o) < at) return; if (place(o) !== at) { setSlips(slips + 1); return; } setAt(at + 1); if (at + 1 === toy.steps.length) score(slips); };
  return <>
    <Say focus={`${slips}${all}`}>{all ? toy.done : slips ? `Belum. Apa yang ${at ? 'seterusnya' : 'paling awal'}?` : toy.line}</Say>
    <div className="rp-tiles rp-four">{toy.tiles.map((o) => { const on = place(o) < at; return <button key={o.id} type="button" className={on ? 'rp-tile rp-on' : 'rp-tile'} aria-pressed={on} onClick={() => tap(o)}>{on && <b className="rp-order">{place(o) + 1}</b>}<Face o={o} /></button>; })}</div>
    {all && <Next onClick={next} />}
  </>;
}

function Play({ toy, ...done }: { toy: Toy } & Done) {
  switch (toy.kind) {
    case 'pick': return <PickToy toy={toy} {...done} />;
    case 'belong': return <BelongToy toy={toy} {...done} />;
    case 'find': return <FindToy toy={toy} {...done} />;
    case 'pair': return <PairToy toy={toy} {...done} />;
    case 'spell': return <SpellToy toy={toy} {...done} />;
    case 'order': return <OrderToy toy={toy} {...done} />;
  }
}

/** Any room but Dapur Kelip: five short toys, a lantern for each. In Malay, with no voice and no recitation. */
export function RoomGame({ id }: { id: RoomPlayId }) {
  const room = roomPlays[id];
  const [stage, setStage] = useState<'intro' | 'play' | 'results'>('intro');
  const [toys, setToys] = useState<Toy[]>([]);
  const [k, setK] = useState(0);
  const [lit, setLit] = useState(0);
  const [mistakes, setMistakes] = useState(0);
  const [tally, setTally] = useState({ correct: 0, tries: 0 });
  const box = useRef<HTMLDivElement>(null), end = useRef<HTMLHeadingElement>(null);
  useEffect(() => { const el = box.current; if (stage !== 'intro' && el && el.getBoundingClientRect().top < 0) el.scrollIntoView({ block: 'start' }); if (stage === 'results') end.current?.focus({ preventScroll: true }); }, [stage, k]);
  const begin = () => { setToys(room.toys()); setK(0); setLit(0); setMistakes(0); setTally({ correct: 0, tries: 0 }); setStage('play'); };
  const score = (wrong: number) => { setLit((n) => n + 1); setMistakes((m) => m + wrong); setTally((t) => ({ correct: t.correct + (wrong ? 0 : 1), tries: t.tries + 1 })); };
  const next = () => { if (k + 1 < toys.length) { setK(k + 1); return; } setStage('results'); recordRoom(id, { stars: feastStars(mistakes), tally }); };
  const lamps = <div className="rp-string" role="img" aria-label={`${lit} daripada ${TOYS} pelita menyala`}>{Array.from({ length: TOYS }, (_, i) => <Lantern key={i} on={i < lit} size={26} />)}</div>;
  return <div ref={box} className="rp rp-shell" lang="ms" data-stage={stage}>
    <div className="rp-top"><Kelip size={42} /><strong>{room.name}</strong>{stage === 'play' ? <button type="button" className="rp-chip" onClick={() => setStage('intro')}>Berhenti</button> : <Link href={pokokPath} className="rp-chip">Rumah Pokok</Link>}</div>
    <div className="rp-body">
      {stage !== 'intro' && lamps}
      {stage === 'intro' && <div className="rp-end rp-start"><Kelip size={150} /><h2>{room.hello}</h2><button type="button" className="rp-go" onClick={begin}>Mula</button></div>}
      {stage === 'play' && <Play key={k} toy={toys[k]} score={score} next={next} />}
      {stage === 'results' && <div className="rp-end"><Kelip size={130} /><h2 ref={end} tabIndex={-1}>{room.win}</h2><Stars stars={feastStars(mistakes)} /><div className="rp-row"><button type="button" className="rp-go" onClick={begin}>Main lagi</button><Link href={pokokPath} className="rp-ghost">Balik ke rumah pokok</Link></div></div>}
    </div>
  </div>;
}
