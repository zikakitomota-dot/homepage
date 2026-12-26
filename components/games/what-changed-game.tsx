'use client';

// What Changed?: look at a room for as long as you like, answer two questions with the curtain
// closed, then tap what changed. Three rooms make a game, and every room is new.
import { useEffect, useRef, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { Fox } from '@/components/games/kit/art';
import { Chip, GameFrame, Say, TopBar } from '@/components/games/kit/kit';
import { PuzzleIntro, PuzzleResults, usePuzzleGame } from '@/components/games/logic-puzzle-parts';
import { difficultyLabels, type LogicDifficulty } from '@/lib/games/logic-levels';
import { CHANGED_STARS_KEY, ROOMS_PER_GAME, WHAT_CHANGED_ID, changedStars, createRoom, type Room, type RoomItem, type RoomQuestion } from '@/lib/games/what-changed';
import { RoomBackdrop, RoomThingArt, roomHex } from './logic-puzzle-art';

const notes: Record<LogicDifficulty, string> = { easy: '6 things, 1 change', medium: '9 things, 2 changes', hard: '12 things, 3 changes' };
// Where the twelve places are in the room, as percentages from the left and top.
const places = [[3, 5], [28, 5], [53, 5], [77, 5], [3, 37], [28, 37], [53, 37], [77, 37], [6, 68], [29, 70], [52, 70], [74, 68]] as const;
const LOOK = 'Look carefully. Take your time.';
const ask = (q: RoomQuestion) => (q.kind === 'colour' ? `What colour was the ${q.thing}?` : 'Which of these was in the room?');
const nameOf = (item: RoomItem) => `${item.colour} ${item.thing}`;
type Step = 'look' | 0 | 1 | 'spot' | 'done';

export function WhatChangedGame() {
  const heading = useRef<HTMLHeadingElement>(null);
  const game = usePuzzleGame(WHAT_CHANGED_ID, CHANGED_STARS_KEY, 1, heading);
  const { difficulty } = game.picked;
  const [room, setRoom] = useState<Room | null>(null);
  const [number, setNumber] = useState(1);
  const [step, setStep] = useState<Step>('look');
  const [wrong, setWrong] = useState<string[]>([]);
  const [found, setFound] = useState<number[]>([]);
  const [slips, setSlips] = useState(0);
  const [say, setSay] = useState(LOOK);

  // Buttons come and go between steps, so keep the keyboard place on the room's heading.
  const { phase } = game;
  useEffect(() => { if (phase === 'playing' && step !== 'done') heading.current?.focus({ preventScroll: true }); }, [phase, step, number, heading]);

  const enter = (level: LogicDifficulty, n: number) => { setRoom(createRoom(level)); setNumber(n); setStep('look'); setWrong([]); setFound([]); setSay(LOOK); };
  const begin: typeof game.begin = (at) => { enter(at.difficulty, 1); setSlips(0); game.begin(at); };
  const screens = { ...game, begin };

  if (game.phase === 'intro' || !room) return <PuzzleIntro game={screens} heading={heading} id={WHAT_CHANGED_ID} title="What Changed?" note={`${ROOMS_PER_GAME} rooms a game · no timer`} count={1} unit="room" notes={notes} start="Start looking">
    <p>Look at the room for as long as you like. Then the curtain closes for two questions.</p>
    <p>When it opens again, tap what changed.</p>
  </PuzzleIntro>;

  if (game.phase === 'results') return <PuzzleResults game={screens} heading={heading} id={WHAT_CHANGED_ID} title="What Changed?" colour="#a8327a" unit="room" count={1}
    words="You spotted it all!" line={`${ROOMS_PER_GAME} rooms · ${difficultyLabels[difficulty]}`}
    message={slips === 0 ? 'No wrong taps at all. What sharp eyes!' : `${slips} wrong ${slips === 1 ? 'tap' : 'taps'}. Try to beat that next time!`} />;

  const total = room.changed.length;
  const curtain = step === 0 || step === 1;
  const items = step === 'look' ? room.before : room.after;

  const answer = (choice: string) => {
    if (step !== 0 && step !== 1) return;
    const q = room.questions[step];
    if (choice !== q.answer) { setSlips(slips + 1); setWrong([...wrong, choice]); setSay(`Not that one. ${ask(q)}`); return; }
    setWrong([]);
    if (step === 0) { setStep(1); setSay(`Yes! ${ask(room.questions[1])}`); return; }
    setStep('spot'); setSay(total > 1 ? `Yes! Now tap the ${total} things that changed.` : 'Yes! Now tap the one thing that changed.');
  };
  const tap = (i: number) => {
    if (step !== 'spot' || found.includes(i)) return;
    if (!room.changed.includes(i)) { setSlips(slips + 1); setSay(`The ${room.after[i].thing} is the same. Try another.`); return; }
    const next = [...found, i];
    setFound(next);
    const was = `It was a ${nameOf(room.before[i])}.`;
    if (next.length < total) { setSay(`Yes! ${was} Keep looking.`); return; }
    setStep('done');
    setSay(`You found ${total > 1 ? 'them all' : 'it'}! ${was}`);
    if (number === ROOMS_PER_GAME) game.finish(changedStars(slips), 2400);
  };

  return <GameFrame world="puzzle" phase="playing" labelledBy="what-changed-room">
    <TopBar title="What Changed?"><Chip>{step === 'look' ? `${items.length} things` : curtain ? `Question ${step + 1} of 2` : `${found.length} of ${total} found`}</Chip></TopBar>
    <div className="pb-play lp-wide">
      <h2 id="what-changed-room" ref={heading} tabIndex={-1} className="pb-board-title">{difficultyLabels[difficulty]} · room {number} of {ROOMS_PER_GAME}</h2>
      <Say guide={<Fox />} live><p>{say}</p></Say>
      <div className={curtain ? 'lp-room lp-shut' : 'lp-room'} role="group" aria-label={curtain ? 'The curtain is closed' : 'The room'}>
        <RoomBackdrop />
        {curtain ? <span className="lp-curtain" /> : items.map((item, i) => {
          const style = { left: `${places[item.spot][0]}%`, top: `${places[item.spot][1]}%` };
          const art = <RoomThingArt thing={item.thing} colour={roomHex[item.colour]} />;
          return step === 'look'
            ? <span key={item.spot} className="lp-thing" style={style} role="img" aria-label={nameOf(item)}>{art}</span>
            : <button key={item.spot} type="button" className={found.includes(i) ? 'lp-thing lp-found' : 'lp-thing'} style={style} aria-disabled={step === 'done' || found.includes(i)} aria-label={`${nameOf(item)}${found.includes(i) ? ', changed' : ''}`} onClick={() => tap(i)}>{art}</button>;
        })}
      </div>
      {curtain && <div className="lp-answers" role="group" aria-label="Answers">
        {room.questions[step].choices.map((choice) => <button key={choice} type="button" disabled={wrong.includes(choice)} onClick={() => answer(choice)}>
          {room.questions[step].kind === 'colour' ? <span className="lp-swatch" style={{ background: roomHex[choice as RoomItem['colour']] }} /> : <RoomThingArt thing={choice as RoomItem['thing']} colour="#fff" />}{choice}
        </button>)}
      </div>}
      {step === 'look' && <button type="button" className="gk-btn gk-go pb-start" onClick={() => { setStep(0); setSay(ask(room.questions[0])); }}>I’m ready<ArrowRight aria-hidden="true" /></button>}
      {step === 'done' && number < ROOMS_PER_GAME && <button type="button" className="gk-btn gk-go pb-start" onClick={() => enter(difficulty, number + 1)}>Next room<ArrowRight aria-hidden="true" /></button>}
    </div>
  </GameFrame>;
}
