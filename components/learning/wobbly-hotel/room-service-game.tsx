'use client';

import Link from 'next/link';
import { useCallback, useEffect, useRef, useState } from 'react';
import { callClip, createShift, emptyTally, guests, hotelPath, isRight, itemKey, itemName, readHotelProgress, recordShift, replies, replyClip, segmentOf, shiftStars, type Fixture, type Item, type ReplyId, type Visit } from '@/lib/learning/wobbly-hotel';
import { BoxArt, Guest, ItemArt, KeyArt, LampArt, SpeakerArt, StarArt, Tuppy, WindowArt, type Mood } from './art';
import './hotel.css';

type Stage = 'intro' | 'play' | 'goodbye' | 'results';
type Sound = 'idle' | 'playing' | 'heard' | 'error';

/** Plays clips one after another; a new list replaces the one that is playing. */
function useClips() {
  const player = useRef<HTMLAudioElement | null>(null);
  const turn = useRef(0);
  const [sound, setSound] = useState<Sound>('idle');
  const stop = useCallback(() => {
    turn.current += 1;
    const a = player.current;
    if (a) { a.onended = null; a.onerror = null; a.pause(); }
  }, []);
  const play = useCallback((paths: string[]) => {
    stop();
    const mine = turn.current;
    // One player for the whole game: phones allow sound on it once the child has tapped.
    const a = (player.current ??= new Audio());
    const fail = () => { if (turn.current === mine) setSound('error'); };
    const from = (i: number) => {
      if (turn.current !== mine) return;
      if (i === paths.length) { setSound('heard'); return; }
      a.onended = () => from(i + 1);
      a.onerror = fail;
      a.src = paths[i];
      a.play().catch(fail);
    };
    setSound('playing');
    from(0);
  }, [stop]);
  useEffect(() => stop, [stop]);
  return { sound, play, stop, reset: useCallback(() => setSound('idle'), []) };
}

const total = (shift: Visit[]) => shift.reduce((n, v) => n + v.requests.length, 0);

