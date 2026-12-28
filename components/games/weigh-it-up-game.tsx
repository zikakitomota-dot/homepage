'use client';

// Weigh It Up: drag parcels onto the balance to find the one with a rock inside. The scale tips by
// itself. A tap or a key press selects a parcel and shows buttons, so dragging is never needed.
import { useEffect, useRef, useState } from 'react';
import { ArrowRight, Lightbulb } from 'lucide-react';
import { Chip, GameFrame, Say, TopBar, useDragDrop } from '@/components/games/kit/kit';
import { NotebookCover, SpecimenCard } from '@/components/games/field-notebook';
import { GameIcon } from '@/components/games/game-icon';
import { campPlace } from '@/components/games/level-game-places';
import { PuzzleIntro, PuzzleResults, usePuzzleGame } from '@/components/games/logic-puzzle-parts';
import { difficultyLabels, slipStars, type LogicDifficulty } from '@/lib/games/logic-levels';
import { ROCKS_PER_GAME, WEIGH_ID, WEIGH_STARS_KEY, createParcels, emptyScale, moveParcel, parcelCounts, parcelsOn, plainParcels, readScale, scaleLean, type ParcelPlace, type Parcels } from '@/lib/games/weigh-it-up';
import './level-games.css';

const title = 'Weigh It Up';
const notes: Record<LogicDifficulty, string> = { easy: '3 parcels', medium: '6 parcels', hard: '9 parcels' };
const where: Record<ParcelPlace, string> = { floor: 'on the floor', left: 'on the left side', right: 'on the right side' };

/** What the guide says about the parcels that are on the scale now. */
function reading(parcels: Parcels) {
  const tilt = readScale(parcels);
  if (tilt === 'empty') return 'One parcel has a rock inside, so it is heavier. Put a parcel on each side of the scale.';
  if (tilt === 'uneven') return 'To be fair, put the same number on each side.';
  if (tilt === 'level') return `It balances! No rock on the scale. ${parcelsOn(parcels, 'floor').length === 1 ? 'So it must be in the last parcel!' : 'Try the others.'}`;
  return `The ${tilt} side went down. The rock is ${parcelsOn(parcels, tilt).length > 1 ? 'in one of those!' : 'in that parcel!'}`;
}

function Rock() {
  return <svg viewBox="0 0 60 44" width="60" height="44" aria-hidden="true" focusable="false"><path d="M6 38 12 16 28 6l20 8 8 24z" fill="#8f9aa0" stroke="#1f2a22" strokeWidth="3" strokeLinejoin="round" /><path d="m22 18 8 6 12-4M30 24l-3 9" stroke="#1f2a22" strokeWidth="2.5" fill="none" strokeLinecap="round" /></svg>;
}

