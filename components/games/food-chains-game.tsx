'use client';

// Food Chains: drag living things into a row so that each one is food for the next. Any true chain is accepted.
import { useEffect, useRef, useState } from 'react';
import { ArrowRight, Check, Lightbulb } from 'lucide-react';
import { NotebookCover, SpecimenCard } from '@/components/games/field-notebook';
import { GameIcon } from '@/components/games/game-icon';
import { Chip, GameFrame, Say, TopBar, useDragDrop } from '@/components/games/kit/kit';
import { campPlace } from '@/components/games/level-game-places';
import { PuzzleIntro, PuzzleResults, usePuzzleGame } from '@/components/games/logic-puzzle-parts';
import { ChainSun, LivingPicture } from '@/components/games/science-pictures';
import { TileName } from '@/components/games/tile-name';
import { CHAINS_PER_GAME, CHAIN_ID, CHAIN_STARS_KEY, brokenAt, createChains, isPlant, lands, living, type Chain, type LivingId } from '@/lib/games/food-chains';
import { difficultyLabels, slipStars, type LogicDifficulty } from '@/lib/games/logic-levels';
import './level-games.css';
import './world-games.css';

const title = 'Food Chains';
const notes: Record<LogicDifficulty, string> = { easy: '3 in a chain', medium: '4 in a chain', hard: 'One goes missing' };
const capital = (text: string) => text[0].toUpperCase() + text.slice(1);

