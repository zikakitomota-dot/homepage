'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { ArrowRight, Check, Clock3, House, RotateCcw, X } from 'lucide-react';
import { Cat } from '@/components/games/kit/art';
import { Chip, GameFrame, Progress, Stars, TopBar } from '@/components/games/kit/kit';
import { TownLight, TownSign } from '@/components/games/town';
import { useLearningSession } from '@/hooks/use-learning-session';
import { trackEvent } from '@/lib/analytics';
import { createSessionId } from '@/lib/games/learning-journey';
import { recordSticker, starsForScore } from '@/lib/games/stickers';
import {
  adjustClockTime,
  clockAngles,
  describeClockHands,
  formatClockTime,
  generateTimeSession,
  initialClockSetting,
  isSameClockTime,
  TIME_GAME_ID,
  timeMechanicLabels,
  timeStageLabels,
  type ClockTime,
  type TimeChallenge,
  type TimeSessionMode,
} from '@/lib/games/time-detective';

const baseEvent = { game: TIME_GAME_ID, subject: 'life-skills', level: '1' };
const townChip = <Link href="/games/life-skills" className="gk-chip"><House aria-hidden="true" />Town</Link>;

export function TimeDetectiveGame() {
  const [phase, setPhase] = useState<'intro' | 'playing' | 'results'>('intro');
  const [mode, setMode] = useState<TimeSessionMode>('intro');
  const [challenges, setChallenges] = useState<TimeChallenge[]>([]);
  const [index, setIndex] = useState(0);
  const [answers, setAnswers] = useState<boolean[]>([]);
  const [selectedChoice, setSelectedChoice] = useState<string | null>(null);
  const [setting, setSetting] = useState<ClockTime>({ hour: 12, minute: 0 });
  const [submittedTime, setSubmittedTime] = useState<ClockTime | null>(null);
  const [newLight, setNewLight] = useState(false);
  const running = useRef(false);
  const completed = useRef(false);
  const questionHeading = useRef<HTMLHeadingElement>(null);
  const nextButton = useRef<HTMLButtonElement>(null);
  const resultsHeading = useRef<HTMLHeadingElement>(null);
  const { startLearningSession, completeLearningSession } = useLearningSession(TIME_GAME_ID, { trackAchievementEvents: false });
  const challenge = challenges[index];
  const answered = selectedChoice !== null || submittedTime !== null;
  const score = answers.filter(Boolean).length;
  const correct = challenge ? challenge.interaction === 'set'
    ? submittedTime !== null && isSameClockTime(submittedTime, challenge.answer)
    : selectedChoice === challenge.correctChoiceId : false;

  useEffect(() => {
    const target = phase === 'results' ? resultsHeading.current : phase === 'playing' ? answered ? nextButton.current : questionHeading.current : null;
    target?.focus({ preventScroll: true });
    target?.scrollIntoView({ block: 'nearest', behavior: 'instant' });
  }, [phase, index, answered]);

  const start = () => {
    if (running.current) return;
    const session = generateTimeSession(createSessionId(), mode);
    running.current = true; completed.current = false;
    setChallenges(session); setIndex(0); setAnswers([]); setSelectedChoice(null); setSubmittedTime(null);
    setSetting(initialClockSetting(session[0].answer)); setPhase('playing'); startLearningSession();
    trackEvent('game_started', { ...baseEvent, mode });
  };

  const choose = (id: string) => {
    if (answered || challenge.interaction !== 'choice' || !challenge.choices.some(choice => choice.id === id)) return;
    setSelectedChoice(id); setAnswers(current => [...current, id === challenge.correctChoiceId]);
  };

  const submitClock = () => {
    if (answered || challenge.interaction !== 'set') return;
    setSubmittedTime(setting); setAnswers(current => [...current, isSameClockTime(setting, challenge.answer)]);
  };

  const next = () => {
    if (!answered || completed.current) return;
    if (index === 9) {
      completed.current = true; running.current = false;
      completeLearningSession(score, 10); setPhase('results');
      setNewLight(recordSticker('life-skills', 'time-detective', starsForScore(score, 10)).isNew);
      trackEvent('game_completed', { ...baseEvent, mode });
      return;
    }
    const following = challenges[index + 1];
    setSelectedChoice(null); setSubmittedTime(null); setSetting(initialClockSetting(following.answer)); setIndex(current => current + 1);
  };

  if (phase === 'intro') return <GameFrame world="town" phase="intro" labelledBy="time-welcome" attrs={{ 'data-time-phase': 'intro' }}>
    <TopBar title="Time Detective">{townChip}</TopBar>
    <div className="tw-intro">
      <TownSign icon={<Clock3 aria-hidden="true" />} title="Ready, Time Detective?" titleId="time-welcome" detail="The clock tower · 10 challenges · no timer" />
      <div className="gk-guide"><Cat /><div className="gk-say"><p>Use the short hour hand and the long minute hand to read, match and set clocks. Each session has ten challenges and all four activity types. There is no countdown or penalty.</p></div></div>
      <fieldset className="tw-fieldset"><legend className="tw-legend">Choose a Level 1 starting point</legend><div className="tw-grid">
        <ModeButton selected={mode === 'intro'} onClick={() => setMode('intro')} title="Start with the basics" description="Whole hours and half hours, with all four activities." />
        <ModeButton selected={mode === 'full'} onClick={() => setMode('full')} title="Full Level 1 practice" description="Whole, half, quarter and five-minute times in a gentle progression." />
      </div></fieldset>
      <div className="tw-panel tw-two"><div className="tw-tower tw-tower-small"><div className="tw-tower-face"><ClockFace time={{ hour: 4, minute: 30 }} label="Example clock. The shorter hour hand is halfway between 4 and 5. The longer minute hand points to 6." /></div></div><div><h3 className="tw-heading">Two hands, two jobs</h3><ul><li><strong>Short hand:</strong> shows the hour and moves gradually towards the next number.</li><li><strong>Long hand:</strong> shows minutes. Each number is five minutes.</li></ul></div></div>
      <button type="button" onClick={start} className="gk-btn gk-go tw-start">Start detective session<ArrowRight aria-hidden="true" /></button>
      <p className="tw-small">Use Tab to reach controls. Sliders work with arrow keys, and every clock-setting control also has a large step button for touch. Your completed score stays in My Learning Journey on this browser.</p>
    </div>
  </GameFrame>;

  if (phase === 'results') return <GameFrame world="town" phase="results" labelledBy="time-results" attrs={{ 'data-time-phase': 'results' }}>
    <TopBar title="Time Detective">{townChip}</TopBar>
    <div className="gk-center">
      <TownLight slug="time-detective" isNew={newLight} />
      <h2 id="time-results" ref={resultsHeading} tabIndex={-1} className="tw-heading">Detective session complete</h2>
      <Stars count={starsForScore(score, 10)} big />
      <p className="tw-score">You solved <strong>{score}</strong> of 10 time challenges.</p>
      <p className="tw-message">The hands become easier to follow with practice. Your score records this session; it is not a race or a formal assessment.</p>
      <h3 className="tw-legend">Skills you practised</h3><ul className="tw-skills">{Object.values(timeMechanicLabels).map(label => <li key={label}>{label}</li>)}</ul>
      <div className="tw-actions"><button type="button" onClick={start} className="gk-btn gk-go"><RotateCcw aria-hidden="true" />Play a new session</button><Link href="/games/life-skills" className="gk-btn gk-soft">Back to town</Link></div>
      <nav aria-label="Continue learning" className="tw-links"><Link href="/games/my-learning-journey" className="tw-link">My Learning Journey</Link><Link href="/games/math" className="tw-link">Explore Mathematics</Link></nav>
    </div>
  </GameFrame>;

  return <GameFrame world="town" phase="playing" labelledBy="time-question" attrs={{ 'data-time-phase': 'playing', 'data-challenge-id': challenge.id, 'data-mechanic': challenge.mechanic, 'data-stage': challenge.stage }}>
    <TopBar title="Time Detective"><Chip label={`Challenge ${index + 1} of 10`}>{index + 1}/10</Chip><Chip>Score {score}</Chip></TopBar>
    <div className="tw-play">
      <Progress results={answers} current={index} total={10} />
      <div className="tw-panel">
        <p className="tw-kind">{timeMechanicLabels[challenge.mechanic]} · {timeStageLabels[challenge.stage]}</p>
        <h2 id="time-question" ref={questionHeading} tabIndex={-1} className="tw-heading">{challenge.prompt}</h2>
        <p id="time-instruction" className="tw-text">{challenge.instruction}</p>
      </div>
      {challenge.mechanic === 'read' && <div className="tw-tower"><div className="tw-tower-face"><ClockFace time={challenge.answer} label={describeClockHands(challenge.answer)} /></div></div>}
      {challenge.interaction === 'set' ? <ClockSetter value={setting} onChange={setSetting} disabled={answered} /> : <fieldset className="tw-fieldset" aria-describedby="time-instruction"><legend className="tw-legend">{challenge.mechanic === 'read' ? 'Choose the digital time' : 'Choose the matching clock'}</legend><div className={`tw-grid ${challenge.mechanic === 'read' ? '' : 'tw-grid-4'}`}>{challenge.choices.map((choice, choiceIndex) => {
        const right = answered && choice.id === challenge.correctChoiceId; const wrong = selectedChoice === choice.id && !right;
        return <button key={choice.id} type="button" disabled={answered} aria-pressed={selectedChoice === choice.id} aria-label={challenge.mechanic === 'read' ? `Choose ${formatClockTime(choice.time)}` : `Clock option ${choiceIndex + 1}. ${describeClockHands(choice.time)}`} onClick={() => choose(choice.id)} className={`tw-choice motion-safe:transition-shadow ${right ? 'tw-right' : wrong ? 'tw-wrong' : ''}`}>{challenge.mechanic === 'read' ? <span className="tw-big">{formatClockTime(choice.time)}</span> : <ClockFace time={choice.time} decorative compact />}{right && <span className="tw-tag"><Check aria-hidden="true" />Correct clock</span>}{wrong && <span className="tw-tag"><X aria-hidden="true" />Your choice</span>}</button>;
      })}</div></fieldset>}
      {challenge.interaction === 'set' && <button type="button" onClick={submitClock} disabled={answered} className="gk-btn gk-go tw-start">Check my clock</button>}
      <div role="status" aria-live="polite" aria-atomic="true">{answered && <div className="gk-guide"><Cat /><div className="gk-say"><p>{correct ? '✓ That time matches!' : 'Good try. Follow both hands.'}</p>{submittedTime && !correct && <p>Your clock showed {formatClockTime(submittedTime)}.</p>}<p>{challenge.explanation}</p></div></div>}</div>
      {answered && <button type="button" ref={nextButton} onClick={next} className="gk-btn gk-go tw-start">{index === 9 ? 'See results' : 'Next challenge'}<ArrowRight aria-hidden="true" /></button>}
    </div>
  </GameFrame>;
}

