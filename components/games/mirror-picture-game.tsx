'use client';

// Mirror Picture: paint the empty half, by tapping squares or sliding across them, so that both sides match.
import { useEffect, useRef, useState, type PointerEvent } from 'react';
import { ArrowRight, Eraser, FlipHorizontal2, Lightbulb } from 'lucide-react';
import { Pip } from '@/components/games/kit/art';
import { Chip, GameFrame, Say, TopBar } from '@/components/games/kit/kit';
import { CarouselPainted, CarouselSign } from '@/components/games/carousel';
import { carouselPlace } from '@/components/games/level-game-places';
import { PuzzleIntro, PuzzleResults, usePuzzleGame } from '@/components/games/logic-puzzle-parts';
import { difficultyLabels, slipStars, type LogicDifficulty } from '@/lib/games/logic-levels';
import { MIRROR_PICTURE_ID, MIRROR_PICTURE_STARS_KEY, PICTURES_PER_GAME, blankHalf, coloursIn, createPictures, mirrored, mismatches, pictureColourNames, pictureColours, type Picture } from '@/lib/games/mirror-picture';
import { steadyTouch } from '@/lib/steady-touch';
import './level-games.css';
import './carousel.css';

const title = 'Mirror Picture';
const notes: Record<LogicDifficulty, string> = { easy: 'Small pictures', medium: 'More colours', hard: 'Big pictures' };

