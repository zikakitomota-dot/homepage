'use client';

// Screens and saving shared by the games with Easy, Medium and Hard: the cover, the level picker, the
// results and the best stars kept on this device. A game is in the Logic puzzle box unless it names
// another place (see level-game-places.tsx) and brings that world's cover and prize.
import { useCallback, useEffect, useRef, useState, type ReactNode, type RefObject } from 'react';
import Link from 'next/link';
import { ArrowRight, Brain, LayoutGrid, RotateCcw } from 'lucide-react';
import { GameIcon } from '@/components/games/game-icon';
import { Fox } from '@/components/games/kit/art';
import { GameFrame, Say, Stars, Sticker, TopBar, type KitWorld } from '@/components/games/kit/kit';
import { useLearningSession } from '@/hooks/use-learning-session';
import { trackEvent } from '@/lib/analytics';
import { difficultyLabels, firstUnsolved, logicDifficulties, puzzleKey, readPuzzleStars, savePuzzleStars, type LogicDifficulty, type PuzzleStars } from '@/lib/games/logic-levels';
import { recordSticker, type GameWorld } from '@/lib/games/stickers';
import './puzzle-box.css';
import './logic-puzzles.css';

export type PuzzlePhase = 'intro' | 'playing' | 'results';
/** Where a game lives: its look, its sticker shelf, the name used in the counts, the way back and the guide. */
export type GamePlace = { world: KitWorld; shelf: GameWorld; subject: string; back: ReactNode; guide: ReactNode };
const puzzleBox: GamePlace = {
  world: 'puzzle', shelf: 'logic', subject: 'logic', guide: <Fox />,
  back: <Link href="/games/logic" className="gk-chip"><Brain aria-hidden="true" />Puzzle Box</Link>,
};
type Picked = { difficulty: LogicDifficulty; index: number };

/** Which puzzle is being played, its best stars, and the shared start and finish steps. */
export function usePuzzleGame(gameId: string, storageKey: string, count: number, heading: RefObject<HTMLHeadingElement>, place: GamePlace = puzzleBox) {
  const { startLearningSession, completeLearningSession, abandonLearningSession } = useLearningSession(gameId, { trackAchievementEvents: false });
  const [phase, setPhase] = useState<PuzzlePhase>('intro');
  const [picked, setPicked] = useState<Picked>({ difficulty: 'easy', index: 0 });
  const [best, setBest] = useState<PuzzleStars>({});
  const [result, setResult] = useState<{ stars: number; isNew: boolean }>({ stars: 0, isNew: false });
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const moved = useRef(false);
  const stopTimer = () => { if (timer.current) clearTimeout(timer.current); timer.current = null; };

  useEffect(() => {
    try {
      const saved = readPuzzleStars(storageKey, window.localStorage);
      setBest(saved);
      setPicked({ difficulty: 'easy', index: firstUnsolved(saved, 'easy', count) });
    } catch { /* storage may be blocked */ }
    return stopTimer;
  }, [storageKey, count]);

  // The button that was pressed has gone, so move to the new screen's heading.
  useEffect(() => {
    if (!moved.current) return;
    moved.current = false;
    heading.current?.focus();
  }, [phase, picked, heading]);

  const show = (next: PuzzlePhase) => { moved.current = true; setPhase(next); };
  const details = (at: Picked) => ({ game: gameId, subject: place.subject, level: String(at.index + 1), difficulty: at.difficulty });

  const begin = (at: Picked) => {
    stopTimer();
    abandonLearningSession();
    setPicked(at);
    show('playing');
    startLearningSession();
    trackEvent('game_started', details(at));
  };

  /** Saves the stars now and shows the results after a moment, so the finished board can be seen. */
  const finish = (stars: number, pause = 1100) => {
    completeLearningSession(stars, 3);
    trackEvent('game_completed', details(picked));
    setResult({ stars, isNew: recordSticker(place.shelf, gameId, stars).isNew });
    try { setBest(savePuzzleStars(storageKey, puzzleKey(picked.difficulty, picked.index), stars, window.localStorage)); } catch { /* storage may be blocked */ }
    stopTimer();
    timer.current = setTimeout(() => show('results'), pause);
  };

  const choose = useCallback((difficulty: LogicDifficulty) => setPicked({ difficulty, index: firstUnsolved(best, difficulty, count) }), [best, count]);
  const level = logicDifficulties.indexOf(picked.difficulty);
  const next: Picked | null = picked.index + 1 < count ? { ...picked, index: picked.index + 1 } : level < 2 ? { difficulty: logicDifficulties[level + 1], index: 0 } : null;
  return { place, phase, picked, best, result, next, begin, finish, choose, pick: (index: number) => setPicked((p) => ({ ...p, index })), backToIntro: () => show('intro') };
}
export type PuzzleGame = ReturnType<typeof usePuzzleGame>;

