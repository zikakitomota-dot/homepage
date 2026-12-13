'use client';

import { useEffect, useId, useRef, useState } from 'react';
import Link from 'next/link';
import { ArrowRight, Check, Compass, Globe2, RotateCcw, Waves, X } from 'lucide-react';
import { Penguin } from '@/components/games/kit/art';
import { Chip, GameFrame, Progress, Stars, TopBar } from '@/components/games/kit/kit';
import { PassportCover, PassportStamp } from '@/components/games/passport';
import { recordSticker, starsForScore } from '@/lib/games/stickers';
import { trackEvent } from '@/lib/analytics';
import { continentMapPaths } from '@/lib/games/continent-map-paths';
import { generateOceanRound, getOcean, oceans, type OceanId, type OceanQuestion } from '@/lib/games/ocean-explorer';
import { useLearningSession } from '@/hooks/use-learning-session';

type Phase = 'intro' | 'playing' | 'results';

const GAME_ID = 'ocean_explorer';
const positiveMessages = ['Wonderful navigating!', 'You found it!', 'Great ocean knowledge!'];
const passportChip = <Link href="/games/geography" className="gk-chip"><Globe2 aria-hidden="true" />Passport</Link>;
const markerLocations: Record<OceanId, readonly { x: number; y: number; label: string }[]> = {
  pacific: [{ x: 72, y: 225, label: 'western map edge' }, { x: 792, y: 225, label: 'eastern map edge' }],
  atlantic: [{ x: 368, y: 215, label: 'between the Americas and Europe and Africa' }],
  indian: [{ x: 570, y: 280, label: 'between Africa and Australia' }],
  southern: [{ x: 432, y: 382, label: 'around Antarctica' }],
  arctic: [{ x: 432, y: 43, label: 'around the North Pole' }],
};

function OceanMap({ target, selected, resolved, interactive, onSelect }: { target?: OceanId; selected?: OceanId | null; resolved?: boolean; interactive?: boolean; onSelect?: (id: OceanId) => void }) {
  const titleId = useId();
  const descriptionId = useId();
  const answer = target;
  return <div className="pp-postcard pp-postcard-plain">
    <div className="relative" role={interactive ? 'group' : undefined} aria-labelledby={`${titleId} ${descriptionId}`}>
    <svg viewBox="0 0 864 432" role="img" aria-hidden={interactive ? 'true' : undefined} aria-labelledby={!interactive ? `${titleId} ${descriptionId}` : undefined} className="h-auto w-full drop-shadow-sm">
      <title id={titleId}>World map with five labelled ocean markers</title>
      <desc id={descriptionId}>{interactive ? 'Choose an ocean marker. The Pacific has linked markers on both edges.' : target ? `${getOcean(target).name} is marked.` : 'The five named oceans are shown around the continents.'}</desc>
      <rect width="864" height="432" rx="18" fill="#dff5fb" />
      {[...Array(5)].map((_, index) => <line key={`lat-${index}`} x1="0" x2="864" y1={(index + 1) * 72} y2={(index + 1) * 72} stroke="#acd8e6" strokeWidth="1" strokeDasharray="4 7" />)}
      {[...Array(11)].map((_, index) => <line key={`lon-${index}`} y1="0" y2="432" x1={(index + 1) * 72} x2={(index + 1) * 72} stroke="#acd8e6" strokeWidth="1" strokeDasharray="4 7" />)}
      {Object.values(continentMapPaths).flatMap((paths, groupIndex) => paths.map((path, pathIndex) => <path key={`${groupIndex}-${pathIndex}`} d={path} fill="#d8dfd6" fillRule="evenodd" stroke="#ffffff" strokeWidth="0.8" vectorEffect="non-scaling-stroke" />))}
    </svg>
      {oceans.flatMap((ocean) => markerLocations[ocean.id].map((marker, markerIndex) => {
        const isSelected = selected === ocean.id;
        const isCorrect = resolved && answer === ocean.id;
        const isWrong = resolved && isSelected && answer !== ocean.id;
        const isTarget = !interactive && target === ocean.id;
        const muted = !interactive && target && !isTarget;
        const fill = isCorrect ? '#15803d' : isWrong ? '#c2410c' : isTarget ? ocean.colour : muted ? '#94a3b8' : ocean.colour;
        const activate = () => interactive && !resolved && onSelect?.(ocean.id);
        const shortLabel = ocean.id === 'pacific' ? 'Pac' : ocean.id === 'atlantic' ? 'Atl' : ocean.id === 'southern' ? 'Sth' : ocean.id === 'arctic' ? 'Arc' : 'Ind';
        return <button key={`${ocean.id}-${markerIndex}`} type="button" disabled={!interactive || resolved} aria-label={interactive ? `Choose ${ocean.name}, ${marker.label}` : `${ocean.name}, ${marker.label}`} onClick={activate} style={{ left: `${(marker.x / 864) * 100}%`, top: `${(marker.y / 432) * 100}%`, backgroundColor: `color-mix(in srgb, ${fill} 74%, #0f172a)` }} className={`absolute flex h-12 w-12 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-[3px] border-white text-[11px] font-extrabold text-white shadow-md transition-transform motion-reduce:transition-none disabled:opacity-100 ${interactive && !resolved ? 'cursor-pointer hover:scale-110 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-slate-900 focus-visible:ring-offset-2' : 'cursor-default'} ${isSelected || isTarget || isCorrect ? 'scale-110' : ''}`}>
          {shortLabel}<span className="sr-only"> {ocean.name}</span>
        </button>;
      }))}
    </div>
    <div className="pp-small mt-2 flex flex-wrap justify-center gap-x-3 gap-y-1 text-[11px] font-semibold" aria-hidden="true"><span>Pac · Pacific</span><span>Atl · Atlantic</span><span>Ind · Indian</span><span>Sth · Southern</span><span>Arc · Arctic</span></div>
    <p className="pp-small mt-1 text-center text-xs">Markers show approximate ocean locations · Both Pacific markers choose the same ocean</p>
  </div>;
}

