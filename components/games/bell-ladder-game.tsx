'use client';

// Bell Ladder: ring the bells, then hang them from the lowest sound to the highest. Each sound is also drawn as a
// wavy line, so the game can be played by eye.
import { useEffect, useRef, useState } from 'react';
import { ArrowRight, Check, Lightbulb, Play } from 'lucide-react';
import { Pip } from '@/components/games/kit/art';
import { Chip, GameFrame, Say, TopBar, useDragDrop } from '@/components/games/kit/kit';
import { CarouselPainted, CarouselSign } from '@/components/games/carousel';
import { useCarouselSounds } from '@/components/games/carousel-sounds';
import { carouselPlace } from '@/components/games/level-game-places';
import { PuzzleIntro, PuzzleResults, usePuzzleGame } from '@/components/games/logic-puzzle-parts';
import { difficultyLabels, slipStars, type LogicDifficulty } from '@/lib/games/logic-levels';
import { BELL_LADDER_ID, BELL_LADDER_STARS_KEY, LADDERS_PER_GAME, createLadder, firstSlip, ladderLevels, wavesFor, type LadderBell } from '@/lib/games/bell-ladder';
import './level-games.css';
import './carousel.css';

const title = 'Bell Ladder';
const notes: Record<LogicDifficulty, string> = { easy: '3 bells', medium: '4 bells', hard: '5 bells' };

function BellArt({ bell, wide }: { bell: LadderBell; wide: number }) {
  return <svg viewBox="0 0 70 78" style={{ width: wide }} aria-hidden="true"><g stroke="#2b1420" strokeWidth="3" strokeLinejoin="round"><circle cx="35" cy="9" r="6" fill="none" /><circle cx="35" cy="68" r="7" fill="#2b1420" /><path d="M12 58c6-8 6-16 7-26 1-22 31-22 32 0 1 10 1 18 7 26l4 6H8z" fill={bell.colour} /></g><path d="M25 32c0-8 4-11 8-12" fill="none" stroke="#fff" strokeWidth="4" strokeLinecap="round" /></svg>;
}
const waveLine = (hz: number | null) => {
  if (!hz) return 'M0 26H400';
  const turns = wavesFor(hz) * 2 * Math.PI / 400;
  return `M0 26${Array.from({ length: 200 }, (_, i) => `L${i * 2 + 2} ${(26 + Math.sin((i * 2 + 2) * turns) * 17).toFixed(1)}`).join('')}`;
};