export function FoodChainsGame() {
  const heading = useRef<HTMLHeadingElement>(null);
  const game = usePuzzleGame(CHAIN_ID, CHAIN_STARS_KEY, 1, heading, campPlace);
  const { phase } = game; const { difficulty } = game.picked;
  const [chains, setChains] = useState<readonly Chain[]>([]);
  const [number, setNumber] = useState(1);
  const [row, setRow] = useState<readonly (LivingId | null)[]>([]);
  const [wrong, setWrong] = useState<number | null>(null);
  const [step, setStep] = useState<'build' | 'missing' | 'done'>('build');
  const [slips, setSlips] = useState(0);
  const [say, setSay] = useState('');
  useEffect(() => { if (phase === 'playing') heading.current?.focus({ preventScroll: true }); }, [phase, number, heading]);
  const chain = chains[number - 1];

  const put = (id: LivingId, at: number | null) => {
    if (step !== 'build') return;
    const from = row.indexOf(id), next = [...row];
    if (at === from) return;
    // Dropping onto a full place swaps the two.
    if (from >= 0) next[from] = at === null ? null : row[at];
    if (at !== null) next[at] = id;
    setRow(next); setWrong(null); setSay(at === null ? `${capital(living[id].many)}: back in the tray.` : living[id].fact);
  };
  const { drag, target, start } = useDragDrop<LivingId>((id, landed, tapped) => {
    if (landed) { put(id, landed === 'tray' ? null : Number(landed)); return; }
    if (!tapped) return;
    if (row.includes(id)) { put(id, null); return; }
    const free = row.indexOf(null);
    if (free < 0) setSay('Every place is full. Tap one in the chain to take it out.'); else put(id, free);
  });

  const enter = (list: readonly Chain[], n: number) => {
    setChains(list); setNumber(n); setRow(list[n - 1].answer.map(() => null)); setWrong(null); setStep('build');
    setSay(n === 1 ? 'Start with a plant. Then who eats it? An arrow means “is food for”.' : 'Who starts this chain? Look for the plant.');
  };
  const begin: typeof game.begin = (at) => { enter(createChains(at.difficulty), 1); setSlips(0); game.begin(at); };
  const screens = { ...game, begin };

  if (phase === 'intro' || !chain) return <PuzzleIntro game={screens} heading={heading} id={CHAIN_ID} title={title} note="" count={1} unit="chain" notes={notes} start="Start exploring"
    cover={<NotebookCover icon={<GameIcon id={CHAIN_ID} />} title={title} titleId={`${CHAIN_ID}-title`} headingRef={heading} detail={`${CHAINS_PER_GAME} places to explore · no timer`} />}>
    <p>Every animal needs food. Who eats what?</p><p>Put them in order, starting with a plant.</p>
  </PuzzleIntro>;

  if (phase === 'results') return <PuzzleResults game={screens} heading={heading} id={CHAIN_ID} title={title} unit="chain" count={1} prize={(isNew) => <SpecimenCard slug={CHAIN_ID} isNew={isNew} />}
    words="You linked them all!" line={`${CHAINS_PER_GAME} food chains · ${difficultyLabels[difficulty]}`}
    message={slips === 0 ? 'Every chain right the first time!' : `${slips} ${slips === 1 ? 'extra try or hint' : 'extra tries and hints'}. Can you use fewer next time?`} />;

  const full = row.every((id): id is LivingId => id !== null) ? row as readonly LivingId[] : null;
  const finish = (total: number) => { setStep('done'); if (number === CHAINS_PER_GAME) game.finish(slipStars(total), 3600); };
  const check = () => {
    if (!full) { setSay('Fill every place first.'); return; }
    const at = brokenAt(full);
    if (at >= 0) {
      setSlips(slips + 1); setWrong(at);
      setSay(at === 0 ? `${capital(living[full[0]].many)} cannot start the chain. Start with a plant, because plants make their own food.`
        : isPlant(full[at]) ? `${capital(living[full[at]].many)} ${full[at] === 'grass' ? 'does' : 'do'} not eat anything. A plant goes at the start.`
        : `${capital(living[full[at]].many)} do not eat ${living[full[at - 1]].many}. ${living[full[at]].fact}`);
      return;
    }
    setWrong(null);
    if (chain.gone !== null) { setStep('missing'); setSay(`Yes! Now imagine: all the ${living[full[chain.gone]].many} ${full[chain.gone] === 'grass' ? 'is' : 'are'} gone. Who loses their food? Tap them.`); return; }
    setSay('Yes! The energy starts at the sun and moves along every arrow.'); finish(slips);
  };
  const answer = (at: number) => {
    if (!full || chain.gone === null || step !== 'missing') return;
    const gone = living[full[chain.gone]].many, id = full[at];
    if (at === chain.gone + 1) { setSay(`Yes! In this chain, ${living[id].many} eat ${gone}. With none left, they go hungry, and that changes the whole chain.`); finish(slips); return; }
    setSlips(slips + 1);
    setSay(at === chain.gone ? `Those are the ones that are gone. Who eats ${gone}?` : isPlant(id) ? `${capital(living[id].many)} make${id === 'grass' ? 's' : ''} food from sunlight. Who eats ${gone}?` : `In this chain, ${living[id].many} eat ${living[full[at - 1]].many}. Who eats ${gone}?`);
  };
  const hint = () => {
    setSlips(slips + 1);
    if (step === 'missing' && full && chain.gone !== null) { setSay(`Find the ${living[full[chain.gone]].many}. Then follow the arrow to the next one.`); return; }
    const first = row.findIndex((id, i) => id === null || (i === 0 ? !isPlant(id) : brokenAt(row.slice(0, i + 1) as LivingId[]) === i));
    if (first < 0) { setSay('This chain looks right. Press Check!'); return; }
    // Following on from what is already there keeps the child's own start, as long as it can still be finished.
    const kept = row.slice(0, first).every((id, i) => id === chain.answer[i]);
    setSay(!kept ? `Try starting again with ${living[chain.answer[0]].many}, then ${living[chain.answer[1]].many}.` : first === 0 ? `The plant here is the ${living[chain.answer[0]].name}. It goes first.` : `Who eats ${living[chain.answer[first - 1]].many}? Try the ${living[chain.answer[first]].name}.`);
  };
  const busy = step !== 'build';
  const tile = (id: LivingId) => <button key={id} type="button" className={`wg-thing${drag?.moved && drag.item === id ? ' lg-lifted' : ''}`} data-thing={id} aria-label={`${capital(living[id].name)}${row.includes(id) ? ', take it out' : ''}`}
    onPointerDown={start(id)} onClick={(e) => { if (e.detail !== 0) return; if (row.includes(id)) put(id, null); else if (row.includes(null)) put(id, row.indexOf(null)); }}><LivingPicture id={id} /><TileName>{living[id].name}</TileName></button>;

  return <GameFrame world="notebook" phase="playing" labelledBy={`${CHAIN_ID}-ask`} attrs={{ 'data-answer': JSON.stringify(chain.answer), 'data-gone': String(chain.gone), 'data-step': step }}>
    <TopBar title={title}><Chip label={`Chain ${number} of ${CHAINS_PER_GAME}`}>{number}/{CHAINS_PER_GAME}</Chip></TopBar>
    <div className="pb-play wg-play">
      <h2 id={`${CHAIN_ID}-ask`} ref={heading} tabIndex={-1} className="pb-board-title">{step === 'missing' ? 'Who goes hungry?' : lands[chain.land].name}</h2>
      <Say guide={campPlace.guide} live><p className="wg-first">{say}</p></Say>
      <div className={`wg-land${step === 'done' ? ' wg-alive' : ''}`} data-land={chain.land}>
        <span className="wg-sun"><ChainSun /></span>
        <ol className="wg-chain" style={{ ['--wg-links' as string]: row.length }}>{row.map((id, i) => {
          const gone = busy && chain.gone === i;
          return <li key={i}>
            {i > 0 && <ArrowRight className={wrong === i ? 'wg-arrow wg-arrow-bad' : 'wg-arrow'} aria-label="is food for" role="img" />}
            <div ref={target(String(i))} className={`wg-place-in${drag?.moved && drag.over === String(i) ? ' lg-over' : ''}${wrong === i ? ' wg-look' : ''}${gone ? ' wg-gone' : ''}`}>
              {id === null ? <b>{i === 0 ? 'Plant' : i + 1}</b> : busy ? <button type="button" className="wg-thing" data-link={i} aria-label={`${capital(living[id].name)}${gone ? ', gone' : ''}`} aria-disabled={step === 'done'} onClick={() => answer(i)}><LivingPicture id={id} /><TileName>{living[id].name}</TileName></button> : tile(id)}
            </div>
          </li>;
        })}</ol>
      </div>
      {step === 'build' && <div ref={target('tray')} className="wg-shelf" role="group" aria-label="Living things to choose from">{chain.tray.filter((id) => !row.includes(id)).map(tile)}</div>}
      {step === 'done' ? number < CHAINS_PER_GAME && <button type="button" className="gk-btn gk-go pb-start" onClick={() => enter(chains, number + 1)}>Next place<ArrowRight aria-hidden="true" /></button>
        : <div className="lg-tools"><button type="button" className="gk-btn gk-soft" onClick={hint}><Lightbulb aria-hidden="true" />Hint</button>{step === 'build' && <button type="button" className="gk-btn gk-go" onClick={check}><Check aria-hidden="true" />Check</button>}</div>}
    </div>
    {drag?.moved && <span className="lg-ghost" aria-hidden="true" style={{ left: drag.x, top: drag.y }}><LivingPicture id={drag.item} /></span>}
  </GameFrame>;
}
