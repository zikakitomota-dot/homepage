'use client';

import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { ArrowRight, Check, Footprints, RotateCcw, X } from 'lucide-react';
import { Chip, GameFrame, Progress, Stars, TopBar } from '@/components/games/kit/kit';
import { BoltSays, WorkshopBuilt, WorkshopSign } from '@/components/games/workshop';
import { recordSticker, starsForScore } from '@/lib/games/stickers';
import { trackEvent } from '@/lib/analytics';
import { generateSubtractionRound, type SubtractionQuestion } from '@/lib/games/subtraction-level-one';
import { useLearningSession } from '@/hooks/use-learning-session';

type Phase = 'intro' | 'playing' | 'results';
const GAME_ID = 'subtraction_adventure';
const typeLabels: Record<SubtractionQuestion['type'], string> = { picture: 'Picture subtraction', number: 'Number challenge', 'missing-number': 'Missing number', 'number-line': 'Number line adventure' };
const praise = ['Great taking away!', 'Correct counting!', 'Brilliant backwards thinking!'];

export function SubtractionAdventureGame() {
  const { startLearningSession, completeLearningSession } = useLearningSession('subtraction-level-1');
  const [phase, setPhase] = useState<Phase>('intro');
  const [questions, setQuestions] = useState<SubtractionQuestion[]>([]);
  const [questionIndex, setQuestionIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [removed, setRemoved] = useState<number[]>([]);
  const [score, setScore] = useState(0);
  const [answers, setAnswers] = useState<boolean[]>([]);
  const [newToy, setNewToy] = useState(false);
  const questionHeading = useRef<HTMLHeadingElement>(null);
  const resultsHeading = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    if (phase === 'playing') questionHeading.current?.focus();
    if (phase === 'results') resultsHeading.current?.focus();
  }, [phase, questionIndex]);

  const startGame = (eventName: 'game_started' | 'play_again' = 'game_started') => {
    const round = generateSubtractionRound();
    setQuestions(round); setQuestionIndex(0); setSelectedAnswer(null); setRemoved([]); setScore(0); setAnswers([]); setPhase('playing');
    startLearningSession();
    trackEvent(eventName, { game: GAME_ID, difficulty: 'level_1', questions: String(round.length) });
  };

  const submitAnswer = (answer: number) => {
    if (selectedAnswer !== null) return;
    const question = questions[questionIndex];
    const correct = answer === question.correctAnswer;
    setSelectedAnswer(answer);
    setAnswers((value) => [...value, correct]);
    if (correct) setScore((value) => value + 1);
    trackEvent('answer_submitted', { game: GAME_ID, question: question.id, question_type: question.type, correct: String(correct) });
  };

  const nextQuestion = () => {
    if (questionIndex === questions.length - 1) {
      completeLearningSession(score, questions.length);
      setNewToy(recordSticker('maths', 'subtraction-level-1', starsForScore(score, questions.length)).isNew);
      setPhase('results');
      trackEvent('game_completed', { game: GAME_ID, difficulty: 'level_1', correct: String(score), questions: String(questions.length) });
      return;
    }
    setQuestionIndex((value) => value + 1); setSelectedAnswer(null); setRemoved([]);
  };

  const shelfChip = <Link href="/games/math" className="gk-chip">← Workshop</Link>;

  if (phase === 'intro') return <GameFrame world="workshop" phase="intro" labelledBy="subtraction-title">
    <TopBar title="Subtraction Adventure">{shelfChip}</TopBar>
    <div className="ws-intro">
      <WorkshopSign slug="subtraction-level-1" title="Subtraction Adventure" titleId="subtraction-title" detail="Build a toy train · 10 challenges · no timer" />
      <BoltSays><p>All aboard! Take objects away, solve number puzzles and hop backwards along a number line. Every journey has 10 challenges and no answer is below zero.</p></BoltSays>
      <ul className="ws-grid ws-grid-4" style={{ margin: 0, padding: 0, listStyle: 'none' }}>
        <li className="ws-panel" style={{ alignItems: 'center', textAlign: 'center', gap: 4 }}><strong>Pictures</strong><span className="ws-small">Cross objects out</span></li>
        <li className="ws-panel" style={{ alignItems: 'center', textAlign: 'center', gap: 4 }}><strong>9 − 4</strong><span className="ws-small">Solve expressions</span></li>
        <li className="ws-panel" style={{ alignItems: 'center', textAlign: 'center', gap: 4 }}><strong>10 − ?</strong><span className="ws-small">Find missing parts</span></li>
        <li className="ws-panel" style={{ alignItems: 'center', textAlign: 'center', gap: 4 }}><strong>← ← ←</strong><span className="ws-small">Move backwards</span></li>
      </ul>
      <button type="button" onClick={() => startGame()} className="gk-btn gk-go ws-start">Start Adventure<ArrowRight aria-hidden="true" /></button>
    </div>
  </GameFrame>;

  if (phase === 'results') {
    const message = score === 10 ? 'Subtraction Superstar!' : score >= 8 ? 'Amazing Adventurer!' : score >= 6 ? 'Great Backwards Thinking!' : 'A Strong Start!';
    return <GameFrame world="workshop" phase="results" labelledBy="subtraction-results">
      <TopBar title="Subtraction Adventure">{shelfChip}</TopBar>
      <div className="gk-center">
        <h2 id="subtraction-results" ref={resultsHeading} tabIndex={-1} className="ws-heading-results">{message}</h2>
        <p className="ws-score">You got <strong>{score}</strong> of 10 right</p>
        <Stars count={starsForScore(score, 10)} big />
        <WorkshopBuilt slug="subtraction-level-1" isNew={newToy} />
        <BoltSays><p>You practised taking away with objects, expressions, missing numbers and number-line steps.</p></BoltSays>
        <div className="ws-actions"><button type="button" onClick={() => startGame('play_again')} className="gk-btn gk-go"><RotateCcw aria-hidden="true" />Play Again</button></div>
        <nav aria-label="Continue learning" className="ws-links"><Link href="/games/math/subtraction-level-2" className="ws-link">Try Subtraction Level 2</Link><Link href="/games/math/number-sense" className="ws-link">Build the abacus next</Link><Link href="/games/math" className="ws-link">Back to the workshop</Link></nav>
      </div>
    </GameFrame>;
  }

  const question = questions[questionIndex];
  const correct = selectedAnswer === question.correctAnswer;
  const remaining = question.minuend - removed.length;

  return <GameFrame world="workshop" phase="playing" labelledBy="subtraction-question">
    <TopBar title="Subtraction Adventure"><Chip label={`Challenge ${questionIndex + 1} of 10`}>{questionIndex + 1}/10</Chip><Chip>Score {score}</Chip></TopBar>
    <div className="ws-play">
      <Progress results={answers} current={questionIndex} total={10} />
      <div className="ws-panel ws-bench"><p className="ws-kind">{typeLabels[question.type]}</p><h2 id="subtraction-question" ref={questionHeading} tabIndex={-1} className="ws-heading">{question.prompt}</h2></div>
      {question.type === 'picture' && <PictureInteraction question={question} removed={removed} setRemoved={setRemoved} disabled={selectedAnswer !== null} remaining={remaining} onCheck={() => submitAnswer(remaining)} />}
      {question.type === 'number-line' && <NumberLineInteraction question={question} selected={selectedAnswer} onSelect={submitAnswer} />}
      {(question.type === 'number' || question.type === 'missing-number') && <AnswerChoices question={question} selected={selectedAnswer} onSelect={submitAnswer} />}
      <div role="status" aria-live="polite">{selectedAnswer !== null && <BoltSays><p>{correct ? `✓ ${praise[questionIndex % praise.length]}` : `Good try. The answer is ${question.correctAnswer}.`}</p><p>{question.explanation}</p></BoltSays>}</div>
      {selectedAnswer !== null && <button type="button" onClick={nextQuestion} className="gk-btn gk-go ws-next">{questionIndex === 9 ? 'See Results' : 'Next Challenge'}<ArrowRight aria-hidden="true" /></button>}
    </div>
  </GameFrame>;
}

