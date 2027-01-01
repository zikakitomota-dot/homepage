'use client';

// Copy the Beat: listen to a short pattern, watch the drums bounce, then put the same sounds on the beats.
import { useEffect, useRef, useState } from 'react';
import { ArrowRight, Check, Ear, Lightbulb, Play } from 'lucide-react';
import { Pip } from '@/components/games/kit/art';
import { Chip, GameFrame, Say, TopBar, useDragDrop } from '@/components/games/kit/kit';
import { CarouselPainted, CarouselSign } from '@/components/games/carousel';
import { useCarouselSounds } from '@/components/games/carousel-sounds';
import { carouselPlace } from '@/components/games/level-game-places';
import { PuzzleIntro, PuzzleResults, usePuzzleGame } from '@/components/games/logic-puzzle-parts';
import { difficultyLabels, slipStars, type LogicDifficulty } from '@/lib/games/logic-levels';
import { BEATS_PER_GAME, COPY_BEAT_ID, COPY_BEAT_STARS_KEY, beatLevels, createBeats, firstDifference, type Beat, type Hit } from '@/lib/games/copy-the-beat';
import './level-games.css';
import './carousel.css';

const title = 'Copy the Beat';
const notes: Record<LogicDifficulty, string> = { easy: '4 beats, a drum', medium: 'Drum and sticks', hard: '8 beats' };
const line = { stroke: '#2b1420', strokeWidth: 3, strokeLinejoin: 'round', strokeLinecap: 'round' } as const;
const soundNames = ['quiet', 'boom', 'click'] as const;

function Instrument({ hit }: { hit: 1 | 2 }) {
  return <svg viewBox="0 0 80 68" aria-hidden="true">{hit === 1
    ? <g {...line}><path d="M10 20v32c0 14 60 14 60 0V20z" fill="#a3184a" /><path d="M10 24l15 34 15-34 15 34 15-34" fill="none" stroke="#f7c52b" /><ellipse cx="40" cy="20" rx="30" ry="11" fill="#fff3cf" /></g>
    : <g {...line}><rect x="2" y="24" width="68" height="13" rx="6.5" transform="rotate(28 36 30)" fill="#f5861f" /><rect x="10" y="26" width="68" height="13" rx="6.5" transform="rotate(-28 44 32)" fill="#f7c52b" /></g>}</svg>;
}

