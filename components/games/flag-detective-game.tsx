'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { ArrowRight, Check, Flag, Globe2, RotateCcw, X } from 'lucide-react';
import { Penguin } from '@/components/games/kit/art';
import { Chip, GameFrame, Progress, Stars, TopBar } from '@/components/games/kit/kit';
import { PassportCover, PassportStamp } from '@/components/games/passport';
import { recordSticker, starsForScore } from '@/lib/games/stickers';
import { trackEvent } from '@/lib/analytics';
import { generateFlagRound, getFlagCountry, type FlagQuestion } from '@/lib/games/flag-detective';
import { useLearningSession } from '@/hooks/use-learning-session';

type Phase = 'intro' | 'playing' | 'results';
const GAME_ID = 'flag_detective';
const praise = ['Sharp spotting!', 'Case solved!', 'Great detecting!'];
const passportChip = <Link href="/games/geography" className="gk-chip"><Globe2 aria-hidden="true" />Passport</Link>;

function FlagPicture({ countryId, concealedName = false, priority = false }: { countryId: string; concealedName?: boolean; priority?: boolean }) {
  const item = getFlagCountry(countryId);
  const alt = concealedName ? `National flag to identify: ${item.description}` : `Flag of ${item.name}: ${item.description}`;
  return <div className="flex min-h-24 items-center justify-center p-1 sm:min-h-32">
    <Image src={item.asset} alt={alt} width={240} height={160} priority={priority} unoptimized className="h-auto max-h-28 w-auto max-w-full object-contain drop-shadow-sm sm:max-h-32" />
  </div>;
}

