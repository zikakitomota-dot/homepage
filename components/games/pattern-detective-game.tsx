'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { ArrowRight, Brain, Check, Puzzle, RotateCcw, X } from 'lucide-react';
import { Fox } from '@/components/games/kit/art';
import { Chip, GameFrame, Progress, Stars, Sticker, TopBar } from '@/components/games/kit/kit';
import { recordSticker, starsForScore } from '@/lib/games/stickers';
import './puzzle-box.css';
import { useLearningSession } from '@/hooks/use-learning-session';
import { trackEvent } from '@/lib/analytics';
import { createSessionId } from '@/lib/games/learning-journey';
import { describeToken, generatePatternSession, PATTERN_GAME_ID, typeLabels, type PatternPuzzle, type Token } from '@/lib/games/pattern-detective';

export const PATTERN_STICKER_COLOUR = '#b5462a';
const eventDimensions = { game: PATTERN_GAME_ID, subject: 'logic', level: '1' };

export function PatternDetectiveGame() {
  const [phase, setPhase] = useState<'intro' | 'playing' | 'results'>('intro');
  const [puzzles, setPuzzles] = useState<PatternPuzzle[]>([]);
  const [index, setIndex] = useState(0);
  const [answers, setAnswers] = useState<string[]>([]);
  const [newSticker, setNewSticker] = useState(false);
  const answered = useRef(false); const finished = useRef(false); const running = useRef(false);
  const questionHeading = useRef<HTMLHeadingElement>(null);
  const resultHeading = useRef<HTMLHeadingElement>(null);
  const nextButton = useRef<HTMLButtonElement>(null);
  const { startLearningSession, completeLearningSession } = useLearningSession(PATTERN_GAME_ID, { trackAchievementEvents: false });
  const question = puzzles[index]; const selected = answers[index] ?? null;
  const score = answers.reduce((sum, answer, position) => sum + Number(answer === puzzles[position].correctChoiceId), 0);
  useEffect(() => {
    let target: HTMLElement | null = null;
    if (phase === 'playing') {
      target = selected ? nextButton.current : questionHeading.current;
    } else if (phase === 'results') target = resultHeading.current;
    // Explicit instant scrolling avoids inheriting the site's smooth-scroll
    // behaviour when moving keyboard focus, including reduced-motion mode.
    target?.focus({ preventScroll: true });
    target?.scrollIntoView({ block: 'nearest', behavior: 'instant' });
  }, [phase, index, selected]);
  const start = () => {
    if (running.current) return;
    running.current = true;
    setPuzzles(generatePatternSession(createSessionId())); setIndex(0); setAnswers([]);
    answered.current = false; finished.current = false; startLearningSession(); setPhase('playing');
    trackEvent('game_started', eventDimensions);
  };
  const choose = (id: string) => {
    if (answered.current || !question.choices.some(choice => choice.id === id)) return;
    answered.current = true; setAnswers(current => [...current, id]);
  };
  const next = () => {
    if (!answered.current || finished.current) return;
    if (index === 9) {
      finished.current = true; running.current = false; completeLearningSession(score, 10); setPhase('results');
      setNewSticker(recordSticker('logic', PATTERN_GAME_ID, starsForScore(score, 10)).isNew);
      trackEvent('game_completed', eventDimensions);
    } else { answered.current = false; setIndex(current => current + 1); }
  };

  const brainChip = <Link href="/games/logic" className="gk-chip"><Brain aria-hidden="true" />Puzzle Box</Link>;
  if (phase === 'intro') return <GameFrame world="puzzle" phase="intro" labelledBy="pattern-welcome">
    <TopBar title="Pattern Detective">{brainChip}</TopBar>
    <div className="pb-intro">
      <div className="pb-lid"><span className="pb-lid-icon"><Puzzle aria-hidden="true" /></span><h2 id="pattern-welcome" className="pb-heading">Ready, Pattern Detective?</h2><p>10 puzzles · no timer</p></div>
      <div className="gk-guide"><Fox /><div className="gk-say"><p>Find repeating groups, count growing groups, spot one different item, and use row and column clues. Take your time: there is no timer or penalty.</p></div></div>
      <ol className="pb-steps"><li>Look at the pictures or read their text descriptions in order.</li><li>Choose one answer. Every puzzle has one answer that fits its stated rule.</li><li>Read the explanation, then move to the next puzzle.</li></ol>
      <div className="pb-sample" aria-hidden="true">{(['circle', 'triangle', 'square', 'star'] as const).map(shape => <TokenPicture key={shape} token={{ shape, count: 1, turn: 0 }} />)}</div>
      <button type="button" onClick={start} className="gk-btn gk-go pb-start">Start detective session<ArrowRight aria-hidden="true" /></button>
      <p className="gk-muted pb-chosen">Use Tab to move between answers and Enter or Space to choose. Your completed score stays in My Learning Journey on this browser.</p>
    </div>
  </GameFrame>;
  if (phase === 'results') return <GameFrame world="puzzle" phase="results" labelledBy="pattern-results">
    <TopBar title="Pattern Detective">{brainChip}</TopBar>
    <div className="gk-center">
      <Sticker colour={PATTERN_STICKER_COLOUR} size="big" label="Pattern Detective sticker"><Puzzle /></Sticker>
      <p className="pb-sticker-note">{newSticker ? 'New sticker for your collection!' : 'Your sticker is in your collection.'}</p>
      <h2 id="pattern-results" ref={resultHeading} tabIndex={-1} className="pb-heading">Detective session complete</h2>
      <Stars count={starsForScore(score, 10)} big />
      <p className="pb-score">You solved <strong>{score}</strong> of 10 puzzles.</p>
      <p className="pb-message">Every explanation is a new clue for next time. A score is a record of practice, not a test of intelligence.</p>
      <h3 className="pb-subhead">Clues you practised</h3><ul className="pb-clues">{Object.values(typeLabels).map(label => <li key={label}>{label}</li>)}</ul>
      <div className="pb-actions"><button type="button" onClick={start} className="gk-btn gk-go"><RotateCcw aria-hidden="true" />New session</button><Link href="/games/my-learning-journey" className="gk-btn gk-soft">My Learning Journey</Link></div>
      <nav aria-label="Continue learning" className="pb-links"><Link href="/games/logic/pattern-detective-level-2" className="pb-link">Try Level 2</Link><Link href="/games/logic" className="pb-link">Puzzle Box</Link><Link href="/games/math/subtraction-level-1" className="pb-link">Try Subtraction Adventure</Link></nav>
    </div>
  </GameFrame>;

  const choice = question.choices.find(option => option.id === selected);
  const correct = selected === question.correctChoiceId;
  const missingPicture = selected ? choice?.token : undefined;
  const results = answers.map((answer, position) => answer === puzzles[position].correctChoiceId);
  return <GameFrame world="puzzle" phase="playing" labelledBy="pattern-question" attrs={{ 'data-puzzle-id': question.id, 'data-puzzle-type': question.type }}>
    <TopBar title="Pattern Detective"><Chip label={`Puzzle ${index + 1} of 10`}>{index + 1}/10</Chip><Chip>Score {score}</Chip></TopBar>
    <div className="pb-play">
      <Progress results={results} current={index} total={10} />
      <div className="pb-card">
        <p className="pb-kind">{typeLabels[question.type]}</p><h2 id="pattern-question" ref={questionHeading} tabIndex={-1} className="pb-question">{question.prompt}</h2>
        <p id="pattern-instruction" className="pb-instruction">{question.instruction}</p>
        {question.type === 'grid' && question.rule.kind === 'grid' ? <table className="pb-grid-table" aria-describedby="pattern-instruction"><caption className="sr-only">Pattern grid, {question.rule.rows} rows and {question.rule.columns} columns. One cell is missing.</caption><tbody>{Array.from({ length: question.rule.rows }, (_, row) => <tr key={row}>{Array.from({ length: question.rule.kind === 'grid' ? question.rule.columns : 0 }, (_, column) => {
          const columns = question.rule.kind === 'grid' ? question.rule.columns : 0; const cell = question.cells[row * columns + column];
          return <td key={column} className="pb-cell"><span className="sr-only">Row {row + 1}, column {column + 1}: </span>{cell ? <TokenPicture token={cell} /> : <MissingCell chosen={missingPicture} />}</td>;
        })}</tr>)}</tbody></table> : question.type !== 'odd' ? <ol className="pb-seq" aria-label="Sequence in numbered order" aria-describedby="pattern-instruction">{question.cells.map((cell, position) => <li key={position} className="pb-cell"><span className="pb-cell-num">{position + 1}</span>{cell ? <TokenPicture token={cell} /> : <MissingCell chosen={missingPicture} />}</li>)}</ol> : <p className="pb-note">The four items below are the puzzle. Choose the one that breaks the group.</p>}
      </div>
      <fieldset className="pb-answers" aria-describedby="pattern-instruction"><legend>{question.type === 'odd' ? 'Choose the different item' : 'Choose the missing piece'}</legend><div>{question.choices.map(option => {
        const isRight = selected !== null && option.id === question.correctChoiceId; const isWrong = selected === option.id && !isRight;
        const label = question.type === 'odd' ? `Item ${option.id.slice(5)}: ${describeToken(option.token)}` : describeToken(option.token);
        return <button key={option.id} type="button" disabled={selected !== null} onClick={() => choose(option.id)} aria-label={label} aria-pressed={selected === option.id} data-choice-id={option.id} className={`pb-piece motion-safe:transition-colors ${isRight ? 'pb-piece-right' : isWrong ? 'pb-piece-wrong' : ''}`}><TokenPicture token={option.token} decorative /><span className="pb-piece-label">{label}</span>{isRight && <span className="pb-piece-tag"><Check aria-hidden="true" />Fits the rule</span>}{isWrong && <span className="pb-piece-tag"><X aria-hidden="true" />Your choice</span>}</button>;
      })}</div></fieldset>
      <div role="status" aria-live="polite" aria-atomic="true">{selected && <div className="gk-guide"><Fox /><div className="gk-say"><p>{correct ? 'That fits the rule!' : 'Good try. Look at the clue.'}</p><p>{question.explanation}</p>{!correct && question.type !== 'odd' && <p>Your chosen piece fills the gap so you can compare it with the rule. The piece marked “Fits the rule” is the one to use.</p>}</div></div>}</div>
      {selected && <button ref={nextButton} type="button" onClick={next} className="gk-btn gk-go">{index === 9 ? 'See results' : 'Next puzzle'}<ArrowRight aria-hidden="true" /></button>}
    </div>
  </GameFrame>;
}

