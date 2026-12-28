'use client';

// Flag Flash: look at the flags for as long as you like, hide them, then find the ones asked for.
import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { ArrowRight, Eye, EyeOff, Globe2 } from 'lucide-react';
import { Chip, GameFrame, Say, TopBar } from '@/components/games/kit/kit';
import { GameIcon } from '@/components/games/game-icon';
import { mapPlace } from '@/components/games/level-game-places';
import { PuzzleIntro, PuzzleResults, usePuzzleGame } from '@/components/games/logic-puzzle-parts';
import { PassportCover, PassportStamp } from '@/components/games/passport';
import { getFlagCountry } from '@/lib/games/flag-detective';
import { BOARDS_PER_GAME, FLAG_FLASH_ID, FLAG_FLASH_STARS_KEY, createFlagBoard, type FlagBoard } from '@/lib/games/flag-flash';
import { difficultyLabels, slipStars, type LogicDifficulty } from '@/lib/games/logic-levels';
import './level-games.css';

const title = 'Flag Flash';
const notes: Record<LogicDifficulty, string> = { easy: '4 flags', medium: '6 flags', hard: '9 flags' };
const LOOK = 'Look at the flags. Where is each one? Take your time.';
const nameOf = (id: string) => getFlagCountry(id).name;

export function FlagFlashGame() {
  const heading = useRef<HTMLHeadingElement>(null);
  const game = usePuzzleGame(FLAG_FLASH_ID, FLAG_FLASH_STARS_KEY, 1, heading, mapPlace);
  const { phase } = game; const { difficulty } = game.picked;
  const [board, setBoard] = useState<FlagBoard | null>(null);
  const [seen, setSeen] = useState<readonly string[]>([]);
  const [number, setNumber] = useState(1);
  const [looking, setLooking] = useState(true);
  const [found, setFound] = useState(0);
  // The last wrong card stays face up until the next tap.
  const [wrong, setWrong] = useState<string | null>(null);
  const [slips, setSlips] = useState(0);
  const [say, setSay] = useState(LOOK);
  useEffect(() => { if (phase === 'playing') heading.current?.focus({ preventScroll: true }); }, [phase, number, looking, heading]);

  const enter = (level: LogicDifficulty, n: number, before: readonly string[]) => {
    const next = createFlagBoard(level, Math.random, before);
    setBoard(next); setSeen([...before, ...next.flags]); setNumber(n); setLooking(true); setFound(0); setWrong(null); setSay(LOOK);
  };
  const begin: typeof game.begin = (at) => { enter(at.difficulty, 1, []); setSlips(0); game.begin(at); };
  const screens = { ...game, begin };

  if (phase === 'intro' || !board) return <PuzzleIntro game={screens} heading={heading} id={FLAG_FLASH_ID} title={title} note="" count={1} unit="board" notes={notes} start="Start looking"
    cover={<PassportCover icon={<GameIcon id={FLAG_FLASH_ID} />} title={title} titleId={`${FLAG_FLASH_ID}-title`} headingRef={heading} detail={`${BOARDS_PER_GAME} boards a game · no timer`} />}>
    <p>Look at the flags for as long as you like. Then hide them.</p>
    <p>Can you remember where each one was?</p>
  </PuzzleIntro>;

  if (phase === 'results') return <PuzzleResults game={screens} heading={heading} id={FLAG_FLASH_ID} title={title} unit="board" count={1} prize={(isNew) => <PassportStamp slug={FLAG_FLASH_ID} isNew={isNew} />}
    words="You found every flag!" line={`${BOARDS_PER_GAME} boards · ${difficultyLabels[difficulty]}`}
    message={slips === 0 ? 'No wrong cards and no peeks. What a memory!' : `${slips} ${slips === 1 ? 'wrong card or peek' : 'wrong cards and peeks'}. Try to beat that next time!`} />;

  const { flags, find } = board;
  const done = found === find.length;
  const got = find.slice(0, found);
  const hide = () => { setLooking(false); setWrong(null); setSay(`Find ${nameOf(find[found])}.`); };
  const peek = () => { setLooking(true); setSlips(slips + 1); setWrong(null); setSay('Have another look.'); };
  const tap = (id: string) => {
    if (done || got.includes(id) || id === wrong) return;
    if (id !== find[found]) { setSlips(slips + 1); setWrong(id); setSay(`That is ${nameOf(id)}. Find ${nameOf(find[found])}.`); return; }
    setWrong(null); setFound(found + 1);
    if (found + 1 < find.length) { setSay(`Yes! Now find ${nameOf(find[found + 1])}.`); return; }
    setSay('You found them all!');
    if (number === BOARDS_PER_GAME) game.finish(slipStars(slips), 2400);
  };

  return <GameFrame world="passport" phase="playing" labelledBy="flag-flash-board">
    <TopBar title={title}><Chip label={`Board ${number} of ${BOARDS_PER_GAME}`}>{number}/{BOARDS_PER_GAME}</Chip></TopBar>
    <div className="pb-play">
      <h2 id="flag-flash-board" ref={heading} tabIndex={-1} className="pb-board-title">{difficultyLabels[difficulty]} · board {number} of {BOARDS_PER_GAME}</h2>
      <Say guide={mapPlace.guide} live><p>{say}</p></Say>
      <div className="lg-flags" data-flags={flags.length} role="group" aria-label={looking ? 'The flags' : 'The hidden flags'}>
        {flags.map((id, i) => {
          const up = looking || done || got.includes(id) || id === wrong;
          const face = up
            ? <><span className="lg-flag"><Image src={getFlagCountry(id).asset} alt="" width={240} height={160} unoptimized priority /></span><span className="lg-flag-name">{nameOf(id)}</span></>
            : <><span className="lg-flag"><Globe2 aria-hidden="true" /></span><span className="lg-flag-name">{i + 1}</span></>;
          const look = `lg-flag-card${up ? '' : ' lg-back'}${!looking && got.includes(id) ? ' lg-got' : ''}`;
          return looking ? <div key={id} className={look}>{face}</div>
            : <button key={id} type="button" className={look} aria-disabled={up} aria-label={up ? `Card ${i + 1}, ${nameOf(id)}` : `Hidden card ${i + 1}`} onClick={() => tap(id)}>{face}</button>;
        })}
      </div>
      {looking ? <button type="button" className="gk-btn gk-go pb-start" onClick={hide}><EyeOff aria-hidden="true" />Hide the flags</button>
        : done ? number < BOARDS_PER_GAME && <button type="button" className="gk-btn gk-go pb-start" onClick={() => enter(difficulty, number + 1, seen)}>Next board<ArrowRight aria-hidden="true" /></button>
          : <button type="button" className="gk-btn gk-soft pb-start" onClick={peek}><Eye aria-hidden="true" />Peek</button>}
    </div>
  </GameFrame>;
}
