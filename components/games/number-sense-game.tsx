'use client';

import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { ArrowRight, Check, Hash, RotateCcw, Trophy, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useLearningSession } from '@/hooks/use-learning-session';
import { trackEvent } from '@/lib/analytics';
import { createSessionId } from '@/lib/games/learning-journey';
import { NUMBER_SENSE_GAME_ID, generateNumberSenseSession, isNumberSenseAnswerCorrect, numberLinePosition, numberSenseLabels, numberSenseModeLabels, type NumberSenseAnswer, type NumberSenseChallenge, type NumberSenseMode, type LineChallenge } from '@/lib/games/number-sense';

const focus = 'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-700 focus-visible:ring-offset-2';
const tile = `min-h-[48px] min-w-0 rounded-xl border-2 border-rose-200 bg-white px-3 py-3 text-lg font-bold hover:border-rose-700 hover:bg-rose-50 disabled:cursor-default disabled:opacity-60 ${focus}`;
const primary = 'min-h-[44px] shrink-0 scroll-mt-24 bg-rose-700 hover:bg-rose-800';

export function NumberSenseGame() {
  const [phase, setPhase] = useState<'intro' | 'playing' | 'results'>('intro');
  const [mode, setMode] = useState<NumberSenseMode>('intro');
  const [questions, setQuestions] = useState<NumberSenseChallenge[]>([]);
  const [index, setIndex] = useState(0);
  const [answers, setAnswers] = useState<boolean[]>([]);
  const [arrangement, setArrangement] = useState<number[]>([]);
  const [lineChoice, setLineChoice] = useState('');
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
      trackEvent('game_completed',{game:NUMBER_SENSE_GAME_ID,subject:'mathematics',level:'1',mode});
    } else {
      answerLocked.current = false; setArrangement([]); setLineChoice(''); setIndex(current=>current+1);
    }
  };

  if (phase === 'intro') return <section aria-labelledby="number-sense-heading" data-number-sense-phase="intro" data-game-phase="intro" className="mx-auto max-w-3xl rounded-3xl border border-rose-200 bg-white p-5 shadow-sm sm:p-8">
    <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-rose-100 text-rose-800"><Hash className="h-8 w-8" aria-hidden="true" /></span>
    
    <h2 id="number-sense-heading" ref={heading} tabIndex={-1} className="mt-2 scroll-mt-24 text-3xl font-extrabold outline-none">Make sense of numbers</h2>
    <p className="mt-4 leading-7">Compare quantities, arrange number tiles, fill a counting gap and explore a number line. Every session has ten questions, with time to think and revise your order.</p>
    <fieldset className="mt-6"><legend className="font-bold">Choose your number range</legend><div className="mt-3 grid gap-3 sm:grid-cols-2">{(['intro','full'] as const).map(value=><label key={value} className={`flex min-h-[64px] cursor-pointer items-center gap-3 rounded-xl border-2 p-4 ${mode===value?'border-rose-700 bg-rose-50':'border-border'}`}><input type="radio" name="number-sense-mode" value={value} checked={mode===value} onChange={()=>setMode(value)} className={`h-5 w-5 accent-rose-700 ${focus}`} /><span><strong className="block">{numberSenseModeLabels[value]}</strong><span className="text-sm text-muted-foreground">{value==='intro'?'Three or four tiles · four-number sequences':'Four tiles · five-number sequences'}</span></span></label>)}</div></fieldset>
    <Button onClick={start} className={`mt-7 w-full sm:w-auto ${primary}`}>Start Number Sense<ArrowRight className="ml-2 h-5 w-5" aria-hidden="true" /></Button>
    <p className="mt-4 text-sm leading-6 text-muted-foreground">Use Tab, Enter or Space. Ordering uses tap-to-place tiles, with undo and remove controls. Number lines also offer a labelled number selector. There is no timer.</p>
  </section>;

  if (phase === 'results') return <section aria-labelledby="number-sense-heading" data-number-sense-phase="results" className="mx-auto max-w-3xl rounded-3xl border border-rose-200 bg-white p-5 shadow-sm sm:p-8">
    <Trophy className="h-12 w-12 text-rose-700" aria-hidden="true" /><h2 id="number-sense-heading" ref={heading} tabIndex={-1} className="mt-4 scroll-mt-24 text-3xl font-extrabold outline-none">Number Sense session complete</h2>
    <p className="mt-4 text-2xl font-bold">You solved {score} of 10 number challenges.</p><p className="mt-3 font-semibold text-rose-800">{numberSenseModeLabels[mode]}</p><p className="mt-3 leading-7">You compared, ordered, counted and located numbers. Your personal best in My Learning Journey combines both modes; this is practice, not a formal assessment.</p>
    <ul className="mt-5 grid gap-2 sm:grid-cols-2">{Object.values(numberSenseLabels).map(label=><li key={label} className="rounded-lg bg-rose-50 p-3">{label}</li>)}</ul>
    <div className="mt-6 flex flex-wrap gap-3"><Button onClick={start} className={primary}><RotateCcw className="mr-2 h-5 w-5" aria-hidden="true" />Play a new session</Button><Button variant="outline" onClick={()=>setPhase('intro')} className="min-h-[44px]">Choose another range</Button></div>
    <nav aria-label="Continue learning" className="mt-5 flex flex-wrap gap-4"><Link href="/games/my-learning-journey" className={`inline-flex min-h-[44px] items-center rounded font-bold text-rose-800 underline ${focus}`}>My Learning Journey</Link><Link href="/games/math/shapes-and-geometry" className={`inline-flex min-h-[44px] items-center rounded font-bold text-rose-800 underline ${focus}`}>Try Shapes &amp; Geometry</Link></nav>
  </section>;

  return <section aria-labelledby="number-sense-heading" data-number-sense-phase="playing" data-mechanic={question.mechanic} data-challenge-id={question.id} className="mx-auto max-w-3xl min-w-0 rounded-3xl border border-rose-200 bg-white p-4 shadow-sm sm:p-7">
    <div className="flex flex-wrap justify-between gap-2 text-sm font-semibold"><span>Question {index+1} of 10 · {numberSenseModeLabels[mode]}</span><span>Score: {score}</span></div>
    <div role="progressbar" aria-label={`Question ${index+1} of 10`} aria-valuemin={0} aria-valuemax={10} aria-valuenow={index+1} className="mt-3 h-3 overflow-hidden rounded-full bg-rose-100"><div className="h-full rounded-full bg-rose-700 motion-safe:transition-[width]" style={{width:`${(index+1)*10}%`}} /></div>
    <p className="mt-5 text-sm font-bold uppercase tracking-wider text-rose-800">{numberSenseLabels[question.mechanic]}</p><h2 id="number-sense-heading" ref={heading} tabIndex={-1} className="mt-2 scroll-mt-24 text-2xl font-extrabold outline-none sm:text-3xl">{question.prompt}</h2>
    {question.mechanic==='compare' && <><div className="mt-6 grid grid-cols-2 gap-3">{([['Left',question.left],['Right',question.right]] as const).map(([label,count])=><div key={label} className="min-w-0 rounded-2xl border border-rose-200 bg-rose-50/50 p-3 text-center"><p className="text-sm font-bold">{label}</p>{question.objects?<CountingGroup count={count} label={label} />:<p className="py-6 text-5xl font-extrabold" aria-label={`${label} number: ${count}`}>{count}</p>}</div>)}</div><div role="group" aria-label="Choose one answer" className="mt-5 grid gap-3 sm:grid-cols-3">{(['left','right','equal'] as const).map(value=><button key={value} type="button" disabled={answered} className={tile} onClick={()=>submit(value)}>{value==='equal'?'Both equal':`${value==='left'?'Left':'Right'} ${question.objects?'group':'number'}`}</button>)}</div></>}
    {question.mechanic==='order' && <><p className="mt-4 leading-7">Choose tiles in order. Select a placed tile to remove it, or undo the last choice. Check only when you are happy with the whole arrangement.</p><div role="group" aria-label="Available number tiles" className="mt-5 grid grid-cols-4 gap-2">{question.numbers.map(number=><button key={number} type="button" className={tile} disabled={answered||arrangement.includes(number)} onClick={()=>setArrangement(current=>current.includes(number)?current:[...current,number])} aria-label={`Place ${number}`}>{number}</button>)}</div><ol aria-label="Your number order" className="mt-5 grid grid-cols-4 gap-2">{question.numbers.map((_,position)=><li key={position} className="min-w-0">{arrangement[position]!==undefined?<button type="button" className={`${tile} w-full bg-rose-50`} disabled={answered} onClick={()=>setArrangement(current=>current.filter((__,i)=>i!==position))} aria-label={`Remove ${arrangement[position]} from position ${position+1}`}>{arrangement[position]}</button>:<span className="flex min-h-[52px] items-center justify-center rounded-xl border-2 border-dashed border-rose-200 text-sm text-muted-foreground" aria-label={`Position ${position+1}, empty`}>{position+1}</span>}</li>)}</ol><p role="status" aria-live="polite" className="mt-3 text-sm">Your order: {arrangement.length?arrangement.join(', '):'no tiles placed'}</p><div className="mt-4 flex flex-wrap gap-3"><Button variant="outline" disabled={answered||!arrangement.length} onClick={()=>setArrangement(current=>current.slice(0,-1))} className="min-h-[44px]">Undo last</Button><Button variant="outline" disabled={answered||!arrangement.length} onClick={()=>setArrangement([])} className="min-h-[44px]">Clear order</Button><Button className={primary} disabled={answered||arrangement.length!==question.numbers.length} onClick={()=>submit(arrangement)}>Check order</Button></div></>}
    {question.mechanic==='missing' && <><p className="mt-4 text-muted-foreground">Count {question.step===1?'forwards':'backwards'} in ones.</p><ol aria-label="Counting sequence" className="mt-6 flex flex-wrap justify-center gap-2">{question.sequence.map((value,position)=><li key={position} className="flex min-h-[52px] min-w-[40px] items-center justify-center rounded-xl border border-rose-200 bg-rose-50 p-2 text-2xl font-bold" aria-label={position===question.blank?'Missing number':String(value)}>{position===question.blank?'?':value}</li>)}</ol><div role="group" aria-label="Choose the missing number" className="mt-6 grid grid-cols-2 gap-3">{question.choices.map(number=><button key={number} type="button" className={tile} disabled={answered} onClick={()=>submit(number)}>{number}</button>)}</div></>}
    {question.mechanic==='line' && <><NumberLine question={question} disabled={answered} onSelect={submit} /><label htmlFor="number-line-choice" className="mt-5 block font-bold">Or choose a number here</label><div className="mt-2 flex flex-wrap gap-3"><select id="number-line-choice" value={lineChoice} onChange={event=>setLineChoice(event.target.value)} disabled={answered} className={`min-h-[44px] min-w-0 flex-1 rounded-lg border border-rose-300 bg-white px-3 ${focus}`}><option value="">Choose a number</option>{Array.from({length:question.maximum+1},(_,number)=><option key={number} value={number}>{number}</option>)}</select><Button className={primary} disabled={answered||lineChoice===''} onClick={()=>submit(Number(lineChoice))}>Check number</Button></div></>}
    <div role="status" aria-live="polite" aria-atomic="true" className="mt-5">{answered&&<div className={`rounded-2xl border p-4 ${answers[index]?'border-emerald-300 bg-emerald-50':'border-orange-300 bg-orange-50'}`}><p className="flex items-start gap-2 font-bold">{answers[index]?<Check className="h-5 w-5 shrink-0" aria-hidden="true" />:<X className="h-5 w-5 shrink-0" aria-hidden="true" />}{answers[index]?'That number clue matches!':'Good try. Read the number clue below.'}</p><p className="mt-2 leading-7">{question.explanation}</p></div>}</div>
    {answered&&<Button ref={nextButton} onClick={next} className={`mt-5 w-full sm:w-auto ${primary}`}>{index===9?'See results':'Next question'}<ArrowRight className="ml-2 h-5 w-5" aria-hidden="true" /></Button>}
  </section>;
}

