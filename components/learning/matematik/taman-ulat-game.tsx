'use client';

import { useState, type ReactNode } from 'react';
import { BED, bugs, RULER, ulatFact, ulatHint, ulatLevels, ulatPrompt, ulatVisit, unitName, type Bug, type UlatRound, type UnitId } from '@/lib/learning/taman-ulat';
import { bi } from '@/lib/learning/lang';
import { Choices, PlaceGame, type SceneProps } from './place-game';
import { INK, letters, ln } from './place-art';

const skins = [['#7cc36b', '#4f9a40'], ['#ffc727', '#e0901a'], ['#f29bb7', '#c4557c']];
const EDGE = 14, UNIT = 30;
const X = (n: number, u = UNIT) => EDGE + n * u;

/** A caterpillar exactly `len` units from tail tip to head tip. Its stripes never line up with the units, so only measuring helps. */
function Caterpillar({ bug, n = 0, y = 30, u = UNIT }: { bug: Bug; n?: number; y?: number; u?: number }) {
  const w = bug.len * u, [body, stripe] = skins[n];
  return <g className="pn-crawl" style={{ transform: `translate(${X(bug.at, u)}px,${y}px)` }}>
    <path d={`M${w - 17} -13q-1 -9 -7 -10M${w - 9} -13q1 -9 6 -10`} fill="none" {...ln} strokeWidth={2} />
    <rect x="1.2" y="-13" width={w - 2.4} height="25" rx="12.5" fill={body} {...ln} strokeWidth={2.4} />
    {[1, 2, 3].map((i) => <path key={i} d={`M${((w - 26) * i) / 3.6} -11.5V10.5`} stroke={stripe} strokeWidth="5" />)}
    <circle cx={w - 17} cy="-3" r="2.2" fill={INK} /><circle cx={w - 8} cy="-3" r="2.2" fill={INK} /><path d={`M${w - 17} 3.5q4.5 4 9 0`} fill="none" {...ln} strokeWidth={2} />
  </g>;
}
function UnitArt({ id, x, y, u }: { id: UnitId; x: number; y: number; u: number }) {
  return <g transform={`translate(${x} ${y})`}>{id === 'daun' ? <><path d={`M1 0Q${u / 2} -17 ${u - 1} 0Q${u / 2} 17 1 0Z`} fill="#9fd49a" {...ln} strokeWidth={2} /><path d={`M4 0H${u - 5}`} stroke="#2f6b3a" strokeWidth="2" /></>
    : id === 'klip' ? <path d={`M${u - 9} -5H8Q2 -5 2 0T8 6H${u - 7}Q${u - 2} 6 ${u - 2} 0T${u - 8} -9H11`} fill="none" stroke="#1c4f8c" strokeWidth="3" strokeLinecap="round" />
      : <><rect x="1.2" y="-8" width={u - 2.4} height="16" rx="3" fill="#f6b8cd" {...ln} strokeWidth={2} /><path d={`M${u * 0.36} -7V7`} stroke="#2f80ed" strokeWidth={u * 0.2} /></>}</g>;
}
const Ruler = ({ y }: { y: number }) => <g transform={`translate(0 ${y})`}><rect x="1.5" y="0" width={EDGE * 2 + RULER * UNIT - 3} height="38" rx="5" fill="#ffe9a8" {...ln} />
  {Array.from({ length: RULER + 1 }, (_, i) => <g key={i}><path d={`M${X(i)} 1V14`} stroke={INK} strokeWidth="2" /><text x={X(i)} y="30" fontSize="16" {...letters}>{i}</text></g>)}</g>;
const Bed = ({ height, label, children }: { height: number; label: string; children: ReactNode }) => <svg className="pn-bed" viewBox={`0 0 ${EDGE * 2 + RULER * UNIT} ${height}`} role="img" aria-label={label}>{children}</svg>;
const lines = (height: number) => <g stroke="#8fb0a0" strokeWidth="1.5" strokeDasharray="3 4">{Array.from({ length: RULER + 1 }, (_, i) => <path key={i} d={`M${X(i)} 0V${height}`} />)}</g>;

