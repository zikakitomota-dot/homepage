'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { ArrowRight, Check, Globe2, Landmark, MapPin, RotateCcw, X } from 'lucide-react';
import { Penguin } from '@/components/games/kit/art';
import { Chip, GameFrame, Progress, Stars, TopBar } from '@/components/games/kit/kit';
import { PassportCover, PassportStamp } from '@/components/games/passport';
import { recordSticker, starsForScore } from '@/lib/games/stickers';
import { trackEvent } from '@/lib/analytics';
import { generateLandmarkRound, getLandmark, type LandmarkQuestion } from '@/lib/games/landmark-explorer';
import { useLearningSession } from '@/hooks/use-learning-session';

type Phase = 'intro' | 'playing' | 'results';
const GAME_ID = 'landmark_explorer';
const praise = ['Excellent exploring!', 'Landmark located!', 'Brilliant clue work!'];
const passportChip = <Link href="/games/geography" className="gk-chip"><Globe2 aria-hidden="true" />Passport</Link>;

/** A landmark photo as a postcard; the caption (name and country) stays hidden until the answer is chosen. */
function LandmarkPicture({ landmarkId, concealed = false, eager = false, plain = false }: { landmarkId: string; concealed?: boolean; eager?: boolean; plain?: boolean }) {
  const item = getLandmark(landmarkId);
  return <figure className={`pp-postcard m-0 ${plain ? 'pp-postcard-plain' : ''}`}>
    {!plain && <span className="pp-postcard-from">{concealed ? 'Postcard from somewhere' : `Postcard from ${item.country}`}</span>}
    <div className="relative aspect-[3/2] w-full overflow-hidden rounded"><Image src={item.image} alt={concealed ? `Landmark to identify: ${item.imageDescription}` : `${item.name}: ${item.imageDescription}`} fill sizes="(max-width: 640px) calc(100vw - 56px), 640px" loading={eager ? 'eager' : 'lazy'} className="object-contain" /></div>
    {!concealed && <figcaption>{item.name} · {item.country}</figcaption>}
  </figure>;
}

