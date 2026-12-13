'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { ArrowRight, Check, Compass, Globe2, RotateCcw, X } from 'lucide-react';
import { Penguin } from '@/components/games/kit/art';
import { Chip, GameFrame, Progress, Stars, TopBar } from '@/components/games/kit/kit';
import { PassportCover, PassportStamp } from '@/components/games/passport';
import { recordSticker, starsForScore } from '@/lib/games/stickers';
import { trackEvent } from '@/lib/analytics';
import { continentMapPaths } from '@/lib/games/continent-map-paths';
import { continents, generateContinentRound, getContinent, type ContinentId, type ContinentQuestion } from '@/lib/games/continent-explorer';
import { useLearningSession } from '@/hooks/use-learning-session';

type Phase = 'intro' | 'playing' | 'results';

const GAME_ID = 'continent_explorer';
const positiveMessages = ['Brilliant exploring!', 'You found it!', 'Great geography!'];
const passportChip = <Link href="/games/geography" className="gk-chip"><Globe2 aria-hidden="true" />Passport</Link>;

function WorldMap({ target, selected, resolved, interactive, onSelect }: { target?: ContinentId; selected?: ContinentId | null; resolved?: boolean; interactive?: boolean; onSelect?: (id: ContinentId) => void }) {
  const answer = target;
  return <div className="pp-postcard pp-postcard-plain">
    <svg viewBox="0 0 864 432" role={interactive ? 'group' : 'img'} aria-labelledby="world-map-title world-map-description" className="h-auto w-full drop-shadow-sm">
      <title id="world-map-title">Interactive world map showing the seven continents</title>
      <desc id="world-map-description">A proportioned world map based on Natural Earth geographic data. {interactive ? 'Choose a continent.' : target ? `${getContinent(target).name} is highlighted.` : 'Each continent has a different colour.'}</desc>
      <rect width="864" height="432" rx="18" fill="#e9f7fb" />
      {[...Array(5)].map((_, index) => <line key={`lat-${index}`} x1="0" x2="864" y1={(index + 1) * 72} y2={(index + 1) * 72} stroke="#b9dce7" strokeWidth="1" strokeDasharray="4 7" />)}
      {[...Array(11)].map((_, index) => <line key={`lon-${index}`} y1="0" y2="432" x1={(index + 1) * 72} x2={(index + 1) * 72} stroke="#b9dce7" strokeWidth="1" strokeDasharray="4 7" />)}
      {continents.map((continent) => {
        const isSelected = selected === continent.id;
        const isCorrect = resolved && answer === continent.id;
        const isWrong = resolved && isSelected && answer !== continent.id;
        const isTarget = !interactive && target === continent.id;
        const muted = !interactive && target && !isTarget;
        const fill = isCorrect ? '#3f8f5a' : isWrong ? '#d66a55' : isTarget ? continent.colour : muted ? '#d8e0df' : continent.colour;
        const activate = () => interactive && !resolved && onSelect?.(continent.id);
        return <g key={continent.id} role={interactive ? 'button' : undefined} tabIndex={interactive && !resolved ? 0 : undefined} aria-label={interactive ? `Choose ${continent.name}` : undefined} onClick={activate} onKeyDown={(event) => { if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); activate(); } }} className={interactive && !resolved ? 'cursor-pointer outline-none focus-visible:[&_path]:stroke-slate-950 focus-visible:[&_path]:stroke-[3.5]' : undefined}>
          <title>{continent.name}</title>
          {continentMapPaths[continent.id].map((path, index) => <path key={index} d={path} fill={fill} fillRule="evenodd" stroke={isSelected || isTarget || isCorrect ? '#263c45' : '#ffffff'} strokeWidth={isSelected || isTarget || isCorrect ? 2.4 : 0.8} vectorEffect="non-scaling-stroke" className="transition-colors motion-reduce:transition-none" />)}
        </g>;
      })}
    </svg>
    <p className="pp-small mt-1 text-center text-xs">Map made with public-domain Natural Earth data · Simplified at 1:110m scale</p>
  </div>;
}

