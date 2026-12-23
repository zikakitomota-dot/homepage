'use client';

import { useState } from 'react';
import { bentukFact, bentukHint, bentukLevels, bentukPrompt, bentukVisit, fits, pairs, pictures, shapeName, things, type BentukRound, type Pair, type Piece, type Shape, type ThingId } from '@/lib/learning/rumah-bentuk';
import { bi } from '@/lib/learning/lang';
import { Choices, PlaceGame, type SceneProps } from './place-game';
import { INK, ln } from './place-art';

const hues = ['#c8402b', '#2f80ed', '#f2994a', '#ffc727', '#4f9a40'];
const triangles = ['32,6 60,56 4,56', '8,8 8,56 58,56', '32,4 48,60 16,60', '6,8 58,8 32,58', '4,50 60,56 22,10'];
const middle: [number, number][] = [[32, 41], [24, 41], [32, 44], [32, 24], [29, 40]];
const boxes = { sama: [[8, 8, 48, 48], [13, 13, 38, 38]], tepat: [[4, 17, 56, 30], [17, 4, 30, 56], [4, 22, 56, 20]] } as const;

/** One flat shape on a 64 by 64 board. `form` picks which triangle or rectangle. */
function ShapeArt({ shape, form = 0, fill, face }: { shape: Shape; form?: number; fill: string; face?: boolean }) {
  const [x, y] = shape === 'tiga' ? middle[form] : [32, 32];
  return <svg viewBox="0 0 64 64" aria-hidden="true">
    {shape === 'tiga' ? <polygon points={triangles[form]} fill={fill} {...ln} /> : shape === 'bulat' ? <circle cx="32" cy="32" r={form ? 21 : 27} fill={fill} {...ln} />
      : <rect x={boxes[shape][form][0]} y={boxes[shape][form][1]} width={boxes[shape][form][2]} height={boxes[shape][form][3]} fill={fill} {...ln} />}
    {face && <g fill={INK}><circle cx={x - 5} cy={y - 2} r="2.2" /><circle cx={x + 5} cy={y - 2} r="2.2" /><path d={`M${x - 5} ${y + 3}q5 6 10 0`} fill="none" stroke={INK} strokeWidth="2.2" strokeLinecap="round" /></g>}
  </svg>;
}
const describe: Record<Shape, [string, string]> = {
  sama: ['4 sisi sama panjang, 4 bucu', '4 sides the same length, 4 corners'], tepat: ['2 sisi panjang, 2 sisi pendek, 4 bucu', '2 long sides, 2 short sides, 4 corners'],
  tiga: ['3 sisi, 3 bucu', '3 sides, 3 corners'], bulat: ['sisi melengkung, tiada bucu', 'a curved side, no corners'],
};

function ThingArt({ id }: { id: ThingId }) {
  const art = {
    pinggan: <><circle cx="40" cy="40" r="32" fill="#e6f7fa" {...ln} /><circle cx="40" cy="40" r="20" fill="#fff" stroke="#1aa6b7" strokeWidth="3" /></>,
    syiling: <><circle cx="40" cy="40" r="30" fill="#ffd766" {...ln} /><circle cx="40" cy="40" r="24" fill="none" stroke="#b9861a" strokeWidth="2" /><path d="M40 24l5 10 11 1-8 8 2 11-10-5-10 5 2-11-8-8 11-1Z" fill="#b9861a" /></>,
    biskut: <><rect x="11" y="11" width="58" height="58" fill="#eab765" {...ln} />{[25, 40, 55].flatMap((x) => [25, 40, 55].map((y) => <circle key={`${x}${y}`} cx={x} cy={y} r="2.6" fill="#8a5a2b" />))}</>,
    tangan: <><rect x="11" y="11" width="58" height="58" fill="#f6b8cd" {...ln} /><rect x="18" y="18" width="44" height="44" fill="none" stroke="#fff" strokeWidth="3" strokeDasharray="5 4" /><circle cx="52" cy="52" r="5" fill="#c8402b" /></>,
    pintu: <><rect x="21" y="6" width="38" height="68" fill="#a8693a" {...ln} /><path d="M29 14H51V34H29ZM29 42H51V66H29Z" fill="none" stroke="#6b3d1b" strokeWidth="2.5" /><circle cx="53" cy="40" r="3" fill="#ffc727" /></>,
    sampul: <><rect x="6" y="20" width="68" height="40" fill="#fff6d6" {...ln} /><path d="M6 20L40 43L74 20" fill="none" stroke="#b9861a" strokeWidth="2.5" /></>,
    bendera: <><path d="M14 8V76" {...ln} strokeWidth={5} /><path d="M16 12L70 32L16 52Z" fill="#c8402b" {...ln} /></>,
    sandwic: <><path d="M40 12L72 66H8Z" fill="#f7e3b0" {...ln} /><path d="M20 54H60" stroke="#4f9a40" strokeWidth="5" strokeLinecap="round" /><path d="M28 43H52" stroke="#c8402b" strokeWidth="5" strokeLinecap="round" /></>,
  }[id];
  return <svg viewBox="0 0 80 80" aria-hidden="true">{art}</svg>;
}

