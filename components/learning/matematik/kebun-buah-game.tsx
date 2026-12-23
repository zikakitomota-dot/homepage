'use client';

import { useState } from 'react';
import { cap, fruitName, kebunFact, kebunHint, kebunLevels, kebunPrompt, kebunVisit, keyText, ROW_MAX, type Fruit, type KebunRound, type Key } from '@/lib/learning/kebun-buah';
import { bi } from '@/lib/learning/lang';
import { Choices, PlaceGame, type SceneProps } from './place-game';
import { INK, ln } from './place-art';

function FruitArt({ id }: { id: Fruit }) {
  const art = {
    durian: <><path d="M24 6L28 10L33 8L35 14L41 14L40 20L45 24L41 28L43 34L37 35L35 41L29 39L24 44L19 39L13 41L11 35L5 34L7 28L3 24L8 20L7 14L13 14L15 8L20 10Z" fill="#a9b53c" {...ln} strokeWidth={2} /><path d="M16 20l3 3M28 18l3 3M20 30l3 3M31 29l3 3" stroke="#5d6a16" strokeWidth="2.4" strokeLinecap="round" /><path d="M24 7V2" {...ln} strokeWidth={4} /></>,
    betik: <><path d="M24 4Q42 18 39 32Q36 45 24 45T9 32Q6 18 24 4Z" fill="#f39a2d" {...ln} strokeWidth={2} /><path d="M24 15Q31 24 30 32Q28 38 24 38T18 32Q17 24 24 15Z" fill="#ffcf8a" /><g fill={INK}><circle cx="24" cy="24" r="1.7" /><circle cx="22" cy="30" r="1.7" /><circle cx="26" cy="33" r="1.7" /></g></>,
    mangga: <><path d="M10 34Q2 16 20 9Q40 4 44 22Q45 40 26 43Q15 44 10 34Z" fill="#ffd23f" {...ln} strokeWidth={2} /><path d="M20 9Q18 3 28 2Q28 9 20 9Z" fill="#4f9a40" {...ln} strokeWidth={2} /></>,
    tembikai: <><path d="M3 16H45Q43 42 24 42T3 16Z" fill="#4f9a40" {...ln} strokeWidth={2} /><path d="M8 17H40Q38 36 24 36T8 17Z" fill="#e8503a" /><g fill={INK}><circle cx="17" cy="23" r="1.8" /><circle cx="24" cy="28" r="1.8" /><circle cx="31" cy="23" r="1.8" /></g></>,
    manggis: <><circle cx="24" cy="28" r="17" fill="#6d2f63" {...ln} strokeWidth={2} /><path d="M10 15Q17 9 24 14Q31 9 38 15Q32 22 24 18Q16 22 10 15Z" fill="#7cc36b" {...ln} strokeWidth={2} /><path d="M24 13V5" {...ln} strokeWidth={4} /></>,
    epal: <><path d="M24 14C16 8 5 13 6 27C7 39 17 46 24 42C31 46 41 39 42 27C43 13 32 8 24 14Z" fill="#c8402b" {...ln} strokeWidth={2} /><path d="M24 14Q24 7 29 4" fill="none" {...ln} /></>,
  }[id];
  return <svg viewBox="0 0 48 48" aria-hidden="true">{art}</svg>;
}
/** The one picture used in every pictograph. It stands for 1 or 10, as the key says. */
const Mark = () => <svg viewBox="0 0 28 28" aria-hidden="true"><circle cx="14" cy="15" r="11.5" fill="#f39a2d" stroke={INK} strokeWidth="2" /><circle cx="10" cy="13" r="1.6" fill={INK} /><circle cx="18" cy="13" r="1.6" fill={INK} /><path d="M10 18q4 4 8 0" fill="none" stroke={INK} strokeWidth="1.8" strokeLinecap="round" /></svg>;
const Monkey = () => <svg className="pn-monkey" viewBox="0 0 60 60" aria-hidden="true"><path d="M46 60V22Q46 6 30 8" fill="none" stroke="#7a4a2a" strokeWidth="6" strokeLinecap="round" /><circle cx="9" cy="32" r="7" fill="#c98b5a" {...ln} strokeWidth={2} /><circle cx="45" cy="32" r="7" fill="#c98b5a" {...ln} strokeWidth={2} /><circle cx="27" cy="32" r="19" fill="#7a4a2a" {...ln} strokeWidth={2} /><path d="M14 32Q14 23 21 25Q27 28 33 25Q40 23 40 32Q40 46 27 46T14 32Z" fill="#f2c29b" /><circle cx="21" cy="32" r="2.2" fill={INK} /><circle cx="33" cy="32" r="2.2" fill={INK} /><path d="M20 38q7 7 14 0" fill="none" {...ln} strokeWidth={2} /></svg>;