export function CopyTheBeatGame() {
  const heading = useRef<HTMLHeadingElement>(null);
  const game = usePuzzleGame(COPY_BEAT_ID, COPY_BEAT_STARS_KEY, 1, heading, carouselPlace);
  const sounds = useCarouselSounds();
  const { phase } = game; const { difficulty } = game.picked;
  const [list, setList] = useState<readonly Beat[]>([]);
  const [number, setNumber] = useState(1);
  const [mine, setMine] = useState<Beat>([]);
  const [wrong, setWrong] = useState(-1);
  const [now, setNow] = useState<{ step: number; mine: boolean } | null>(null);
  const [done, setDone] = useState(false);
  const [slips, setSlips] = useState(0);
  const [say, setSay] = useState('');
  useEffect(() => { if (phase === 'playing') heading.current?.focus({ preventScroll: true }); }, [phase, number, heading]);

  const play = (hit: Hit) => { if (hit === 1) sounds.drum(); if (hit === 2) sounds.sticks(); };
  const quiet = () => { sounds.stop(); setNow(null); };
  const place = (step: number, hit: Hit) => {
    if (done) return;
    quiet(); play(hit); setWrong(-1);
    setMine(mine.map((old, i) => i === step ? hit : old)); setSay(hit ? `${hit === 1 ? 'Boom' : 'Click'} on beat ${step + 1}.` : `Beat ${step + 1} is quiet.`);
  };
  const { drag, target, start } = useDragDrop<1 | 2>((hit, landed, tapped) => {
    if (landed) place(Number(landed), hit); else if (tapped) { play(hit); setSay('Drag it onto a beat, or tap a beat to change it.'); }
  });

  const enter = (beats: readonly Beat[], n: number) => { quiet(); setList(beats); setNumber(n); setMine(beats[n - 1].map(() => 0 as Hit)); setWrong(-1); setDone(false); setSay('Press Listen. Then put the sounds on the right beats.'); };
  const begin: typeof game.begin = (at) => { enter(createBeats(at.difficulty), 1); setSlips(0); game.begin(at); };
  const screens = { ...game, begin };
  const beat = list[number - 1];

  if (phase === 'intro' || !beat) return <PuzzleIntro game={screens} heading={heading} id={COPY_BEAT_ID} title={title} note="" count={1} unit="beat" notes={notes} start="Start drumming"
    cover={<CarouselSign slug={COPY_BEAT_ID} title={title} titleId={`${COPY_BEAT_ID}-title`} headingRef={heading} detail={`${BEATS_PER_GAME} beats a game · no timer`} />}>
    <p>Listen to the beat and make it too, and paint the turtle!</p>
  </PuzzleIntro>;

  if (phase === 'results') return <PuzzleResults game={screens} heading={heading} id={COPY_BEAT_ID} title={title} unit="beat" count={1} prize={(isNew) => <CarouselPainted slug={COPY_BEAT_ID} isNew={isNew} />}
    words="What a drummer!" line={`${BEATS_PER_GAME} beats · ${difficultyLabels[difficulty]}`}
    message={slips === 0 ? 'Every beat right the first time!' : `${slips} ${slips === 1 ? 'extra try or hint' : 'extra tries and hints'}. Can you use fewer next time?`} />;

  const { sounds: count, stepMs } = beatLevels[difficulty], kinds = ([1, 2] as const).slice(0, count);
  const listen = (pattern: Beat, own: boolean, after: string | null) => {
    quiet();
    pattern.forEach((hit, step) => sounds.later(() => { setNow({ step, mine: own }); play(hit); }, 200 + step * stepMs));
    sounds.later(() => { setNow(null); if (after) setSay(after); }, 260 + pattern.length * stepMs);
  };
  const hint = () => {
    const at = firstDifference(beat, mine);
    if (at < 0) { setSay('It sounds the same. Press Check!'); return; }
    setSlips(slips + 1); setSay(`Beat ${at + 1} is ${beat[at] ? `a ${soundNames[beat[at]]}` : 'quiet'}.`);
  };
  const check = () => {
    if (!mine.some(Boolean)) { setSay('Press Listen first, then put a sound on a beat.'); return; }
    const at = firstDifference(beat, mine);
    if (at < 0) {
      setDone(true); setWrong(-1); setSay('You copied the beat!'); listen(beat, true, null);
      if (number === BEATS_PER_GAME) game.finish(slipStars(slips), 1400 + beat.length * stepMs);
      return;
    }
    quiet(); setSlips(slips + 1); setWrong(at); setSay(`Listen again to beat ${at + 1}. ${beat[at] ? mine[at] ? 'It is a different sound.' : 'There is a sound there.' : 'It should be quiet there.'}`);
  };
  const hitNow = now && !now.mine ? beat[now.step] : 0;

  return <GameFrame world="carousel" phase="playing" labelledBy={`${COPY_BEAT_ID}-ask`} attrs={{ 'data-beat': beat.join(''), 'data-mine': mine.join('') }}>
    <TopBar title={title}><Chip label={`Beat ${number} of ${BEATS_PER_GAME}`}>{number}/{BEATS_PER_GAME}</Chip></TopBar>
    <div className="pb-play cr-play-area">
      <h2 id={`${COPY_BEAT_ID}-ask`} ref={heading} tabIndex={-1} className="pb-board-title">{beat.length} beats</h2>
      <Say guide={<Pip />} live><p>{say}</p></Say>
      <div className="cr-count" aria-hidden="true">{beat.map((_, i) => <i key={i} className={now?.step === i ? 'cr-now' : undefined} />)}</div>
      <div className="cr-strip">{mine.map((hit, i) => <button key={i} ref={target(String(i))} type="button" data-step={i} className={`cr-beat${hit ? ' cr-has' : ''}${now?.mine && now.step === i ? ' cr-now' : ''}${wrong === i ? ' cr-wrong' : ''}${drag?.moved && drag.over === String(i) ? ' cr-over' : ''}`} aria-disabled={done} aria-label={`Beat ${i + 1}: ${soundNames[hit]}`} onClick={() => place(i, ((hit + 1) % (count + 1)) as Hit)}><small>{i + 1}</small>{hit ? <Instrument hit={hit} /> : <span>shh</span>}</button>)}</div>
      {done ? number < BEATS_PER_GAME && <button type="button" className="gk-btn gk-go pb-start" onClick={() => enter(list, number + 1)}>Next beat<ArrowRight aria-hidden="true" /></button> : <>
        <div className="cr-drums">{kinds.map((hit) => <button key={hit} type="button" data-hit={hit} className={`cr-drum${hitNow === hit ? ' cr-hit-now' : ''}`} aria-label={`${hit === 1 ? 'Drum, boom' : 'Sticks, click'}. Drag onto a beat`} onPointerDown={start(hit)} onClick={(e) => { if (e.detail === 0) play(hit); }}><Instrument hit={hit} />{hit === 1 ? 'Boom' : 'Click'}</button>)}</div>
        <div className="lg-tools cr-tools cr-four"><button type="button" className="gk-btn" onClick={() => { setSay('Watch, listen and count the beats.'); listen(beat, false, 'Now you! Which beats had a sound?'); }}><Ear aria-hidden="true" />Listen</button><button type="button" className="gk-btn gk-soft" onClick={() => { setSay('This is yours.'); listen(mine, true, 'Did it sound the same?'); }}><Play aria-hidden="true" />Mine</button><button type="button" className="gk-btn gk-soft" onClick={hint}><Lightbulb aria-hidden="true" />Hint</button><button type="button" className="gk-btn gk-go" onClick={check}><Check aria-hidden="true" />Check</button></div>
      </>}
    </div>
    {drag?.moved && <span className="lg-ghost" aria-hidden="true" style={{ left: drag.x, top: drag.y }}><Instrument hit={drag.item} /></span>}
  </GameFrame>;
}
