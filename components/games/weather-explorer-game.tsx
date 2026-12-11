'use client';

import Link from 'next/link';
import {useEffect,useRef,useState} from 'react';
import {ArrowRight,Check,CloudSun,Microscope,RotateCcw,ShieldCheck,X} from 'lucide-react';
import {WeatherPicture} from '@/components/games/weather-picture';
import {Frog} from '@/components/games/kit/art';
import {Chip,GameFrame,Stars,TopBar} from '@/components/games/kit/kit';
import {SpecimenCard} from '@/components/games/field-notebook';
import {recordSticker,starsForScore} from '@/lib/games/stickers';
import {useLearningSession} from '@/hooks/use-learning-session';
import {createSessionId} from '@/lib/games/learning-journey';
import {trackEvent} from '@/lib/analytics';
import {WEATHER_GAME_ID,assignWeatherForecast,checkWeatherForecast,checkWeatherOutfit,clothing,generateWeatherSession,toggleWeatherItem,weatherMechanicNames,weatherModes,weatherNames,type ClothingId,type ForecastAssignments,type WeatherMode,type WeatherChallenge,type WeatherKind} from '@/lib/games/weather-explorer';

// Keyboard focus ring in the notebook ink colour.
const focus='focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1f2a22] focus-visible:ring-offset-2';
const choiceClass='nb-choice min-h-[44px] motion-safe:transition-shadow '+focus;

