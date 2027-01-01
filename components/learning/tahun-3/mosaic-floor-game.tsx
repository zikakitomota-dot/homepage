'use client';

// Lantai Mozek: drag strips of 10 and single tiles onto a floor of 100.
import { useState } from 'react';
import { bi } from '@/lib/learning/lang';
import { checkFloor, matchClue, mozekAsk, mozekFact, mozekLevels, mozekVisit, say, tileColour, type Form, type LayRound, type MatchRound, type MosaicRound } from '@/lib/learning/lantai-mozek';
import { kapalPath, pageWords3, shipRooms, tahun3Store } from '@/lib/learning/tahun-3';
import { GameFrame, useCarry, type Play } from '../tahun-2/play';
import { Choose } from '../tahun-2/shared-boards';
import { Octopus } from './sea-art';
import './sea.css';

const forms: Form[] = ['pecahan', 'perpuluhan', 'peratus'];
const names = { pecahan: bi('Pecahan', 'Fraction'), perpuluhan: bi('Perpuluhan', 'Decimal'), peratus: bi('Peratus', 'Percent') };
function Amount({ n, form }: { n: number; form: Form }) {
  return form === 'pecahan' ? <span className="t3-frac" role="img" aria-label={say(n, form)}><span>{n}</span><span>100</span></span> : <span>{say(n, form)}</span>;
}
function Tiles({ n, fresh = 0 }: { n: number; fresh?: number }) {
  return <div className="t3-grid" aria-hidden="true">{Array.from({ length: 100 }, (_, i) => <i key={i} className={i < n && i >= n - fresh ? 't3-new' : undefined} style={i < n ? { background: tileColour(i) } : undefined} />)}</div>;
}
/** One amount in all three forms. */
function Three({ n, lang, won }: { n: number; lang: 'ms' | 'en'; won: boolean }) {
  return <div className={`t3-three${won ? ' t3-won' : ''}`}>{forms.map((f) => <div key={f}><small>{names[f][lang]}</small><Amount n={n} form={f} /></div>)}</div>;
}

function LayBoard({ p, r }: { p: Play<MosaicRound>; r: LayRound }) {
  const { L, done, lang } = p;
  const [laid, setLaid] = useState<number[]>([]);
  const n = laid.reduce((a, b) => a + b, 0);
  const lay = (piece: string) => {
    const add = +piece;
    if (done) return;
    if (n + add > 100) { p.say(bi('Jubin itu tidak muat.', 'That does not fit.')); return; }
    setLaid([...laid, add]);
    p.say(p.level === 1 ? bi(`${n + add} daripada 100 jubin.`, `${n + add} out of 100 tiles.`) : null);
  };
  const { item } = useCarry(lay, { onTap: lay });
  const check = () => {
    if (!n) { p.say(bi('Lantai masih kosong. Tarik jubin ke lantai.', 'The floor is still empty. Drag tiles onto it.')); return; }
    const clue = checkFloor(r, n);
    if (clue) p.slip(clue); else p.win(mozekFact(n));
  };
  return <>
    <p className="t3-sign"><Amount n={r.n} form={r.form} />{r.empty && ` ${L('kosong', 'empty')}`}</p>
    {(p.level === 1 || done) && <Three n={n} lang={lang} won={done} />}
    <div className="t3-floor" data-zone="lantai" role="group" aria-label={L(`Lantai: ${n} daripada 100 jubin`, `Floor: ${n} of 100 tiles`)}><Tiles n={n} fresh={done ? 0 : laid.at(-1)} /></div>
    {!done && <><div className="t3-tray">
      <button {...item('10')} aria-label={L('Jalur 10 jubin', 'Strip of 10 tiles')}><span className="t3-ten">{Array.from({ length: 10 }, (_, i) => <i key={i} />)}</span>{L('10 jubin', '10 tiles')}</button>
      <button {...item('1')} aria-label={L('1 jubin', '1 tile')}><span className="t3-one" />{L('1 jubin', '1 tile')}</button>
      <button type="button" className="t3-undo" disabled={!laid.length} onClick={() => { setLaid(laid.slice(0, -1)); p.say(null); }}><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5L4 10l5 5M5 10h9a5 5 0 0 1 0 10h-3" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" /></svg>{L('Undur', 'Undo')}</button>
    </div><button type="button" className="kc-go" data-check onClick={check}>{L('Semak', 'Check')}</button></>}
  </>;
}

function MatchBoard({ p, r }: { p: Play<MosaicRound>; r: MatchRound }) {
  return <>
    <p className="t3-sign"><Amount n={r.n} form={r.from} /></p>
    {p.done && <Three n={r.n} lang={p.lang} won />}
    <div className="t3-floor" role="img" aria-label={p.L(`Lantai dengan ${r.n} daripada 100 jubin`, `A floor with ${r.n} of 100 tiles`)}><Tiles n={r.n} /></div>
    {!p.done && <Choose list={r.choices} right={r.n} done={p.done} face={(n) => <Amount n={n} form={r.to} />} onRight={() => p.win(mozekFact(r.n))} onWrong={() => p.slip(matchClue)} />}
  </>;
}
const Board = ({ p }: { p: Play<MosaicRound> }) => (p.round.kind === 'pasang' ? <LayBoard p={p} r={p.round} /> : <MatchBoard p={p} r={p.round} />);

export function MosaicFloorGame() {
  return <GameFrame game="mozek" store={tahun3Store} name={shipRooms[0].name} look="kapal" home={kapalPath} homeName={bi('Kapal', 'Ship')} helper={<Octopus />} intro={pageWords3.mozek.intro} levels={mozekLevels} visit={mozekVisit} ask={mozekAsk} Board={Board} />;
}