function ModeButton({ selected, onClick, title, description }: { selected: boolean; onClick: () => void; title: string; description: string }) {
  return <button type="button" aria-pressed={selected} onClick={onClick} className="tw-choice tw-option"><strong>{title}</strong><span>{description}</span></button>;
}

function ClockSetter({ value, onChange, disabled }: { value: ClockTime; onChange: (value: ClockTime) => void; disabled: boolean }) {
  return <div className="tw-panel"><fieldset className="tw-fieldset"><legend className="tw-legend">Set your clock</legend><div className="tw-tower"><div className="tw-tower-face"><ClockFace time={value} label={`Adjustable clock currently showing ${formatClockTime(value)}. ${describeClockHands(value)}`} /></div></div><div className="tw-setter">
    <ClockControl label="Hour" value={value.hour} min={1} max={12} step={1} disabled={disabled} valueText={`${value.hour} o'clock hour position`} onSlider={hour => onChange({ ...value, hour })} onDown={() => onChange(adjustClockTime(value, 'hour', -1))} onUp={() => onChange(adjustClockTime(value, 'hour', 1))} />
    <ClockControl label="Minute" value={value.minute} min={0} max={55} step={5} disabled={disabled} valueText={`${value.minute} minutes`} onSlider={minute => onChange({ ...value, minute })} onDown={() => onChange(adjustClockTime(value, 'minute', -5))} onUp={() => onChange(adjustClockTime(value, 'minute', 5))} />
  </div><p className="tw-readout" aria-live="polite">Your clock: {formatClockTime(value)}</p></fieldset></div>;
}