function PictureInteraction({ question, removed, setRemoved, disabled, remaining, onCheck }: { question: SubtractionQuestion; removed: number[]; setRemoved: (value: number[]) => void; disabled: boolean; remaining: number; onCheck: () => void }) {
  const toggle = (index: number) => {
    if (disabled) return;
    if (removed.includes(index)) setRemoved(removed.filter((value) => value !== index));
    else if (removed.length < question.subtrahend) setRemoved([...removed, index]);
  };
  return <div className="ws-panel"><p className="ws-text" style={{ textAlign: 'center', fontWeight: 700 }} aria-live="polite">Crossed out {removed.length} of {question.subtrahend}. {remaining} objects are still showing.</p><div className="ws-objects" aria-label={`${question.minuend} interactive objects. Cross out ${question.subtrahend}.`}>{Array.from({ length: question.minuend }, (_, index) => { const crossed = removed.includes(index); return <button key={index} type="button" disabled={disabled} aria-pressed={crossed} aria-label={`${question.object} ${index + 1}, ${crossed ? 'crossed out; activate to restore' : 'not crossed out; activate to remove'}`} onClick={() => toggle(index)} className="ws-object"><span aria-hidden="true">{question.object}</span></button>; })}</div><button type="button" onClick={onCheck} disabled={removed.length !== question.subtrahend || disabled} className="gk-btn gk-go ws-start">Check {remaining} Remaining</button></div>;
}