type Kind<K> = SceneProps<UlatRound> & { round: Extract<UlatRound, { kind: K }> };
const U1 = (RULER * UNIT) / BED;
function Lay({ round, L, lang, win, slip, right, frame }: Kind<'susunatur'>) {
  const [laid, setLaid] = useState(0);
  return frame(<div className="pn-counter pn-garden"><Bed height={92} label={L(`${laid} ${unitName[round.unit].ms} disusun`, `${laid} ${unitName[round.unit].en} laid down`)}>
    <g stroke="#8a97a0" strokeWidth="2" strokeDasharray="4 4"><path d={`M${X(0)} 6V88`} /><path d={`M${X(round.answer, U1)} 6V88`} /></g>
    <Caterpillar bug={{ at: 0, len: round.answer }} u={U1} y={32} />
    {Array.from({ length: laid }, (_, i) => <g key={i} className="pn-hop"><UnitArt id={round.unit} x={X(i, U1)} y={68} u={U1} /></g>)}
  </Bed><b className="pn-tallynum">{laid}</b></div>,
  <><div className="pn-add"><button type="button" className="pn-btn" disabled={!laid} onClick={() => setLaid(laid - 1)}>{L('Buang 1', 'Take 1 away')}</button><button type="button" className="pn-btn" disabled={laid >= BED} onClick={() => setLaid(laid + 1)}>{L('Letak 1', 'Put 1 down')}</button></div>
    <button type="button" className="pn-btn pn-go" disabled={!laid || right} onClick={() => (laid === round.answer ? win() : slip(ulatHint(round, laid)))}>{L('Siap', 'Done')}</button></>);
}
function Grow({ round, L, win, slip, frame }: Kind<'tumbuh'>) {
  const [len, setLen] = useState(round.start);
  return frame(<div className="pn-counter pn-garden"><Bed height={92} label={L(`Gebu dari 0 hingga ${len} pada pembaris`, `Gebu from 0 to ${len} on the ruler`)}><Caterpillar bug={{ at: 0, len }} y={34} /><Ruler y={50} /></Bed></div>,
  <><div className="pn-add"><button type="button" className="pn-btn" disabled={len <= 1} onClick={() => setLen(len - 1)}>{L('Senaman −1 cm', 'Exercise −1 cm')}</button><button type="button" className="pn-btn" disabled={len >= RULER} onClick={() => setLen(len + 1)}>{L('Makan daun +1 cm', 'Eat a leaf +1 cm')}</button></div>
    <button type="button" className="pn-btn pn-go" onClick={() => (len === round.answer ? win() : slip(ulatHint(round, len)))}>{L('Siap', 'Done')}</button></>);
}
function Rows(props: Kind<'banding'> | Kind<'baris'>) {
  const { round, L, right, win, slip, choose, mark, frame } = props;
  const [placed, setPlaced] = useState(0);
  const cm = round.kind === 'baris' || round.unit === 'cm', u = cm ? UNIT : U1, unit = round.kind === 'banding' && round.unit !== 'cm' ? round.unit : null;
  const place = (i: number) => (round.kind === 'baris' ? round.order.indexOf(i) : -1);
  const tap = (i: number) => {
    if (round.kind === 'banding') { choose(i, i === round.answer, ulatHint(round)); return; }
    if (right || place(i) < placed) return;
    if (place(i) !== placed) { slip(ulatHint(round)); return; }
    setPlaced(placed + 1); if (placed + 1 === round.order.length) win();
  };
  const size = (b: Bug) => (unit ? `${b.len} ${L(unitName[unit].ms, unitName[unit].en)}` : `${b.len} cm`);
  return frame(<div className="pn-lanes">{round.bugs.map((b, i) => {
    const done = round.kind === 'baris' && place(i) < placed, cls = round.kind === 'baris' ? (done ? ' pn-yes' : '') : mark(i, i === round.answer || round.answer === 'sama');
    return <button key={i} type="button" className={`pn-lane${cls}`} aria-label={unit ? `${bugs[i]}: ${size(b)}` : L(`${bugs[i]}: dari ${b.at} hingga ${b.at + b.len}`, `${bugs[i]}: from ${b.at} to ${b.at + b.len}`)} onClick={() => tap(i)}>
      <span><b>{done && `${place(i) + 1}. `}{bugs[i]}</b>{right && <em>{size(b)}</em>}</span>
      <svg className="pn-bed" viewBox={`0 0 ${EDGE * 2 + RULER * UNIT} ${unit ? 78 : 50}`} aria-hidden="true">{!unit && lines(50)}<Caterpillar bug={b} n={i} u={u} y={30} />{unit && Array.from({ length: b.len }, (_, k) => <UnitArt key={k} id={unit} x={X(b.at + k, U1)} y={60} u={U1} />)}</svg>
    </button>;
  })}{cm && <div className="pn-lane pn-rulerlane"><svg className="pn-bed" viewBox={`0 0 ${EDGE * 2 + RULER * UNIT} 40`} aria-hidden="true"><Ruler y={1} /></svg></div>}</div>,
  round.kind === 'banding' && round.bugs.length === 2 ? <button type="button" className={`pn-btn pn-same${mark('sama', round.answer === 'sama')}`} onClick={() => choose('sama', round.answer === 'sama', ulatHint(round))}>{L('Sama panjang', 'The same length')}</button> : undefined);
}