/** Room Service: the first Wobbly Hotel room (1.0 Listening Skill). The whole activity is in English. */
export function RoomServiceGame() {
  const { sound, play, stop, reset } = useClips();
  const [stage, setStage] = useState<Stage>('intro');
  const [shift, setShift] = useState<Visit[]>([]);
  const [v, setV] = useState(0);
  const [r, setR] = useState(0);
  const [wrong, setWrong] = useState<string[]>([]);
  const [worn, setWorn] = useState<Item | null>(null);
  const [right, setRight] = useState(false);
  const [tally, setTally] = useState(emptyTally);
  const [mistakes, setMistakes] = useState(0);
  const [stars, setStars] = useState(0);
  const listen = useRef<HTMLButtonElement>(null);
  const forward = useRef<HTMLButtonElement>(null);

  const visit = shift[v];
  const request = visit?.requests[r];
  const guest = guests.find((g) => g.id === visit?.guest);
  const done = shift.slice(0, v).reduce((n, x) => n + x.requests.length, 0) + r + (right ? 1 : 0);

  // The button a child has just used disappears, so move focus to the next one.
  useEffect(() => { if (stage === 'play') (right ? forward : listen).current?.focus({ preventScroll: true }); }, [stage, v, r, right]);
  useEffect(() => { if (stage === 'goodbye' || stage === 'results') forward.current?.focus({ preventScroll: true }); }, [stage]);

  const open = (s: Visit[], nv: number, nr: number) => { setV(nv); setR(nr); setWrong([]); setWorn(null); setRight(false); setStage('play'); play([callClip(s[nv].requests[nr].call)]); };
  const begin = () => {
    const s = createShift(Math.random, readHotelProgress().lastGuest);
    setShift(s); setTally(emptyTally()); setMistakes(0);
    open(s, 0, 0);
  };
  const answer = (choice: Item | Fixture) => {
    const key = typeof choice === 'string' ? choice : itemKey(choice);
    if (!request || right || wrong.includes(key)) return;
    const { call } = request, ok = isRight(call, choice), seg = segmentOf(call.kind);
    if (!wrong.length) setTally((t) => ({ ...t, [seg]: { correct: t[seg].correct + (ok ? 1 : 0), tries: t[seg].tries + 1 } }));
    if (ok) { setRight(true); setWorn(null); play([replyClip('thanks')]); return; }
    setMistakes((n) => n + 1);
    setWrong((w) => [...w, key]);
    if (typeof choice !== 'string') setWorn(choice);
    play([replyClip(oops(choice)), callClip(call)]);
  };
  /** A sock on the head is funny; a real hat, or the wrong number, just means listen again. */
  const oops = (choice: Item | Fixture): ReplyId => (typeof choice !== 'string' && choice.kind !== 'hat' && choice.count === 1 ? 'hat' : 'oops');
  const next = () => {
    if (r + 1 < visit.requests.length) { open(shift, v, r + 1); return; }
    setStage('goodbye'); play([replyClip('night')]);
  };
  const leave = () => {
    if (v + 1 < shift.length) { open(shift, v + 1, 0); return; }
    const n = shiftStars(mistakes);
    stop(); setStars(n); setStage('results');
    recordShift({ stars: n, lastGuest: visit.guest, segments: tally });
  };
  const exit = () => { stop(); reset(); setStage('intro'); };

  const frame = (body: React.ReactNode) => <div className="wh wh-game" lang="en" data-game-phase={stage}>
    <div className="wh-top">
      <strong>Room Service</strong>
      {stage !== 'intro' && <div className="wh-guests" role="img" aria-label={`Guest ${Math.min(v + 1, shift.length)} of ${shift.length}`}>{shift.map((x, i) => <span key={x.guest} className={i < v || stage === 'results' ? 'wh-dot wh-dot-done' : i === v ? 'wh-dot wh-dot-now' : 'wh-dot'} />)}</div>}
      {stage === 'intro' || stage === 'results' ? <Link href={hotelPath}>Hotel</Link> : <button type="button" onClick={exit}>Stop</button>}
    </div>
    {(stage === 'play' || stage === 'goodbye') && <div className="wh-bar" role="progressbar" aria-label="Requests" aria-valuemin={0} aria-valuemax={total(shift)} aria-valuenow={done}><span style={{ width: `${(done / total(shift)) * 100}%` }} /></div>}
    {body}
  </div>;

  if (stage === 'intro' || !visit || !request || !guest) return frame(<div className="wh-card">
    <svg viewBox="0 0 140 176" className="wh-tuppy" aria-hidden="true"><Tuppy /></svg>
    <h2>Listen, then help the guests!</h2>
    <button type="button" className="wh-go" onClick={begin}>Start</button>
  </div>);

  if (stage === 'goodbye') return frame(<div className="wh-card">
    <div className="wh-bye"><Guest id={visit.guest} mood="happy" /></div>
    <h2>Good night, {guest.name}!</h2>
    <button ref={forward} type="button" className="wh-go" onClick={leave}>{v + 1 < shift.length ? 'Next guest' : 'Finish'}</button>
  </div>);

  if (stage === 'results') return frame(<div className="wh-card">
    <svg viewBox="0 0 140 176" className="wh-tuppy" aria-hidden="true"><Tuppy /></svg>
    <h2>Well done!</h2>
    <div className="wh-stars" role="img" aria-label={`${stars} of 3 stars`}>{[1, 2, 3].map((n) => <StarArt key={n} on={n <= stars} />)}</div>
    <p className="wh-prize"><KeyArt on />You have the Room Service key</p>
    <div className="wh-row"><button ref={forward} type="button" className="wh-go" onClick={begin}>Play again</button><Link href={hotelPath} className="wh-ghost">Back to the hotel</Link></div>
  </div>);

  const { call, tray } = request;
  const acting = call.kind === 'action';
  const mood: Mood = right ? 'happy' : wrong.length ? 'puzzled' : 'calm';
  const fixed = (f: Fixture) => right && call.fixture === f;
  const lastWrong = worn ? replies[oops(worn)] : replies.oops;
  // The words appear once the child has answered, or if the sound cannot play, so a grown-up can read them out.
  const words = right || sound === 'error' ? call.text : wrong.length ? lastWrong : 'Listen. What do I need?';
  const fixtures: [Fixture, string, React.ReactNode][] = [
    ['lamp', 'lamp', <LampArt key="l" on={!fixed('lamp')} />],
    ['box', 'box', <BoxArt key="b" open={fixed('box')} />],
    ['window', 'window', <WindowArt key="w" open={fixed('window')} />],
  ];

  return frame(<>
    <div className={fixed('lamp') ? 'wh-room wh-dark' : 'wh-room'} data-call={call.id}>
      <div className="wh-bubble">
        <p aria-live="polite">{words}</p>
        <button ref={listen} type="button" className={sound === 'playing' ? 'wh-listen wh-on' : 'wh-listen'} aria-label="Listen" onClick={() => play([callClip(call)])}><SpeakerArt /><span aria-hidden="true">Listen</span></button>
      </div>
      {fixtures.map(([id, name, art]) => acting && !right
        ? <button key={id} type="button" aria-label={name} disabled={wrong.includes(id)} className={`wh-fix wh-${id} wh-tap`} onClick={() => answer(id)}>{art}</button>
        : <div key={id} className={`wh-fix wh-${id}`}>{art}</div>)}
      <div className={right ? 'wh-stand wh-hop' : 'wh-stand'}>
        <Guest id={visit.guest} mood={mood} />
        {worn && <div className="wh-worn"><ItemArt item={worn} /></div>}
        {right && call.item && <div className="wh-held"><ItemArt item={call.item} /></div>}
      </div>
    </div>
    <div className="wh-tray">
      {sound === 'error' && <p className="wh-help">The sound did not play. Ask a grown-up to read the words.</p>}
      {right ? <div className="wh-thanks"><p>{replies.thanks}</p><button ref={forward} type="button" className="wh-go" onClick={next}>Next</button></div>
        : acting ? <p className="wh-tapline">Tap in the room</p>
          : <div className="wh-items">{tray.map((item) => { const key = itemKey(item); return <button key={key} type="button" aria-label={itemName(item, call.kind === 'colour')} disabled={wrong.includes(key)} onClick={() => answer(item)}><ItemArt item={item} /></button>; })}</div>}
    </div>
  </>);
}