function PieceShape({ p }: { p: Piece }) {
  const fill = hues[p.hue];
  return p.s === 'bulat' ? <circle cx={p.c[0]} cy={p.c[1]} r={p.c[2]} fill={fill} {...ln} strokeWidth={2} /> : p.s === 'tiga' ? <polygon points={p.p.join(' ')} fill={fill} {...ln} strokeWidth={2} /> : <rect x={p.b[0]} y={p.b[1]} width={p.b[2]} height={p.b[3]} fill={fill} {...ln} strokeWidth={2} />;
}
/** A window just big enough for one piece, so every loose piece is shown at a useful size. */
function around(p: Piece): string {
  const xs = p.s === 'bulat' ? [p.c[0] - p.c[2], p.c[0] + p.c[2]] : p.s === 'tiga' ? [p.p[0], p.p[2], p.p[4]] : [p.b[0], p.b[0] + p.b[2]];
  const ys = p.s === 'bulat' ? [p.c[1] - p.c[2], p.c[1] + p.c[2]] : p.s === 'tiga' ? [p.p[1], p.p[3], p.p[5]] : [p.b[1], p.b[1] + p.b[3]];
  const x = Math.min(...xs), y = Math.min(...ys), w = Math.max(...xs) - x, h = Math.max(...ys) - y, size = Math.max(w, h, 34) + 6;
  return `${x + w / 2 - size / 2} ${y + h / 2 - size / 2} ${size} ${size}`;
}

function PairArt({ pair, joined }: { pair: Pair; joined?: 'sama' | 'tepat' | 'tiga' }) {
  const [a, b] = ['#f2994a', '#2f80ed'];
  if (joined) return <svg viewBox="0 0 120 80" aria-hidden="true">{pair === 'rr' ? <><rect x="24" y="4" width="36" height="72" fill={a} {...ln} /><rect x="60" y="4" width="36" height="72" fill={b} {...ln} /></> : pair === 'ss' ? <><rect x="8" y="14" width="52" height="52" fill={a} {...ln} /><rect x="60" y="14" width="52" height="52" fill={b} {...ln} /></>
    : joined === 'sama' ? <><path d="M24 4V76H96Z" fill={a} {...ln} /><path d="M24 4H96V76Z" fill={b} {...ln} /></> : <><path d="M60 12V68H4Z" fill={a} {...ln} /><path d="M60 12V68H116Z" fill={b} {...ln} /></>}</svg>;
  const one = (s: Shape, x: number, fill: string) => s === 'bulat' ? <circle cx={x + 24} cy="40" r="22" fill={fill} {...ln} /> : s === 'tiga' ? <path d={`M${x} 16V64H${x + 48}Z`} fill={fill} {...ln} /> : s === 'sama' ? <rect x={x + 2} y="18" width="44" height="44" fill={fill} {...ln} /> : <rect x={x + 10} y="10" width="30" height="60" fill={fill} {...ln} />;
  return <svg viewBox="0 0 120 80" aria-hidden="true">{one(pairs[pair][0], 6, a)}{one(pairs[pair][1], 66, b)}</svg>;
}