export function MirrorPictureGame() {
  const heading = useRef<HTMLHeadingElement>(null);
  const game = usePuzzleGame(MIRROR_PICTURE_ID, MIRROR_PICTURE_STARS_KEY, 1, heading, carouselPlace);
  const { phase } = game; const { difficulty } = game.picked;
  const [list, setList] = useState<readonly Picture[]>([]);
  const [number, setNumber] = useState(1);
  const [mine, setMine] = useState<number[][]>([]);
  const [colour, setColour] = useState(1);
  const [marked, setMarked] = useState<readonly string[]>([]);
  const [done, setDone] = useState(false);
  const [slips, setSlips] = useState(0);
  const [say, setSay] = useState('');
  // The colour being painted while a finger slides across the squares; null when nothing is pressed.
  const brush = useRef<number | null>(null);
  useEffect(() => { if (phase === 'playing') heading.current?.focus({ preventScroll: true }); }, [phase, number, heading]);

  const enter = (pictures: readonly Picture[], n: number) => {
    const next = pictures[n - 1];
    setList(pictures); setNumber(n); setMine(blankHalf(next)); setColour(coloursIn(next)[0]); setMarked([]); setDone(false); brush.current = null;
    setSay('Paint the other half so both sides match, like a mirror.');
  };
  const begin: typeof game.begin = (at) => { enter(createPictures(at.difficulty), 1); setSlips(0); game.begin(at); };
  const screens = { ...game, begin };
  const picture = list[number - 1];

  if (phase === 'intro' || !picture) return <PuzzleIntro game={screens} heading={heading} id={MIRROR_PICTURE_ID} title={title} note="" count={1} unit="picture" notes={notes} start="Start painting"
    cover={<CarouselSign slug={MIRROR_PICTURE_ID} title={title} titleId={`${MIRROR_PICTURE_ID}-title`} headingRef={heading} detail={`${PICTURES_PER_GAME} pictures a game · no timer`} />}>
    <p>Only half the picture is painted. Finish it, and paint the butterfly!</p>
  </PuzzleIntro>;

  if (phase === 'results') return <PuzzleResults game={screens} heading={heading} id={MIRROR_PICTURE_ID} title={title} unit="picture" count={1} prize={(isNew) => <CarouselPainted slug={MIRROR_PICTURE_ID} isNew={isNew} />}
    words="Both sides match!" line={`${PICTURES_PER_GAME} pictures · ${difficultyLabels[difficulty]}`}
    message={slips === 0 ? 'Every picture right the first time!' : `${slips} ${slips === 1 ? 'extra try or hint' : 'extra tries and hints'}. Can you use fewer next time?`} />;

  const across = picture.half[0].length;
  const put = (at: string, value: number) => {
    const [r, c] = at.split('-').map(Number);
    setMine((rows) => rows[r][c] === value ? rows : rows.map((row, i) => i === r ? row.map((v, k) => k === c ? value : v) : row));
    setMarked((list) => list.filter((spot) => spot !== at));
  };
  const toggle = (at: string) => { const [r, c] = at.split('-').map(Number); return mine[r][c] === colour ? 0 : colour; };
  const press = (e: PointerEvent<HTMLButtonElement>, at: string) => { if (done || e.button !== 0) return; steadyTouch(e); brush.current = toggle(at); put(at, brush.current); };
  const slide = (e: PointerEvent) => {
    if (brush.current === null) return;
    if (!e.buttons) { brush.current = null; return; }
    const at = (document.elementFromPoint(e.clientX, e.clientY) as HTMLElement | null)?.dataset.square;
    if (at) put(at, brush.current);
  };
  const lift = () => { brush.current = null; };
  const hint = () => {
    const spot = mismatches(picture, mine)[0];
    if (!spot) { setSay('Both sides match. Fold it!'); return; }
    const [r, c] = spot.split('-').map(Number), value = mirrored(picture, r, c);
    setSlips(slips + 1); put(spot, value); setSay(`I did one: ${pictureColourNames[value]}, ${c + 1} from the fold.`);
  };
  const fold = () => {
    const wrong = mismatches(picture, mine);
    if (!wrong.length) {
      setMarked([]); setDone(true); setSay(`Both sides match. It’s ${picture.name}!`);
      if (number === PICTURES_PER_GAME) game.finish(slipStars(slips), 2800);
      return;
    }
    if (mine.flat().every((v) => !v)) { setSay('Pick a colour and paint the empty side first.'); return; }
    setSlips(slips + 1); setMarked(wrong.slice(0, 3));
    setSay(`${wrong.length} ${wrong.length === 1 ? 'square does' : 'squares do'} not match. Look at the ${wrong.length === 1 ? 'one' : 'ones'} with a dark edge.`);
  };

  return <GameFrame world="carousel" phase="playing" labelledBy={`${MIRROR_PICTURE_ID}-ask`} attrs={{ 'data-picture': JSON.stringify(picture), 'data-left': String(mismatches(picture, mine).length) }}>
    <TopBar title={title}><Chip label={`Picture ${number} of ${PICTURES_PER_GAME}`}>{number}/{PICTURES_PER_GAME}</Chip></TopBar>
    <div className="pb-play cr-play-area">
      <h2 id={`${MIRROR_PICTURE_ID}-ask`} ref={heading} tabIndex={-1} className="pb-board-title">{done ? `It’s ${picture.name}!` : 'What will it be?'}</h2>
      <Say guide={<Pip colour={pictureColours[colour || 4]} />} live><p>{say}</p></Say>
      <div className={`cr-easel${done ? ' cr-finished' : ''}`} style={{ ['--cr-across' as string]: across * 2 }}>
        <div className="cr-grid" role="group" aria-label="Picture, folded down the middle" onPointerMove={slide} onPointerUp={lift} onPointerCancel={lift}>{picture.half.map((row, r) => [
          ...row.map((v, c) => <span key={`l${r}-${c}`} className="cr-cell" role="img" aria-label={`Row ${r + 1}, ${across - c} left of the fold, ${pictureColourNames[v]}`} style={{ background: pictureColours[v] }} />),
          ...mine[r].map((v, c) => { const at = `${r}-${c}`; return <button key={at} type="button" data-square={at} className={`cr-cell cr-mine${marked.includes(at) ? ' cr-marked' : ''}`} aria-disabled={done} aria-label={`Row ${r + 1}, ${c + 1} right of the fold, ${pictureColourNames[v]}`} style={{ background: pictureColours[v] }} onPointerDown={(e) => press(e, at)} onClick={(e) => { if (e.detail === 0 && !done) put(at, toggle(at)); }} />; }),
        ])}</div>
      </div>
      {done ? number < PICTURES_PER_GAME && <button type="button" className="gk-btn gk-go pb-start" onClick={() => enter(list, number + 1)}>Next picture<ArrowRight aria-hidden="true" /></button> : <>
        <div className="cr-palette" role="group" aria-label="Paint">{[...coloursIn(picture), 0].map((v) => <button key={v} type="button" data-colour={v} aria-pressed={v === colour} aria-label={v ? pictureColourNames[v] : 'Rub out'} style={{ background: pictureColours[v] }} onClick={() => setColour(v)}>{v === 0 && <Eraser aria-hidden="true" />}</button>)}</div>
        <div className="lg-tools cr-tools"><button type="button" className="gk-btn gk-soft" onClick={hint}><Lightbulb aria-hidden="true" />Hint</button><button type="button" className="gk-btn gk-go" onClick={fold}><FlipHorizontal2 aria-hidden="true" />Fold it</button></div>
      </>}
    </div>
  </GameFrame>;
}
