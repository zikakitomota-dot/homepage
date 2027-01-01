'use client';

// Times Table Parade: rows of robots march out of the garage, so 4 × 3 can be seen as 4 rows of 3. On Hard the
// child splits a big parade with a rope and adds the two easier parts.
import { useEffect, useRef, useState } from 'react';
import { ArrowRight, GripHorizontal, Lightbulb } from 'lucide-react';
import { Chip, GameFrame, Say, TopBar, useDragDrop } from '@/components/games/kit/kit';
import { workshopPlace } from '@/components/games/level-game-places';
import { PuzzleIntro, PuzzleResults, usePuzzleGame } from '@/components/games/logic-puzzle-parts';
import { WorkshopBuilt, WorkshopSign } from '@/components/games/workshop';
import { difficultyLabels, slipStars, type LogicDifficulty } from '@/lib/games/logic-levels';
import { BEST_CUT, PARADES_PER_GAME, PARADE_ID, PARADE_STARS_KEY, countByRows, createParades, easyPart, type Parade } from '@/lib/games/times-table-parade';
import './level-games.css';
import './world-games.css';

const title = 'Times Table Parade';
const notes: Record<LogicDifficulty, string> = { easy: '2, 5 and 10', medium: '3, 4 and 6', hard: '6, 7, 8 and 9' };
const colours = ['#e8503a', '#2f80ed', '#27ae60', '#f4b63f'];

function Robots({ of, colour }: { of: number; colour: string }) {
  return <span className="wg-robots">{Array.from({ length: of }, (_, i) => <svg key={i} viewBox="0 0 24 28" aria-hidden="true" focusable="false"><path d="M12 5V2" stroke="#1a1a1a" strokeWidth="2" strokeLinecap="round" /><rect x="4" y="5" width="16" height="11" rx="3" fill={colour} stroke="#1a1a1a" strokeWidth="2" /><circle cx="9" cy="10.5" r="1.8" fill="#fff" /><circle cx="15" cy="10.5" r="1.8" fill="#fff" /><path d="M6 18h12v5H6z" fill={colour} stroke="#1a1a1a" strokeWidth="2" strokeLinejoin="round" /><path d="M9 24v3M15 24v3" stroke="#1a1a1a" strokeWidth="2.5" strokeLinecap="round" /></svg>)}</span>;
}

