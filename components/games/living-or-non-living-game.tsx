'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { ArrowRight, Cat, Check, Feather, FlaskConical, Leaf, Microscope, MoveRight, RotateCcw, Search, Sprout, X, type LucideIcon } from 'lucide-react';
import { Frog } from '@/components/games/kit/art';
import { Chip, GameFrame, Stars, TopBar } from '@/components/games/kit/kit';
import { NotebookCover, SpecimenCard } from '@/components/games/field-notebook';
import { recordSticker, starsForScore } from '@/lib/games/stickers';
import { trackEvent } from '@/lib/analytics';
import { generateLivingRound, type LifeClassification, type LivingItem, type LivingQuestion } from '@/lib/games/living-or-non-living';
import { useLearningSession } from '@/hooks/use-learning-session';

type Phase = 'intro' | 'playing' | 'results';
const GAME_ID = 'living_or_non_living';
const typeLabels = { identify: 'Identify It', sorting: 'Sorting Laboratory', evidence: 'Spot the Evidence', detective: 'Science Detective' } as const;
const notebookChip = <Link href="/games/science" className="gk-chip"><Microscope aria-hidden="true" />Notebook</Link>;

export function LivingOrNonLivingGame() {
  const { startLearningSession, completeLearningSession } = useLearningSession('living-or-non-living');
  const [phase, setPhase] = useState<Phase>('intro');
  const [questions, setQuestions] = useState<LivingQuestion[]>([]);
  const [questionIndex, setQuestionIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<LifeClassification | null>(null);
  const [assignments, setAssignments] = useState<Record<string, LifeClassification>>({});
  const [selectedItem, setSelectedItem] = useState<string | null>(null);
  const [resolved, setResolved] = useState(false);
  const [wasCorrect, setWasCorrect] = useState(false);
  const [history, setHistory] = useState<boolean[]>([]);
  const [newSpecimen, setNewSpecimen] = useState(false);
  const headingRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    if (phase !== 'intro') headingRef.current?.focus({ preventScroll: true });
  }, [phase, questionIndex]);

  const startGame = (eventName: 'game_started' | 'play_again' = 'game_started') => {
    const round = generateLivingRound();
    setQuestions(round); setQuestionIndex(0); setScore(0); setHistory([]); setSelectedAnswer(null); setAssignments({}); setSelectedItem(null); setResolved(false); setWasCorrect(false); setPhase('playing');
    startLearningSession();
    trackEvent(eventName, { game: GAME_ID, difficulty: 'level_1', questions: String(round.length) });
  };

  const resolve = (correct: boolean, answer: string) => {
    if (resolved) return;
    setWasCorrect(correct); setResolved(true); setHistory((current) => [...current, correct]);
    if (correct) setScore((value) => value + 1);
    const question = questions[questionIndex];
    trackEvent('answer_submitted', { game: GAME_ID, difficulty: 'level_1', question_id: question.id, question_type: question.type, answer, correct: String(correct) });
  };

  const chooseAnswer = (answer: LifeClassification) => {
    const question = questions[questionIndex];
    if (resolved || question.type === 'sorting') return;
    setSelectedAnswer(answer);
    resolve(answer === question.correctAnswer, answer);
  };

  const assignSelected = (classification: LifeClassification) => {
    if (!selectedItem || resolved) return;
    setAssignments((current) => ({ ...current, [selectedItem]: classification }));
    setSelectedItem(null);
  };

  const checkSorting = () => {
    const question = questions[questionIndex];
    if (question.type !== 'sorting' || resolved || question.items.some((entry) => !assignments[entry.id])) return;
    const correct = question.items.every((entry) => assignments[entry.id] === entry.classification);
    resolve(correct, question.items.map((entry) => `${entry.id}:${assignments[entry.id]}`).join(','));
  };

  const nextQuestion = () => {
    const nextScore = score;
    if (questionIndex === questions.length - 1) {
      completeLearningSession(nextScore, questions.length);
      setPhase('results');
      setNewSpecimen(recordSticker('science', 'living-or-non-living', starsForScore(nextScore, questions.length)).isNew);
      trackEvent('game_completed', { game: GAME_ID, difficulty: 'level_1', correct: String(nextScore), questions: String(questions.length) });
      return;
    }
    setQuestionIndex((value) => value + 1); setSelectedAnswer(null); setAssignments({}); setSelectedItem(null); setResolved(false); setWasCorrect(false);
  };

  if (phase === 'intro') return <Intro onStart={() => startGame()} />;
  if (phase === 'results') return <Results score={score} isNew={newSpecimen} onReplay={() => startGame('play_again')} headingRef={headingRef} />;

  const question = questions[questionIndex];
  return <GameFrame world="notebook" phase="playing" labelledBy="living-question">
    <TopBar title="Living or Non-Living?"><Chip label={`Challenge ${questionIndex + 1} of 10`}>{questionIndex + 1}/10</Chip><Chip>Score {score}</Chip></TopBar>
    <div className="nb-play">
      <div className="gk-progress" role="progressbar" aria-label="Game progress" aria-valuemin={1} aria-valuemax={10} aria-valuenow={questionIndex + 1}>{Array.from({ length: 10 }, (_, i) => <i key={i} className={i < history.length ? (history[i] ? 'gk-ok' : 'gk-miss') : i === questionIndex ? 'gk-on' : ''} />)}</div>
      <div className="nb-page">
        <p className="nb-kind">{typeLabels[question.type]} · Level 1</p>
        <h2 id="living-question" ref={headingRef} tabIndex={-1} className="nb-heading">{question.prompt}</h2>
        {question.type !== 'sorting' && <div className="nb-photo"><ItemIllustration item={question.item} large /><strong>{question.item.name}</strong></div>}
      </div>

      {question.type === 'sorting'
        ? <SortingLaboratory question={question} assignments={assignments} selectedItem={selectedItem} setSelectedItem={setSelectedItem} assignSelected={assignSelected} check={checkSorting} resolved={resolved} />
        : <ChoiceChallenge question={question} selected={selectedAnswer} choose={chooseAnswer} resolved={resolved} />}

      <div role="status" aria-live="polite" aria-atomic="true">{resolved && <div className="gk-guide"><Frog /><div className="gk-say">
        <p>{wasCorrect ? 'Excellent science thinking!' : 'Let’s look at the evidence.'}</p>
        <p>{question.explanation}</p>
        {question.type === 'sorting' && <ul className="mt-2 space-y-1 text-sm">{question.items.filter((entry) => entry.lifeState === 'once-living').map((entry) => <li key={entry.id}><strong>{entry.name}:</strong> {entry.explanation}</li>)}</ul>}
        {question.type !== 'sorting' && question.item.lifeState === 'once-living' && <p><span className="nb-badge">Once living · non-living now</span></p>}
      </div></div>}</div>
      {resolved && <button type="button" onClick={nextQuestion} className="gk-btn gk-go">{questionIndex === 9 ? 'See My Results' : 'Next Challenge'}<ArrowRight aria-hidden="true" /></button>}
    </div>
  </GameFrame>;
}