const Hand = ({ size, fill }: { size: number; fill: string }) => <svg viewBox="0 0 90 70" aria-hidden="true"><g transform={`translate(45 66) scale(${size})`}><path d="M-14 0V-20L-36 -26Q-42 -30 -36 -34L-14 -34L-16 -56Q-12 -62 -8 -56L-6 -38L-3 -62Q2 -67 5 -61L5 -38L12 -58Q18 -61 19 -54L14 -34L34 -40Q41 -38 36 -32L16 -18L14 0Z" fill={fill} {...ln} /></g></svg>;
function Spans({ round, L, right, choose, mark, frame }: Kind<'jengkal'>) {
  const arcs = (n: number, y: number, colour: string) => Array.from({ length: n }, (_, i) => { const w = 340 / n; return <path key={i} d={`M${10 + i * w} ${y}Q${10 + (i + 0.5) * w} ${y - 26} ${10 + (i + 1) * w} ${y}`} fill="none" stroke={colour} strokeWidth="5" strokeLinecap="round" />; });
  const who = [{ key: 'adik', name: L('Adik', 'Little Brother'), size: 0.6, n: round.small, fill: '#e0a57a' }, { key: 'ayah', name: L('Ayah', 'Dad'), size: 1, n: round.big, fill: '#c98b5a' }] as const;
  return frame(<><div className="pn-counter pn-garden"><svg className="pn-bed" viewBox="0 0 360 100" role="img" aria-label={right ? L(`Bangku: ${round.small} jengkal Adik, ${round.big} jengkal Ayah`, `Bench: ${round.small} of Little Brother’s spans, ${round.big} of Dad’s spans`) : L('Sebuah bangku', 'A bench')}>
    {right && <>{arcs(round.small, 26, '#c8402b')}{arcs(round.big, 50, '#1c4f8c')}</>}<rect x="10" y="56" width="340" height="14" rx="4" fill="#c98a4b" {...ln} /><path d="M40 70V96M320 70V96" {...ln} strokeWidth={9} /></svg></div>
    <div className="pn-cards pn-cards-2">{who.map((w) => <button key={w.key} type="button" className={`pn-card${mark(w.key, w.key === round.answer)}`} onClick={() => choose(w.key, w.key === round.answer, ulatHint(round))}><Hand size={w.size} fill={w.fill} /><b>{w.name}</b>{right && <span>{L(`${w.n} jengkal`, `${w.n} spans`)}</span>}</button>)}</div></>);
}
function Flowers({ round, L, choose, mark, frame }: Kind<'tinggi'>) {
  const top = Math.max(...round.heights), petals = ['#c8402b', '#7a4fb5', '#e0901a'];
  return frame(<div className="pn-cards">{round.heights.map((h, i) => {
    // Shorter flowers stand on taller pots, so all the tops look level and only the numbers tell.
    const foot = 176 - (top - h) * 1.35, head = foot - h * 1.35;
    return <button key={i} type="button" className={`pn-card${mark(i, i === round.answer)}`} aria-label={L(`Bunga ${i + 1}: ${h} cm`, `Flower ${i + 1}: ${h} cm`)} onClick={() => choose(i, i === round.answer, ulatHint(round))}>
      <svg viewBox="0 0 90 206" aria-hidden="true"><path d={`M16 ${foot}H50L46 200H20Z`} fill="#c98a4b" {...ln} /><path d={`M33 ${foot}V${head + 14}`} stroke="#4f9a40" strokeWidth="6" /><path d={`M33 ${foot - 18}q14 -2 16 -14q-14 0 -16 14`} fill="#7cc36b" {...ln} strokeWidth={1.5} />
        {[0, 72, 144, 216, 288].map((a) => <circle key={a} cx={33 + 8 * Math.sin((a * Math.PI) / 180)} cy={head + 15 - 8 * Math.cos((a * Math.PI) / 180)} r="6.5" fill={petals[i]} />)}<circle cx="33" cy={head + 15} r="6" fill="#ffe27a" />
        <path d={`M66 ${head}V${foot}M60 ${head}H72M60 ${foot}H72`} {...ln} strokeWidth={2} /></svg><b>{h} cm</b></button>;
  })}</div>);
}