function Windows(props: SceneProps<BentukRound> & { round: Extract<BentukRound, { kind: 'nyala' }> }) {
  const { round, L, lang, right, win, slip, mark, frame } = props;
  const [lit, setLit] = useState<number[]>([]);
  const total = round.panes.filter((p) => fits(p.shape, round.ask)).length;
  const tap = (i: number) => {
    const { shape } = round.panes[i];
    if (right || lit.includes(i) || mark(i, false)) return;
    if (!fits(shape, round.ask)) { slip(bentukHint(round, shape), i); return; }
    const now = [...lit, i]; setLit(now); if (now.length === total) win();
  };
  return frame(<div className="pn-house"><div className="pn-roof" aria-hidden="true" /><div className="pn-front">{round.panes.map((p, i) => {
    const on = lit.includes(i), off = !!mark(i, false);
    const name = round.ask.by === 'nama' ? L(...describe[p.shape]) : shapeName[p.shape][lang];
    return <button key={i} type="button" className={`pn-window${on ? ' pn-lit' : off ? ' pn-zzz' : ''}`} aria-pressed={on} aria-label={L(`Tingkap ${i + 1}: ${name}`, `Window ${i + 1}: ${name}`)} onClick={() => tap(i)}>
      <ShapeArt shape={p.shape} form={p.form} fill={on ? '#ffe27a' : off ? '#aeb9c2' : ['#5b7fa6', '#6d6aa8', '#4d8a8c', '#8a6a9c', '#5a7f5f'][p.hue]} face={on} />{off && <i aria-hidden="true">zzz</i>}
    </button>;
  })}</div></div>);
}

function Path(props: SceneProps<BentukRound> & { round: Extract<BentukRound, { kind: 'pola' }> }) {
  const { round, L, lang, right, win, slip, frame } = props;
  const [filled, setFilled] = useState(0);
  const [bad, setBad] = useState<Shape[]>([]);
  const put = (s: Shape) => {
    if (right || bad.includes(s)) return;
    if (s !== round.row[round.gaps[filled]]) { setBad([...bad, s]); slip(bentukHint(round)); return; }
    setBad([]); setFilled(filled + 1); if (filled + 1 === round.gaps.length) win();
  };
  return frame(<div className={`pn-river${right ? ' pn-crossed' : ''}`}><span className="pn-cat" aria-hidden="true"><Cat /></span><ol className="pn-stones">{round.row.map((s, i) => {
    const gap = round.gaps.indexOf(i), empty = gap >= filled && gap !== -1;
    return <li key={i} className={empty ? `pn-sunk${gap === filled ? ' pn-now' : ''}` : gap !== -1 ? 'pn-hop' : ''} aria-label={empty ? L('batu hilang', 'missing stone') : shapeName[s][lang]}>{empty ? '?' : <ShapeArt shape={s} fill={gap !== -1 ? '#ffe27a' : '#d5dbe0'} />}</li>;
  })}</ol></div>,
  <div className="pn-tray">{round.tray.map((s) => <button key={s} type="button" className={`pn-btn${bad.includes(s) ? ' pn-wrong' : ''}`} aria-label={shapeName[s][lang]} aria-disabled={bad.includes(s) || undefined} onClick={() => put(s)}><ShapeArt shape={s} fill="#d5dbe0" /></button>)}</div>);
}
const Cat = () => <svg viewBox="0 0 60 50" aria-hidden="true"><path d="M46 40Q60 34 54 18" fill="none" stroke="#e8823e" strokeWidth="5" strokeLinecap="round" /><ellipse cx="34" cy="36" rx="17" ry="11" fill="#e8823e" {...ln} /><path d="M6 8L12 18H22L28 8L29 24Q27 34 17 34T5 24Z" fill="#e8823e" {...ln} /><circle cx="12" cy="22" r="2" fill={INK} /><circle cx="22" cy="22" r="2" fill={INK} /><path d="M14 27q3 3 6 0" fill="none" stroke={INK} strokeWidth="2" /></svg>;