function ChoiceChallenge({ question, selected, choose, resolved }: { question: Exclude<LivingQuestion, { type: 'sorting' }>; selected: LifeClassification | null; choose: (answer: LifeClassification) => void; resolved: boolean }) {
  return <div className="nb-grid" role="group" aria-label="Classification choices">{question.choices.map((choice) => {
    const correct = resolved && choice === question.correctAnswer;
    const wrong = resolved && selected === choice && choice !== question.correctAnswer;
    return <button key={choice} type="button" disabled={resolved} onClick={() => choose(choice)} className={`nb-choice min-h-16 text-xl motion-safe:transition-shadow ${correct ? 'nb-right' : wrong ? 'nb-wrong' : ''}`}><span className="flex items-center gap-2">{correct && <Check className="h-5 w-5" aria-hidden="true" />}{wrong && <X className="h-5 w-5" aria-hidden="true" />}{choice === 'living' ? <Leaf className="h-5 w-5" aria-hidden="true" /> : <FlaskConical className="h-5 w-5" aria-hidden="true" />}{choice === 'non-living' ? 'Non-Living' : 'Living'}</span></button>;
  })}</div>;
}

function SortingLaboratory({ question, assignments, selectedItem, setSelectedItem, assignSelected, check, resolved }: { question: Extract<LivingQuestion, { type: 'sorting' }>; assignments: Record<string, LifeClassification>; selectedItem: string | null; setSelectedItem: (id: string) => void; assignSelected: (classification: LifeClassification) => void; check: () => void; resolved: boolean }) {
  const unplaced = question.items.filter((entry) => !assignments[entry.id]);
  const selected = question.items.find((entry) => entry.id === selectedItem);
  return <div className="flex flex-col gap-3">
    <p className="nb-status text-center" aria-live="polite">{selected ? `${selected.name} selected. Choose a zone.` : `${unplaced.length} of ${question.items.length} items left to place.`}</p>
    <div className="nb-grid nb-grid-4" role="group" aria-label="Items to sort">{question.items.map((entry) => {
      const placed = assignments[entry.id];
      const right = resolved && placed === entry.classification; const wrong = resolved && placed !== entry.classification;
      return <button key={entry.id} type="button" disabled={resolved} aria-pressed={selectedItem === entry.id} onClick={() => setSelectedItem(entry.id)} className={`nb-choice min-h-24 motion-safe:transition-shadow ${right ? 'nb-right' : wrong ? 'nb-wrong' : ''}`}><ItemIllustration item={entry} /><span className="text-sm">{entry.name}</span>{placed && <small>In {placed === 'living' ? 'Living' : 'Non-Living'}</small>}</button>;
    })}</div>
    <div className="nb-grid" role="group" aria-label="Sorting zones">
      <Zone label="Living" description="Plants, animals and other organisms" icon={<Leaf className="h-6 w-6" aria-hidden="true" />} selected={selected} onClick={() => assignSelected('living')} disabled={!selected || resolved} />
      <Zone label="Non-Living" description="Objects and things not alive now" icon={<FlaskConical className="h-6 w-6" aria-hidden="true" />} selected={selected} onClick={() => assignSelected('non-living')} disabled={!selected || resolved} />
    </div>
    <p className="nb-small text-center"><MoveRight className="mr-1 inline h-4 w-4" aria-hidden="true" />Select an item, then choose its zone. Select a placed item to move it.</p>
    <button type="button" onClick={check} disabled={unplaced.length > 0 || resolved} className="gk-btn gk-go self-center">Check My Sorting</button>
  </div>;
}

