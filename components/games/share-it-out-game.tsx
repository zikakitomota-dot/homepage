'use client';

// Share It Out: drag or tap treats onto the plates until everyone has the same, then say how many each one got.
import { useEffect, useRef, useState } from 'react';
import { ArrowRight, HandHeart, Lightbulb, Users } from 'lucide-react';
import { Kid } from '@/components/games/kit/art';
import { Chip, GameFrame, Say, TopBar, useDragDrop } from '@/components/games/kit/kit';
import { workshopPlace } from '@/components/games/level-game-places';
import { PuzzleIntro, PuzzleResults, usePuzzleGame } from '@/components/games/logic-puzzle-parts';
import { WorkshopBuilt, WorkshopSign } from '@/components/games/workshop';
import { difficultyLabels, slipStars, type LogicDifficulty } from '@/lib/games/logic-levels';
import { SHARES_PER_GAME, SHARE_ID, SHARE_STARS_KEY, checkShares, createShares, inPile, nextPlate, treatNames, type Share, type Treat } from '@/lib/games/share-it-out';
import './level-games.css';
import './world-games.css';

const title = 'Share It Out';
const notes: Record<LogicDifficulty, string> = { easy: '2 or 3 friends', medium: 'Up to 5 friends', hard: 'Some left over' };
const friendNames = ['Mia', 'Ben', 'Aina', 'Raj', 'Lin'];
const line = { stroke: '#1a1a1a', strokeWidth: 2, strokeLinejoin: 'round', strokeLinecap: 'round' } as const;

function TreatArt({ treat }: { treat: Treat }) {
  return <svg viewBox="0 0 32 32" aria-hidden="true" focusable="false"><g {...line}>{treat === 'biscuit'
    ? <><circle cx="16" cy="16" r="13" fill="#e0a458" /><path d="M11 11h.1M20 10h.1M16 17h.1M10 20h.1M22 19h.1M17 24h.1" strokeWidth="4" stroke="#6b3a14" /></>
    : treat === 'strawberry' ? <><path d="M16 30C6 24 3 14 6 9c3-4 17-4 20 0 3 5 0 15-10 21z" fill="#e0453a" /><path d="M7 8l5-4 4 2 4-2 5 4-6 3-3-2-3 2z" fill="#4f9a40" /><path d="M11 15h.1M16 18h.1M21 15h.1M14 23h.1M19 23h.1" stroke="#ffe27a" strokeWidth="2.5" /></>
    : <><circle cx="16" cy="16" r="12" fill="#8fd0e8" /><path d="M9 21c2-9 12-2 14-11 3 6 0 13-6 15-3 0-6-1-8-4z" fill="#2f80ed" strokeWidth="1.5" /><path d="M10 12c1-2 2-3 4-4" stroke="#fff" fill="none" /></>}</g></svg>;
}

