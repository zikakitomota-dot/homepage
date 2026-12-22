'use client';

import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { deskSegments, emptyDeskTally, hotelPath, readHotelProgress, recordDesk, shiftStars } from '@/lib/learning/wobbly-hotel';
import { cardLines, createDeskDay, mumble, mumbleClear, openingClip, sayClip, says, segmentOfRound, winClips, type DeskRound, type SayId } from '@/lib/learning/front-desk';
import { Guest, KeyArt, SpeakerArt, StarArt, Tuppy } from './art';
import { PropArt } from './desk-art';
import { useClips } from './use-clips';
import './hotel.css';

type Stage = 'intro' | 'play' | 'results';

/** Front Desk: the third Wobbly Hotel room (2.0 Speaking). Pick what to say, hear it, then say it out loud. */
export function FrontDeskGame() {
  const { sound, play, stop, reset } = useClips();
  const [stage, setStage] = useState<Stage>('intro');
  const [day, setDay] = useState<DeskRound[]>([]);
  const [i, setI] = useState(0);
  const [wrong, setWrong] = useState<SayId[]>([]);
  const [right, setRight] = useState(false);
  const [tally, setTally] = useState(emptyDeskTally);
  const [mistakes, setMistakes] = useState(0);
  const [stars, setStars] = useState(0);
  const forward = useRef<HTMLButtonElement>(null);
  const top = useRef<HTMLParagraphElement>(null);
  const round = day[i];

  // The button a child has just used disappears, so move focus on.
  useEffect(() => { if (right || stage === 'results') forward.current?.focus({ preventScroll: true }); }, [right, stage]);
  useEffect(() => { if (stage === 'play') top.current?.focus({ preventScroll: true }); }, [stage, i]);

  const load = (list: DeskRound[], n: number) => {
    stop(); reset(); setI(n); setWrong([]); setRight(false); setStage('play');
    const clip = openingClip(list[n]);
    if (clip) play([clip]);
  };
  const begin = () => { const list = createDeskDay(Math.random, readHotelProgress().lastGuest); setDay(list); setTally(emptyDeskTally()); setMistakes(0); load(list, 0); };
  const exit = () => { stop(); reset(); setStage('intro'); };

  if (stage === 'intro' || !round) return <div className="wh wh-game" lang="en" data-game-phase="intro">
    <div className="wh-top"><strong>Front Desk</strong><Link href={hotelPath}>Hotel</Link></div>
    <div className="wh-card">
      <svg viewBox="0 0 140 176" className="wh-tuppy" aria-hidden="true"><Tuppy /></svg>
      <h2>Pick what to say. Then say it out loud!</h2>
      <button type="button" className="wh-go" onClick={begin}>Start</button>
    </div>
  </div>;

  const seg = segmentOfRound(round), part = deskSegments.findIndex((s) => s.id === seg);
  const answer = (id: SayId) => {
    if (right || wrong.includes(id)) return;
    if (id !== round.answer) { setMistakes((n) => n + 1); setWrong((w) => [...w, id]); return; }
    setTally((t) => ({ ...t, [seg]: { correct: t[seg].correct + (wrong.length ? 0 : 1), tries: t[seg].tries + 1 } }));
    setRight(true);
    play(winClips(round));
  };
  const next = () => {
    if (i + 1 < day.length) { load(day, i + 1); return; }
    const n = shiftStars(mistakes);
    stop(); setStars(n); setStage('results');
    recordDesk({ stars: n, lastGuest: round.guest, segments: tally });
  };

  const frame = (body: React.ReactNode) => <div className="wh wh-game" lang="en" data-game-phase={stage} data-round={stage === 'play' ? round.kind : undefined}>
    <div className="wh-top">
      <strong>Front Desk</strong>
      <div className="wh-guests" role="img" aria-label={`Part ${part + 1} of ${deskSegments.length}`}>{deskSegments.map((s, n) => <span key={s.id} className={n < part || stage === 'results' ? 'wh-dot wh-dot-done' : n === part ? 'wh-dot wh-dot-now' : 'wh-dot'} />)}</div>
      {stage === 'results' ? <Link href={hotelPath}>Hotel</Link> : <button type="button" onClick={exit}>Stop</button>}
    </div>
    {stage === 'play' && <div className="wh-bar" role="progressbar" aria-label="Talks" aria-valuemin={0} aria-valuemax={day.length} aria-valuenow={i + (right ? 1 : 0)}><span style={{ width: `${((i + (right ? 1 : 0)) / day.length) * 100}%` }} /></div>}
    {body}
  </div>;

  if (stage === 'results') return frame(<div className="wh-card">
    <svg viewBox="0 0 140 176" className="wh-tuppy" aria-hidden="true"><Tuppy /></svg>
    <h2>Well done!</h2>
    <div className="wh-stars" role="img" aria-label={`${stars} of 3 stars`}>{[1, 2, 3].map((n) => <StarArt key={n} on={n <= stars} />)}</div>
    <p className="wh-prize"><KeyArt on />You have the Front Desk key</p>
    <div className="wh-row"><button ref={forward} type="button" className="wh-go" onClick={begin}>Play again</button><Link href={hotelPath} className="wh-ghost">Back to the hotel</Link></div>
  </div>);

  // What the guest is saying now, and the clip that says it.
  const heard = round.kind === 'polite' || round.kind === 'me' ? round.talk.line
    : round.kind === 'ask' ? (right ? round.line.line : null)
      : right ? mumbleClear.line : mumble;
  const again = right ? winClips(round) : [openingClip(round)].filter((c): c is string => !!c);
  // Lines the guest has already filled in, so the card grows from question to question.
  const known = day.slice(0, right ? i + 1 : i).flatMap((r) => (r.kind === 'ask' ? [r.line.id] : []));
  const job = round.kind === 'me' ? 'Help Tuppy answer.' : round.kind === 'ask' ? 'What do you ask?' : 'What do you say?';
  const mine = round.kind === 'me' ? round.talk.mine : says[round.answer];

  return frame(<>
    <div className={round.kind === 'polite' && round.talk.prop === 'moon' ? 'wh-kitchen wh-dark' : 'wh-kitchen'}>
      <div className="wh-line"><p ref={top} tabIndex={-1} aria-live="polite">{heard ?? <>The guest’s card needs: <b className="wh-need">{round.kind === 'ask' ? round.line.label : ''}</b></>}</p>
        {again.length > 0 && <button type="button" className={sound === 'playing' ? 'wh-listen wh-on' : 'wh-listen'} aria-label="Listen" onClick={() => play(again)}><SpeakerArt /><span aria-hidden="true">Listen</span></button>}</div>
      <div className="wh-desk">
        <Guest id={round.guest} mood={right ? 'happy' : wrong.length || round.kind === 'help' ? 'puzzled' : 'calm'} />
        {round.kind === 'me' && <svg viewBox="0 0 140 176" className="wh-helper" aria-hidden="true"><Tuppy /></svg>}
        {round.kind === 'polite' && round.talk.prop && <span className="wh-prop"><PropArt id={round.talk.prop} /></span>}
        {round.kind === 'ask' && <dl className="wh-form">{cardLines.filter((c) => day.some((r) => r.kind === 'ask' && r.line.id === c.id)).map((c) => <div key={c.id} className={c.id === round.line.id ? 'wh-found' : ''}><dt>{c.label}</dt><dd>{known.includes(c.id) ? c.fill : '?'}</dd></div>)}</dl>}
      </div>
    </div>
    <div className="wh-tray">
      {sound === 'error' && <p className="wh-help">The sound did not play. Ask a grown-up to read the words.</p>}
      {right ? <div className="wh-thanks wh-aloud"><p>{round.kind === 'me' ? 'Now you! Say it out loud.' : 'Now say it out loud!'}</p><blockquote>{mine}</blockquote><button ref={forward} type="button" className="wh-go" onClick={next}>I said it</button></div>
        : <><p className="wh-hint">{wrong.length ? 'Nearly! Listen, then pick again.' : job}</p>
          <ul className="wh-says">{round.choices.map((id) => <li key={id}>
            <button type="button" className="wh-hear" aria-label={`Hear: ${says[id]}`} onClick={() => play([sayClip(id)])}><SpeakerArt /></button>
            <button type="button" className="wh-reply" disabled={wrong.includes(id)} onClick={() => answer(id)}>{says[id]}</button>
          </li>)}</ul></>}
    </div>
  </>);
}