function ClockControl({ label, value, min, max, step, disabled, valueText, onSlider, onDown, onUp }: { label: string; value: number; min: number; max: number; step: number; disabled: boolean; valueText: string; onSlider: (value: number) => void; onDown: () => void; onUp: () => void }) {
  const id = `time-${label.toLowerCase()}`;
  return <div className="tw-control"><label htmlFor={id}>{label}: {String(value).padStart(2, '0')}</label><input id={id} type="range" min={min} max={max} step={step} value={value} disabled={disabled} aria-valuetext={valueText} onChange={event => onSlider(Number(event.target.value))} className="tw-range" /><div className="tw-steps"><button type="button" disabled={disabled} onClick={onDown} className="tw-mini" aria-label={`Decrease ${label.toLowerCase()} by ${step}`}>− {step}</button><button type="button" disabled={disabled} onClick={onUp} className="tw-mini" aria-label={`Increase ${label.toLowerCase()} by ${step}`}>+ {step}</button></div></div>;
}

export function ClockFace({ time, label, decorative = false, compact = false }: { time: ClockTime; label?: string; decorative?: boolean; compact?: boolean }) {
  const angles = clockAngles(time);
  return <svg viewBox="0 0 200 200" className={`mx-auto block ${compact ? 'h-auto w-full max-w-32' : 'h-auto w-full max-w-56'}`} role={decorative ? undefined : 'img'} aria-hidden={decorative || undefined} aria-label={decorative ? undefined : label} focusable="false">
    <circle cx="100" cy="100" r="94" fill="white" stroke="#a3361a" strokeWidth="5" />
    {Array.from({ length: 60 }, (_, index) => { const angle = index * 6; const major = index % 5 === 0; return <line key={index} x1="100" y1={major ? 14 : 10} x2="100" y2={major ? 23 : 16} stroke={major ? '#a3361a' : '#f2b98f'} strokeWidth={major ? 3 : 1.5} transform={`rotate(${angle} 100 100)`} />; })}
    {Array.from({ length: 12 }, (_, index) => { const number = index + 1; const radians = number * Math.PI / 6; const x = 100 + 72 * Math.sin(radians); const y = 106 - 72 * Math.cos(radians); return <text key={number} x={x} y={y} textAnchor="middle" fontSize="15" fontWeight="700" fill="#1b2a3a">{number}</text>; })}
    <line x1="100" y1="105" x2="100" y2="58" stroke="#1b2a3a" strokeWidth="8" strokeLinecap="round" transform={`rotate(${angles.hour} 100 100)`} />
    <line x1="100" y1="108" x2="100" y2="31" stroke="#a3361a" strokeWidth="5" strokeLinecap="round" transform={`rotate(${angles.minute} 100 100)`} />
    <circle cx="100" cy="100" r="7" fill="#1b2a3a" /><circle cx="100" cy="100" r="3" fill="#fbf1e3" />
  </svg>;
}
