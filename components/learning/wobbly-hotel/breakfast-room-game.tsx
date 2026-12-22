'use client';

import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { breakfastSegments, emptyBreakfastTally, hotelPath, readHotelProgress, recordBreakfast, shiftStars } from '@/lib/learning/wobbly-hotel';
import { createMorning, menuAnswer, menuQuestion, roundClip, segmentOfRound, wordSentence, type Morning, type ThingId } from '@/lib/learning/breakfast-room';
import { Guest, KeyArt, SpeakerArt, StarArt, Tuppy } from './art';
import { PlateArt } from './breakfast-art';
import { useClips } from './use-clips';
import './hotel.css';

type Stage = 'intro' | 'play' | 'results';

/** Breakfast Room: the second Wobbly Hotel room (3.0 Reading Skill). The whole activity is in English. */
export function BreakfastRoomGame() {
  const { sound, play, stop, reset } = useClips();
  const [stage, setStage] = useState<Stage>('intro');
  const [morning, setMorning] = useState<Morning | null>(null);
  const [i, setI] = useState(0);
  /** What the child has done this round: letters added, things served, or wrong choices to grey out. */
  const [added, setAdded] = useState<string[]>([]);
  const [served, setServed] = useState<ThingId[]>([]);
  const [wrong, setWrong] = useState<string[]>([]);
  const [slips, setSlips] = useState(0);
  const [right, setRight] = useState(false);
  const [tally, setTally] = useState(emptyBreakfastTally);
  const [mistakes, setMistakes] = useState(0);
  const [stars, setStars] = useState(0);
  const forward = useRef<HTMLButtonElement>(null);
  const top = useRef<HTMLParagraphElement>(null);
  const round = morning?.rounds[i];

  // The button a child has just used disappears, so move focus on.
  useEffect(() => { if (right || stage === 'results') forward.current?.focus({ preventScroll: true }); }, [right, stage]);
  useEffect(() => { if (stage === 'play') top.current?.focus({ preventScroll: true }); }, [stage, i]);

  const load = (n: number) => { stop(); reset(); setI(n); setAdded([]); setServed([]); setWrong([]); setSlips(0); setRight(false); setStage('play'); };
  const begin = () => { setMorning(createMorning(Math.random, readHotelProgress().lastGuest)); setTally(emptyBreakfastTally()); setMistakes(0); load(0); };
  const exit = () => { stop(); reset(); setStage('intro'); };

  if (stage === 'intro' || !morning || !round) return <div className="wh wh-game" lang="en" data-game-phase="intro">
    <div className="wh-top"><strong>Breakfast Room</strong><Link href={hotelPath}>Hotel</Link></div>
    <div className="wh-card">
      <svg viewBox="0 0 140 176" className="wh-tuppy" aria-hidden="true"><Tuppy /></svg>
      <h2>Read, then help at breakfast!</h2>
      <button type="button" className="wh-go" onClick={begin}>Start</button>
    </div>
  </div>;

  const seg = segmentOfRound(round), part = breakfastSegments.findIndex((s) => s.id === seg);
  const clip = roundClip(round);
  const say = () => { if (clip) play([clip]); };
  const slip = (key: string) => { setMistakes((n) => n + 1); setSlips((n) => n + 1); setWrong((w) => [...w, key]); };
  const win = () => {
    setTally((t) => ({ ...t, [seg]: { correct: t[seg].correct + (slips ? 0 : 1), tries: t[seg].tries + 1 } }));
    setRight(true);
    // Hearing the words straight after reading them lets the child check. Menu questions can be heard first instead.
    if (round.kind !== 'menu') say();
  };
  const next = () => {
    if (i + 1 < morning.rounds.length) { load(i + 1); return; }
    const n = shiftStars(mistakes), last = [...morning.rounds].reverse().find((r) => r.kind === 'order');
    stop(); setStars(n); setStage('results');
    recordBreakfast({ stars: n, lastGuest: last?.kind === 'order' ? last.guest : 'bear', segments: tally });
  };

  const frame = (body: React.ReactNode) => <div className="wh wh-game" lang="en" data-game-phase={stage} data-round={stage === 'play' ? round.kind : undefined}>
    <div className="wh-top">
      <strong>Breakfast Room</strong>
      <div className="wh-guests" role="img" aria-label={`Part ${part + 1} of ${breakfastSegments.length}`}>{breakfastSegments.map((s, n) => <span key={s.id} className={n < part || stage === 'results' ? 'wh-dot wh-dot-done' : n === part ? 'wh-dot wh-dot-now' : 'wh-dot'} />)}</div>
      {stage === 'results' ? <Link href={hotelPath}>Hotel</Link> : <button type="button" onClick={exit}>Stop</button>}
    </div>
    {stage === 'play' && <div className="wh-bar" role="progressbar" aria-label="Breakfast jobs" aria-valuemin={0} aria-valuemax={morning.rounds.length} aria-valuenow={i + (right ? 1 : 0)}><span style={{ width: `${((i + (right ? 1 : 0)) / morning.rounds.length) * 100}%` }} /></div>}
    {body}
  </div>;

  if (stage === 'results') return frame(<div className="wh-card">
    <svg viewBox="0 0 140 176" className="wh-tuppy" aria-hidden="true"><Tuppy /></svg>
    <h2>Well done!</h2>
    <div className="wh-stars" role="img" aria-label={`${stars} of 3 stars`}>{[1, 2, 3].map((n) => <StarArt key={n} on={n <= stars} />)}</div>
    <p className="wh-prize"><KeyArt on />You have the Breakfast Room key</p>
    <div className="wh-row"><button ref={forward} type="button" className="wh-go" onClick={begin}>Play again</button><Link href={hotelPath} className="wh-ghost">Back to the hotel</Link></div>
  </div>);

  const listen = <button type="button" className={sound === 'playing' ? 'wh-listen wh-on' : 'wh-listen'} aria-label="Listen" onClick={say}><SpeakerArt /><span aria-hidden="true">Listen</span></button>;
  const nextButton = <button ref={forward} type="button" className="wh-go" onClick={next}>Next</button>;
  const line = (text: string, canListen: boolean) => <div className="wh-line"><p ref={top} tabIndex={-1} aria-live="polite">{text}</p>{canListen && listen}</div>;
  const noSound = sound === 'error' && <p className="wh-help">The sound did not play. Ask a grown-up to read the words.</p>;

  if (round.kind === 'spell') {
    const letters = round.word.split(''), gaps = letters.flatMap((_, n) => (round.given[n] ? [] : [n]));
    const wanted = letters[gaps[added.length]];
    const shown = letters.map((l, n) => (round.given[n] || gaps.indexOf(n) < added.length ? l : ''));
    // Tiles are used once, so a tile is spent when its letter has been added.
    const tap = (l: string) => {
      if (right || added.includes(l) || wrong.includes(l)) return;
      if (l !== wanted) { slip(l); return; }
      const now = [...added, l]; setAdded(now); setWrong([]);
      if (now.length === gaps.length) win();
    };
    return frame(<>
      <div className="wh-kitchen">
        {line(right ? wordSentence(round.word) : slips ? 'Nearly! Say the word slowly. Which sound is next?' : gaps.length === 1 ? 'Which letter is missing?' : 'Make the word.', right)}
        <div className={right ? 'wh-plate wh-hop' : 'wh-plate'}><PlateArt id={round.word} /></div>
        <div className="wh-toaster" role="img" aria-label={`Toast: ${shown.map((l) => l || 'gap').join(', ')}`}>{shown.map((l, n) => <span key={n} className={l ? 'wh-toast' : n === gaps[added.length] ? 'wh-toast wh-gap wh-here' : 'wh-toast wh-gap'}>{l}</span>)}</div>
      </div>
      <div className="wh-tray">{noSound}
        {right ? <div className="wh-thanks"><p>Yes!</p>{nextButton}</div>
          : <div className="wh-letters">{round.tiles.map((l) => <button key={l} type="button" className={slips > 1 && l === wanted ? 'wh-toast wh-glow' : 'wh-toast'} disabled={added.includes(l) || wrong.includes(l)} aria-label={`Letter ${l}`} onClick={() => tap(l)}>{l}</button>)}</div>}
      </div>
    </>);
  }

  if (round.kind === 'order') {
    const serve = (id: ThingId) => {
      if (right || served.includes(id) || wrong.includes(id)) return;
      if (!round.order.wants.includes(id)) { slip(id); return; }
      const now = [...served, id]; setServed(now);
      if (now.length === round.order.wants.length) win();
    };
    return frame(<>
      <div className="wh-kitchen">
        {/* Reading comes first. The voice is there once the child has tried. */}
        {line(round.order.text, right || slips > 0)}
        <div className="wh-diner"><Guest id={round.guest} mood={right ? 'happy' : slips ? 'puzzled' : 'calm'} />
          <div className="wh-table">{round.order.wants.map((_, n) => <span key={n} className="wh-dish">{served[n] && <PlateArt id={served[n]} />}</span>)}</div>
        </div>
      </div>
      <div className="wh-tray">{noSound}
        {right ? <div className="wh-thanks"><p>Thank you!</p>{nextButton}</div>
          : <><p className="wh-hint">{slips ? 'Read it again, or press Listen.' : 'Read the order. Tap two things.'}</p><div className="wh-items wh-five">{round.tray.map((id) => <button key={id} type="button" aria-label={id} disabled={wrong.includes(id) || served.includes(id)} onClick={() => serve(id)}><PlateArt id={id} /></button>)}</div></>}
      </div>
    </>);
  }

  const answer = (value: string | number) => { if (right || wrong.includes(String(value))) return; if (value === round.answer) win(); else slip(String(value)); };
  return frame(<>
    <div className="wh-kitchen">
      {line(right ? menuAnswer(round) : menuQuestion(round), !right)}
      <div className="wh-menu">
        <h3>Breakfast</h3>
        <p className={right && round.ask === 'time' ? 'wh-found' : ''}>{morning.menu.opens} o’clock</p>
        <ul>{morning.menu.items.map((x) => <li key={x.food} className={right && (round.ask === 'price' ? x.food === round.food : round.ask === 'food' && x.food === round.answer) ? 'wh-found' : ''}><PlateArt id={x.food} /><b>{x.food}</b><span>RM{x.price}</span></li>)}</ul>
      </div>
    </div>
    <div className="wh-tray">{noSound}
      {right ? <div className="wh-thanks"><p>Yes!</p>{nextButton}</div>
        : <>{slips > 0 && <p className="wh-hint">Nearly! Look at the menu again.</p>}
          {round.ask === 'food' ? <div className="wh-items wh-five">{morning.menu.items.map((x) => <button key={x.food} type="button" aria-label={x.food} disabled={wrong.includes(x.food)} onClick={() => answer(x.food)}><PlateArt id={x.food} /></button>)}</div>
            : <div className="wh-answers">{round.choices.map((c) => <button key={c} type="button" disabled={wrong.includes(String(c))} onClick={() => answer(c)}>{round.ask === 'time' ? `${c} o’clock` : `RM${c}`}</button>)}</div>}</>}
    </div>
  </>);
}
