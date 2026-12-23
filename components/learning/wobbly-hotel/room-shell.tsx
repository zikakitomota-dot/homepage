'use client';

import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { hotelPath, shiftStars, type Segment, type Tally } from '@/lib/learning/wobbly-hotel';
import { KeyArt, SpeakerArt, StarArt, Tuppy } from './art';
import { useClips } from './use-clips';
import './hotel.css';
import './rooms.css';

/** What a round gets from the room around it. */
export type RoundTools = {
  right: boolean; slips: number;
  /** A wrong try. A soft slip is remembered for the parent corner but costs no star. */
  slip: (soft?: boolean) => void;
  /** The round is done. `counted: false` leaves it out of the parent corner, for rounds with no wrong answer. */
  win: (opts?: { say?: (string | null)[]; counted?: boolean }) => void;
  play: (paths: string[]) => void;
  /** The white speech line at the top. It has a Listen button when there is something to hear. */
  line: (text: React.ReactNode, hear?: string[]) => React.ReactNode;
  /** Shown in the tray once the round is done. */
  done: (words: string, extra?: React.ReactNode, button?: string) => React.ReactNode;
};
type Props<R, Id extends string> = {
  name: string; intro: string; label: string; segments: readonly Segment<Id>[]; empty: () => Record<Id, Tally>;
  create: (last: R[] | null) => R[]; segmentOf: (r: R) => Id; opening?: (r: R) => string[];
  record: (result: { stars: number; segments: Record<Id, Tally> }) => void; children: (round: R, tools: RoundTools) => React.ReactNode;
};

/** Start card, progress bar, key and stars for a Wobbly Hotel room. Each round keeps its own state and starts fresh. */
export function RoomShell<R extends { kind: string }, Id extends string>({ name, intro, label, segments, empty, create, segmentOf, opening, record, children }: Props<R, Id>) {
  const { sound, play, stop, reset } = useClips();
  const [stage, setStage] = useState<'intro' | 'play' | 'results'>('intro');
  const [rounds, setRounds] = useState<R[]>([]);
  const [i, setI] = useState(0);
  const [slips, setSlips] = useState(0);
  const [right, setRight] = useState(false);
  const [tally, setTally] = useState(empty);
  const [mistakes, setMistakes] = useState(0);
  const [stars, setStars] = useState(0);
  const forward = useRef<HTMLButtonElement>(null);
  const top = useRef<HTMLParagraphElement>(null);
  const round = rounds[i];

  // The button a child has just used disappears, so move focus on.
  useEffect(() => { if (right || stage === 'results') forward.current?.focus({ preventScroll: true }); }, [right, stage]);
  useEffect(() => { if (stage === 'play') top.current?.focus({ preventScroll: true }); }, [stage, i]);

  const load = (list: R[], n: number) => {
    stop(); reset(); setI(n); setSlips(0); setRight(false); setStage('play');
    const first = opening?.(list[n]) ?? [];
    if (first.length) play(first);
  };
  const begin = () => { const list = create(rounds.length ? rounds : null); setRounds(list); setTally(empty()); setMistakes(0); load(list, 0); };
  const exit = () => { stop(); reset(); setStage('intro'); };

  if (stage === 'intro' || !round) return <div className="wh wh-game" lang="en" data-game-phase="intro">
    <div className="wh-top"><strong>{name}</strong><Link href={hotelPath}>Hotel</Link></div>
    <div className="wh-card">
      <svg viewBox="0 0 140 176" className="wh-tuppy" aria-hidden="true"><Tuppy /></svg>
      <h2>{intro}</h2>
      <button type="button" className="wh-go" onClick={begin}>Start</button>
    </div>
  </div>;

  const seg = segmentOf(round), part = segments.findIndex((s) => s.id === seg);
  const next = () => {
    if (i + 1 < rounds.length) { load(rounds, i + 1); return; }
    const n = shiftStars(mistakes);
    stop(); setStars(n); setStage('results');
    record({ stars: n, segments: tally });
  };
  const tools: RoundTools = {
    right, slips, play,
    slip: (soft) => { setSlips((n) => n + 1); if (!soft) setMistakes((n) => n + 1); },
    win: ({ say = [], counted = true } = {}) => {
      if (right) return;
      if (counted) setTally((t) => ({ ...t, [seg]: { correct: t[seg].correct + (slips ? 0 : 1), tries: t[seg].tries + 1 } }));
      setRight(true);
      const clips = say.filter((c): c is string => !!c);
      if (clips.length) play(clips);
    },
    line: (text, hear = []) => <div className="wh-line"><p ref={top} tabIndex={-1} aria-live="polite">{text}</p>
      {hear.length > 0 && <button type="button" className={sound === 'playing' ? 'wh-listen wh-on' : 'wh-listen'} aria-label="Listen" onClick={() => play(hear)}><SpeakerArt /><span aria-hidden="true">Listen</span></button>}</div>,
    done: (words, extra, button = 'Next') => <div className="wh-thanks"><p>{words}</p>{extra}<button ref={forward} type="button" className="wh-go" onClick={next}>{button}</button></div>,
  };

  return <div className="wh wh-game" lang="en" data-game-phase={stage} data-round={stage === 'play' ? round.kind : undefined}>
    <div className="wh-top">
      <strong>{name}</strong>
      <div className="wh-guests" role="img" aria-label={`Part ${part + 1} of ${segments.length}`}>{segments.map((s, n) => <span key={s.id} className={n < part || stage === 'results' ? 'wh-dot wh-dot-done' : n === part ? 'wh-dot wh-dot-now' : 'wh-dot'} />)}</div>
      {stage === 'results' ? <Link href={hotelPath}>Hotel</Link> : <button type="button" onClick={exit}>Stop</button>}
    </div>
    {stage === 'play' ? <>
      <div className="wh-bar" role="progressbar" aria-label={label} aria-valuemin={0} aria-valuemax={rounds.length} aria-valuenow={i + (right ? 1 : 0)}><span style={{ width: `${((i + (right ? 1 : 0)) / rounds.length) * 100}%` }} /></div>
      {sound === 'error' && <p className="wh-help wh-nosound">The sound did not play. Ask a grown-up to read the words.</p>}
      <div key={i}>{children(round, tools)}</div>
    </> : <div className="wh-card">
      <svg viewBox="0 0 140 176" className="wh-tuppy" aria-hidden="true"><Tuppy /></svg>
      <h2>Well done!</h2>
      <div className="wh-stars" role="img" aria-label={`${stars} of 3 stars`}>{[1, 2, 3].map((n) => <StarArt key={n} on={n <= stars} />)}</div>
      <p className="wh-prize"><KeyArt on />You have the {name} key</p>
      <div className="wh-row"><button ref={forward} type="button" className="wh-go" onClick={begin}>Play again</button><Link href={hotelPath} className="wh-ghost">Back to the hotel</Link></div>
    </div>}
  </div>;
}