function Picture(props: SceneProps<BentukRound> & { round: Extract<BentukRound, { kind: 'kira' }> }) {
  const { round, L, lang, right, frame } = props;
  const [apart, setApart] = useState(false);
  const [ticked, setTicked] = useState<number[]>([]);
  const { pieces, name } = pictures[round.picture];
  const names = pieces.map((p) => shapeName[p.s][lang]);
  return frame(<div className="pn-counter pn-board">
    {apart ? <div className="pn-loose">{pieces.map((p, i) => <button key={i} type="button" className={`pn-bit${ticked.includes(i) || (right && p.s === round.shape) ? ' pn-yes' : ''}`} aria-pressed={ticked.includes(i)} aria-label={names[i]} onClick={() => setTicked(ticked.includes(i) ? ticked.filter((n) => n !== i) : [...ticked, i])}><svg viewBox={around(p)} aria-hidden="true"><PieceShape p={p} /></svg></button>)}</div>
      : <svg className="pn-picture" viewBox="0 0 200 160" role="img" aria-label={`${name[lang]}: ${names.join(', ')}`}>{pieces.map((p, i) => <g key={i} opacity={right && p.s !== round.shape ? 0.25 : 1}><PieceShape p={p} /></g>)}</svg>}
    <button type="button" className="pn-btn pn-soft pn-small" onClick={() => setApart(!apart)}>{apart ? L('Cantum semula', 'Put it back') : L('Leraikan gambar!', 'Take it apart!')}</button>
  </div>, <Choices scene={props} answer={round.answer} hint={bentukHint(round)} items={round.choices.map((n) => ({ key: n, label: String(n) }))} />);
}

function Scene(props: SceneProps<BentukRound>) {
  const { round, L, lang, right, choose, mark, frame } = props;
  switch (round.kind) {
    case 'nyala': return <Windows {...props} round={round} />;
    case 'pola': return <Path {...props} round={round} />;
    case 'kira': return <Picture {...props} round={round} />;
    case 'objek': return frame(<div className="pn-cards">{round.options.map((t) => <button key={t} type="button" className={`pn-card${mark(t, t === round.answer)}`} onClick={() => choose(t, t === round.answer, bentukHint(round))}><ThingArt id={t} /><b>{things[t].name[lang]}</b></button>)}</div>);
    case 'bina': return frame(<>
      <div className="pn-counter pn-goal">{right ? <PairArt pair={round.answer} joined={round.target} /> : <svg viewBox="0 0 120 80" role="img" aria-label={shapeName[round.target][lang]}>{round.target === 'sama' ? <rect x="24" y="4" width="72" height="72" {...hole} /> : round.target === 'tepat' ? <rect x="8" y="14" width="104" height="52" {...hole} /> : <path d="M60 12L116 68H4Z" {...hole} />}</svg>}</div>
      <div className="pn-cards">{round.options.map((p) => <button key={p} type="button" className={`pn-card${mark(p, p === round.answer)}`} aria-label={L(pairs[p].map((s) => shapeName[s].ms).join(' dan '), pairs[p].map((s) => shapeName[s].en).join(' and '))} onClick={() => choose(p, p === round.answer, bentukHint(round))}><PairArt pair={p} /></button>)}</div>
    </>);
  }
}
const hole = { fill: '#eaf6f8', stroke: INK, strokeWidth: 3, strokeDasharray: '8 6' };

const Sticker = () => <svg className="pn-sticker" viewBox="0 0 150 150" aria-hidden="true"><circle cx="75" cy="75" r="70" fill="#e4e0f5" stroke="#6d6aa8" strokeWidth="6" strokeDasharray="10 6" /><path d="M75 24L122 66H28Z" fill="#c8402b" {...ln} strokeWidth={4} /><rect x="38" y="66" width="74" height="52" fill="#f7e3b0" {...ln} strokeWidth={4} /><circle cx="57" cy="86" r="10" fill="#ffe27a" {...ln} /><rect x="80" y="78" width="20" height="40" fill="#1aa6b7" {...ln} /></svg>;

/** Rumah Bentuk: light the right windows, mend a pattern path for the cat, then take magic pictures apart. */
export function RumahBentukGame() {
  return <PlaceGame place="rumah" name={bi('Rumah Bentuk', 'Shape House')} hello={bi('Rumah ini penuh bentuk ajaib! Pilih tahap.', 'This house is full of magic shapes! Pick a level.')} done={bi('Rumah sudah terang!', 'The house is all lit up!')} levels={bentukLevels} look="pn-dusk" visit={bentukVisit} prompt={bentukPrompt} fact={bentukFact} Scene={Scene} Sticker={Sticker} />;
}