export function PuzzleIntro({ game, heading, id, title, note, count, unit, notes, start, cover, children }: { game: PuzzleGame; heading: RefObject<HTMLHeadingElement>; id: string; title: string; note: string; count: number; unit: string; notes: Record<LogicDifficulty, string>; start: string; cover?: ReactNode; children: ReactNode }) {
  const { picked, best, place } = game;
  return <GameFrame world={place.world} phase="intro" labelledBy={`${id}-title`}>
    <TopBar title={title}>{place.back}</TopBar>
    <div className="pb-intro">
      {cover ?? <div className="pb-lid"><span className="pb-lid-icon"><GameIcon id={id} /></span><h2 id={`${id}-title`} ref={heading} tabIndex={-1} className="pb-heading">{title}</h2><p>{note}</p></div>}
      <Say guide={place.guide}>{children}</Say>
      <fieldset className="pb-levels pb-three"><legend>Choose a level</legend><div>
        {logicDifficulties.map((d) => <button key={d} type="button" className="pb-level" aria-pressed={picked.difficulty === d} onClick={() => game.choose(d)}><span>{difficultyLabels[d]}</span><small>{notes[d]}</small></button>)}
      </div></fieldset>
      {count > 1 && <fieldset className="pb-levels"><legend>Choose a {unit}</legend><div>
        {Array.from({ length: count }, (_, i) => {
          const stars = best[puzzleKey(picked.difficulty, i)];
          return <button key={i} type="button" className="pb-level" aria-pressed={picked.index === i} aria-label={`${unit} ${i + 1}${stars ? `, ${stars} of 3 stars` : ', not solved yet'}`} onClick={() => game.pick(i)}>
            <span>{i + 1}</span>{stars ? <Stars count={stars} label={`${stars} stars`} /> : <small>New</small>}
          </button>;
        })}
      </div></fieldset>}
      <button type="button" onClick={() => game.begin(picked)} className="gk-btn gk-go pb-start">{start}<ArrowRight aria-hidden="true" /></button>
    </div>
  </GameFrame>;
}

export function PuzzleResults({ game, heading, id, title, colour, words, line, message, unit, count, prize }: { game: PuzzleGame; heading: RefObject<HTMLHeadingElement>; id: string; title: string; colour?: string; words: string; line: string; message: string; unit: string; count: number; prize?: (isNew: boolean) => ReactNode }) {
  const { next, picked, result, place } = game;
  const newLevel = next && next.difficulty !== picked.difficulty;
  return <GameFrame world={place.world} phase="results" labelledBy={`${id}-results`}>
    <TopBar title={title}>{place.back}</TopBar>
    <div className="gk-center">
      {prize ? prize(result.isNew) : <><Sticker colour={colour ?? 'var(--gk-accent)'} size="big" label={`${title} sticker`}><GameIcon id={id} /></Sticker>
      <p className="pb-sticker-note">{result.isNew ? 'New sticker for your collection!' : 'Your sticker is in your collection.'}</p></>}
      <h2 id={`${id}-results`} ref={heading} tabIndex={-1} className="pb-heading">{words}</h2>
      <Stars count={result.stars} big />
      <p className="pb-score">{line}</p>
      <p className="pb-message">{message}</p>
      <div className="pb-actions">
        {next && <button type="button" onClick={() => game.begin(next)} className="gk-btn gk-go">{newLevel ? `Try ${difficultyLabels[next.difficulty]}` : `Next ${unit}`}<ArrowRight aria-hidden="true" /></button>}
        <button type="button" onClick={() => game.begin(picked)} className={next ? 'gk-btn gk-soft' : 'gk-btn gk-go'}><RotateCcw aria-hidden="true" />Play again</button>
      </div>
      <button type="button" onClick={game.backToIntro} className="pb-link"><LayoutGrid aria-hidden="true" />{count > 1 ? `Choose another ${unit}` : 'Choose a level'}</button>
    </div>
  </GameFrame>;
}