function Zone({ label, description, icon, selected, onClick, disabled }: { label: string; description: string; icon: React.ReactNode; selected?: LivingItem; onClick: () => void; disabled: boolean }) {
  return <button type="button" onClick={onClick} disabled={disabled} aria-label={`${label} zone${selected ? `; place ${selected.name}` : ''}`} className="nb-zone"><strong>{icon}{label}</strong><span>{description}</span></button>;
}

function ItemIllustration({ item, large = false }: { item: LivingItem; large?: boolean }) {
  if (item.id === 'fallen-feather') return <span className={`nb-ico mx-auto flex items-center justify-center ${large ? 'h-24 w-24' : 'h-12 w-12'}`} role="img" aria-label={`${item.name} illustration`}><Feather className={large ? 'h-20 w-20' : 'h-10 w-10'} strokeWidth={1.8} aria-hidden="true" /></span>;
  return <span className={large ? 'text-7xl sm:text-8xl' : 'block text-4xl'} role="img" aria-label={`${item.name} illustration`}>{item.emoji}</span>;
}

function Intro({ onStart }: { onStart: () => void }) {
  return <GameFrame world="notebook" phase="intro" labelledBy="living-welcome">
    <TopBar title="Living or Non-Living?">{notebookChip}</TopBar>
    <div className="nb-intro">
      <NotebookCover icon={<Sprout aria-hidden="true" />} title="Living or Non-Living?" titleId="living-welcome" detail="10 challenges · no timer" />
      <div className="gk-guide"><Frog /><div className="gk-say"><p>Look for evidence, sort familiar items and discover why movement alone does not make something alive. Ten challenges use plants, animals, objects and once-living materials.</p></div></div>
      <div className="nb-grid"><Feature icon={Cat} title="Identify It">Classify familiar examples.</Feature><Feature icon={FlaskConical} title="Sorting Laboratory">Place every item in a zone.</Feature><Feature icon={Sprout} title="Spot the Evidence">Use growth and life-process clues.</Feature><Feature icon={Search} title="Science Detective">Think carefully about tricky observations.</Feature></div>
      <button type="button" onClick={onStart} className="gk-btn gk-go nb-start">Start Science Adventure<ArrowRight aria-hidden="true" /></button>
    </div>
  </GameFrame>;
}

function Feature({ icon: Icon, title, children }: { icon: LucideIcon; title: string; children: React.ReactNode }) { return <div className="nb-page !gap-1 !py-3"><strong className="flex items-center gap-2"><Icon className="nb-ico h-5 w-5 shrink-0" aria-hidden="true" />{title}</strong><p className="nb-small">{children}</p></div>; }

function Results({ score, isNew, onReplay, headingRef }: { score: number; isNew: boolean; onReplay: () => void; headingRef: React.Ref<HTMLHeadingElement> }) {
  const message = score >= 9 ? 'Science Superstar!' : score >= 7 ? 'Brilliant Observer!' : 'Curious Scientist!';
  return <GameFrame world="notebook" phase="results" labelledBy="living-results">
    <TopBar title="Living or Non-Living?">{notebookChip}</TopBar>
    <div className="gk-center">
      <SpecimenCard slug="living-or-non-living" isNew={isNew} />
      <h2 id="living-results" ref={headingRef} tabIndex={-1} className="nb-heading">{message}</h2>
      <Stars count={starsForScore(score, 10)} big />
      <p className="nb-score">Your score: <strong>{score}</strong> / 10</p>
      <p className="nb-message">You used evidence to classify living things, non-living objects and materials that were once alive.</p>
      <div className="nb-actions"><button type="button" onClick={onReplay} className="gk-btn gk-go"><RotateCcw aria-hidden="true" />Play Again</button><Link href="/games/science" className="gk-btn gk-soft">Back to Science</Link></div>
      <nav aria-label="Continue learning" className="nb-links"><Link href="/games/my-learning-journey" className="nb-link">My Learning Journey</Link></nav>
    </div>
  </GameFrame>;
}
