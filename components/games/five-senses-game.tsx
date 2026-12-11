'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { ArrowRight, Check, Microscope, NotebookPen, RotateCcw, ShieldCheck, X } from 'lucide-react';
import { SensesPicture } from '@/components/games/senses-picture';
import { Frog } from '@/components/games/kit/art';
import { Chip, GameFrame, Stars, TopBar } from '@/components/games/kit/kit';
import { NotebookCover, SpecimenCard } from '@/components/games/field-notebook';
import { recordSticker, starsForScore } from '@/lib/games/stickers';
import { useLearningSession } from '@/hooks/use-learning-session';
import { trackEvent } from '@/lib/analytics';
import { createSessionId } from '@/lib/games/learning-journey';
import { FIVE_SENSES_GAME_ID, assignSenseMatch, checkSenseMatches, generateSensesSession, senseFacts, senseIds, sensesMechanicLabels, sensesModes, type MatchAssignments, type SenseId, type SensesChallenge, type SensesMode } from '@/lib/games/five-senses';

// Keyboard focus ring in the notebook ink colour.
const focus='focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1f2a22] focus-visible:ring-offset-2';
const choiceBase=`nb-choice min-h-[44px] motion-safe:transition-shadow ${focus}`;

export function FiveSensesGame(){
  const [phase,setPhase]=useState<'intro'|'playing'|'results'>('intro');
  const [mode,setMode]=useState<SensesMode>('intro');
  const [questions,setQuestions]=useState<SensesChallenge[]>([]);
  const [index,setIndex]=useState(0);
  const [answers,setAnswers]=useState<boolean[]>([]);
  const [choice,setChoice]=useState('');
  const [activeClue,setActiveClue]=useState<string|null>(null);
  const [matches,setMatches]=useState<MatchAssignments>({});
  const [matchFeedback,setMatchFeedback]=useState('');
  const [newSpecimen,setNewSpecimen]=useState(false);
  const running=useRef(false),locked=useRef(false),advancing=useRef(false),finished=useRef(false);
  const heading=useRef<HTMLHeadingElement>(null),nextButton=useRef<HTMLButtonElement>(null);
  const clueButtons=useRef<Record<string,HTMLButtonElement|null>>({});
  const matchCheckButton=useRef<HTMLButtonElement>(null);
  const pendingMatchFocus=useRef<string|null>(null);
  const {startLearningSession,completeLearningSession}=useLearningSession(FIVE_SENSES_GAME_ID,{trackAchievementEvents:false});
  const question=questions[index];const answered=answers[index]!==undefined;const score=answers.filter(Boolean).length;
  useEffect(()=>{advancing.current=false;const target=phase==='playing'&&answered?nextButton.current:heading.current;target?.focus({preventScroll:true});target?.scrollIntoView({block:'nearest',behavior:'instant'});},[phase,index,answered]);
  useEffect(()=>{const key=pendingMatchFocus.current;if(!key)return;const target=key==='check'?matchCheckButton.current:clueButtons.current[key];pendingMatchFocus.current=null;target?.focus({preventScroll:true});target?.scrollIntoView({block:'nearest',behavior:'instant'});},[matches]);
  const start=()=>{if(running.current)return;running.current=true;finished.current=false;locked.current=false;setQuestions(generateSensesSession(mode,createSessionId()));setAnswers([]);setIndex(0);setChoice('');setMatches({});setMatchFeedback('');setActiveClue(null);setPhase('playing');startLearningSession({mode});trackEvent('game_started',{game:FIVE_SENSES_GAME_ID,subject:'science',level:'1',mode});};
  const submit=(correct:boolean)=>{if(!running.current||locked.current)return;locked.current=true;setAnswers(current=>[...current,correct]);};
  const answerChoice=(id:string)=>{if(question.mechanic==='match'||!question.choices.some(c=>c.id===id)||locked.current)return;setChoice(id);submit(id===question.correctChoiceId);};
  const assign=(sense:SenseId)=>{if(question.mechanic!=='match'||!activeClue||answered)return;const updated=assignSenseMatch(question,matches,activeClue,sense);pendingMatchFocus.current=question.clues.find(clue=>!updated[clue.id])?.id??'check';setMatches(updated);setMatchFeedback('');setActiveClue(null);};
  const checkMatches=()=>{if(question.mechanic!=='match'||answered)return;const result=checkSenseMatches(question,matches);if(!result.complete)return;if(result.correct){setActiveClue(null);setMatchFeedback('');submit(true);}else setMatchFeedback('Some clues need another look. '+question.clues.filter(c=>result.errors.includes(c.id)).map(c=>`${c.clue} is a ${senseFacts[c.sense].label.toLowerCase()} clue.`).join(' ')+' Select a card to change it, or reset the matches. Retrying does not lose points.');};
  const next=()=>{if(!answered||advancing.current||finished.current)return;advancing.current=true;if(index===9){finished.current=true;running.current=false;completeLearningSession(score,10);setPhase('results');setNewSpecimen(recordSticker('science',FIVE_SENSES_GAME_ID,starsForScore(score,10)).isNew);trackEvent('game_completed',{game:FIVE_SENSES_GAME_ID,subject:'science',level:'1',mode});}else{locked.current=false;setIndex(current=>current+1);setChoice('');setActiveClue(null);setMatches({});setMatchFeedback('');}};

  const notebookChip=<Link href="/games/science" className="gk-chip"><Microscope aria-hidden="true" />Notebook</Link>;
  const progress=<div role="progressbar" aria-label={`Question ${index+1} of 10`} aria-valuemin={0} aria-valuemax={10} aria-valuenow={index+1} className="gk-progress">{Array.from({length:10},(_,i)=><i key={i} className={i<answers.length?(answers[i]?'gk-ok':'gk-miss'):i===index?'gk-on':''} />)}</div>;

  if(phase==='intro')return <GameFrame world="notebook" phase="intro" labelledBy="senses-heading" attrs={{'data-senses-phase':'intro'}}>
    <TopBar title="Five Senses Explorer">{notebookChip}</TopBar>
    <div className="nb-intro">
      <div className="nb-cover"><span className="nb-cover-icon"><Microscope aria-hidden="true" /></span><span className="nb-label"><h2 id="senses-heading" ref={heading} tabIndex={-1} className="nb-heading">Become a senses explorer</h2></span><p>10 challenges · no timer</p></div>
      <div className="gk-guide"><Frog /><div className="gk-say"><p>Use story clues to explore sight, hearing, smell, taste and touch. Name a sense, make an observation note, match clue cards and choose a careful science decision.</p></div></div>
      <div className="nb-senses">{senseIds.map(sense=><div key={sense}><SensesPicture kind={sense} /><b>{senseFacts[sense].label}</b>{senseFacts[sense].organ}</div>)}</div>
      <p className="nb-small">The hand picture stands for skin throughout the body. People can experience senses differently. No personal sensory information is requested.</p>
      <SafetyNote />
      <fieldset className="nb-fieldset"><legend>Choose a mode</legend><div className="nb-list">{(['intro','full'] as const).map(value=><label key={value} className="nb-radio"><input type="radio" name="senses-mode" value={value} checked={mode===value} onChange={()=>setMode(value)} className={focus} /><span>{sensesModes[value]}<small>{value==='intro'?'Familiar clues, named organs and simple safe choices.':'More detailed evidence, combined senses and careful conclusions.'}</small></span></label>)}</div></fieldset>
      <button type="button" className={`gk-btn gk-go nb-start min-h-[44px] ${focus}`} onClick={start}>Start Five Senses Explorer<ArrowRight aria-hidden="true" /></button>
      <details className="nb-howto"><summary>How the challenges work</summary><ol><li>Read the supplied clue; no real objects are needed.</li><li>For matching, choose a card then a sense. Change or reset pairs before checking.</li><li>Each completed matching board earns one point, even after retries. Other choices score one for a correct submitted answer; nothing is deducted.</li></ol></details>
    </div>
  </GameFrame>;

  if(phase==='results')return <GameFrame world="notebook" phase="results" labelledBy="senses-heading" attrs={{'data-senses-phase':'results'}}>
    <TopBar title="Five Senses Explorer">{notebookChip}</TopBar>
    <div className="gk-center">
      <SpecimenCard slug={FIVE_SENSES_GAME_ID} isNew={newSpecimen} />
      <h2 id="senses-heading" ref={heading} tabIndex={-1} className="nb-heading">Senses exploration complete</h2>
      <Stars count={starsForScore(score,10)} big />
      <p className="nb-score">You earned <strong>{score}</strong> of 10 points.</p>
      <p className="nb-kind">{sensesModes[mode]}</p>
      <p className="nb-message">You used observations and safe decisions. Matching retries were free.</p>
      <p className="nb-small">This practice score is not a sensory test or a measure of anyone’s abilities. My Learning Journey keeps one personal best across both modes in this browser.</p>
      <ul className="nb-chips">{Object.values(sensesMechanicLabels).map(label=><li key={label}>{label}</li>)}</ul>
      <div className="nb-actions"><button type="button" className={`gk-btn gk-go min-h-[44px] ${focus}`} onClick={start}><RotateCcw aria-hidden="true" />Explore again</button><button type="button" className={`gk-btn gk-soft min-h-[44px] ${focus}`} onClick={()=>setPhase('intro')}>Choose another mode</button></div>
      <nav aria-label="Continue learning" className="nb-links"><Link className="nb-link" href="/games/science">Science games</Link><Link className="nb-link" href="/games/my-learning-journey">My Learning Journey</Link></nav>
    </div>
  </GameFrame>;

  const title=question.mechanic==='notice'?'What belongs in the observation notebook?':question.mechanic==='scientist'?'What does the evidence support?':question.question;
  const mark=(id:string)=>answered&&question.mechanic!=='match'&&id===question.correctChoiceId?' nb-right':answered&&choice===id?' nb-wrong':'';
  const tag=(id:string)=>answered&&question.mechanic!=='match'&&id===question.correctChoiceId?<span className="nb-tag"><Check aria-hidden="true" />Fits the evidence</span>:answered&&choice===id?<span className="nb-tag"><X aria-hidden="true" />Your choice</span>:null;
  return <GameFrame world="notebook" phase="playing" labelledBy="senses-heading" attrs={{'data-senses-phase':'playing','data-mechanic':question.mechanic,'data-challenge-id':question.id}}>
    <TopBar title="Five Senses Explorer"><Chip label={`Question ${index+1} of 10`}>{index+1}/10</Chip><Chip>Score {score}</Chip></TopBar>
    <div className="nb-play">
      <p className="nb-small">{sensesModes[mode]}</p>
      {progress}
      <div className="nb-page">
        <p className="nb-kind">{sensesMechanicLabels[question.mechanic]}</p><h2 id="senses-heading" ref={heading} tabIndex={-1} className="nb-heading">{title}</h2>
        {question.mechanic==='detective'&&<div className="nb-photo"><SensesPicture kind={question.visual} /></div>}
        {question.mechanic==='notice'&&<div className="nb-photo nb-photo-wide"><span className="nb-kind"><NotebookPen className="mr-1 inline h-4 w-4" aria-hidden="true" />Evidence card</span><SensesPicture kind={question.visual} className="h-24 w-24" /><p className="nb-text" data-senses-evidence>{question.question}</p></div>}
        {question.mechanic==='scientist'&&<div className="nb-photo nb-photo-wide"><SensesPicture kind={question.visual} className="h-24 w-24" /><p className="nb-text" data-senses-evidence>{question.question}</p></div>}
        {question.mechanic==='match'&&<p className="nb-text">Choose an observation card, then a sense destination. Select a placed card again to change its match. Check all three when ready.</p>}
      </div>
      <SafetyNote />
      {question.mechanic==='detective'&&<div role="group" aria-label="Choose a sense" className="nb-grid nb-grid-3">{question.choices.map(c=><button type="button" key={c.id} className={choiceBase+mark(c.id)} disabled={answered} aria-pressed={choice===c.id} onClick={()=>answerChoice(c.id)}><SensesPicture kind={c.id as SenseId} className="nb-pic" /><span>{c.label}</span><small>{senseFacts[c.id as SenseId].organ}</small>{tag(c.id)}</button>)}</div>}
      {question.mechanic==='notice'&&<><p className="nb-small">Choose one supported notebook entry. The drawing adds no extra evidence.</p><div role="group" aria-label="Notebook entries" className="nb-list">{question.choices.map(c=><button key={c.id} type="button" className={`${choiceBase} nb-choice-row${mark(c.id)}`} disabled={answered} aria-pressed={choice===c.id} onClick={()=>answerChoice(c.id)}><NotebookPen className="nb-ico mt-0.5 h-5 w-5" aria-hidden="true" /><span className="flex-1">{c.label}</span>{tag(c.id)}</button>)}</div></>}
      {question.mechanic==='match'&&<><div role="group" aria-label="Observation cards" className="nb-grid nb-grid-3">{question.clues.map(clue=><button ref={node=>{clueButtons.current[clue.id]=node;}} key={clue.id} type="button" aria-label={`Select clue: ${clue.clue}`} aria-pressed={activeClue===clue.id} disabled={answered} onClick={()=>setActiveClue(clue.id)} className={choiceBase+(answered?' nb-right':'')}><span>{clue.clue}</span><small>{matches[clue.id]?`Matched to ${senseFacts[matches[clue.id]].label}`:'Not matched yet'}</small></button>)}</div><p role="status" aria-live="polite" className="nb-status">{activeClue?`Selected: ${question.clues.find(c=>c.id===activeClue)!.clue}. Choose a sense below.`:'Select a card to place or change it.'}</p><div role="group" aria-label="Sense destinations" className="nb-grid nb-grid-5">{senseIds.map(sense=><button key={sense} type="button" className={choiceBase} disabled={answered||!activeClue} onClick={()=>assign(sense)} aria-label={`Match to ${senseFacts[sense].label}`}><SensesPicture kind={sense} className="nb-pic" /><span>{senseFacts[sense].label}</span></button>)}</div><div className="nb-row"><button type="button" className={`gk-btn gk-soft min-h-[44px] ${focus}`} disabled={answered||!Object.keys(matches).length} onClick={()=>{setMatches({});setActiveClue(null);setMatchFeedback('Matches reset. Choose a card to try again.');}}>Reset matches</button><button ref={matchCheckButton} type="button" className={`gk-btn gk-go min-h-[44px] ${focus}`} disabled={answered||!checkSenseMatches(question,matches).complete} onClick={checkMatches}>Check matches</button></div><p role="status" aria-live="polite" className="nb-text">{matchFeedback}</p></>}
      {question.mechanic==='scientist'&&<><fieldset className="nb-fieldset"><legend>Choose a decision, then check it</legend><div className="nb-list">{question.choices.map(c=><label key={c.id} className={`nb-radio${mark(c.id)}`}><input type="radio" name={`senses-decision-${index}`} checked={choice===c.id} onChange={()=>setChoice(c.id)} disabled={answered} className={focus} /><span className="flex-1">{c.label}</span>{tag(c.id)}</label>)}</div></fieldset><button type="button" className={`gk-btn gk-go min-h-[44px] ${focus}`} disabled={answered||!choice} onClick={()=>answerChoice(choice)}>Check decision</button></>}
      <div role="status" aria-live="polite" aria-atomic="true">{answered&&<div className="gk-guide"><Frog /><div className="gk-say"><p>{answers[index]?'Your evidence matches!':'Good try. Here is what the clue tells us.'}</p><p>{question.explanation}</p></div></div>}</div>
      {answered&&<button ref={nextButton} type="button" className={`gk-btn gk-go min-h-[44px] ${focus}`} onClick={next}>{index===9?'See results':'Next challenge'}<ArrowRight aria-hidden="true" /></button>}
    </div>
  </GameFrame>;
}

function SafetyNote(){return <p className="nb-safety"><ShieldCheck aria-hidden="true" /><span>Stories only. Do not taste, sniff closely or touch unknown substances, hot surfaces or sharp objects. Ask a trusted adult about real-world safety.</span></p>;}