export function WeatherExplorerGame(){
 const [phase,setPhase]=useState<'intro'|'playing'|'results'>('intro');
 const [mode,setMode]=useState<WeatherMode>('intro');
 const [questions,setQuestions]=useState<WeatherChallenge[]>([]);
 const [index,setIndex]=useState(0),[answers,setAnswers]=useState<boolean[]>([]);
 const [selectedChoice,setSelectedChoice]=useState('');
 const [assignments,setAssignments]=useState<ForecastAssignments>({});
 const [activeSlot,setActiveSlot]=useState<string|null>(null);
 const [outfit,setOutfit]=useState<ClothingId[]>([]);
 const [retry,setRetry]=useState('');
 const [newSpecimen,setNewSpecimen]=useState(false);
 const running=useRef(false),locked=useRef(false),advancing=useRef(false),finished=useRef(false);
 const heading=useRef<HTMLHeadingElement>(null),nextButton=useRef<HTMLButtonElement>(null),checkForecastButton=useRef<HTMLButtonElement>(null);
 const slots=useRef<Record<string,HTMLButtonElement|null>>({}),pendingFocus=useRef<string|null>(null);
 const {startLearningSession,completeLearningSession}=useLearningSession(WEATHER_GAME_ID,{trackAchievementEvents:false});
 const q=questions[index],answered=answers[index]!==undefined,score=answers.filter(Boolean).length;
 useEffect(()=>{advancing.current=false;const target=phase==='playing'&&answered?nextButton.current:heading.current;target?.focus({preventScroll:true});target?.scrollIntoView({block:'nearest',behavior:'instant'});},[phase,index,answered]);
 useEffect(()=>{const key=pendingFocus.current;if(!key)return;pendingFocus.current=null;const target=key==='check'?checkForecastButton.current:slots.current[key];target?.focus({preventScroll:true});target?.scrollIntoView({block:'nearest',behavior:'instant'});},[assignments]);
 const clearSelection=()=>{setSelectedChoice('');setAssignments({});setActiveSlot(null);setOutfit([]);setRetry('');};
 const start=()=>{if(running.current)return;running.current=true;locked.current=false;finished.current=false;setQuestions(generateWeatherSession(mode,createSessionId()));setIndex(0);setAnswers([]);clearSelection();setPhase('playing');startLearningSession({mode});trackEvent('game_started',{game:WEATHER_GAME_ID,subject:'science',level:'1',mode});};
 const submit=(correct:boolean)=>{if(!running.current||locked.current)return;locked.current=true;setAnswers(a=>[...a,correct]);setRetry('');};
 const choose=(id:string)=>{if(!q||q.mechanic==='forecast'||q.mechanic==='dress'||locked.current)return;setSelectedChoice(id);submit(id===q.correctChoiceId);};
 const match=(kind:WeatherKind)=>{if(q.mechanic!=='forecast'||!activeSlot||answered)return;const updated=assignWeatherForecast(q,assignments,activeSlot,kind);pendingFocus.current=q.slots.find(s=>!updated[s.id])?.id??'check';setAssignments(updated);setActiveSlot(null);setRetry('');};
 const checkForecast=()=>{if(q.mechanic!=='forecast'||answered)return;const result=checkWeatherForecast(q,assignments);if(!result.complete)return;if(result.correct)submit(true);else setRetry('Look again at the forecast words and the time labels. '+q.slots.filter(s=>result.errors.includes(s.id)).map(s=>s.label+' predicts '+weatherNames[s.condition].toLowerCase()+'.').join(' ')+' Change a match and try again; no points are lost.');};
 const checkOutfit=()=>{if(q.mechanic!=='dress'||answered)return;if(checkWeatherOutfit(q,outfit))submit(true);else setRetry('Review exactly which items the task asks you to pack. Add or remove an item, then check again. '+q.validOutfits.map(items=>items.map(id=>clothing[id]).join(' + ')).join(' OR ')+'. All these solutions are accepted. Retrying does not lose points.');};
 const next=()=>{if(!answered||advancing.current||finished.current)return;advancing.current=true;if(index===9){finished.current=true;running.current=false;completeLearningSession(score,10);setPhase('results');setNewSpecimen(recordSticker('science',WEATHER_GAME_ID,starsForScore(score,10)).isNew);trackEvent('game_completed',{game:WEATHER_GAME_ID,subject:'science',level:'1',mode});}else{locked.current=false;setIndex(n=>n+1);clearSelection();}};

 const notebookChip=<Link href="/games/science" className="gk-chip"><Microscope aria-hidden="true"/>Notebook</Link>;
 if(phase==='intro')return <GameFrame world="notebook" phase="intro" labelledBy="weather-heading" attrs={{'data-weather-phase':'intro'}}>
  <TopBar title="Weather Explorer">{notebookChip}</TopBar>
  <div className="nb-intro">
   <div className="nb-cover"><span className="nb-cover-icon"><CloudSun aria-hidden="true"/></span><span className="nb-label"><h2 id="weather-heading" ref={heading} tabIndex={-1} className="nb-heading">Get ready for weather discoveries</h2></span><p>10 challenges · no timer</p></div>
   <div className="gk-guide"><Frog/><div className="gk-say"><p>Read a weather clue, match a fictional forecast, pack suitable items and choose a sensible safety action. All the evidence is written down; no outdoor experiment is needed.</p></div></div>
   <div className="nb-grid nb-grid-4">{(['sunny','cloudy','rainy','windy'] as const).map(kind=><div key={kind} className="nb-photo nb-photo-tile"><WeatherPicture kind={kind} className="h-12 w-12 sm:h-16 sm:w-16"/><b>{weatherNames[kind]}</b></div>)}</div>
   <SafetyNote/>
   <fieldset className="nb-fieldset"><legend>Choose a mode</legend><div className="nb-list">{(['intro','full'] as const).map(value=><label key={value} className="nb-radio"><input type="radio" name="weather-mode" checked={value===mode} onChange={()=>setMode(value)} className={focus}/><span>{weatherModes[value]}<small>{value==='intro'?'Familiar sunshine, cloud, rain and wind; simple planning.':'More weather, two-part forecasts and careful safety choices.'}</small></span></label>)}</div></fieldset>
   <button type="button" className={'gk-btn gk-go nb-start min-h-[44px] '+focus} onClick={start}>Start Weather Explorer<ArrowRight aria-hidden="true"/></button>
   <details className="nb-howto"><summary>How the challenges work</summary><ol><li>Ten challenges; no timer or lives.</li><li>For forecasts, select a time card, then a weather symbol. No dragging.</li><li>For clothing, add and remove items before checking. Every stated valid outfit is accepted.</li><li>Matching and clothing retries are free. A correct submitted choice earns one point; an incorrect choice earns zero, with no deductions.</li></ol></details>
  </div>
 </GameFrame>;
 if(phase==='results')return <GameFrame world="notebook" phase="results" labelledBy="weather-heading" attrs={{'data-weather-phase':'results'}}>
  <TopBar title="Weather Explorer">{notebookChip}</TopBar>
  <div className="gk-center">
   <SpecimenCard slug={WEATHER_GAME_ID} isNew={newSpecimen}/>
   <h2 id="weather-heading" ref={heading} tabIndex={-1} className="nb-heading">Weather exploration complete</h2>
   <Stars count={starsForScore(score,10)} big/>
   <p className="nb-score">You earned <strong>{score}</strong> of 10 points.</p>
   <p className="nb-kind">{weatherModes[mode]}</p>
   <p className="nb-message">You practised observations, predictions, packing and careful decisions. Forecast and clothing retries were free.</p>
   <p className="nb-small">For real weather, follow trusted adults and local official guidance. My Learning Journey stores one personal best across both modes in this browser. This practice score is not a safety qualification.</p>
   <ul className="nb-chips">{Object.values(weatherMechanicNames).map(name=><li key={name}>{name}</li>)}</ul>
   <div className="nb-actions"><button type="button" className={'gk-btn gk-go min-h-[44px] '+focus} onClick={start}><RotateCcw aria-hidden="true"/>Explore again</button><button type="button" className={'gk-btn gk-soft min-h-[44px] '+focus} onClick={()=>setPhase('intro')}>Choose another mode</button></div>
   <nav aria-label="Continue learning" className="nb-links"><Link href="/games/science" className="nb-link">Science games</Link><Link href="/games/my-learning-journey" className="nb-link">My Learning Journey</Link></nav>
  </div>
 </GameFrame>;
 const mark=(id:string)=>answered&&q.mechanic!=='forecast'&&q.mechanic!=='dress'&&id===q.correctChoiceId?' nb-right':answered&&selectedChoice===id?' nb-wrong':'';
 const tag=(id:string)=>answered&&q.mechanic!=='forecast'&&q.mechanic!=='dress'&&id===q.correctChoiceId?<span className="nb-tag"><Check aria-hidden="true"/>Fits the evidence</span>:answered&&selectedChoice===id?<span className="nb-tag"><X aria-hidden="true"/>Your choice</span>:null;
 return <GameFrame world="notebook" phase="playing" labelledBy="weather-heading" attrs={{'data-weather-phase':'playing','data-mechanic':q.mechanic,'data-challenge-id':q.id}}>
  <TopBar title="Weather Explorer"><Chip label={'Question '+(index+1)+' of 10'}>{index+1}/10</Chip><Chip>Score {score}</Chip></TopBar>
  <div className="nb-play">
   <p className="nb-small">{weatherModes[mode]}</p>
   <div role="progressbar" aria-label={'Question '+(index+1)+' of 10'} aria-valuemin={0} aria-valuemax={10} aria-valuenow={index+1} className="gk-progress">{Array.from({length:10},(_,i)=><i key={i} className={i<answers.length?(answers[i]?'gk-ok':'gk-miss'):i===index?'gk-on':''}/>)}</div>
   <div className="nb-page">
    <p className="nb-kind">{weatherMechanicNames[q.mechanic]}</p><h2 id="weather-heading" ref={heading} tabIndex={-1} className="nb-heading">{q.mechanic==='forecast'?'Build the forecast match':q.mechanic==='dress'?'Pack for the stated plan':q.mechanic==='safety'?'Choose a sensible action':q.question}</h2>
    {q.mechanic==='detective'&&<><div className="nb-photo"><WeatherPicture kind={q.visual}/></div><p className="nb-small">Use the written observation. The illustration does not add extra evidence.</p></>}
    {q.mechanic==='forecast'&&<div className="nb-photo nb-photo-wide"><span className="nb-kind">Fictional forecast · expected, not guaranteed</span><p className="nb-text" data-weather-evidence>{q.question}</p></div>}
    {q.mechanic==='dress'&&<div className="nb-photo nb-photo-wide"><WeatherPicture kind={q.visual} className="h-20 w-20"/><p className="nb-text" data-weather-evidence>{q.question}</p></div>}
    {q.mechanic==='safety'&&<div className="nb-photo nb-photo-wide"><ShieldCheck className="h-8 w-8" aria-hidden="true"/><p className="nb-text" data-weather-evidence>{q.question}</p></div>}
   </div>
   {q.mechanic==='detective'&&<div role="group" aria-label="Weather answers" className="nb-grid">{q.choices.map(c=><button key={c.id} type="button" className={choiceClass+mark(c.id)} aria-pressed={selectedChoice===c.id} disabled={answered} onClick={()=>choose(c.id)}><span>{c.label}</span>{tag(c.id)}</button>)}</div>}
   {q.mechanic==='forecast'&&<><p className="nb-small">Select a time card, then a weather-symbol card. You can change a match before checking.</p><div role="group" aria-label="Forecast time cards" className="nb-grid">{q.slots.map(slot=><button ref={node=>{slots.current[slot.id]=node;}} key={slot.id} type="button" aria-label={'Select time: '+slot.label} aria-pressed={activeSlot===slot.id} disabled={answered} className={choiceClass+(answered?' nb-right':'')} onClick={()=>setActiveSlot(slot.id)}><span>{slot.label}</span><small>{assignments[slot.id]?'Matched to '+weatherNames[assignments[slot.id]]:'Not matched yet'}</small></button>)}</div><p role="status" className="nb-status" aria-live="polite">{activeSlot?'Selected: '+q.slots.find(s=>s.id===activeSlot)!.label+'. Choose a symbol.':'Select a time card to place or revise it.'}</p><div role="group" aria-label="Weather symbol cards" className="nb-grid nb-grid-4">{q.cards.map(kind=><button key={kind} type="button" aria-label={'Match forecast to '+weatherNames[kind]} disabled={answered||!activeSlot} className={choiceClass} onClick={()=>match(kind)}><WeatherPicture kind={kind} className="nb-pic-big"/><span>{weatherNames[kind]}</span></button>)}</div><div className="nb-row"><button type="button" className={'gk-btn gk-soft min-h-[44px] '+focus} disabled={answered||!Object.keys(assignments).length} onClick={()=>{pendingFocus.current=q.slots[0].id;setAssignments({});setActiveSlot(null);setRetry('Forecast matches reset.');}}>Reset matches</button><button ref={checkForecastButton} type="button" className={'gk-btn gk-go min-h-[44px] '+focus} disabled={answered||!checkWeatherForecast(q,assignments).complete} onClick={checkForecast}>Check forecast</button></div></>}
   {q.mechanic==='dress'&&<><p className="nb-small">Toggle an item to pack or remove it. This task completes an outfit; it is not the whole of real-world weather preparation.</p><div role="group" aria-label="Clothing and useful items" className="nb-grid nb-grid-4">{q.items.map(item=><button key={item} type="button" aria-label={'Pack '+clothing[item]} aria-pressed={outfit.includes(item)} disabled={answered} onClick={()=>{setOutfit(items=>toggleWeatherItem(q,items,item));setRetry('');}} className={choiceClass+(answered&&outfit.includes(item)?' nb-right':'')}><WeatherPicture kind={item} className="nb-pic-big"/><span>{clothing[item]}</span><small>{outfit.includes(item)?'Packed ✓':'Not packed'}</small></button>)}</div><div className="nb-tray" role="status" aria-live="polite"><p className="nb-tray-title">Your packing tray</p><p className="nb-small">{outfit.length?outfit.map(id=>clothing[id]).join(' · '):'Nothing packed yet. Select an item above.'}</p></div><button type="button" className={'gk-btn gk-go min-h-[44px] '+focus} disabled={answered||!outfit.length} onClick={checkOutfit}>Check packing</button></>}
   {q.mechanic==='safety'&&<><fieldset className="nb-fieldset"><legend>Choose an action, then check it</legend><div className="nb-list">{q.choices.map(c=><label key={c.id} className={'nb-radio'+mark(c.id)}><input type="radio" name={'weather-action-'+index} checked={selectedChoice===c.id} disabled={answered} onChange={()=>setSelectedChoice(c.id)} className={focus}/><span className="flex-1">{c.label}</span>{tag(c.id)}</label>)}</div></fieldset><button type="button" className={'gk-btn gk-go min-h-[44px] '+focus} disabled={answered||!selectedChoice} onClick={()=>choose(selectedChoice)}>Check action</button></>}
   <p role="status" aria-live="polite" className="nb-text">{retry}</p>
   <div role="status" aria-live="polite" aria-atomic="true">{answered&&<div className="gk-guide"><Frog/><div className="gk-say"><p>{answers[index]?'Your choice fits the evidence!':'Good try. Let’s look at the evidence.'}</p><p>{q.explanation}</p></div></div>}</div>
   <SafetyNote/>{answered&&<button ref={nextButton} type="button" className={'gk-btn gk-go min-h-[44px] '+focus} onClick={next}>{index===9?'See results':'Next challenge'}<ArrowRight aria-hidden="true"/></button>}
  </div>
 </GameFrame>;
}
function SafetyNote(){return <p className="nb-safety"><ShieldCheck aria-hidden="true"/><span>Fictional learning stories, not live weather advice. Never approach dangerous weather to investigate. Follow a trusted adult and local official warnings.</span></p>;}
