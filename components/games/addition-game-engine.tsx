'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { ArrowRight, Check, RotateCcw, Settings2, X } from 'lucide-react';
import { Chip, GameFrame, Progress, Stars, TopBar } from '@/components/games/kit/kit';
import { BoltSays, WorkshopBuilt, WorkshopSign } from '@/components/games/workshop';
import { generateAdditionRound, type AdditionDifficulty, type AdditionQuestion } from '@/lib/games/addition-level-one';
import { getDifficultyProgress, readPreferredDifficulty, readProgress, recordGameResult, writePreferredDifficulty } from '@/lib/games/progress';
import { useLearningSession } from '@/hooks/use-learning-session';
import { recordSticker, starsForScore } from '@/lib/games/stickers';

type Phase = 'intro' | 'playing' | 'results';

const GAME_SLUG = 'addition-level-1';
const difficulties = ['easy', 'normal', 'challenge'] as const satisfies readonly AdditionDifficulty[];
const difficultyDetails: Record<AdditionDifficulty, { label: string; icon: string; description: string }> = {
  easy: { label: 'Easy', icon: '🟢', description: 'Addition within 10' },
  normal: { label: 'Medium', icon: '🔵', description: 'Within 20 + 3 word problems' },
  challenge: { label: 'Hard', icon: '🟣', description: 'Within 20 + 5 word problems' },
};
const correctMessages = ['Great job!', 'Correct!', 'Nice work!'];

