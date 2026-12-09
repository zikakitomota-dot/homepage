'use client';

import { useEffect, useRef, useState, type KeyboardEvent } from 'react';
import Link from 'next/link';
import { ArrowRight, Brain, Check, Layers, RotateCcw } from 'lucide-react';
import { Fox } from '@/components/games/kit/art';
import { Chip, GameFrame, Stars, Sticker, TopBar } from '@/components/games/kit/kit';
import { recordSticker } from '@/lib/games/stickers';
import './puzzle-box.css';
import { useLearningSession } from '@/hooks/use-learning-session';
import { trackEvent } from '@/lib/analytics';
import { createSessionId } from '@/lib/games/learning-journey';
import { createMemoryRound, hideMemoryMismatch, memoryCardLabel, memoryDifficulties, memoryScore, memoryStars, memorySymbols, MEMORY_GAME_ID, revealMemoryCard, type MemoryDifficulty, type MemoryRound, type MemorySymbol } from '@/lib/games/memory-match';

type RevealMode = 'standard' | 'long' | 'manual';
export const memoryRevealDelays: Record<RevealMode, number | null> = { standard: 4000, long: 8000, manual: null };
export const MEMORY_STICKER_COLOUR = '#1f6f8b';
function focusWithoutMotion(element: HTMLElement | null) {
  element?.focus({ preventScroll: true }); element?.scrollIntoView({ block: 'nearest', behavior: 'instant' });
}
export function MemoryMatchGame() {
  const [difficulty, setDifficulty] = useState<MemoryDifficulty>('easy');
  const [revealMode, setRevealMode] = useState<RevealMode>('standard');
  const [round, setRound] = useState<MemoryRound | null>(null);
  const [message, setMessage] = useState('');
  const [newSticker, setNewSticker] = useState(false);
  const current = useRef<MemoryRound | null>(null);
  const completion = useRef<string | null>(null);
  const cards = useRef<(HTMLButtonElement | null)[]>([]);
  const heading = useRef<HTMLHeadingElement>(null);
  const settingsHeading = useRef<HTMLHeadingElement>(null);
  const resultsHeading = useRef<HTMLHeadingElement>(null);
  const returnToSettings = useRef(false);
  const { startLearningSession, completeLearningSession, abandonLearningSession } = useLearningSession(MEMORY_GAME_ID, { trackAchievementEvents: false });
  const phase = round?.phase ?? 'settings';

  const hide = (id: string, userRequested = false) => {
    const before = current.current; if (!before) return;
    const next = hideMemoryMismatch(before, id); if (next === before) return;
    const last = before.open[1]; current.current = next; setRound(next);
    setMessage(`Both cards are face down again. ${next.matched.length / 2} of ${memoryDifficulties[next.difficulty].pairs} pairs found.`);
    // A timer never moves focus. Explicit Continue returns to the second card
    // so the learner can deliberately choose the next pair.
    if (userRequested) requestAnimationFrame(() => { if (current.current?.id === id) focusWithoutMotion(cards.current[last]); });
  };
  useEffect(() => {
    if (round?.phase !== 'mismatch' || memoryRevealDelays[revealMode] === null) return;
    const id = round.id;
    const timer = setTimeout(() => hide(id), memoryRevealDelays[revealMode]!);
    return () => clearTimeout(timer);
    // hide reads only the current round ref; an old callback cannot change a new board.
  }, [round?.phase, round?.id, revealMode]);
  useEffect(() => {
    if (phase === 'complete') focusWithoutMotion(resultsHeading.current);
    else if (phase === 'playing' && round?.attempts === 0 && round.open.length === 0) focusWithoutMotion(heading.current);
    else if (phase === 'settings' && returnToSettings.current) { focusWithoutMotion(settingsHeading.current); returnToSettings.current = false; }
  }, [phase, round?.id, round?.attempts, round?.open.length]);

  const start = () => {
    if (current.current && current.current.phase !== 'complete') return;
    abandonLearningSession(); const id = createSessionId();
    const next = createMemoryRound(difficulty, id); current.current = next; completion.current = null;
    cards.current = []; setRound(next); setMessage(`A new ${memoryDifficulties[difficulty].label} board is ready. Reveal two cards to find a pair.`);
    startLearningSession(); trackEvent('game_started', { game: MEMORY_GAME_ID, subject: 'logic', level: '1', difficulty });
  };
  const choose = (index: number) => {
    const before = current.current; if (!before) return;
    const next = revealMemoryCard(before, index); if (next === before) return;
    current.current = next; setRound(next);
    const symbol = memorySymbols.find(item => item.id === next.board[index].symbolId)!;
    if (next.phase === 'mismatch') {
      const first = memorySymbols.find(item => item.id === next.board[next.open[0]].symbolId)!;
      setMessage(`Not a match: ${first.label} and ${symbol.label}. ${memoryRevealDelays[revealMode] === null ? 'Choose Turn these cards back when you are ready.' : `They will turn back in ${memoryRevealDelays[revealMode]! / 1000} seconds. You can also turn them back yourself.`} ${next.matched.length / 2} pairs found.`);
    } else if (next.matched.length > before.matched.length) {
      const pairs = next.matched.length / 2, total = memoryDifficulties[next.difficulty].pairs;
      setMessage(next.phase === 'complete' ? `Board complete! All ${total} pairs found in ${next.attempts} attempts.` : `Match found: ${symbol.label}. ${pairs} of ${total} pairs found.`);
      if (next.phase === 'complete' && completion.current !== next.id) {
        completion.current = next.id; const score = memoryScore(next);
        completeLearningSession(score.correct, score.questions);
        setNewSticker(recordSticker('logic', MEMORY_GAME_ID, memoryStars(next)).isNew);
        trackEvent('game_completed', { game: MEMORY_GAME_ID, subject: 'logic', level: '1', difficulty: next.difficulty });
      }
    } else setMessage(`Card ${index + 1} revealed: ${symbol.label}. Choose another face-down card.`);
  };
  const settings = () => {
    abandonLearningSession(); current.current = null; setRound(null); setMessage('Choose a difficulty for your next board.'); returnToSettings.current = true;
  };
  const changeRevealMode = (mode: RevealMode) => {
    setRevealMode(mode);
    if (current.current?.phase === 'mismatch') setMessage(mode === 'manual'
      ? 'Cards will stay revealed. Choose Turn these cards back when you are ready.'
      : `Reveal time changed to ${memoryRevealDelays[mode]! / 1000} seconds. You can also choose Turn these cards back yourself.`);
  };
  const moveFocus = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    const count = current.current?.board.length ?? 0;
    const shifts: Record<string, number> = { ArrowRight: 1, ArrowLeft: -1, ArrowDown: 4, ArrowUp: -4 };
    let next: number;
    if (event.key === 'Home') next = 0; else if (event.key === 'End') next = count - 1;
    else if (event.key in shifts) next = (index + shifts[event.key] + count) % count; else return;
    event.preventDefault(); focusWithoutMotion(cards.current[next]);
  };

  const brainChip = <Link href="/games/logic" className="gk-chip"><Brain aria-hidden="true" />Puzzle Box</Link>;
  if (!round) return <GameFrame world="puzzle" phase="intro" labelledBy="memory-settings" attrs={{ 'data-memory-phase': 'settings' }}>
    <TopBar title="Memory Match">{brainChip}</TopBar>
    <div className="pb-intro">
      <div className="pb-lid"><span className="pb-lid-icon"><Layers aria-hidden="true" /></span><h2 id="memory-settings" ref={settingsHeading} tabIndex={-1} className="pb-heading">Find the matching pairs</h2><p>Picture tiles · no timer</p></div>
      <div className="gk-guide"><Fox /><div className="gk-say"><p>Turn over two tiles. If their pictures match, they stay up. Find every pair at your own pace.</p></div></div>
      <fieldset className="pb-levels pb-three"><legend>Choose your Level 1 board</legend><div>{Object.entries(memoryDifficulties).map(([value, mode]) => <button key={value} type="button" aria-pressed={difficulty === value} onClick={() => setDifficulty(value as MemoryDifficulty)} className="pb-level"><span>{mode.label}</span><small>{mode.pairs} pairs · {mode.pairs * 2} tiles</small></button>)}</div></fieldset>
      <RevealSettings value={revealMode} onChange={changeRevealMode} />
      <button type="button" onClick={start} className="gk-btn gk-go pb-start">Start matching<ArrowRight aria-hidden="true" /></button>
      <p className="gk-muted pb-chosen">No timer score or penalties. Use Tab or arrow keys to move between tiles, then Enter or Space to reveal. You can keep unmatched tiles up until you choose to continue.</p>
    </div>
  </GameFrame>;

  const total = memoryDifficulties[round.difficulty].pairs, pairs = round.matched.length / 2, score = memoryScore(round);
  const complete = round.phase === 'complete';
  const stars = memoryStars(round);
  return <GameFrame world="puzzle" phase={complete ? 'results' : 'playing'} labelledBy={complete ? 'memory-results' : 'memory-board-heading'} attrs={{ 'data-memory-phase': round.phase }}>
    <TopBar title="Memory Match">{complete ? brainChip : <><Chip label={`${pairs} of ${total} pairs found`}>{pairs}/{total} pairs</Chip><Chip>{round.attempts} {round.attempts === 1 ? 'try' : 'tries'}</Chip></>}</TopBar>
    <div className="pb-play">
      {complete ? <div className="gk-center pb-done">
        <Sticker colour={MEMORY_STICKER_COLOUR} size="big" label="Memory Match sticker"><Layers /></Sticker>
        <p className="pb-sticker-note">{newSticker ? 'New sticker for your collection!' : 'Your sticker is in your collection.'}</p>
        <h2 id="memory-results" ref={resultsHeading} tabIndex={-1} className="pb-heading">Every pair found!</h2>
        <Stars count={stars} big />
        <p className="pb-score"><strong>{pairs}</strong> pairs in {round.attempts} tries · {memoryDifficulties[round.difficulty].label}</p>
        <p className="pb-message">Match accuracy: {score.percentage}%. That means {score.correct} pairs found in {score.questions} two-card attempts. Finishing the board matters more than rushing.</p>
      </div> : <>
        <h2 id="memory-board-heading" ref={heading} tabIndex={-1} className="pb-board-title">{memoryDifficulties[round.difficulty].label} board · Level 1</h2>
        <p id="memory-keyboard-help" className="gk-muted pb-chosen">Reveal two tiles. Tab or arrow keys move; Enter or Space reveals. Matched tiles stay up.</p>
      </>}
      <ol className={`pb-tiles pb-tiles-${round.board.length}`} aria-label={`Memory board: ${total} pairs`} aria-describedby={complete ? undefined : 'memory-keyboard-help'}>{round.board.map((card, index) => {
        const matched = round.matched.includes(index), faceUp = matched || round.open.includes(index);
        const disabled = round.phase !== 'playing' || matched || round.open.includes(index);
        const symbol = faceUp ? memorySymbols.find(item => item.id === card.symbolId)! : null;
        return <li key={card.id}><button ref={element => { cards.current[index] = element; }} type="button" data-card-index={index} aria-label={memoryCardLabel(round, index)} aria-pressed={faceUp} aria-disabled={disabled} onClick={() => choose(index)} onKeyDown={event => moveFocus(event, index)} className={`pb-tile motion-safe:transition-colors ${matched ? 'pb-tile-matched' : faceUp ? 'pb-tile-up' : ''}`}>
          <span className="pb-tile-num" aria-hidden="true">{index + 1}</span>
          {symbol ? <MemoryPicture symbol={symbol} /> : <span className="pb-tile-back" aria-hidden="true">?</span>}
          {matched && <Check className="pb-tile-check" aria-hidden="true" />}
        </button></li>;
      })}</ol>
      <div className="gk-guide"><Fox /><p className="gk-say pb-status" role="status" aria-live="polite" aria-atomic="true">{message}</p></div>
      {!complete && <><RevealSettings value={revealMode} onChange={changeRevealMode} /><button type="button" aria-disabled={round.phase !== 'mismatch'} onClick={() => hide(round.id, true)} className={`gk-btn gk-go ${round.phase !== 'mismatch' ? 'pb-quiet' : ''}`}>Turn these tiles back</button></>}
      {complete && <div className="pb-actions"><button type="button" onClick={start} className="gk-btn gk-go"><RotateCcw aria-hidden="true" />New board</button><button type="button" onClick={settings} className="gk-btn gk-soft">Change difficulty</button></div>}
      {!complete && <button type="button" onClick={settings} className="pb-link">End board and choose again</button>}
      {complete && <nav aria-label="Continue learning" className="pb-links"><Link href="/games/my-learning-journey" className="pb-link">My Learning Journey</Link><Link href="/games/logic/pattern-detective" className="pb-link">Play Pattern Detective</Link><Link href="/games/logic" className="pb-link">Puzzle Box</Link></nav>}
    </div>
  </GameFrame>;
}
function RevealSettings({ value, onChange }: { value: RevealMode; onChange: (value: RevealMode) => void }) {
  return <div className="pb-field"><label htmlFor="memory-reveal-mode">When tiles do not match</label><select id="memory-reveal-mode" value={value} onChange={event => onChange(event.target.value as RevealMode)} className="pb-select"><option value="standard">Turn back after 4 seconds</option><option value="long">Give me 8 seconds</option><option value="manual">Wait until I choose to continue</option></select></div>;
}
export function MemoryPicture({ symbol }: { symbol: MemorySymbol }) {
  return <svg viewBox="0 0 48 48" className="pb-memory-picture" aria-hidden="true" focusable="false" fill="none" stroke={symbol.colour} strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">{symbol.paths.map((path, index) => <path key={index} d={path} />)}</svg>;
}