function MissingCell({ chosen }: { chosen?: Token }) {
  return <div className="pb-missing">{chosen ? <><span className="sr-only">Your chosen item: </span><TokenPicture token={chosen} /></> : <><span className="sr-only">Missing item</span><span className="pb-missing-q" aria-hidden="true">?</span></>}</div>;
}
export function TokenPicture({ token, decorative = false }: { token: Token; decorative?: boolean }) {
  const columns = Math.ceil(Math.sqrt(token.count)); const size = token.count === 1 ? 42 : 19;
  const paths = { triangle: 'M0 -18 L18 16 L-18 16 Z', diamond: 'M0 -20 L17 0 L0 20 L-17 0 Z', star: 'M0 -20 L5 -6 L20 -6 L8 3 L13 19 L0 10 L-13 19 L-8 3 L-20 -6 L-5 -6 Z', arrow: 'M0 -20 L18 -2 L7 -2 L7 19 L-7 19 L-7 -2 L-18 -2 Z' };
  return <span className="block"><svg viewBox="0 0 72 72" className="pb-token" aria-hidden="true" focusable="false">{Array.from({ length: token.count }, (_, i) => {
    const rows = Math.ceil(token.count / columns); const x = token.count === 1 ? 36 : 36 + (i % columns - (columns - 1) / 2) * 23; const y = token.count === 1 ? 36 : 36 + (Math.floor(i / columns) - (rows - 1) / 2) * 23;
    return <g key={i} transform={`translate(${x} ${y}) scale(${size / 42}) rotate(${token.turn * 90})`} fill="currentColor" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round">{token.shape === 'circle' ? <circle r="18" /> : token.shape === 'square' ? <rect x="-17" y="-17" width="34" height="34" rx="1" /> : <path d={paths[token.shape]} />}</g>;
  })}</svg>{!decorative && <span className="sr-only">{describeToken(token)}</span>}</span>;
}