function CountingGroup({count,label}:{count:number;label:string}) {
  return <div role="img" aria-label={`${label} group: ${count} counters`} className="mx-auto mt-3 max-w-[180px]">{count===0?<p className="flex min-h-[64px] items-center justify-center text-lg font-semibold">0 · Empty</p>:<svg viewBox={`0 0 150 ${Math.ceil(count/5)*30}`} className="w-full" aria-hidden="true" focusable="false">{Array.from({length:count},(_,i)=><g key={i}><circle cx={15+i%5*30} cy={15+Math.floor(i/5)*30} r="10" fill="#ffe4e6" stroke="#9f1239" strokeWidth="2" /><path d={`M${11+i%5*30} ${15+Math.floor(i/5)*30}h8`} stroke="#9f1239" strokeWidth="2" /></g>)}</svg>}</div>;
}

function NumberLine({question:q,disabled,onSelect}:{question:LineChallenge;disabled:boolean;onSelect:(answer:number)=>void}) {
  const width=(q.maximum+1)*48;
  const hint=q.target===0?'The marked tick is the left endpoint, before 1.':q.target===q.maximum?`The marked tick is the right endpoint, after ${q.maximum-1}.`:`The marked tick is between ${q.target-1} and ${q.target+1}.`;
  return <div className="mt-6 min-w-0"><p id="number-line-instructions" className="text-sm leading-6 text-muted-foreground">Each tick is one equal step. Scroll sideways to see the whole line. {q.task==='find'?'Choose a numbered tick, or use the selector below.':'The ring marks the missing label. Use its neighbours to find the number.'}</p>{q.task==='identify'&&<p className="sr-only">{hint}</p>}<div role="region" aria-label="Number line, scroll sideways" aria-describedby="number-line-instructions" tabIndex={0} className={`mt-4 overflow-x-auto rounded-xl border border-rose-200 bg-rose-50/40 pb-2 ${focus}`}><div className="relative h-[112px]" style={{width}}><svg viewBox={`0 0 ${width} 112`} className="absolute inset-0 h-full w-full" aria-hidden="true" focusable="false"><line x1="24" x2={width-24} y1="42" y2="42" stroke="#881337" strokeWidth="3" />{Array.from({length:q.maximum+1},(_,number)=>{const x=24+numberLinePosition(number,q.maximum)*(width-48);return <g key={number}><line x1={x} x2={x} y1="34" y2="50" stroke="#881337" strokeWidth="2" />{q.task==='identify'&&number===q.target&&<circle cx={x} cy="42" r="14" fill="white" stroke="#9f1239" strokeWidth="4" />}</g>;})}</svg><div className="absolute inset-x-0 top-[56px] grid" style={{gridTemplateColumns:`repeat(${q.maximum+1},48px)`}}>{Array.from({length:q.maximum+1},(_,number)=>q.task==='find'?<button key={number} type="button" disabled={disabled} onClick={()=>onSelect(number)} className={`min-h-[48px] rounded-lg text-lg font-bold text-rose-900 hover:bg-rose-100 ${focus}`} aria-label={`Select tick ${number}`}>{number}</button>:<span key={number} className="flex h-[48px] items-center justify-center text-lg font-bold" aria-label={number===q.target?'Marked tick, unknown number':String(number)}>{number===q.target?'?':number}</span>)}</div></div></div></div>;
}
