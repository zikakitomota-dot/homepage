'use client';

import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { ArrowRight, Check, RotateCcw, X } from 'lucide-react';
import { Chip, GameFrame, Stars, TopBar } from '@/components/games/kit/kit';
import { BoltSays, WorkshopBuilt, WorkshopSign } from '@/components/games/workshop';
import { recordSticker, starsForScore } from '@/lib/games/stickers';
import { useLearningSession } from '@/hooks/use-learning-session';
import { trackEvent } from '@/lib/analytics';
import { createSessionId } from '@/lib/games/learning-journey';
import { NUMBER_SENSE_GAME_ID, generateNumberSenseSession, isNumberSenseAnswerCorrect, numberLinePosition, numberSenseLabels, numberSenseModeLabels, type NumberSenseAnswer, type NumberSenseChallenge, type NumberSenseMode, type LineChallenge } from '@/lib/games/number-sense';

const tile = 'ws-choice min-h-[44px]';
const primary = 'gk-btn gk-go';
const soft = 'gk-btn gk-soft';

export function NumberSenseGame() {
  const [phase, setPhase] = useState<'intro' | 'playing' | 'results'>('intro');
  const [mode, setMode] = useState<NumberSenseMode>('intro');
  const [questions, setQuestions] = useState<NumberSenseChallenge[]>([]);
  const [index, setIndex] = useState(0);
  const [answers, setAnswers] = useState<boolean[]>([]);
  const [arrangement, setArrangement] = useState<number[]>([]);
  const [lineChoice, setLineChoice] = useState('');
  const [newToy, setNewToy] = useState(false);
  const running = useRef(false);
  const answerLocked = useRef(false);
  const advancing = useRef(false);
  const finished = useRef(false);
  const heading = useRef<HTMLHeadingElement>(null);
  const nextButton = useRef<HTMLButtonElement>(null);
  const { startLearningSession, completeLearningSession } = useLearningSession(NUMBER_SENSE_GAME_ID, { trackAchievementEvents: false });
  const question = questions[index];
  const answered = answers[index] !== undefined;
  const score = answers.filter(Boolean).length;

  useEffect(() => {
    advancing.current = false;
    const target = answered && phase === 'playing' ? nextButton.current : heading.current;
    target?.focus({preventScroll:true});
    target?.scrollIntoView({block:'nearest',behavior:'instant'});
  }, [phase,index,answered]);

  const start = () => {
    if (running.current) return;
    running.current = true; finished.current = false; answerLocked.current = false;
    setQuestions(generateNumberSenseSession(mode,createSessionId()));
    setIndex(0); setAnswers([]); setArrangement([]); setLineChoice(''); setPhase('playing');
    startLearningSession({mode});
    trackEvent('game_started',{game:NUMBER_SENSE_GAME_ID,subject:'mathematics',level:'1',mode});
  };
  const submit = (answer: NumberSenseAnswer) => {
    if (!running.current || answerLocked.current || !question) return;
    answerLocked.current = true;
    setAnswers(current=>[...current,isNumberSenseAnswerCorrect(question,answer)]);
  };
  const next = () => {
    if (!answered || advancing.current || finished.current) return;
    advancing.current = true;
    if (index === 9) {
      finished.current = true; running.current = false;
      completeLearningSession(score,10); setPhase('results');
      setNewToy(recordSticker('maths',NUMBER_SENSE_GAME_ID,starsForScore(score,10)).isNew);
      trackEvent('game_completed',{game:NUMBER_SENSE_GAME_ID,subject:'mathematics',level:'1',mode});
    } else {
      answerLocked.current = false; setArrangement([]); setLineChoice(''); setIndex(current=>current+1);
    }
  };

  const shelfChip = <Link href="/games/math" className="gk-chip">← Workshop</Link>;

  if (phase === 'intro') return <GameFrame world="workshop" phase="intro" labelledBy="number-sense-heading" attrs={{ 'data-number-sense-phase': 'intro' }}>
    <TopBar title="Number Sense">{shelfChip}</TopBar>
    <div className="ws-intro">
      <WorkshopSign slug={NUMBER_SENSE_GAME_ID} title="Make sense of numbers" titleId="number-sense-heading" headingRef={heading} detail="Build an abacus · 10 questions · no timer" />
      <BoltSays><p>Let&apos;s build an abacus! Compare quantities, arrange number tiles, fill a counting gap and explore a number line. Take your time and revise your order.</p></BoltSays>
      <fieldset className="ws-fieldset"><legend className="ws-legend">Choose your number range</legend><div className="ws-grid">{(['intro','full'] as const).map(value=><label key={value} className="ws-choice ws-option"><input type="radio" name="number-sense-mode" value={value} checked={mode===value} onChange={()=>setMode(value)} /><strong>{numberSenseModeLabels[value]}</strong><span>{value==='intro'?'Three or four tiles · four-number sequences':'Four tiles · five-number sequences'}</span></label>)}</div></fieldset>
      <button type="button" onClick={start} className={`${primary} ws-start`}>Start Number Sense<ArrowRight aria-hidden="true" /></button>
      <p className="ws-small">Use Tab, Enter or Space. Ordering uses tap-to-place tiles, with undo and remove controls. Number lines also offer a labelled number selector. There is no timer.</p>
    </div>
  </GameFrame>;

  if (phase === 'results') return <GameFrame world="workshop" phase="results" labelledBy="number-sense-heading" attrs={{ 'data-number-sense-phase': 'results' }}>
    <TopBar title="Number Sense">{shelfChip}</TopBar>
    <div className="gk-center">
      <h2 id="number-sense-heading" ref={heading} tabIndex={-1} className="ws-heading-results">You built an abacus!</h2>
      <p className="ws-score">You solved <strong>{score}</strong> of 10 number challenges · {numberSenseModeLabels[mode]}</p>
      <Stars count={starsForScore(score,10)} big />
      <WorkshopBuilt slug={NUMBER_SENSE_GAME_ID} isNew={newToy} />
      <BoltSays><p>You compared, ordered, counted and located numbers. Your personal best in My Learning Journey combines both modes; this is practice, not a formal assessment.</p></BoltSays>
      <ul className="ws-skills">{Object.values(numberSenseLabels).map(label=><li key={label}>{label}</li>)}</ul>
      <div className="ws-actions"><button type="button" onClick={start} className={primary}><RotateCcw aria-hidden="true" />Play a new session</button><button type="button" onClick={()=>setPhase('intro')} className={soft}>Choose another range</button></div>
      <nav aria-label="Continue learning" className="ws-links"><Link href="/games/my-learning-journey" className="ws-link">My Learning Journey</Link><Link href="/games/math/shapes-and-geometry" className="ws-link">Build the shape sorter next</Link><Link href="/games/math" className="ws-link">Back to the workshop</Link></nav>
    </div>
  </GameFrame>;

  return <GameFrame world="workshop" phase="playing" labelledBy="number-sense-heading" className="min-w-0" attrs={{ 'data-number-sense-phase': 'playing', 'data-mechanic': question.mechanic, 'data-challenge-id': question.id }}>
    <TopBar title="Number Sense"><Chip label={`Question ${index+1} of 10`}>{index+1}/10</Chip><Chip>Score {score}</Chip></TopBar>
    <div className="ws-play">
      <div className="gk-progress" role="progressbar" aria-label={`Question ${index+1} of 10`} aria-valuemin={0} aria-valuemax={10} aria-valuenow={index+1}>{Array.from({length:10},(_,i)=><i key={i} className={`motion-safe:transition-colors ${i<answers.length?(answers[i]?'gk-ok':'gk-miss'):i===index?'gk-on':''}`} />)}</div>
      <div className="ws-panel ws-bench"><p className="ws-kind">{numberSenseLabels[question.mechanic]} · {numberSenseModeLabels[mode]}</p><h2 id="number-sense-heading" ref={heading} tabIndex={-1} className="ws-heading">{question.prompt}</h2></div>
      {question.mechanic==='compare' && <><div className="ws-groups">{([['Left',question.left],['Right',question.right]] as const).map(([label,count])=><div key={label} className="ws-group"><p className="ws-legend" style={{margin:0}}>{label}</p>{question.objects?<CountingGroup count={count} label={label} />:<p className="ws-group-number" aria-label={`${label} number: ${count}`}>{count}</p>}</div>)}</div><div role="group" aria-label="Choose one answer" className="ws-grid ws-grid-3">{(['left','right','equal'] as const).map(value=><button key={value} type="button" disabled={answered} className={tile} onClick={()=>submit(value)}>{value==='equal'?'Both equal':`${value==='left'?'Left':'Right'} ${question.objects?'group':'number'}`}</button>)}</div></>}
      {question.mechanic==='order' && <div className="ws-panel"><p className="ws-text">Choose tiles in order. Select a placed tile to remove it, or undo the last choice. Check only when you are happy with the whole arrangement.</p><div role="group" aria-label="Available number tiles" className="ws-grid" style={{gridTemplateColumns:`repeat(${question.numbers.length},minmax(0,1fr))`}}>{question.numbers.map(number=><button key={number} type="button" className={`${tile}${arrangement.includes(number)?' ws-used':''}`} disabled={answered||arrangement.includes(number)} onClick={()=>setArrangement(current=>current.includes(number)?current:[...current,number])} aria-label={`Place ${number}`}><span className="ws-big">{number}</span></button>)}</div><ol aria-label="Your number order" className="ws-slots" style={{gridTemplateColumns:`repeat(${question.numbers.length},minmax(0,1fr))`}}>{question.numbers.map((_,position)=><li key={position} className="min-w-0">{arrangement[position]!==undefined?<button type="button" className={`${tile} ws-placed`} style={{width:'100%'}} disabled={answered} onClick={()=>setArrangement(current=>current.filter((__,i)=>i!==position))} aria-label={`Remove ${arrangement[position]} from position ${position+1}`}><span className="ws-big">{arrangement[position]}</span></button>:<span className="ws-slot" aria-label={`Position ${position+1}, empty`}>{position+1}</span>}</li>)}</ol><p role="status" aria-live="polite" className="ws-small">Your order: {arrangement.length?arrangement.join(', '):'no tiles placed'}</p><div className="ws-actions"><button type="button" className={soft} disabled={answered||!arrangement.length} onClick={()=>setArrangement(current=>current.slice(0,-1))}>Undo last</button><button type="button" className={soft} disabled={answered||!arrangement.length} onClick={()=>setArrangement([])}>Clear order</button><button type="button" className={primary} disabled={answered||arrangement.length!==question.numbers.length} onClick={()=>submit(arrangement)}>Check order</button></div></div>}
      {question.mechanic==='missing' && <div className="ws-panel"><p className="ws-small">Count {question.step===1?'forwards':'backwards'} in ones.</p><ol aria-label="Counting sequence" className="ws-seq">{question.sequence.map((value,position)=><li key={position} className={position===question.blank?'ws-gap':undefined} aria-label={position===question.blank?'Missing number':String(value)}>{position===question.blank?'?':value}</li>)}</ol><div role="group" aria-label="Choose the missing number" className="ws-grid">{question.choices.map(number=><button key={number} type="button" className={tile} disabled={answered} onClick={()=>submit(number)}><span className="ws-big">{number}</span></button>)}</div></div>}
      {question.mechanic==='line' && <div className="ws-panel"><NumberLine question={question} disabled={answered} onSelect={submit} /><label htmlFor="number-line-choice" className="ws-legend" style={{margin:0}}>Or choose a number here</label><div className="ws-row"><select id="number-line-choice" value={lineChoice} onChange={event=>setLineChoice(event.target.value)} disabled={answered} className="ws-select"><option value="">Choose a number</option>{Array.from({length:question.maximum+1},(_,number)=><option key={number} value={number}>{number}</option>)}</select><button type="button" className={primary} disabled={answered||lineChoice===''} onClick={()=>submit(Number(lineChoice))}>Check number</button></div></div>}
      <div role="status" aria-live="polite" aria-atomic="true">{answered&&<BoltSays><p>{answers[index]?<Check className="mr-1 inline h-5 w-5" aria-hidden="true" />:<X className="mr-1 inline h-5 w-5" aria-hidden="true" />}{answers[index]?'That number clue matches!':'Good try. Read the number clue below.'}</p><p>{question.explanation}</p></BoltSays>}</div>
      {answered&&<button type="button" ref={nextButton} onClick={next} className={`${primary} ws-next`} style={{scrollMarginTop:96}}>{index===9?'See results':'Next question'}<ArrowRight aria-hidden="true" /></button>}
    </div>
  </GameFrame>;
}