/** Tally marks: four strokes, and the fifth crosses them. */
function Tally({ n }: { n: number }) {
  const groups = Array.from({ length: Math.ceil(n / 5) }, (_, g) => Math.min(5, n - g * 5));
  return <span className="pn-tally">{groups.map((k, g) => <svg key={g} viewBox="0 0 40 34" aria-hidden="true" stroke={INK} strokeWidth="3.4" strokeLinecap="round">{Array.from({ length: Math.min(4, k) }, (_, i) => <path key={i} d={`M${8 + i * 8} 5V29`} />)}{k === 5 && <path d="M3 26L37 8" stroke="#c8402b" />}</svg>)}</span>;
}
const Marks = ({ n }: { n: number }) => <span className="pn-marks">{Array.from({ length: n }, (_, i) => <Mark key={i} />)}</span>;
const KeyLine = ({ value, scene }: { value: Key; scene: SceneProps<KebunRound> }) => <p className={`pn-key${value === 10 ? ' pn-key10' : ''}`}><b>{scene.L('Petunjuk', 'Key')}</b><Mark />{keyText(value)[scene.lang]}</p>;

/** Fill in a table by adding marks: tally marks while picking, pictures while building. */
function Fill(props: SceneProps<KebunRound> & { round: Extract<KebunRound, { kind: 'petik' | 'bina' }> }) {
  const { round, L, lang, right, win, slip, frame } = props;
  const [put, setPut] = useState<number[]>(round.rows.map(() => 0));
  const [seen, setSeen] = useState<number[]>([]);
  const picking = round.kind === 'petik';
  const change = (i: number, by: number) => { if (!right) setPut(put.map((n, k) => (k === i ? Math.max(0, Math.min(ROW_MAX, n + by)) : n))); };
  const check = () => { const bad = round.rows.find((r, i) => r.symbols !== put[i]); if (bad) slip(kebunHint(round, bad.fruit)); else win(); };
  return frame(<>
    {round.kind === 'petik' ? <div className="pn-tree"><Monkey />{round.tree.map((f, i) => <button key={i} type="button" className={`pn-fruit${seen.includes(i) ? ' pn-seen' : ''}`} aria-pressed={seen.includes(i)} aria-label={fruitName[f][lang]} onClick={() => setSeen(seen.includes(i) ? seen.filter((n) => n !== i) : [...seen, i])}><FruitArt id={f} /></button>)}</div> : <KeyLine value={round.key} scene={props} />}
    <div className="pn-table">{round.rows.map((r, i) => <div key={r.fruit} className="pn-line3"><span className="pn-what"><FruitArt id={r.fruit} /><b>{picking ? cap(fruitName[r.fruit][lang]) : r.symbols * round.key}</b></span>
      <span className="pn-put" role="img" aria-label={L(`${cap(fruitName[r.fruit].ms)}: ${put[i]} ${picking ? 'gundal' : 'gambar'}`, `${cap(fruitName[r.fruit].en)}: ${put[i]} ${picking ? 'tally marks' : 'pictures'}`)}>{picking ? <Tally n={put[i]} /> : <Marks n={put[i]} />}</span>
      <button type="button" className="pn-step" disabled={right || !put[i]} aria-label={L(`Kurang satu ${fruitName[r.fruit].ms}`, `One less for ${fruitName[r.fruit].en}`)} onClick={() => change(i, -1)}>−</button><button type="button" className="pn-step" disabled={right || put[i] >= ROW_MAX} aria-label={L(`Tambah satu ${fruitName[r.fruit].ms}`, `One more for ${fruitName[r.fruit].en}`)} onClick={() => change(i, 1)}>+</button></div>)}</div>
  </>, <button type="button" className="pn-btn pn-go" disabled={put.every((n) => !n)} onClick={check}>{L('Siap', 'Done')}</button>);
}