export function OceanExplorerGame() {
  const { startLearningSession, completeLearningSession } = useLearningSession('ocean-explorer');
  const [phase, setPhase] = useState<Phase>('intro');
  const [questions, setQuestions] = useState<OceanQuestion[]>([]);
  const [questionIndex, setQuestionIndex] = useState(0);
  const [selected, setSelected] = useState<OceanId | null>(null);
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
    const round = generateOceanRound();
    setQuestions(round);
    setQuestionIndex(0);
    setSelected(null);
    setScore(0); setHistory([]);
    setPhase('playing');
    startLearningSession();
    trackEvent(eventName, { game: GAME_ID, difficulty: 'level_1', questions: String(round.length) });
  };

  const submitAnswer = (answer: OceanId) => {
    if (selected !== null) return;
    const question = questions[questionIndex];
    const correct = answer === question.correctAnswer;
    setSelected(answer);
    setHistory((current) => [...current, correct]);
    if (correct) setScore((current) => current + 1);
    trackEvent('answer_submitted', { game: GAME_ID, question: question.id, question_type: question.type, correct: String(correct) });
  };

  const nextQuestion = () => {
    if (questionIndex === questions.length - 1) {
      completeLearningSession(score, questions.length);
      setPhase('results');
      setNewStamp(recordSticker('geography', 'ocean-explorer', starsForScore(score, questions.length)).isNew);
      trackEvent('game_completed', { game: GAME_ID, difficulty: 'level_1', correct: String(score), questions: String(questions.length) });
      return;
    }
    setQuestionIndex((current) => current + 1);
    setSelected(null);
  };

  if (phase === 'intro') return <GameFrame world="passport" phase="intro" labelledBy="ocean-welcome">
    <TopBar title="Ocean Explorer">{passportChip}</TopBar>
    <div className="pp-intro">
      <PassportCover icon={<Waves aria-hidden="true" />} title="Ocean Explorer" titleId="ocean-welcome" detail="10 challenges · no timer" />
      <div className="gk-guide"><Penguin /><div className="gk-say"><p>Navigate the five named oceans, notice the continents around them, and learn why one global ocean matters.</p></div></div>
      <OceanMap />
      <div className="pp-facts"><div><strong>10 challenges</strong>A fresh mix each voyage</div><div><strong>Choose markers</strong>Tap, click, or use a keyboard</div><div><strong>Learn as you go</strong>Read a fact after every answer</div></div>
      <button type="button" onClick={() => startGame()} className="gk-btn gk-go pp-start">Start Exploring<ArrowRight aria-hidden="true" /></button>
    </div>
  </GameFrame>;

  if (phase === 'results') {
    const message = score === questions.length ? 'Ocean Master!' : score >= 8 ? 'Brilliant Navigator!' : score >= 6 ? 'Great Voyage!' : 'A Strong Start!';
    return <GameFrame world="passport" phase="results" labelledBy="ocean-results">
      <TopBar title="Ocean Explorer">{passportChip}</TopBar>
      <div className="gk-center">
        <PassportStamp slug="ocean-explorer" isNew={newStamp} />
        <h2 id="ocean-results" ref={resultsHeading} tabIndex={-1} className="pp-heading">{message}</h2>
        <Stars count={starsForScore(score, questions.length)} big />
        <p className="pp-score">Your score: <strong>{score}</strong> / {questions.length}</p>
        <p className="pp-message">You completed all four challenge types. Replay for a reshuffled voyage from the 40-question bank.</p>
        <div className="pp-actions"><button type="button" onClick={() => startGame('play_again')} className="gk-btn gk-go"><RotateCcw aria-hidden="true" />Explore Again</button><Link href="/games/geography" className="gk-btn gk-soft">Back to Geography</Link></div>
        <nav aria-label="Continue learning" className="pp-links"><Link href="/games/my-learning-journey" className="pp-link">My Learning Journey</Link></nav>
      </div>
    </GameFrame>;
  }

  const question = questions[questionIndex];
  const correct = selected === question.correctAnswer;
  const isMapQuestion = question.type === 'map';
  return <GameFrame world="passport" phase="playing" labelledBy="ocean-question">
    <TopBar title="Ocean Explorer"><Chip label={`Challenge ${questionIndex + 1} of ${questions.length}`}>{questionIndex + 1}/{questions.length}</Chip><Chip>Score {score}</Chip></TopBar>
    <div className="pp-play">
      <Progress results={history} current={questionIndex} total={questions.length} />
      <div className="pp-page">
        <p className="pp-kind">{question.type === 'map' ? 'Map discovery' : question.type === 'identify' ? 'Name the ocean' : question.type === 'relationship' ? 'Ocean and continent' : 'Ocean fact'} · Level 1</p>
        <h2 id="ocean-question" ref={questionHeading} tabIndex={-1} className="pp-heading">{question.prompt}</h2>
      </div>
      {(isMapQuestion || question.type === 'identify') && <OceanMap target={question.correctAnswer} selected={selected} resolved={selected !== null} interactive={isMapQuestion} onSelect={submitAnswer} />}
      {isMapQuestion && selected === null && <p className="pp-hint"><Compass aria-hidden="true" />Choose a labelled marker. Use Tab and Enter or Space with a keyboard.</p>}
      {!isMapQuestion && <div className={`pp-grid ${question.options && question.options.length > 4 ? 'pp-grid-3' : ''}`} role="group" aria-label="Answer choices">{question.options?.map((option) => { const optionCorrect = selected !== null && option === question.correctAnswer; const optionWrong = selected === option && option !== question.correctAnswer; return <button key={option} type="button" disabled={selected !== null} onClick={() => submitAnswer(option)} className={`pp-choice motion-safe:transition-shadow ${optionCorrect ? 'pp-right' : optionWrong ? 'pp-wrong' : ''}`}><span>{getOcean(option).name}</span>{optionCorrect && <span className="pp-tag"><Check aria-hidden="true" />Correct</span>}{optionWrong && <span className="pp-tag"><X aria-hidden="true" />Your choice</span>}</button>; })}</div>}
      <div role="status" aria-live="polite" aria-atomic="true">{selected !== null && <div className="gk-guide"><Penguin /><div className="gk-say"><p>{correct ? `✓ ${positiveMessages[questionIndex % positiveMessages.length]}` : `Good try. The answer is ${getOcean(question.correctAnswer).name}.`}</p><p>{question.explanation}</p></div></div>}</div>
      {selected !== null && <button type="button" onClick={nextQuestion} className="gk-btn gk-go">{questionIndex === questions.length - 1 ? 'See Results' : 'Next Challenge'}<ArrowRight aria-hidden="true" /></button>}
    </div>
  </GameFrame>;
}