function CountingGroup({count,label}:{count:number;label:string}) {
  return <div role="img" aria-label={`${label} group: ${count} counters`} className="mx-auto w-full max-w-[180px]">{count===0?<p className="flex min-h-[64px] items-center justify-center text-lg font-semibold">0 · Empty</p>:<svg viewBox={`0 0 150 ${Math.ceil(count/5)*30}`} className="w-full" aria-hidden="true" focusable="false">{Array.from({length:count},(_,i)=><rect key={i} x={4+i%5*30} y={4+Math.floor(i/5)*30} width="22" height="22" rx="4" fill="#ffce00" stroke="#1a1a1a" strokeWidth="2" />)}</svg>}</div>;
}

function NumberLine({question:q,disabled,onSelect}:{question:LineChallenge;disabled:boolean;onSelect:(answer:number)=>void}) {
  const width=(q.maximum+1)*48;
  const hint=q.target===0?'The marked tick is the left endpoint, before 1.':q.target===q.maximum?`The marked tick is the right endpoint, after ${q.maximum-1}.`:`The marked tick is between ${q.target-1} and ${q.target+1}.`;
  return <div className="min-w-0"><p id="number-line-instructions" className="ws-small">Each tick is one equal step. Scroll sideways to see the whole line. {q.task==='find'?'Choose a numbered tick, or use the selector below.':'The ring marks the missing label. Use its neighbours to find the number.'}</p>{q.task==='identify'&&<p className="sr-only">{hint}</p>}<div role="region" aria-label="Number line, scroll sideways" aria-describedby="number-line-instructions" tabIndex={0} className="ws-line" style={{marginTop:10}}><div className="relative h-[112px]" style={{width}}><svg viewBox={`0 0 ${width} 112`} className="absolute inset-0 h-full w-full" aria-hidden="true" focusable="false"><line x1="24" x2={width-24} y1="42" y2="42" stroke="#1a1a1a" strokeWidth="3" />{Array.from({length:q.maximum+1},(_,number)=>{const x=24+numberLinePosition(number,q.maximum)*(width-48);return <g key={number}><line x1={x} x2={x} y1="34" y2="50" stroke="#1a1a1a" strokeWidth="2" />{q.task==='identify'&&number===q.target&&<circle cx={x} cy="42" r="14" fill="#ffce00" stroke="#1a1a1a" strokeWidth="4" />}</g>;})}</svg><div className="absolute inset-x-0 top-[56px] grid" style={{gridTemplateColumns:`repeat(${q.maximum+1},48px)`}}>{Array.from({length:q.maximum+1},(_,number)=>q.task==='find'?<button key={number} type="button" disabled={disabled} onClick={()=>onSelect(number)} className="ws-tick" style={{minWidth:0,margin:'0 3px'}} aria-label={`Select tick ${number}`}>{number}</button>:<span key={number} className="flex h-[48px] items-center justify-center text-lg font-bold" aria-label={number===q.target?'Marked tick, unknown number':String(number)}>{number===q.target?'?':number}</span>)}</div></div></div></div>;
}