export function ShareItOutGame() {
  const heading = useRef<HTMLHeadingElement>(null);
  const game = usePuzzleGame(SHARE_ID, SHARE_STARS_KEY, 1, heading, workshopPlace);
  const { phase } = game; const { difficulty } = game.picked;
  const [shares, setShares] = useState<readonly Share[]>([]);
  const [number, setNumber] = useState(1);
  const [plates, setPlates] = useState<readonly number[]>([]);
  const [step, setStep] = useState<'deal' | 'count' | 'done'>('deal');
  const [slips, setSlips] = useState(0);
  const [say, setSay] = useState('');
  useEffect(() => { if (phase === 'playing') heading.current?.focus({ preventScroll: true }); }, [phase, number, heading]);
  const share = shares[number - 1];

  const give = (to: number) => {
    if (!share || step !== 'deal' || inPile(share, plates) < 1) return;
    const next = plates.map((n, i) => n + (i === to ? 1 : 0)), rest = inPile(share, next);
    setPlates(next); setSay(`${friendNames[to]} has ${next[to]}. ${rest ? `${rest} still to share.` : 'All shared. Is it fair?'}`);
  };
  const { drag, target, start } = useDragDrop<'treat'>((_, landed, tapped) => { if (tapped) give(nextPlate(plates)); else if (landed) give(Number(landed)); });

  const enter = (list: readonly Share[], n: number) => {
    const { treat, total, friends } = list[n - 1];
    setShares(list); setNumber(n); setPlates(Array(friends).fill(0)); setStep('deal');
    setSay(`Share ${total} ${treatNames[treat][1]} between ${friends} friends. Everyone must get the same.`);
  };
  const begin: typeof game.begin = (at) => { enter(createShares(at.difficulty), 1); setSlips(0); game.begin(at); };
  const screens = { ...game, begin };

  if (phase === 'intro' || !share) return <PuzzleIntro game={screens} heading={heading} id={SHARE_ID} title={title} note="" count={1} unit="share" notes={notes} start="Start sharing"
    cover={<WorkshopSign slug={SHARE_ID} title={title} titleId={`${SHARE_ID}-title`} headingRef={heading} detail={`${SHARES_PER_GAME} shares a game · no timer`} />}>
    <p>Friends are here! Give everyone the same.</p><p>Drag or tap the treats onto the plates.</p>
  </PuzzleIntro>;

  if (phase === 'results') return <PuzzleResults game={screens} heading={heading} id={SHARE_ID} title={title} unit="share" count={1} prize={(isNew) => <WorkshopBuilt slug={SHARE_ID} isNew={isNew} />}
    words="Fair and square!" line={`${SHARES_PER_GAME} shares · ${difficultyLabels[difficulty]}`}
    message={slips === 0 ? 'Every share right the first time!' : `${slips} ${slips === 1 ? 'extra try or hint' : 'extra tries and hints'}. Can you use fewer next time?`} />;

  const { treat, friends, each, left, total } = share, pile = inPile(share, plates), [single, many] = treatNames[treat];
  const round = () => {
    if (step !== 'deal') return;
    if (pile < friends) { setSay(pile ? `Only ${pile} left. That is not enough for everyone.` : 'They are all shared out.'); return; }
    setPlates(plates.map((n) => n + 1)); setSay(`One more each. ${pile > friends ? `${pile - friends} still to share.` : 'All shared. Is it fair?'}`);
  };
  const takeBack = (at: number) => {
    if (step !== 'deal' || !plates[at]) return;
    setPlates(plates.map((n, i) => n - (i === at ? 1 : 0))); setSay(`One goes back. ${friendNames[at]} has ${plates[at] - 1}.`);
  };
  const problem = () => {
    const found = checkShares(share, plates), most = plates.indexOf(Math.max(...plates)), least = nextPlate(plates);
    return found === 'uneven' ? `Not fair yet! ${friendNames[most]} has ${plates[most]}, but ${friendNames[least]} has ${plates[least]}.` : found === 'more' ? `There are ${pile} left. That is enough for one more each.` : null;
  };
  const check = () => {
    if (pile === total) { setSay(`Put some ${many} on the plates first.`); return; }
    const wrong = problem();
    if (wrong) { setSlips(slips + 1); setSay(wrong); return; }
    setStep('count'); setSay(`Fair! ${left ? `${left} left over, and that is not enough to go round. ` : ''}How many did each friend get?`);
  };
  const answer = (n: number) => {
    if (step !== 'count') return;
    if (n !== each) { setSlips(slips + 1); setSay(`Not ${n}. Count the ${many} on one plate.`); return; }
    setStep('done'); setSay(`Yes! ${total} shared between ${friends} is ${each} each${left ? `, with ${left} left over` : ''}.`);
    if (number === SHARES_PER_GAME) game.finish(slipStars(slips), 3600);
  };
  const hint = () => {
    setSlips(slips + 1);
    if (step === 'count') { setSay(`Look at ${friendNames[0]}’s plate. Count the ${many} one by one.`); return; }
    setSay(problem() ?? 'It is fair now. Press Check!');
  };

  return <GameFrame world="workshop" phase="playing" labelledBy={`${SHARE_ID}-ask`} attrs={{ 'data-share': JSON.stringify(share), 'data-step': step }}>
    <TopBar title={title}><Chip label={`Share ${number} of ${SHARES_PER_GAME}`}>{number}/{SHARES_PER_GAME}</Chip></TopBar>
    <div className="pb-play wg-play">
      <h2 id={`${SHARE_ID}-ask`} ref={heading} tabIndex={-1} className="pb-board-title wg-sum">{total} ÷ {friends}{step === 'done' ? ` = ${each}${left ? `, ${left} left over` : ''}` : ''}</h2>
      <Say guide={workshopPlace.guide} live><p>{say}</p></Say>
      <div className="wg-friends" data-friends={friends}>{plates.map((n, i) => <button key={i} ref={target(String(i))} type="button" data-plate={i} className={`wg-friend${drag?.moved && drag.over === String(i) ? ' lg-over' : ''}`} aria-disabled={step !== 'deal' || n === 0} aria-label={`${friendNames[i]} has ${n}${step === 'deal' && n ? '. Take one back' : ''}`} onClick={() => takeBack(i)}>
        <span className="wg-friend-top"><Kid n={i + 1} /><span>{friendNames[i]}</span></span>
        <span className="wg-plate">{Array.from({ length: n }, (_, k) => <TreatArt key={k} treat={treat} />)}</span>
      </button>)}</div>
      {step === 'deal' ? <>
        <div className="wg-pile" role="group" aria-label={`${pile} ${pile === 1 ? single : many} to share`}>{pile ? Array.from({ length: pile }, (_, i) => <button key={i} type="button" className={`wg-treat${drag?.moved && i === pile - 1 ? ' lg-lifted' : ''}`} tabIndex={i ? -1 : 0} aria-hidden={i > 0} aria-label={`Share one ${single}`} onPointerDown={start('treat')} onClick={(e) => { if (e.detail === 0) give(nextPlate(plates)); }}><TreatArt treat={treat} /></button>) : <em>All shared out!</em>}</div>
        <div className="lg-tools wg-three"><button type="button" className="gk-btn gk-soft" onClick={hint}><Lightbulb aria-hidden="true" />Hint</button>{difficulty !== 'easy' && <button type="button" className="gk-btn gk-soft" onClick={round}><Users aria-hidden="true" />One each</button>}<button type="button" className="gk-btn gk-go" onClick={check}><HandHeart aria-hidden="true" />Is it fair?</button></div>
      </> : <>
        {left > 0 && <p className="wg-over-left"><span>{Array.from({ length: left }, (_, i) => <TreatArt key={i} treat={treat} />)}</span>{left} left over</p>}
        {step === 'count' ? <><div className="lg-row lg-picks" role="group" aria-label="How many each">{share.choices.map((n) => <button key={n} type="button" className="lg-number" onClick={() => answer(n)}>{n}</button>)}</div>
          <div className="lg-tools"><button type="button" className="gk-btn gk-soft" onClick={hint}><Lightbulb aria-hidden="true" />Hint</button></div></>
          : number < SHARES_PER_GAME && <button type="button" className="gk-btn gk-go pb-start" onClick={() => enter(shares, number + 1)}>Next share<ArrowRight aria-hidden="true" /></button>}
      </>}
    </div>
    {drag?.moved && <span className="lg-ghost wg-treat-ghost" aria-hidden="true" style={{ left: drag.x, top: drag.y }}><TreatArt treat={treat} /></span>}
  </GameFrame>;
}