export function TimesTableParadeGame() {
  const heading = useRef<HTMLHeadingElement>(null);
  const game = usePuzzleGame(PARADE_ID, PARADE_STARS_KEY, 1, heading, workshopPlace);
  const { phase } = game; const { difficulty } = game.picked;
  const [parades, setParades] = useState<readonly Parade[]>([]);
  const [number, setNumber] = useState(1);
  const [out, setOut] = useState(0);
  const [cut, setCut] = useState(0);
  const [counted, setCounted] = useState(false);
  const [done, setDone] = useState(false);
  const [slips, setSlips] = useState(0);
  const [say, setSay] = useState('');
  useEffect(() => { if (phase === 'playing') heading.current?.focus({ preventScroll: true }); }, [phase, number, heading]);
  const parade = parades[number - 1], hard = difficulty === 'hard';

  const march = (size: number) => {
    if (!parade || done || out >= parade.rows) return;
    const { rows, of } = parade;
    if (size !== of) { setSlips(slips + 1); setSay(`That row has ${size} robots. ${rows} × ${of} means ${rows} rows of ${of}.`); return; }
    const next = out + 1;
    setOut(next);
    setSay(next === rows ? `${rows} rows of ${of}. How many robots altogether?` : difficulty === 'easy' ? `${countByRows(of, next).join(', ')}. ${rows - next} more ${rows - next === 1 ? 'row' : 'rows'}.` : `${next} ${next === 1 ? 'row' : 'rows'} of ${of}. ${rows - next} more.`);
  };
  const split = (after: number) => {
    if (!parade || done || after < 1 || after >= parade.rows) return;
    const { rows, of } = parade, rest = rows - after;
    setCut(after);
    setSay(easyPart(after) || easyPart(rest) ? `${rows} rows is ${after} rows and ${rest} ${rest === 1 ? 'row' : 'rows'}. Work out both parts, then add them.` : `${after} rows and ${rest} rows of ${of}. Would 5 rows be easier?`);
  };
  const rowsOut = useDragDrop<number>((size, landed, tapped) => { if (tapped || landed === 'ground') march(size); });
  const rope = useDragDrop<'rope'>((_, landed) => { if (landed) split(Number(landed)); });

  const enter = (list: readonly Parade[], n: number, level: LogicDifficulty) => {
    const { rows, of } = list[n - 1];
    setParades(list); setNumber(n); setOut(level === 'hard' ? rows : 0); setCut(0); setCounted(false); setDone(false);
    setSay(level === 'hard' ? `${rows} rows of ${of} is a lot! Drag the rope down, or tap a row, to split the parade into two easier parts.` : `${rows} × ${of} means ${rows} rows of ${of}. March the rows out of the garage.`);
  };
  const begin: typeof game.begin = (at) => { enter(createParades(at.difficulty), 1, at.difficulty); setSlips(0); game.begin(at); };
  const screens = { ...game, begin };

  if (phase === 'intro' || !parade) return <PuzzleIntro game={screens} heading={heading} id={PARADE_ID} title={title} note="" count={1} unit="parade" notes={notes} start="Start the parade"
    cover={<WorkshopSign slug={PARADE_ID} title={title} titleId={`${PARADE_ID}-title`} headingRef={heading} detail={`${PARADES_PER_GAME} parades a game · no timer`} />}>
    <p>The toy robots march in rows. 4 × 3 is 4 rows of 3!</p><p>Send out the rows, then say how many robots.</p>
  </PuzzleIntro>;

  if (phase === 'results') return <PuzzleResults game={screens} heading={heading} id={PARADE_ID} title={title} unit="parade" count={1} prize={(isNew) => <WorkshopBuilt slug={PARADE_ID} isNew={isNew} />}
    words="What a parade!" line={`${PARADES_PER_GAME} parades · ${difficultyLabels[difficulty]}`}
    message={slips === 0 ? 'Every parade right the first time!' : `${slips} ${slips === 1 ? 'extra try or hint' : 'extra tries and hints'}. Can you use fewer next time?`} />;

  const { rows, of, total } = parade, counts = countByRows(of, rows), full = out === rows;
  const part = (n: number) => easyPart(n) || done ? `${n} × ${of} = ${n * of}` : `${n} × ${of} = ?`;
  const answer = (n: number) => {
    if (done || !full) return;
    if (n === total) {
      setDone(true); setCounted(true);
      setSay(hard && cut ? `Yes! ${cut * of} + ${(rows - cut) * of} = ${total}. So ${rows} × ${of} = ${total}.` : `Yes! ${counts.join(', ')}. ${rows} × ${of} = ${total}.`);
      if (number === PARADES_PER_GAME) game.finish(slipStars(slips), 3800);
      return;
    }
    setSlips(slips + 1);
    if (hard) { setSay(cut ? `Not ${n}. Add the two parts: ${part(cut)} and ${part(rows - cut)}.` : `Not ${n}. Split the parade first. Try 5 rows.`); return; }
    setCounted(true); setSay(`Not ${n}. Count by ${of}s, one row at a time: ${counts.slice(0, 3).join(', ')}…`);
  };
  const hint = () => {
    if (done) return;
    setSlips(slips + 1);
    if (hard) { setCut(BEST_CUT); setSay(`Split after 5 rows. 5 × ${of} = ${5 * of}, and ${rows - 5} × ${of} = ${(rows - 5) * of}. Now add them.`); return; }
    if (!full) { setSay(`Each row needs ${of} robots. Send out ${rows - out} more.`); return; }
    setCounted(true); setSay(`Count by ${of}s. The numbers show how many robots so far.`);
  };
  const shown = counted || (difficulty === 'easy' && !hard);
  const { drag, target, start } = rowsOut, pull = rope.drag;

  return <GameFrame world="workshop" phase="playing" labelledBy={`${PARADE_ID}-ask`} attrs={{ 'data-parade': JSON.stringify(parade), 'data-out': String(out), 'data-cut': String(cut), 'data-done': String(done) }}>
    <TopBar title={title}><Chip label={`Parade ${number} of ${PARADES_PER_GAME}`}>{number}/{PARADES_PER_GAME}</Chip></TopBar>
    <div className="pb-play wg-play">
      <h2 id={`${PARADE_ID}-ask`} ref={heading} tabIndex={-1} className="pb-board-title wg-sum">{rows} × {of}{done ? ` = ${total}` : ''}</h2>
      <Say guide={workshopPlace.guide} live><p>{say}</p></Say>
      <div ref={target('ground')} className={`wg-ground${drag?.moved && drag.over === 'ground' ? ' lg-over' : ''}${done ? ' wg-marching' : ''}`} style={{ ['--wg-of' as string]: of }} role="group" aria-label={`Parade: ${out} ${out === 1 ? 'row' : 'rows'} of ${of}`}>
        {hard && !cut && <button type="button" className="wg-rope" aria-label="Rope. Tap a row to split the parade after it" onPointerDown={rope.start('rope')} onClick={(e) => { if (e.detail === 0) split(BEST_CUT); }}><GripHorizontal aria-hidden="true" /></button>}
        {Array.from({ length: rows }, (_, i) => {
          const here = i < out, last = i === out - 1;
          if (hard) return <div key={i} className="wg-hard-row">
            <button type="button" ref={rope.target(String(i + 1))} data-row={i + 1} className={`wg-line${cut && i >= cut ? ' wg-second' : ''}${pull?.moved && pull.over === String(i + 1) ? ' wg-cut-here' : ''}`} aria-disabled={done || i === rows - 1} aria-label={i < rows - 1 ? `Split after row ${i + 1}` : `Row ${i + 1}`} onClick={() => split(i + 1)}><Robots of={of} colour={cut && i >= cut ? '#2f80ed' : '#e8503a'} /></button>
            {cut === i + 1 && !done && <button type="button" className="wg-rope" aria-label={`Rope after row ${cut}`} onPointerDown={rope.start('rope')}><GripHorizontal aria-hidden="true" /></button>}
          </div>;
          return <div key={i} className={`wg-line${here ? '' : ' wg-empty'}${last ? ' wg-new-row' : ''}`}>{here ? <Robots of={of} colour={colours[i % 4]} /> : <span className="wg-robots" />}{here && shown && <b>{counts[i]}</b>}</div>;
        })}
      </div>
      {hard && cut > 0 && <p className="wg-parts"><b>{part(cut)}</b><span>and</span><b>{part(rows - cut)}</b></p>}
      {done ? number < PARADES_PER_GAME && <button type="button" className="gk-btn gk-go pb-start" onClick={() => enter(parades, number + 1, difficulty)}>Next parade<ArrowRight aria-hidden="true" /></button> : <>
        {full ? <div className="lg-row lg-picks" role="group" aria-label="How many robots">{parade.choices.map((n) => <button key={n} type="button" className="lg-number" onClick={() => answer(n)}>{n}</button>)}</div>
          : <div className="wg-garage" role="group" aria-label="Garage">{parade.rowSizes.map((size, i) => <button key={size} type="button" data-size={size} className={`wg-garage-row${drag?.moved && drag.item === size ? ' lg-lifted' : ''}`} style={{ ['--wg-of' as string]: size }} aria-label={`Send out a row of ${size}`} onPointerDown={start(size)} onClick={(e) => { if (e.detail === 0) march(size); }}><Robots of={size} colour={colours[(out + i) % 4]} /></button>)}</div>}
        <div className="lg-tools"><button type="button" className="gk-btn gk-soft" onClick={hint}><Lightbulb aria-hidden="true" />Hint</button></div>
      </>}
    </div>
    {drag?.moved && <span className="lg-ghost wg-row-ghost" aria-hidden="true" style={{ left: drag.x, top: drag.y, ['--wg-of' as string]: drag.item }}><Robots of={drag.item} colour={colours[out % 4]} /></span>}
    {pull?.moved && <span className="lg-ghost wg-rope wg-rope-ghost" aria-hidden="true" style={{ left: pull.x, top: pull.y }} />}
  </GameFrame>;
}