export function WeighItUpGame() {
  const heading = useRef<HTMLHeadingElement>(null);
  const game = usePuzzleGame(WEIGH_ID, WEIGH_STARS_KEY, 1, heading, campPlace);
  const { phase } = game; const { difficulty } = game.picked;
  const [parcels, setParcels] = useState<Parcels | null>(null);
  const [number, setNumber] = useState(1);
  const [chosen, setChosen] = useState<number | null>(null);
  const [clue, setClue] = useState(false);
  const [found, setFound] = useState(false);
  const [slips, setSlips] = useState(0);
  const [note, setNote] = useState<string | null>(null);
  const { drag, target, start } = useDragDrop<number>((i, place, tapped) => {
    if (tapped) choose(i); else put(i, (place ?? 'floor') as ParcelPlace | 'answer');
  });
  useEffect(() => { if (phase === 'playing') heading.current?.focus({ preventScroll: true }); }, [phase, number, heading]);

  const enter = (level: LogicDifficulty, n: number) => { setParcels(createParcels(level)); setNumber(n); setChosen(null); setClue(false); setFound(false); setNote(null); };
  const begin: typeof game.begin = (at) => { enter(at.difficulty, 1); setSlips(0); game.begin(at); };
  const screens = { ...game, begin };

  if (phase === 'intro' || !parcels) return <PuzzleIntro game={screens} heading={heading} id={WEIGH_ID} title={title} note="" count={1} unit="rock" notes={notes} start="Start weighing"
    cover={<NotebookCover icon={<GameIcon id={WEIGH_ID} />} title={title} titleId={`${WEIGH_ID}-title`} headingRef={heading} detail={`${ROCKS_PER_GAME} rocks a game · no timer`} />}>
    <p>One parcel has a rock inside, so it is heavier. Drag parcels onto both sides of the scale.</p>
    <p>Found it? Drag the heavy parcel into the gold box.</p>
  </PuzzleIntro>;

  if (phase === 'results') return <PuzzleResults game={screens} heading={heading} id={WEIGH_ID} title={title} unit="rock" count={1} prize={(isNew) => <SpecimenCard slug={WEIGH_ID} isNew={isNew} />}
    words="You found every rock!" line={`${ROCKS_PER_GAME} rocks · ${difficultyLabels[difficulty]}`}
    message={slips === 0 ? 'No wrong guesses. You tested like a scientist!' : `${slips} ${slips === 1 ? 'wrong guess or hint' : 'wrong guesses and hints'}. Try to beat that next time!`} />;

  function choose(i: number) {
    if (found) return;
    const next = chosen === i ? null : i;
    setChosen(next); setNote(next === null ? null : `Where should parcel ${i + 1} go?`);
  }
  function put(i: number, place: ParcelPlace | 'answer') {
    if (!parcels || found) return;
    setChosen(null); setNote(null);
    if (place !== 'answer') { setParcels(moveParcel(parcels, i, place)); return; }
    if (i !== parcels.heavy) {
      setSlips(slips + 1); setParcels(moveParcel(parcels, i, 'floor'));
      setNote(`Parcel ${i + 1} has no rock. Use the scale to find out more!`);
      return;
    }
    setFound(true); setNote(`Yes! Parcel ${i + 1} is the heavy one.`);
    if (number === ROCKS_PER_GAME) game.finish(slipStars(slips), 2200);
  }
  const hint = () => {
    setClue(true); setSlips(slips + 1);
    setNote(plainParcels(parcels).length ? 'The faded parcels have no rock.' : 'Put the same number on each side. I will fade the ones with no rock.');
  };

  const left = parcelsOn(parcels, 'left'), right = parcelsOn(parcels, 'right');
  const plain = clue && !found ? plainParcels(parcels) : [];
  const lean = scaleLean(parcels) * 9;
  const over = drag?.moved ? drag.over : null;
  const hidden = found ? parcels.heavy : null;
  const parcel = (i: number) => i === hidden ? null : <button key={i} type="button" className={`lg-parcel${plain.includes(i) ? ' lg-plain' : ''}${drag?.moved && drag.item === i ? ' lg-lifted' : ''}`}
    aria-label={`Parcel ${i + 1}, ${where[parcels.places[i]]}${plain.includes(i) ? ', no rock' : ''}`} aria-pressed={chosen === i} aria-disabled={found}
    onPointerDown={found ? undefined : start(i)} onClick={(e) => { if (e.detail === 0) choose(i); }}>{i + 1}</button>;
  const side = (name: 'left' | 'right', list: number[]) => <div className="lg-pan" data-side={name} style={{ rotate: `${-lean}deg` }}>{list.map(parcel)}</div>;

  return <GameFrame world="notebook" phase="playing" labelledBy="weigh-it-up-round">
    <TopBar title={title}><Chip label={`Rock ${number} of ${ROCKS_PER_GAME}`}>{number}/{ROCKS_PER_GAME}</Chip></TopBar>
    <div className="pb-play lg-weigh">
      <h2 id="weigh-it-up-round" ref={heading} tabIndex={-1} className="pb-board-title">{difficultyLabels[difficulty]} · rock {number} of {ROCKS_PER_GAME}</h2>
      <Say guide={campPlace.guide} live><p>{note ?? reading(parcels)}</p></Say>
      <div className="lg-card lg-scale" style={{ ['--lg-most' as string]: Math.max(left.length, right.length) }}>
        {(['left', 'right'] as const).map((name) => <div key={name} ref={target(name)} className={`lg-half${over === name ? ' lg-over' : ''}`} data-side={name}>{(name === 'left' ? left : right).length === 0 && <span>Drop here</span>}</div>)}
        <div className="lg-beam" style={{ rotate: `${lean}deg` }}>{side('left', left)}{side('right', right)}</div>
        <div className="lg-post" /><div className="lg-foot" />
      </div>
      <div className="lg-row lg-floor" ref={target('floor')} role="group" aria-label="Parcels on the floor">
        {parcels.places.map((place, i) => (place === 'floor' ? parcel(i) : null))}
        {left.length + right.length === parcelCounts[difficulty] && <span className="lg-note">All the parcels are on the scale.</span>}
      </div>
      <div ref={target('answer')} className={`lg-answer${over === 'answer' ? ' lg-over' : ''}`}>
        {found ? <><span className="lg-parcel lg-opened" aria-hidden="true">{parcels.heavy + 1}</span><Rock /><span>There is the rock!</span></> : <span>Found it? Drop the heavy parcel here</span>}
      </div>
      {found ? number < ROCKS_PER_GAME && <button type="button" className="gk-btn gk-go pb-start" onClick={() => enter(difficulty, number + 1)}>Next rock<ArrowRight aria-hidden="true" /></button>
        : chosen !== null ? <div className="lg-tools" role="group" aria-label={`Move parcel ${chosen + 1}`}>
          <button type="button" className="gk-btn gk-soft" onClick={() => put(chosen, 'left')}>Left side</button>
          <button type="button" className="gk-btn gk-soft" onClick={() => put(chosen, 'right')}>Right side</button>
          {parcels.places[chosen] === 'floor' ? <button type="button" className="gk-btn gk-soft" onClick={() => choose(chosen)}>Cancel</button> : <button type="button" className="gk-btn gk-soft" onClick={() => put(chosen, 'floor')}>Floor</button>}
          <button type="button" className="gk-btn" onClick={() => put(chosen, 'answer')}>It is this one!</button>
        </div> : <div className="lg-tools">
          <button type="button" className="gk-btn gk-soft" disabled={left.length + right.length === 0} onClick={() => { setParcels(emptyScale(parcels)); setNote(null); }}>Empty the scale</button>
          <button type="button" className="gk-btn gk-soft" disabled={clue} onClick={hint}><Lightbulb aria-hidden="true" />Hint</button>
        </div>}
    </div>
    {drag?.moved && <span className="lg-parcel gk-ghost" style={{ left: drag.x, top: drag.y }} aria-hidden="true">{drag.item + 1}</span>}
  </GameFrame>;
}