export function LandmarkExplorerGame() {
  const { startLearningSession, completeLearningSession } = useLearningSession('landmark-explorer');
  const [phase, setPhase] = useState<Phase>('intro');
  const [questions, setQuestions] = useState<LandmarkQuestion[]>([]);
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
    const round = generateLandmarkRound();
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
      setNewStamp(recordSticker('geography', 'landmark-explorer', starsForScore(score, questions.length)).isNew);
      trackEvent('game_completed', { game: GAME_ID, difficulty: 'level_1', correct: String(score), questions: String(questions.length) });
      return;
    }
    setQuestionIndex((value) => value + 1); setSelected(null);
  };

  if (phase === 'intro') return <GameFrame world="passport" phase="intro" labelledBy="landmark-welcome">
    <TopBar title="Landmark Explorer">{passportChip}</TopBar>
    <div className="pp-intro">
      <PassportCover icon={<Landmark aria-hidden="true" />} title="Landmark Explorer" titleId="landmark-welcome" detail="10 stops · no timer" />
      <div className="gk-guide"><Penguin /><div className="gk-say"><p>Use real photographs and friendly clues to recognise famous places, then connect each one with its country and continent.</p></div></div>
      <div className="pp-trio" aria-hidden="true">{['petronas-towers', 'eiffel-tower', 'uluru'].map((id) => <LandmarkPicture key={id} landmarkId={id} />)}</div>
      <div className="pp-facts"><div><strong>10 stops</strong>A new route each time</div><div><strong>30 landmarks</strong>Built and natural wonders</div><div><strong>4 challenge types</strong>Pictures, places and clues</div></div>
      <button type="button" onClick={() => startGame()} className="gk-btn gk-go pp-start">Start Exploring<ArrowRight aria-hidden="true" /></button>
    </div>
  </GameFrame>;

  if (phase === 'results') {
    const message = score === 10 ? 'World Landmark Expert!' : score >= 8 ? 'Amazing Explorer!' : score >= 6 ? 'Great Journey!' : 'A Strong Start!';
    return <GameFrame world="passport" phase="results" labelledBy="landmark-results">
      <TopBar title="Landmark Explorer">{passportChip}</TopBar>
      <div className="gk-center">
        <PassportStamp slug="landmark-explorer" isNew={newStamp} />
        <h2 id="landmark-results" ref={resultsHeading} tabIndex={-1} className="pp-heading">{message}</h2>
        <Stars count={starsForScore(score, 10)} big />
        <p className="pp-score">Your score: <strong>{score}</strong> / 10</p>
        <p className="pp-message">You completed picture, country, continent and detective challenges. Replay to visit a different mix of landmarks.</p>
        <div className="pp-actions"><button type="button" onClick={() => startGame('play_again')} className="gk-btn gk-go"><RotateCcw aria-hidden="true" />Explore Again</button><Link href="/games/geography" className="gk-btn gk-soft">Back to Geography</Link></div>
        <nav aria-label="Continue learning" className="pp-links"><Link href="/games/my-learning-journey" className="pp-link">My Learning Journey</Link></nav>
      </div>
    </GameFrame>;
  }

  const question = questions[questionIndex];
  const item = getLandmark(question.landmarkId);
  const correct = selected === question.correctAnswer;
  const labels: Record<LandmarkQuestion['type'], string> = { 'recognise-landmark': 'Recognise the landmark', 'find-country': 'Find the country', 'match-continent': 'Match the continent', 'landmark-detective': 'Landmark detective' };

  return <GameFrame world="passport" phase="playing" labelledBy="landmark-question">
    <TopBar title="Landmark Explorer"><Chip label={`Stop ${questionIndex + 1} of 10`}>{questionIndex + 1}/10</Chip><Chip>Score {score}</Chip></TopBar>
    <div className="pp-play">
      <Progress results={history} current={questionIndex} total={10} />
      <div className="pp-page">
        <p className="pp-kind">{labels[question.type]} · Level 1</p>
        <h2 id="landmark-question" ref={questionHeading} tabIndex={-1} className="pp-heading">{question.prompt}</h2>
        {!question.showImage && <p className="pp-clue"><MapPin aria-hidden="true" />Use the words in the question as your clue. A photograph appears after you answer.</p>}
      </div>
      {question.showImage && <LandmarkPicture landmarkId={question.landmarkId} concealed={selected === null} eager />}
      <div className="pp-grid" role="group" aria-label="Answer choices">{question.options.map((option) => { const optionCorrect = selected !== null && option === question.correctAnswer; const optionWrong = selected === option && option !== question.correctAnswer; return <button key={option} type="button" disabled={selected !== null} onClick={() => submitAnswer(option)} className={`pp-choice motion-safe:transition-shadow ${optionCorrect ? 'pp-right' : optionWrong ? 'pp-wrong' : ''}`}><span>{option}</span>{optionCorrect && <span className="pp-tag"><Check aria-hidden="true" />Correct</span>}{optionWrong && <span className="pp-tag"><X aria-hidden="true" />Your choice</span>}</button>; })}</div>
      <div role="status" aria-live="polite" aria-atomic="true">{selected !== null && <div className="gk-guide"><Penguin /><div className="gk-say"><p>{correct ? `✓ ${praise[questionIndex % praise.length]}` : `Good try. The answer is ${question.correctAnswer}.`}</p><p>{question.explanation}</p></div></div>}</div>
      {selected !== null && !question.showImage && <LandmarkPicture landmarkId={item.id} />}
      {selected !== null && <button type="button" onClick={nextQuestion} className="gk-btn gk-go">{questionIndex === 9 ? 'See Results' : 'Next Stop'}<ArrowRight aria-hidden="true" /></button>}
    </div>
  </GameFrame>;
}