export function AdditionGameEngine() {
  const { startLearningSession, completeLearningSession } = useLearningSession(GAME_SLUG);
  const [phase, setPhase] = useState<Phase>('intro');
  const [questions, setQuestions] = useState<AdditionQuestion[]>([]);
  const [questionIndex, setQuestionIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [difficulty, setDifficulty] = useState<AdditionDifficulty>('easy');
  const [bestScores, setBestScores] = useState<Record<AdditionDifficulty, number>>({ easy: 0, normal: 0, challenge: 0 });
  const [answers, setAnswers] = useState<boolean[]>([]);
  const [newToy, setNewToy] = useState(false);

  useEffect(() => {
    const preferred = readPreferredDifficulty() as AdditionDifficulty;
    const validDifficulty = difficulties.includes(preferred) ? preferred : 'easy';
    const progress = readProgress();
    setDifficulty(validDifficulty);
    setBestScores(Object.fromEntries(difficulties.map((mode) => [mode, getDifficultyProgress(progress, GAME_SLUG, mode).bestScore])) as Record<AdditionDifficulty, number>);
  }, []);

  const chooseDifficulty = (nextDifficulty: AdditionDifficulty) => {
    setDifficulty(nextDifficulty);
    writePreferredDifficulty(nextDifficulty);
  };

  const startGame = () => {
    setQuestions(generateAdditionRound(difficulty));
    setQuestionIndex(0);
    setSelectedAnswer(null);
    setScore(0);
    setAnswers([]);
    setPhase('playing');
    startLearningSession();
  };

  const selectAnswer = (answer: number) => {
    if (selectedAnswer !== null) return;
    setSelectedAnswer(answer);
    const right = answer === questions[questionIndex].correctAnswer;
    setAnswers((current) => [...current, right]);
    if (right) setScore((current) => current + 1);
  };

  const nextQuestion = () => {
    if (questionIndex === questions.length - 1) {
      recordGameResult(GAME_SLUG, difficulty, score);
      completeLearningSession(score, questions.length);
      setNewToy(recordSticker('maths', GAME_SLUG, starsForScore(score, questions.length)).isNew);
      setBestScores((current) => ({ ...current, [difficulty]: Math.max(current[difficulty], score) }));
      setPhase('results');
      return;
    }
    setQuestionIndex((current) => current + 1);
    setSelectedAnswer(null);
  };

  const shelfChip = <Link href="/games/math" className="gk-chip">← Workshop</Link>;

  if (phase === 'intro') {
    return <GameFrame world="workshop" phase="intro" labelledBy="addition-title">
      <TopBar title="Addition Level 1">{shelfChip}</TopBar>
      <div className="ws-intro">
        <WorkshopSign slug={GAME_SLUG} title="Addition Level 1" titleId="addition-title" detail="Build a block tower · 10 questions · no timer" />
        <BoltSays><p>Let&apos;s build a block tower! Choose a difficulty, then solve 10 friendly addition questions.</p></BoltSays>
        <fieldset className="ws-fieldset">
          <legend className="ws-legend">Choose difficulty</legend>
          <div className="ws-grid ws-grid-3" role="radiogroup" aria-label="Choose difficulty">
            {difficulties.map((mode) => {
              const detail = difficultyDetails[mode];
              return <button key={mode} type="button" role="radio" aria-checked={difficulty === mode} onClick={() => chooseDifficulty(mode)} className="ws-choice ws-option">
                <strong>{detail.label}</strong>
                <span>{detail.description}</span>
              </button>;
            })}
          </div>
        </fieldset>
        {bestScores[difficulty] > 0 && <p className="ws-status">{difficultyDetails[difficulty].label} best: {bestScores[difficulty]}/10</p>}
        <button type="button" onClick={startGame} className="gk-btn gk-go ws-start">Start Game<ArrowRight aria-hidden="true" /></button>
      </div>
    </GameFrame>;
  }

  if (phase === 'results') {
    const message = score === 10 ? 'Amazing work!' : score >= 8 ? 'Great job!' : score >= 6 ? 'Nice work — keep practising!' : 'Good try! Play again and see if you can improve.';
    return <GameFrame world="workshop" phase="results" labelledBy="addition-results">
      <TopBar title="Addition Level 1">{shelfChip}</TopBar>
      <div className="gk-center">
        <h2 id="addition-results" className="ws-heading-results">Well Done! You built a block tower!</h2>
        <p className="ws-score">You got <strong>{score}</strong> of 10 right · {difficultyDetails[difficulty].label}</p>
        <Stars count={starsForScore(score, 10)} big />
        <WorkshopBuilt slug={GAME_SLUG} isNew={newToy} />
        <BoltSays><p>{message}</p><p>Best scores: {difficulties.map((mode) => `${difficultyDetails[mode].label} ${bestScores[mode]}/10`).join(' · ')}</p></BoltSays>
        <div className="ws-actions">
          <button type="button" onClick={startGame} className="gk-btn gk-go"><RotateCcw aria-hidden="true" />Play Again</button>
          <button type="button" onClick={() => setPhase('intro')} className="gk-btn gk-soft"><Settings2 aria-hidden="true" />Change Difficulty</button>
        </div>
        <nav aria-label="Continue learning" className="ws-links"><Link href="/games/math/addition-level-2" className="ws-link">Try Addition Level 2</Link><Link href="/games/math/subtraction-level-1" className="ws-link">Build the toy train next</Link><Link href="/games/math" className="ws-link">Back to the workshop</Link></nav>
      </div>
    </GameFrame>;
  }

  const question = questions[questionIndex];
  const answeredCorrectly = selectedAnswer === question.correctAnswer;
  const [first, second] = question.operands;
  const showBlocks = question.kind === 'equation' && first + second <= 20;

  return <GameFrame world="workshop" phase="playing" labelledBy="addition-question">
    <TopBar title="Addition Level 1"><Chip label={`Question ${questionIndex + 1} of ${questions.length}`}>{questionIndex + 1}/{questions.length}</Chip><Chip>Score {score}</Chip></TopBar>
    <div className="ws-play">
      <Progress results={answers} current={questionIndex} total={questions.length} />
      <BoltSays><p>{question.kind === 'wordProblem' ? 'Word problem! Read it carefully, then pick the answer.' : 'Put the two piles of blocks together. How many blocks altogether?'}</p></BoltSays>
      <div className="ws-panel ws-bench">
        {question.kind === 'wordProblem' && <p className="ws-kind">Word problem · {difficultyDetails[difficulty].label}</p>}
        {showBlocks && <div className="ws-piles" role="img" aria-label={`${first} red blocks and ${second} blue blocks`}><Pile count={first} colour="#e8503a" /><span className="ws-op" aria-hidden="true">+</span><Pile count={second} colour="#2f80ed" /></div>}
        <h2 id="addition-question" className={`ws-heading${question.kind === 'equation' ? ' ws-heading-big' : ''}`}>{question.prompt}</h2>
      </div>
      <div className="ws-grid ws-grid-4" aria-label="Answer choices">
        {question.choices.map((choice) => {
          const isSelected = selectedAnswer === choice;
          const isCorrectChoice = selectedAnswer !== null && choice === question.correctAnswer;
          return <button key={choice} type="button" disabled={selectedAnswer !== null} onClick={() => selectAnswer(choice)} className={`ws-choice ${isCorrectChoice ? 'ws-right' : isSelected ? 'ws-wrong' : ''}`}>
            <span className="ws-big">{choice}</span>
            {isCorrectChoice && <span className="ws-tag"><Check aria-hidden="true" />Right</span>}
            {isSelected && !isCorrectChoice && <span className="ws-tag"><X aria-hidden="true" />Your choice</span>}
          </button>;
        })}
      </div>
      <div role="status" aria-live="polite">{selectedAnswer !== null && <BoltSays><p>{answeredCorrectly ? `✓ ${correctMessages[questionIndex % correctMessages.length]}` : `Almost! The answer is ${question.correctAnswer}.`}</p><p>{question.explanation}</p></BoltSays>}</div>
      {selectedAnswer !== null && <button type="button" onClick={nextQuestion} className="gk-btn gk-go ws-next">{questionIndex === questions.length - 1 ? 'See Results' : 'Next Question'}<ArrowRight aria-hidden="true" /></button>}
    </div>
  </GameFrame>;
}

/** A pile of toy blocks, five to a row. */
function Pile({ count, colour }: { count: number; colour: string }) {
  return <span className="ws-pile" style={{ ['--ws-block' as string]: colour, gridTemplateColumns: `repeat(${Math.min(5, Math.max(count, 1))},22px)` }} aria-hidden="true">{Array.from({ length: count }, (_, i) => <i key={i} />)}</span>;
}