export function BellLadderGame() {
  const heading = useRef<HTMLHeadingElement>(null);
  const game = usePuzzleGame(BELL_LADDER_ID, BELL_LADDER_STARS_KEY, 1, heading, carouselPlace);
  const sounds = useCarouselSounds();
  const { phase } = game; const { difficulty } = game.picked;
  const [number, setNumber] = useState(1);
  const [bells, setBells] = useState<readonly LadderBell[]>([]);
  // The bell on each hook, and the bell that was tapped and is waiting for a hook.
  const [hooks, setHooks] = useState<readonly (number | null)[]>([]);
  const [chosen, setChosen] = useState<number | null>(null);
  const [rung, setRung] = useState<{ id: number; time: number } | null>(null);
  const [done, setDone] = useState(false);
  const [slips, setSlips] = useState(0);
  const [say, setSay] = useState('');
  useEffect(() => { if (phase === 'playing') heading.current?.focus({ preventScroll: true }); }, [phase, number, heading]);

  const bellBy = (id: number) => bells.find((bell) => bell.id === id)!;
  const ring = (id: number) => { sounds.bell(bellBy(id).hz); setRung((old) => ({ id, time: (old?.time ?? 0) + 1 })); };
  const hang = (id: number, hook: number | null) => {
    if (done) return;
    sounds.stop();
    const from = hooks.indexOf(id), next = [...hooks];
    if (hook === null) { if (from >= 0) next[from] = null; } else { if (from >= 0) next[from] = next[hook]; next[hook] = id; }
    setHooks(next); setChosen(null); ring(id);
    setSay(next.includes(null) ? 'Ding! Hang the next one.' : 'All up! Play them in order, then check.');
  };
  const choose = (id: number) => {
    sounds.stop(); ring(id); if (done) return;
    setChosen(id); setSay('Ding! Tap a hook, or drag the bell there.');
  };
  const { drag, target, start } = useDragDrop<number>((id, landed, tapped) => { if (tapped) choose(id); else if (landed) hang(id, landed === 'tray' ? null : Number(landed)); });

  const enter = (n: number, level: LogicDifficulty) => {
    sounds.stop();
    const next = createLadder(level);
    setNumber(n); setBells(next); setHooks(next.map(() => null)); setChosen(null); setRung(null); setDone(false);
    setSay(ladderLevels[level].sized ? 'Big bells sound low. Little bells sound high. Hang them low to high.' : 'Tap the bells to hear them. Hang them from low to high.');
  };
  const begin: typeof game.begin = (at) => { enter(1, at.difficulty); setSlips(0); game.begin(at); };
  const screens = { ...game, begin };

  if (phase === 'intro' || !bells.length) return <PuzzleIntro game={screens} heading={heading} id={BELL_LADDER_ID} title={title} note="" count={1} unit="ladder" notes={notes} start="Start ringing"
    cover={<CarouselSign slug={BELL_LADDER_ID} title={title} titleId={`${BELL_LADDER_ID}-title`} headingRef={heading} detail={`${LADDERS_PER_GAME} ladders a game · no timer`} />}>
    <p>Hang the bells from low to high, and paint the bird!</p>
  </PuzzleIntro>;

  if (phase === 'results') return <PuzzleResults game={screens} heading={heading} id={BELL_LADDER_ID} title={title} unit="ladder" count={1} prize={(isNew) => <CarouselPainted slug={BELL_LADDER_ID} isNew={isNew} />}
    words="Ding ding ding!" line={`${LADDERS_PER_GAME} ladders · ${difficultyLabels[difficulty]}`}
    message={slips === 0 ? 'Every ladder right the first time!' : `${slips} ${slips === 1 ? 'extra try or hint' : 'extra tries and hints'}. Can you use fewer next time?`} />;

  const sized = ladderLevels[difficulty].sized, free = bells.filter((bell) => !hooks.includes(bell.id));
  const inOrder = (ids: readonly number[], gap = 480) => { sounds.stop(); ids.forEach((id, i) => sounds.later(() => ring(id), 150 + i * gap)); };
  const hint = () => { setSlips(slips + 1); setSay('Look at the wavy line. Low sounds have a few wide waves. High sounds have lots of close ones.'); };
  const check = () => {
    const up = hooks.filter((id): id is number => id !== null);
    if (up.length < hooks.length) { setSay('Hang every bell first.'); return; }
    const at = firstSlip(up.map(bellBy));
    if (at < 0) {
      setDone(true); setChosen(null); setSay('Low to high, like going up steps!'); inOrder(up, 400);
      if (number === LADDERS_PER_GAME) game.finish(slipStars(slips), 1500 + up.length * 400);
      return;
    }
    setSlips(slips + 1); setSay(`Listen to bells ${at} and ${at + 1}. Which one is lower?`); inOrder([up[at - 1], up[at]], 800);
  };
  const button = (bell: LadderBell) => <button key={bell.id} type="button" data-bell={bell.id} className={`cr-bell${chosen === bell.id ? ' cr-chosen' : ''}${rung?.id === bell.id ? ` cr-ringing cr-ring-${rung.time % 2}` : ''}${drag?.moved && drag.item === bell.id ? ' lg-lifted' : ''}`} aria-pressed={chosen === bell.id} aria-label={`Ring bell ${bell.id + 1}`} onPointerDown={start(bell.id)} onClick={(e) => { if (e.detail === 0) choose(bell.id); }}><BellArt bell={bell} wide={sized ? 82 - bell.place * 16 : 60} /></button>;

  return <GameFrame world="carousel" phase="playing" labelledBy={`${BELL_LADDER_ID}-ask`} attrs={{ 'data-bells': JSON.stringify(bells), 'data-hooks': JSON.stringify(hooks) }}>
    <TopBar title={title}><Chip label={`Ladder ${number} of ${LADDERS_PER_GAME}`}>{number}/{LADDERS_PER_GAME}</Chip></TopBar>
    <div className="pb-play cr-play-area">
      <h2 id={`${BELL_LADDER_ID}-ask`} ref={heading} tabIndex={-1} className="pb-board-title">Low to high</h2>
      <Say guide={<Pip />} live><p>{say}</p></Say>
      <div><div className="cr-ends" aria-hidden="true"><span>Low</span><span>High</span></div>
        <div className="cr-rail" style={{ ['--cr-hooks' as string]: hooks.length }}>{hooks.map((id, i) => <div key={i} ref={target(String(i))} className={`cr-hook${drag?.moved && drag.over === String(i) ? ' cr-over' : ''}`}>
          {id === null ? <button type="button" data-hook={i} aria-label={`Hook ${i + 1}, empty`} onClick={() => { if (chosen === null) setSay('Tap a bell first, then a hook.'); else hang(chosen, i); }}>{i + 1}</button>
            : <>{button(bellBy(id))}{chosen !== null && chosen !== id && <button type="button" data-swap={i} className="cr-swap" onClick={() => hang(chosen, i)}>Put here</button>}</>}
        </div>)}</div></div>
      <svg className="cr-wave" viewBox="0 0 400 52" preserveAspectRatio="none" role="img" aria-label={rung ? `The sound has ${wavesFor(bellBy(rung.id).hz)} waves` : 'No sound yet'}><path d={waveLine(rung ? bellBy(rung.id).hz : null)} fill="none" stroke="#0d6468" strokeWidth="4" vectorEffect="non-scaling-stroke" /></svg>
      {done ? number < LADDERS_PER_GAME && <button type="button" className="gk-btn gk-go pb-start" onClick={() => enter(number + 1, difficulty)}>Next ladder<ArrowRight aria-hidden="true" /></button> : <>
        <div ref={target('tray')} className="cr-tray">{free.length ? free.map(button) : <em>All the bells are up!</em>}</div>
        <div className="lg-tools cr-tools"><button type="button" className="gk-btn gk-soft" onClick={hint}><Lightbulb aria-hidden="true" />Hint</button><button type="button" className="gk-btn gk-soft" onClick={() => { const up = hooks.filter((id): id is number => id !== null); if (up.length) inOrder(up); else setSay('Hang a bell first.'); }}><Play aria-hidden="true" />Play</button><button type="button" className="gk-btn gk-go" onClick={check}><Check aria-hidden="true" />Check</button></div>
      </>}
    </div>
    {drag?.moved && <span className="lg-ghost" aria-hidden="true" style={{ left: drag.x, top: drag.y }}><BellArt bell={bellBy(drag.item)} wide={64} /></span>}
  </GameFrame>;
}