function NumberLineInteraction({ question, selected, onSelect }: { question: SubtractionQuestion; selected: number | null; onSelect: (answer: number) => void }) {
  const values = Array.from({ length: question.minuend + 1 }, (_, value) => value);
  return <div className="ws-panel"><p className="ws-text" style={{ textAlign: 'center', fontWeight: 700 }}><Footprints className="mr-2 inline h-5 w-5" aria-hidden="true" />Choose where you land after moving back {question.subtrahend} steps.</p><p className="ws-small" style={{ textAlign: 'center' }}>Swipe or scroll sideways to see the whole number line.</p><div className="ws-line"><div className="ws-ticks" style={{ gridTemplateColumns: `repeat(${values.length}, minmax(40px, 1fr))` }} aria-label={`Interactive number line from 0 to ${question.minuend}`}>{values.map((value) => { const inPath = selected !== null && value >= selected && value <= question.minuend; const chosen = selected === value; return <button key={value} type="button" disabled={selected !== null} onClick={() => onSelect(value)} aria-label={`${value}${value === question.minuend ? ', starting point' : ''}`} className={`ws-tick ${chosen ? 'ws-tick-land' : value === question.minuend ? 'ws-tick-start' : inPath ? 'ws-tick-path' : ''}`}>{inPath && value < question.minuend && <span className="ws-hop" aria-hidden="true">←</span>}{value}</button>; })}</div></div><p className="ws-small" style={{ textAlign: 'center' }}>Start at the yellow number with the dark outline. Each arrow after your choice shows one backward step.</p></div>;
}

function AnswerChoices({ question, selected, onSelect }: { question: SubtractionQuestion; selected: number | null; onSelect: (answer: number) => void }) {
  return <div className="ws-grid ws-grid-4" aria-label="Answer choices">{question.choices.map((option) => { const optionCorrect = selected !== null && option === question.correctAnswer; const optionWrong = selected === option && option !== question.correctAnswer; return <button key={option} type="button" disabled={selected !== null} onClick={() => onSelect(option)} className={`ws-choice ${optionCorrect ? 'ws-right' : optionWrong ? 'ws-wrong' : ''}`}><span className="ws-big">{option}</span>{optionCorrect && <span className="ws-tag"><Check aria-hidden="true" />Right</span>}{optionWrong && <span className="ws-tag"><X aria-hidden="true" />Your choice</span>}</button>; })}</div>;
}