function Scene(props: SceneProps<UlatRound>) {
  const { round, L, right, slips, frame } = props;
  switch (round.kind) {
    case 'susunatur': return <Lay {...props} round={round} />;
    case 'tumbuh': return <Grow {...props} round={round} />;
    case 'banding': return <Rows {...props} round={round} />;
    case 'baris': return <Rows {...props} round={round} />;
    case 'jengkal': return <Spans {...props} round={round} />;
    case 'tinggi': return <Flowers {...props} round={round} />;
    case 'ukur': {
      const at = slips && !right ? 0 : round.bug.at;
      return frame(<div className="pn-counter pn-garden"><Bed height={92} label={L(`Gebu dari ${at} hingga ${at + round.answer} pada pembaris`, `Gebu from ${at} to ${at + round.answer} on the ruler`)}><Caterpillar bug={{ at, len: round.answer }} y={34} /><Ruler y={50} /></Bed></div>,
        <Choices scene={props} answer={round.answer} hint={ulatHint(round)} items={round.choices.map((n) => ({ key: n, label: `${n} cm` }))} />);
    }
    case 'beza': return frame(<div className="pn-counter pn-garden"><Bed height={140} label={L(`${bugs[0]} hingga ${round.bugs[0].len}, ${bugs[1]} hingga ${round.bugs[1].len}`, `${bugs[0]} up to ${round.bugs[0].len}, ${bugs[1]} up to ${round.bugs[1].len}`)}>{lines(98)}<Caterpillar bug={round.bugs[0]} y={30} /><Caterpillar bug={round.bugs[1]} n={1} y={76} /><Ruler y={98} /></Bed><p className="pn-legend"><span><i style={{ background: skins[0][0] }} />{bugs[0]}</span><span><i style={{ background: skins[1][0] }} />{bugs[1]}</span></p></div>,
      <Choices scene={props} answer={round.answer} hint={ulatHint(round)} items={round.choices.map((n) => ({ key: n, label: `${n} cm` }))} />);
  }
}
const Sticker = () => <svg className="pn-sticker" viewBox="0 0 150 150" aria-hidden="true"><circle cx="75" cy="75" r="70" fill="#e3f6d8" stroke="#4f9a40" strokeWidth="6" strokeDasharray="10 6" /><path d="M24 92Q75 60 126 92Q75 124 24 92Z" fill="#9fd49a" {...ln} strokeWidth={4} /><g transform="translate(20 38) scale(1.15)"><Caterpillar bug={{ at: 0, len: 2.6 }} y={26} /></g></svg>;

/** Taman Ulat: lay leaves under a caterpillar, grow it on a ruler, then find the longest one. */
export function TamanUlatGame() {
  return <PlaceGame place="ulat" name={bi('Taman Ulat', 'Caterpillar Garden')} hello={bi('Gebu si ulat mahu diukur. Pilih tahap.', 'Gebu the caterpillar wants to be measured. Pick a level.')} done={bi('Semua ulat sudah diukur!', 'Every caterpillar is measured!')} levels={ulatLevels} look="pn-lawn" visit={ulatVisit} prompt={ulatPrompt} fact={ulatFact} Scene={Scene} Sticker={Sticker} />;
}
