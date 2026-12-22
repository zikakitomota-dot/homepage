'use client';

// Daily Routine Builder: tap or drag step cards onto a washing line in an order that works, help the
// cat with two small mix-ups, then peg up a routine of your own.
import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { ArrowRight, Check, House, ListChecks, RotateCcw } from 'lucide-react';
import { Cat } from '@/components/games/kit/art';
import { Chip, GameFrame, Progress, Stars, TopBar, useDragDrop } from '@/components/games/kit/kit';
import { TownLight, TownSign } from '@/components/games/town';
import { TownPicture } from '@/components/games/town-pictures';
import { useLearningSession } from '@/hooks/use-learning-session';
import { trackEvent } from '@/lib/analytics';
import { PLAN_MAX, PLAN_MIN, ROUTINE_GAME_ID, brokenRule, keepCount, partNames, partsOfDay, planChoices, routineRounds, trayFor, type PartOfDay, type Step } from '@/lib/games/daily-routine';
import { recordSticker, starsForScore } from '@/lib/games/stickers';

const baseEvent = { game: ROUTINE_GAME_ID, subject: 'life-skills', level: '1' };
const townChip = <Link href="/games/life-skills" className="gk-chip"><House aria-hidden="true" />Town</Link>;
const partPics: Record<PartOfDay, Step['pic']> = { morning: 'sun', afternoon: 'ball', bedtime: 'moon' };

/** The cards pegged on the line, with an empty numbered peg for each one still to come. */
function Line({ cards, total, onTake, dropRef, over }: { cards: readonly { key: number; step: Step }[]; total: number; onTake?: (key: number) => void; dropRef?: (el: HTMLElement | null) => void; over?: boolean }) {
  return <ol ref={dropRef} className={`tw-line${over ? ' tw-line-over' : ''}`} aria-label="Your order">
    {Array.from({ length: total }, (_, i) => {
      const card = cards[i];
      if (!card) return <li key={`empty-${i}`} className="tw-peg tw-peg-empty"><b>{i + 1}</b></li>;
      const inside = <><b>{i + 1}</b><TownPicture id={card.step.pic} /><span>{card.step.text}</span></>;
      return <li key={card.key} className="tw-peg">{onTake ? <button type="button" onClick={() => onTake(card.key)} aria-label={`${i + 1}: ${card.step.text}. Take it off the line`}>{inside}</button> : <div>{inside}</div>}</li>;
    })}
  </ol>;
}

