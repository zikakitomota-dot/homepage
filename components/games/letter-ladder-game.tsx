'use client';

// Letter Ladder: tap a letter in the word, then a new letter. Every step up the ladder must be a word.
import { useEffect, useRef, useState } from 'react';
import { ArrowRight, Lightbulb, Undo2 } from 'lucide-react';
import { Chip, GameFrame, Say, TopBar } from '@/components/games/kit/kit';
import { GameIcon } from '@/components/games/game-icon';
import { storyPlace } from '@/components/games/level-game-places';
import { PuzzleIntro, PuzzleResults, usePuzzleGame } from '@/components/games/logic-puzzle-parts';
import { LADDERS_PER_GAME, LETTER_LADDER_ID, LETTER_LADDER_STARS_KEY, changedLetter, climb, createLadder, isInBook, wordAfter, type Ladder } from '@/lib/games/letter-ladder';
import { difficultyLabels, slipStars, type LogicDifficulty } from '@/lib/games/logic-levels';
import { stickerColour } from '@/lib/games/storybook';
import './storybook.css';
import './level-games.css';

const title = 'Letter Ladder';
const notes: Record<LogicDifficulty, string> = { easy: '2 changes', medium: '3 changes', hard: '4-letter words' };
const FIRST = 'Tap the letter you want to change.';

export function LetterLadderGame() {
  const heading = useRef<HTMLHeadingElement>(null);
  const game = usePuzzleGame(LETTER_LADDER_ID, LETTER_LADDER_STARS_KEY, 1, heading, storyPlace);
  const { phase } = game; const { difficulty } = game.picked;
  const [ladder, setLadder] = useState<Ladder | null>(null);
  const [seen, setSeen] = useState<readonly string[]>([]);
  // The words so far, first one at the bottom of the ladder.
  const [rungs, setRungs] = useState<readonly string[]>([]);
  const [place, setPlace] = useState<number | null>(null);
  const [number, setNumber] = useState(1);
  const [hints, setHints] = useState(0);
  const [say, setSay] = useState(FIRST);
  useEffect(() => { if (phase === 'playing') heading.current?.focus({ preventScroll: true }); }, [phase, number, heading]);

  const enter = (level: LogicDifficulty, n: number, before: readonly string[]) => {
    const next = createLadder(level, Math.random, before);
    setLadder(next); setSeen([...before, next.start, next.goal]); setRungs([next.start]); setPlace(null); setNumber(n); setSay(FIRST);
  };
  const begin: typeof game.begin = (at) => { enter(at.difficulty, 1, []); setHints(0); game.begin(at); };
  const screens = { ...game, begin };

  if (phase === 'intro' || !ladder) return <PuzzleIntro game={screens} heading={heading} id={LETTER_LADDER_ID} title={title} note="" count={1} unit="ladder" notes={notes} start="Start climbing"
    cover={<div className="sb-cover sb-cover-shade" style={{ backgroundColor: stickerColour(LETTER_LADDER_ID) }}><span className="sb-cover-icon"><GameIcon id={LETTER_LADDER_ID} /></span><h2 id={`${LETTER_LADDER_ID}-title`} ref={heading} tabIndex={-1}>{title}</h2><p>{LADDERS_PER_GAME} ladders a game · no timer</p></div>}>
    <p>Change one letter at a time to climb from the first word to the last.</p>
    <p>Every step has to be a real word.</p>
  </PuzzleIntro>;

  if (phase === 'results') return <PuzzleResults game={screens} heading={heading} id={LETTER_LADDER_ID} title={title} colour={stickerColour(LETTER_LADDER_ID)} unit="ladder" count={1}
    words="You reached the top!" line={`${LADDERS_PER_GAME} ladders · ${difficultyLabels[difficulty]}`}
    message={hints === 0 ? 'No hints at all. What a reader!' : `${hints} ${hints === 1 ? 'hint' : 'hints'} used. Can you use fewer next time?`} />;

  const { goal, letters } = ladder;
  const word = rungs[rungs.length - 1];
  const done = word === goal;
  const tapPlace = (i: number) => {
    if (done) return;
    setPlace(place === i ? null : i);
    setSay(place === i ? FIRST : `Now pick a letter to take the place of “${word[i]}”.`);
  };
  const tapLetter = (letter: string) => {
    if (done) return;
    if (place === null) { setSay('First tap a letter in the word.'); return; }
    const next = wordAfter(word, place, letter);
    if (next === word) { setSay('That letter is already there. Pick another one.'); return; }
    if (!isInBook(next)) { setSay('That is not in our word book. Try another letter.'); return; }
    setRungs([...rungs, next]); setPlace(null);
    if (next !== goal) { setSay(`“${next}” is a word! What next?`); return; }
    setSay(`You made “${goal}”!`);
    if (number === LADDERS_PER_GAME) game.finish(slipStars(hints), 2200);
  };
  const undo = () => { setRungs(rungs.slice(0, -1)); setPlace(null); setSay('Back down one step.'); };
  const hint = () => {
    setHints(hints + 1);
    const way = climb(word, goal, letters);
    if (!way) { setPlace(null); setSay('This way is stuck. Press Undo and try another word.'); return; }
    const change = changedLetter(word, way[0]);
    setPlace(change.place); setSay(`Change “${word[change.place]}” to “${change.letter}”.`);
  };

  return <GameFrame world="story" phase="playing" labelledBy="letter-ladder-goal" attrs={{ 'data-word': word, 'data-goal': goal }}>
    <TopBar title={title}><Chip label={`Ladder ${number} of ${LADDERS_PER_GAME}`}>{number}/{LADDERS_PER_GAME}</Chip></TopBar>
    <div className="pb-play">
      <h2 id="letter-ladder-goal" ref={heading} tabIndex={-1} className="pb-board-title">Turn “{ladder.start}” into “{goal}”</h2>
      <Say guide={storyPlace.guide} live><p>{say}</p></Say>
      <div className="lg-ladder">
        <p className={done ? 'lg-rung lg-top lg-reached' : 'lg-rung lg-top'}><span className="pb-sr">Top of the ladder: </span>{goal}</p>
        {!done && <div className="lg-row lg-word" role="group" aria-label={`Your word: ${word}`}>
          {Array.from(word).map((letter, i) => <button key={i} type="button" className="lg-number" aria-pressed={place === i} aria-label={`Letter ${i + 1}, ${letter}`} onClick={() => tapPlace(i)}>{letter}</button>)}
        </div>}
        {rungs.slice(0, -1).slice(-3).reverse().map((old, i) => <p key={`${rungs.length}-${i}`} className="lg-rung">{old}</p>)}
      </div>
      {done ? number < LADDERS_PER_GAME && <button type="button" className="gk-btn gk-go pb-start" onClick={() => enter(difficulty, number + 1, seen)}>Next ladder<ArrowRight aria-hidden="true" /></button>
        : <>
          <div className="lg-row lg-new" role="group" aria-label="New letters">
            {letters.map((letter) => <button key={letter} type="button" className="lg-number lg-letter" onClick={() => tapLetter(letter)}>{letter}</button>)}
          </div>
          <div className="lg-tools">
            <button type="button" className="gk-btn gk-soft" disabled={rungs.length < 2} onClick={undo}><Undo2 aria-hidden="true" />Undo</button>
            <button type="button" className="gk-btn gk-soft" onClick={hint}><Lightbulb aria-hidden="true" />Hint</button>
          </div>
        </>}
    </div>
  </GameFrame>;
}