function Scene(props: SceneProps<KebunRound>) {
  const { round, L, lang, right, slips, choose, mark, frame } = props;
  if (round.kind === 'petik' || round.kind === 'bina') return <Fill {...props} round={round} />;
  const buttons = 'choices' in round && <Choices scene={props} answer={round.answer} hint={kebunHint(round)} items={round.choices.map((n) => ({ key: n, label: String(n) }))} />;
  if (round.kind === 'gundal') return frame(<div className="pn-counter pn-big"><span className="pn-what"><FruitArt id={round.fruit} /></span><div role="img" aria-label={L(`${Math.floor(round.answer / 5)} ikatan lima dan ${round.answer % 5} lagi`, `${Math.floor(round.answer / 5)} bundles of five and ${round.answer % 5} more`)}><Tally n={round.answer} /></div></div>, buttons);
  const tapping = round.kind === 'paling' || round.kind === 'sama';
  const asked = 'pair' in round ? round.pair : 'row' in round ? [round.row] : [];
  return frame(<div className="pn-chart"><h3>{L('Buah yang dipetik', 'Fruit we picked')}</h3>
    {round.rows.map((r, i) => {
      const body = <><span className="pn-what"><FruitArt id={r.fruit} /><b>{cap(fruitName[r.fruit][lang])}</b></span><Marks n={r.symbols} /></>;
      const label = L(`${cap(fruitName[r.fruit].ms)}: ${r.symbols} gambar`, `${cap(fruitName[r.fruit].en)}: ${r.symbols} ${r.symbols === 1 ? 'picture' : 'pictures'}`), glow = (slips || right || round.kind === 'sama') && asked.includes(i) ? ' pn-asked' : '';
      return tapping && !(round.kind === 'sama' && i === round.row) ? <button key={r.fruit} type="button" className={`pn-line2${mark(i, i === round.answer)}`} aria-label={label} onClick={() => choose(i, i === round.answer, kebunHint(round))}>{body}</button> : <div key={r.fruit} role="img" aria-label={label} className={`pn-line2${glow}`}>{body}</div>;
    })}<KeyLine value={round.key} scene={props} /></div>, buttons || undefined);
}
const Sticker = () => <svg className="pn-sticker" viewBox="0 0 150 150" aria-hidden="true"><circle cx="75" cy="75" r="70" fill="#fff1cf" stroke="#4f9a40" strokeWidth="6" strokeDasharray="10 6" /><path d="M68 84H82L86 122H64Z" fill="#8a5a3b" {...ln} strokeWidth={4} /><path d="M75 24Q102 24 106 48Q124 58 112 76Q98 94 75 88Q52 94 38 76Q26 58 44 48Q48 24 75 24Z" fill="#7cc36b" {...ln} strokeWidth={4} /><circle cx="58" cy="62" r="8" fill="#c8402b" {...ln} /><circle cx="90" cy="54" r="8" fill="#f39a2d" {...ln} /><circle cx="78" cy="76" r="8" fill="#6d2f63" {...ln} /></svg>;

/** Kebun Buah: tally the fruit on a magic tree, build pictographs, then read them with the key. */
export function KebunBuahGame() {
  return <PlaceGame place="kebun" name={bi('Kebun Buah', 'Fruit Orchard')} hello={bi('Musim buah sudah tiba! Monyet pun mahu tolong. Pilih tahap.', 'It’s fruit season! Even Monkey wants to help. Pick a level.')} done={bi('Semua buah sudah dikira!', 'All the fruit is counted!')} levels={kebunLevels} look="pn-orchard" visit={kebunVisit} prompt={kebunPrompt} fact={kebunFact} Scene={Scene} Sticker={Sticker} />;
}