export function DailyRoutineGame() {
  const [phase, setPhase] = useState<'intro' | 'playing' | 'plan' | 'results'>('intro');
  const [part, setPart] = useState<PartOfDay>('morning');
  const [index, setIndex] = useState(0);
  const [tray, setTray] = useState<number[]>([]);
  const [placed, setPlaced] = useState<number[]>([]);
  const [tried, setTried] = useState<number[]>([]);
  const [slip, setSlip] = useState(false);
  const [done, setDone] = useState(false);
  const [message, setMessage] = useState('');
  const [answers, setAnswers] = useState<boolean[]>([]);
  const [newLight, setNewLight] = useState(false);
  const running = useRef(false);
  const heading = useRef<HTMLHeadingElement>(null);
  const nextButton = useRef<HTMLButtonElement>(null);
  const { startLearningSession, completeLearningSession } = useLearningSession(ROUTINE_GAME_ID, { trackAchievementEvents: false });
  const rounds = routineRounds[part];
  const round = rounds[index];
  const plans = planChoices[part];
  const score = answers.filter(Boolean).length;
  const first = useRef(true);

  useEffect(() => {
    if (first.current) { first.current = false; return; }
    const target = done ? nextButton.current : heading.current;
    target?.focus({ preventScroll: true }); target?.scrollIntoView({ block: 'nearest', behavior: 'instant' });
  }, [phase, index, done]);

  const max = phase === 'plan' ? PLAN_MAX : round.kind === 'order' ? round.steps.length : 0;
  const add = (n: number) => {
    if (done || placed.includes(n) || placed.length >= max) return;
    setPlaced([...placed, n]); setMessage('');
  };
  const { drag, target: dropTarget, start: startDrag } = useDragDrop<number>((n, landed, tapped) => { if (tapped || landed === 'line') add(n); });

  const deal = (next: PartOfDay, n: number) => { setIndex(n); setTray(trayFor(routineRounds[next][n])); setPlaced([]); setTried([]); setSlip(false); setDone(false); setMessage(''); };
  const begin = (next: PartOfDay) => {
    if (running.current) return;
    running.current = true;
    setPart(next); setAnswers([]); deal(next, 0); setPhase('playing');
    startLearningSession({ mode: next }); trackEvent('game_started', { ...baseEvent, mode: next });
  };
  const solved = (text: string) => { setDone(true); setMessage(text); setAnswers([...answers, !slip]); };

  const check = () => {
    if (done || round.kind !== 'order' || placed.length < round.steps.length) return;
    const broken = brokenRule(round, placed);
    if (!broken) return solved(round.flexible ?? 'That order works!');
    setSlip(true); setMessage(broken.why); setPlaced(placed.slice(0, keepCount(placed, broken)));
  };
  const pick = (n: number) => {
    if (done || round.kind !== 'fix' || tried.includes(n)) return;
    if (n === round.answer) return solved(round.why);
    setSlip(true); setTried([...tried, n]); setMessage('Good try. Would that fix the problem?');
  };
  const next = () => {
    if (!done) return;
    if (index + 1 < rounds.length) return deal(part, index + 1);
    setPlaced([]); setDone(false); setMessage(''); setPhase('plan');
  };
  const finish = () => {
    if (!running.current || placed.length < PLAN_MIN) return;
    running.current = false;
    completeLearningSession(score, rounds.length);
    setNewLight(recordSticker('life-skills', ROUTINE_GAME_ID, starsForScore(score, rounds.length)).isNew);
    trackEvent('game_completed', { ...baseEvent, mode: part });
    setPhase('results');
  };

  const partButtons = (label: string) => <div className="tw-parts" role="group" aria-label={label}>{partsOfDay.map((name) => <button key={name} type="button" data-part={name} className="tw-choice" onClick={() => begin(name)}><TownPicture id={partPics[name]} />{partNames[name]}</button>)}</div>;

  if (phase === 'intro') return <GameFrame world="town" phase="intro" labelledBy="routine-title">
    <TopBar title="Daily Routine Builder">{townChip}</TopBar>
    <div className="tw-intro">
      <TownSign icon={<ListChecks aria-hidden="true" />} title="Daily Routine Builder" titleId="routine-title" headingRef={heading} detail="The home · no timer" />
      <div className="gk-guide"><Cat /><div className="gk-say"><p>I get my day muddled up. Can you help me? Pick a part of the day.</p></div></div>
      {partButtons('Pick a part of the day')}
    </div>
  </GameFrame>;

  if (phase === 'results') return <GameFrame world="town" phase="results" labelledBy="routine-results">
    <TopBar title="Daily Routine Builder">{townChip}</TopBar>
    <div className="gk-center">
      <TownLight slug={ROUTINE_GAME_ID} isNew={newLight} />
      <h2 id="routine-results" ref={heading} tabIndex={-1} className="tw-heading">Your {partNames[part].toLowerCase()} plan</h2>
      <Stars count={starsForScore(score, rounds.length)} big />
      <Line cards={placed.map((n) => ({ key: n, step: plans[n] }))} total={placed.length} />
      <p className="tw-score"><strong>{score}</strong> of {rounds.length} right the first time.</p>
      <h3 className="tw-legend">Play again</h3>
      {partButtons('Play again')}
      <nav aria-label="Continue learning" className="tw-links"><Link href="/games/life-skills/needs-vs-wants" className="tw-link">Play Needs vs Wants</Link><Link href="/games/life-skills" className="tw-link">Back to town</Link></nav>
    </div>
  </GameFrame>;

  if (phase === 'plan') return <GameFrame world="town" phase="playing" labelledBy="routine-question" attrs={{ 'data-round': 'plan' }}>
    <TopBar title="Daily Routine Builder"><Chip>My plan</Chip></TopBar>
    <div className="tw-play">
      <Progress results={answers} current={rounds.length} total={rounds.length} />
      <h2 id="routine-question" ref={heading} tabIndex={-1} className="tw-heading">Now make your own {partNames[part].toLowerCase()}</h2>
      <div className="gk-guide"><Cat /><div className="gk-say"><p>Pick {PLAN_MIN} to {PLAN_MAX} cards, in any order you like. It is your plan!</p></div></div>
      <Line cards={placed.map((n) => ({ key: n, step: plans[n] }))} total={PLAN_MAX} onTake={(n) => setPlaced(placed.filter((v) => v !== n))} dropRef={dropTarget('line')} over={drag?.moved && drag.over === 'line'} />
      <div className="tw-cards">{plans.map((step, n) => placed.includes(n) ? null : <button key={step.text} type="button" className="tw-card" disabled={placed.length >= PLAN_MAX} onPointerDown={startDrag(n)} onClick={(event) => { if (event.detail === 0) add(n); }}><TownPicture id={step.pic} />{step.text}</button>)}</div>
      {drag?.moved && <span className="tw-ghost tw-card" style={{ left: drag.x, top: drag.y }}><TownPicture id={plans[drag.item].pic} />{plans[drag.item].text}</span>}
      <button type="button" onClick={finish} disabled={placed.length < PLAN_MIN} className="gk-btn gk-go tw-start"><Check aria-hidden="true" />This is my plan</button>
    </div>
  </GameFrame>;

  return <GameFrame world="town" phase="playing" labelledBy="routine-question" attrs={{ 'data-round': round.id, 'data-kind': round.kind }}>
    <TopBar title="Daily Routine Builder"><Chip label={`Job ${index + 1} of ${rounds.length}`}>{index + 1}/{rounds.length}</Chip></TopBar>
    <div className="tw-play">
      <Progress results={answers} current={index} total={rounds.length} />
      {round.kind === 'order' ? <>
        <h2 id="routine-question" ref={heading} tabIndex={-1} className="tw-heading">{round.title}</h2>
        <Line cards={placed.map((n) => ({ key: n, step: round.steps[n] }))} total={round.steps.length} onTake={done ? undefined : (n) => { setPlaced(placed.filter((v) => v !== n)); setMessage(''); }} dropRef={dropTarget('line')} over={drag?.moved && drag.over === 'line'} />
        {!done && placed.length < round.steps.length && <div className="tw-cards">{tray.map((n) => placed.includes(n) ? null : <button key={n} type="button" data-step={n} className="tw-card" onPointerDown={startDrag(n)} onClick={(event) => { if (event.detail === 0) add(n); }}><TownPicture id={round.steps[n].pic} />{round.steps[n].text}</button>)}</div>}
        {drag?.moved && <span className="tw-ghost tw-card" style={{ left: drag.x, top: drag.y }}><TownPicture id={round.steps[drag.item].pic} />{round.steps[drag.item].text}</span>}
        <div className="gk-guide"><Cat /><div className="gk-say" role="status" aria-live="polite"><p>{message || (placed.length === round.steps.length ? 'Is this the right order?' : placed.length ? 'What comes next?' : 'What do I do first? Tap a card.')}</p></div></div>
        {!done && placed.length === round.steps.length && <button type="button" onClick={check} className="gk-btn gk-go tw-start"><Check aria-hidden="true" />Check my order</button>}
      </> : <>
        <div className="gk-guide"><Cat /><div className="gk-say"><p>{round.story}</p></div></div>
        <h2 id="routine-question" ref={heading} tabIndex={-1} className="tw-heading">{round.question}</h2>
        <div className="tw-cards tw-cards-3">{tray.map((n) => <button key={n} type="button" data-step={n} disabled={done || tried.includes(n)} onClick={() => pick(n)} className={`tw-card${done && n === round.answer ? ' tw-right' : ''}${tried.includes(n) ? ' tw-tried' : ''}`}><TownPicture id={round.choices[n].pic} />{round.choices[n].text}</button>)}</div>
        <p className="tw-status" role="status" aria-live="polite">{message}</p>
      </>}
      {done && <button type="button" ref={nextButton} onClick={next} className="gk-btn gk-go tw-start">{index + 1 < rounds.length ? 'Next' : 'Make my own plan'}<ArrowRight aria-hidden="true" /></button>}
      {round.kind === 'order' && !done && placed.length > 0 && <button type="button" onClick={() => { setPlaced([]); setMessage(''); }} className="tw-again"><RotateCcw aria-hidden="true" />Start this one again</button>}
    </div>
  </GameFrame>;
}