export function ContinentExplorerGame() {
  const { startLearningSession, completeLearningSession } = useLearningSession('continent-explorer');
  const [phase, setPhase] = useState<Phase>('intro');
  const [questions, setQuestions] = useState<ContinentQuestion[]>([]);
  const [questionIndex, setQuestionIndex] = useState(0);
  const [selected, setSelected] = useState<ContinentId | null>(null);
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
    const round = generateContinentRound();
    setQuestions(round);
    setQuestionIndex(0);
    setSelected(null);
    setScore(0); setHistory([]);
    setPhase('playing');
    startLearningSession();
    trackEvent(eventName, { game: GAME_ID, difficulty: 'level_1', questions: String(round.length) });
  };

  const submitAnswer = (answer: ContinentId) => {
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
      const finalScore = score;
      completeLearningSession(finalScore, questions.length);
      setPhase('results');
      setNewStamp(recordSticker('geography', 'continent-explorer', starsForScore(finalScore, questions.length)).isNew);
      trackEvent('game_completed', { game: GAME_ID, difficulty: 'level_1', correct: String(finalScore), questions: String(questions.length) });
      return;
    }
    setQuestionIndex((current) => current + 1);
    setSelected(null);
  };

  if (phase === 'intro') return <GameFrame world="passport" phase="intro" labelledBy="continent-welcome">
    <TopBar title="Continent Explorer">{passportChip}</TopBar>
    <div className="pp-intro">
      <PassportCover icon={<Globe2 aria-hidden="true" />} title="Continent Explorer" titleId="continent-welcome" detail="10 challenges · no timer" />
      <div className="gk-guide"><Penguin /><div className="gk-say"><p>Travel around the map, recognise all seven continents, and connect familiar countries with their part of the world.</p></div></div>
      <WorldMap />
      <div className="pp-facts"><div><strong>10 challenges</strong>A fresh mix each round</div><div><strong>Use the map</strong>Click, tap, or use a keyboard</div><div><strong>Learn as you go</strong>Read a fact after every answer</div></div>
      <button type="button" onClick={() => startGame()} className="gk-btn gk-go pp-start">Start Exploring<ArrowRight aria-hidden="true" /></button>
    </div>
  </GameFrame>;

  if (phase === 'results') {
    const message = score === questions.length ? 'World Map Master!' : score >= 8 ? 'Brilliant Explorer!' : score >= 6 ? 'Great Journey!' : 'A Strong Start!';
    return <GameFrame world="passport" phase="results" labelledBy="continent-results">
      <TopBar title="Continent Explorer">{passportChip}</TopBar>
      <div className="gk-center">
        <PassportStamp slug="continent-explorer" isNew={newStamp} />
        <h2 id="continent-results" ref={resultsHeading} tabIndex={-1} className="pp-heading">{message}</h2>
        <Stars count={starsForScore(score, questions.length)} big />
        <p className="pp-score">Your score: <strong>{score}</strong> / {questions.length}</p>
        <p className="pp-message">You completed the journey across all four challenge types. Replay for a new mix from the 42-question bank.</p>
        <div className="pp-actions"><button type="button" onClick={() => startGame('play_again')} className="gk-btn gk-go"><RotateCcw aria-hidden="true" />Explore Again</button><Link href="/games/geography" className="gk-btn gk-soft">Back to Geography</Link></div>
        <nav aria-label="Continue learning" className="pp-links"><Link href="/games/my-learning-journey" className="pp-link">My Learning Journey</Link></nav>
      </div>
    </GameFrame>;
  }

  const question = questions[questionIndex];
  const correct = selected === question.correctAnswer;
  const isMapQuestion = question.type === 'map';
  return <GameFrame world="passport" phase="playing" labelledBy="continent-question">
    <TopBar title="Continent Explorer"><Chip label={`Challenge ${questionIndex + 1} of ${questions.length}`}>{questionIndex + 1}/{questions.length}</Chip><Chip>Score {score}</Chip></TopBar>
    <div className="pp-play">
      <Progress results={history} current={questionIndex} total={questions.length} />
      <div className="pp-page">
        <p className="pp-kind">{question.type === 'map' ? 'Map discovery' : question.type === 'identify' ? 'Name the continent' : question.type === 'country' ? 'Country connection' : 'Geography fact'} · Level 1</p>
        <h2 id="continent-question" ref={questionHeading} tabIndex={-1} className="pp-heading">{question.prompt}</h2>
      </div>
      {(isMapQuestion || question.type === 'identify') && <WorldMap target={question.correctAnswer} selected={selected} resolved={selected !== null} interactive={isMapQuestion} onSelect={submitAnswer} />}
      {isMapQuestion && selected === null && <p className="pp-hint"><Compass aria-hidden="true" />Choose directly on the map. Use Tab and Enter or Space with a keyboard.</p>}
      {!isMapQuestion && <div className={`pp-grid ${question.options && question.options.length > 4 ? 'pp-grid-3' : ''}`} role="group" aria-label="Answer choices">{question.options?.map((option) => { const optionCorrect = selected !== null && option === question.correctAnswer; const optionWrong = selected === option && option !== question.correctAnswer; return <button key={option} type="button" disabled={selected !== null} onClick={() => submitAnswer(option)} className={`pp-choice motion-safe:transition-shadow ${optionCorrect ? 'pp-right' : optionWrong ? 'pp-wrong' : ''}`}><span>{getContinent(option).name}</span>{optionCorrect && <span className="pp-tag"><Check aria-hidden="true" />Correct</span>}{optionWrong && <span className="pp-tag"><X aria-hidden="true" />Your choice</span>}</button>; })}</div>}
      <div role="status" aria-live="polite" aria-atomic="true">{selected !== null && <div className="gk-guide"><Penguin /><div className="gk-say"><p>{correct ? `✓ ${positiveMessages[questionIndex % positiveMessages.length]}` : `Good try. The answer is ${getContinent(question.correctAnswer).name}.`}</p><p>{question.explanation}</p></div></div>}</div>
      {selected !== null && <button type="button" onClick={nextQuestion} className="gk-btn gk-go">{questionIndex === questions.length - 1 ? 'See Results' : 'Next Challenge'}<ArrowRight aria-hidden="true" /></button>}
    </div>
  </GameFrame>;
}