export function FlagDetectiveGame() {
  const { startLearningSession, completeLearningSession } = useLearningSession('flag-detective');
  const [phase, setPhase] = useState<Phase>('intro');
  const [questions, setQuestions] = useState<FlagQuestion[]>([]);
  const [questionIndex, setQuestionIndex] = useState(0);
  const [selected, setSelected] = useState<string | null>(null);
  const [score, setScore] = useState(0);
  const [history, setHistory] = useState<boolean[]>([]);
  const [newStamp, setNewStamp] = useState(false);
  const questionHeading = useRef<HTMLHeadingElement>(null);
  const resultsHeading = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    if (phase === 'playing') questionHeading.current?.focus({ preventScroll: true });
    if (phase === 'results') resultsHeading.current?.focus({ preventScroll: true });
  }, [phase, questionIndex]);

  const startGame = (eventName: 'game_started' | 'play_again' = 'game_started') => {
    const round = generateFlagRound();
    setQuestions(round); setQuestionIndex(0); setSelected(null); setScore(0); setHistory([]); setPhase('playing');
    startLearningSession();
    trackEvent(eventName, { game: GAME_ID, difficulty: 'level_1', questions: String(round.length) });
  };

  const submitAnswer = (answer: string) => {
    if (selected !== null) return;
    const question = questions[questionIndex];
    const correct = answer === question.correctAnswer;
    setSelected(answer);
    setHistory((current) => [...current, correct]);
    if (correct) setScore((value) => value + 1);
    trackEvent('answer_submitted', { game: GAME_ID, question: question.id, question_type: question.type, correct: String(correct) });
  };

  const nextQuestion = () => {
    if (questionIndex === questions.length - 1) {
      completeLearningSession(score, questions.length);
      setPhase('results');
      setNewStamp(recordSticker('geography', 'flag-detective', starsForScore(score, questions.length)).isNew);
      trackEvent('game_completed', { game: GAME_ID, difficulty: 'level_1', correct: String(score), questions: String(questions.length) });
      return;
    }
    setQuestionIndex((value) => value + 1); setSelected(null);
  };

  if (phase === 'intro') return <GameFrame world="passport" phase="intro" labelledBy="flag-welcome">
    <TopBar title="Flag Detective">{passportChip}</TopBar>
    <div className="pp-intro">
      <PassportCover icon={<Flag aria-hidden="true" />} title="Flag Detective" titleId="flag-welcome" detail="10 mysteries · no timer" />
      <div className="gk-guide"><Penguin /><div className="gk-say"><p>Look closely at colours, shapes and symbols to match national flags with countries around the world.</p></div></div>
      <div className="pp-trio" aria-hidden="true">{['my', 'br', 'za'].map((id) => <div key={id} className="pp-postcard"><FlagPicture countryId={id} /></div>)}</div>
      <div className="pp-facts"><div><strong>10 mysteries</strong>No country repeats</div><div><strong>54 real flags</strong>From six world regions</div><div><strong>Clues after answers</strong>Learn what to notice</div></div>
      <button type="button" onClick={() => startGame()} className="gk-btn gk-go pp-start">Start Detecting<ArrowRight aria-hidden="true" /></button>
    </div>
  </GameFrame>;

  if (phase === 'results') {
    const message = score === 10 ? 'Master Flag Detective!' : score >= 8 ? 'Brilliant Detective!' : score >= 6 ? 'Case Cracked!' : 'A Strong Start!';
    return <GameFrame world="passport" phase="results" labelledBy="flag-results">
      <TopBar title="Flag Detective">{passportChip}</TopBar>
      <div className="gk-center">
        <PassportStamp slug="flag-detective" isNew={newStamp} />
        <h2 id="flag-results" ref={resultsHeading} tabIndex={-1} className="pp-heading">{message}</h2>
        <Stars count={starsForScore(score, 10)} big />
        <p className="pp-score">Your score: <strong>{score}</strong> / 10</p>
        <p className="pp-message">You completed all four detective challenge types. Replay for ten different countries and shuffled choices.</p>
        <div className="pp-actions"><button type="button" onClick={() => startGame('play_again')} className="gk-btn gk-go"><RotateCcw aria-hidden="true" />Investigate Again</button><Link href="/games/geography" className="gk-btn gk-soft">Back to Geography</Link></div>
        <nav aria-label="Continue learning" className="pp-links"><Link href="/games/my-learning-journey" className="pp-link">My Learning Journey</Link></nav>
      </div>
    </GameFrame>;
  }

  const question = questions[questionIndex];
  const correct = selected === question.correctAnswer;
  const visualQuestion = question.type === 'guess-country';
  const flagOptions = question.type === 'find-flag';
  const mark = (option: string) => selected !== null && option === question.correctAnswer ? 'pp-right' : selected === option ? 'pp-wrong' : '';
  const tag = (option: string) => selected !== null && option === question.correctAnswer ? <span className="pp-tag"><Check aria-hidden="true" />Correct</span> : selected === option ? <span className="pp-tag"><X aria-hidden="true" />Your choice</span> : null;

  return <GameFrame world="passport" phase="playing" labelledBy="flag-question">
    <TopBar title="Flag Detective"><Chip label={`Challenge ${questionIndex + 1} of 10`}>{questionIndex + 1}/10</Chip><Chip>Score {score}</Chip></TopBar>
    <div className="pp-play">
      <Progress results={history} current={questionIndex} total={10} />
      <div className="pp-page">
        <p className="pp-kind">{question.type === 'guess-country' ? 'Guess the country' : question.type === 'find-flag' ? 'Find the flag' : question.type === 'detective-clue' ? 'Detective clue' : 'Flag fact'} · Level 1</p>
        <h2 id="flag-question" ref={questionHeading} tabIndex={-1} className="pp-heading">{question.prompt}</h2>
      </div>
      {visualQuestion && <div className="pp-postcard pp-postcard-narrow"><span className="pp-postcard-from">Mystery flag</span><FlagPicture countryId={question.flagId} concealedName priority /></div>}
      {flagOptions ? <div className="pp-grid" role="group" aria-label="Flag answer choices">{question.options.map((option, index) => { const item = getFlagCountry(option); return <button key={option} type="button" disabled={selected !== null} onClick={() => submitAnswer(option)} aria-label={selected === null ? `Flag option ${index + 1}: ${item.description}` : `Flag option ${index + 1}, ${item.name}`} className={`pp-choice motion-safe:transition-shadow ${mark(option)}`}><FlagPicture countryId={option} concealedName={selected === null} />{selected !== null && <span>{item.name}</span>}{tag(option)}</button>; })}</div>
        : <div className="pp-grid" role="group" aria-label="Answer choices">{question.options.map((option) => <button key={option} type="button" disabled={selected !== null} onClick={() => submitAnswer(option)} className={`pp-choice motion-safe:transition-shadow ${mark(option)}`}><span>{getFlagCountry(option).name}</span>{tag(option)}</button>)}</div>}
      <div role="status" aria-live="polite" aria-atomic="true">{selected !== null && <div className="gk-guide"><Penguin /><div className="gk-say"><p>{correct ? `✓ ${praise[questionIndex % praise.length]}` : `Good try. The answer is ${getFlagCountry(question.correctAnswer).name}.`}</p><p>{question.explanation}</p></div></div>}</div>
      {selected !== null && <button type="button" onClick={nextQuestion} className="gk-btn gk-go">{questionIndex === 9 ? 'See Results' : 'Next Challenge'}<ArrowRight aria-hidden="true" /></button>}
    </div>
  </GameFrame>;
}
