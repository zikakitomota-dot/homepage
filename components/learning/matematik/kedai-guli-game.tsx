'use client';

import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { matematikPath, readMatematikProgress, recordTrip, starsFor, type MatematikProgress } from '@/lib/learning/matematik';
import { guliFact, guliHint, guliLevels, guliPrompt, guliVisit, ordinal, QUEUE, type GuliLevel, type GuliRound } from '@/lib/learning/kedai-guli';
import type { Bi } from '@/lib/learning/lang';
import { Guide, GuliSticker, HidingBox, Jar, Kid, Marble, Star, TenBag } from './art';
import { useLang } from '../lang';
import './pulau-nombor.css';

type Stage = 'pick' | 'play' | 'done';
const PRAISE: Bi = { ms: 'Betul!', en: 'Correct!' };
const times = (n: number) => Array.from({ length: n }, (_, i) => i);

/** Kedai Guli: fill orders with bags of ten and single marbles, compare and order numbers, then find hidden marbles. */
export function KedaiGuliGame() {
  const lang = useLang();
  const L = (ms: string, en: string) => (lang === 'en' ? en : ms);
  const [stage, setStage] = useState<Stage>('pick');
  const [level, setLevel] = useState<GuliLevel>(1);
  const [visit, setVisit] = useState<GuliRound[]>([]);
  const [index, setIndex] = useState(0);
  const [bags, setBags] = useState(0);
  const [ones, setOnes] = useState(0);
  const [placed, setPlaced] = useState<number[]>([]);
  const [wrong, setWrong] = useState<number[]>([]);
  const [slips, setSlips] = useState(0);
  const [right, setRight] = useState(false);
  const [mistakes, setMistakes] = useState(0);
  const [answers, setAnswers] = useState<{ code: string; correct: boolean }[]>([]);
  const [say, setSay] = useState<Bi>({ ms: '', en: '' });
  const [stars, setStars] = useState(0);
  const [progress, setProgress] = useState<MatematikProgress | null>(null);
  const forward = useRef<HTMLButtonElement>(null);
  const round = visit[index];

  useEffect(() => { setProgress(readMatematikProgress()); }, [stage]);
  // The button a child has just used may be gone, so move focus on to the next one.
  useEffect(() => { if (right) forward.current?.focus({ preventScroll: true }); }, [right]);

  const load = (v: GuliRound[], i: number) => { setIndex(i); setBags(0); setOnes(0); setPlaced([]); setWrong([]); setSlips(0); setRight(false); setSay(guliPrompt(v[i])); };
  const begin = (l: GuliLevel) => { const v = guliVisit(l); setLevel(l); setVisit(v); setMistakes(0); setAnswers([]); setStage('play'); load(v, 0); };
  const slip = (key?: number) => {
    setMistakes((n) => n + 1); setSlips((n) => n + 1); setAnswers((a) => [...a, { code: round.code, correct: false }]);
    if (key !== undefined) setWrong((w) => [...w, key]);
    setSay(guliHint(round));
  };
  const win = () => { setAnswers((a) => [...a, { code: round.code, correct: true }]); setRight(true); setWrong([]); setSay(PRAISE); };
  const choose = (value: number, answer: number) => { if (right || wrong.includes(value)) return; if (value === answer) win(); else slip(value); };
  const next = () => {
    if (index < visit.length - 1) { load(visit, index + 1); return; }
    const s = starsFor(mistakes);
    recordTrip('guli', level, s, answers); setStars(s); setStage('done');
  };
  const starLabel = (n: number) => L(`${n} bintang`, `${n} ${n === 1 ? 'star' : 'stars'}`);

  if (stage === 'pick') return <div className="pn pn-shell pn-game" data-game-phase="intro" lang={lang}>
    <div className="pn-top"><strong>{L('Kedai Guli', 'Marble Shop')}</strong><Link href={matematikPath} className="pn-chip">{L('Peta pulau', 'Island map')}</Link></div>
    <div className="pn-panel"><div className="pn-guide"><Guide /><div className="pn-say">{L('Selamat datang! Jom jaga kedai guli. Pilih tahap.', 'Welcome! Let’s run the marble shop. Pick a level.')}</div></div></div>
    <div className="pn-levels">{guliLevels.map((l) => {
      const got = progress?.stars.guli?.[l.level] ?? 0;
      return <button key={l.level} type="button" className="pn-level" onClick={() => begin(l.level)}>
        <span className="pn-num">{l.level}</span>
        <span><strong>{l.name[lang]}</strong><span>{l.detail[lang]}</span></span>
        <span className="pn-stars" role="img" aria-label={starLabel(got)}>{[1, 2, 3].map((s) => <Star key={s} on={s <= got} />)}</span>
      </button>;
    })}</div>
  </div>;

  if (stage === 'done') return <div className="pn pn-shell pn-game" data-game-phase="results" lang={lang}>
    <div className="pn-center" role="status">
      <div className="pn-bigstars" role="img" aria-label={starLabel(stars)}>{[1, 2, 3].map((s) => <Star key={s} on={s <= stars} />)}</div>
      <h2>{L('Semua pelanggan gembira!', 'Every customer is happy!')}</h2>
      <p className="pn-muted">{stars === 3 ? L('Tiada kesilapan langsung. Hebat!', 'No mistakes at all. Brilliant!') : L('Bagus! Main lagi untuk dapat lebih banyak bintang.', 'Well done! Play again to earn more stars.')}</p>
      <GuliSticker />
      <button type="button" className="pn-btn pn-go" onClick={() => begin(level)}>{L('Main lagi', 'Play again')}</button>
      {level < 3 && <button type="button" className="pn-btn pn-go" onClick={() => begin((level + 1) as GuliLevel)}>{L(`Cuba Tahap ${level + 1}`, `Try Level ${level + 1}`)}</button>}
      <Link href={matematikPath} className="pn-btn pn-soft" style={{ display: 'grid', placeItems: 'center', textDecoration: 'none', maxWidth: 340, width: '100%', marginTop: 12 }}>{L('Kembali ke peta', 'Back to the map')}</Link>
    </div>
  </div>;

  if (!round) return null;
  const mark = (value: number, answer: number) => (right && value === answer ? ' pn-yes' : wrong.includes(value) ? ' pn-wrong' : '');
  const buttons = 'choices' in round ? round.choices : null;
  const target = round.kind === 'baca' ? round.n : round.kind === 'hilang' ? round.row[round.gap] : round.kind === 'ikatan' ? round.b : 0;
  const addOne = () => {
    if (ones < 9) { setOnes(ones + 1); return; }
    // The tenth single marble fills a bag: ten ones become one ten.
    setOnes(0); setBags(bags + 1); setSay({ ms: '10 guli jadi satu beg!', en: '10 marbles make one bag!' });
  };
  const full = bags * 10 + ones >= 100;
  const tapTile = (n: number) => {
    if (right || placed.includes(n) || round.kind !== 'susun') return;
    if (n !== round.order[placed.length]) { slip(); return; }
    const now = [...placed, n]; setPlaced(now);
    if (now.length === round.order.length) win();
  };
  const summary = (n: number) => L(`${Math.floor(n / 10)} beg sepuluh dan ${n % 10} guli`, `${Math.floor(n / 10)} bags of ten and ${n % 10} marbles`);

  return <div className="pn pn-shell pn-game" data-game-phase="playing" data-round={round.kind} lang={lang}>
    <div className="pn-top"><strong>{L(`Kedai Guli · Tahap ${level}`, `Marble Shop · Level ${level}`)}</strong><span className="pn-chip">{index + 1}/{visit.length}</span></div>
    <div className="pn-shop">
      <div className="pn-awning" aria-hidden="true" />
      {round.kind === 'baris' ? <><span className="pn-till">{L('← Kaunter', '← Counter')}</span><div className="pn-line">
        {times(QUEUE).map((i) => <button key={i} type="button" className={`pn-next${mark(i + 1, round.place)}`} aria-label={right && i + 1 === round.place ? L(`Pelanggan ${ordinal(i + 1).ms}`, `The ${ordinal(i + 1).en} customer`) : L('Pelanggan', 'Customer')} disabled={right || wrong.includes(i + 1)} onClick={() => choose(i + 1, round.place)}><Kid n={i + index} /></button>)}
      </div></> : <div className="pn-counter">
        {round.kind === 'isi' && <>
          <p>{L('Pesanan:', 'Order:')} <b className="pn-order">{round.n}</b></p>
          {!!bags && <div className="pn-bags">{times(bags).map((i) => <button key={i} type="button" className="pn-bag" aria-label={L('Ambil balik satu beg', 'Take back one bag')} disabled={right} onClick={() => setBags(bags - 1)}><TenBag /></button>)}</div>}
          {!!ones && <div className="pn-ones">{times(ones).map((i) => <button key={i} type="button" className="pn-marble" aria-label={L('Ambil balik satu guli', 'Take back one marble')} disabled={right} onClick={() => setOnes(ones - 1)}><Marble n={i} /></button>)}</div>}
        </>}
        {round.kind === 'baca' && <div role="img" aria-label={summary(round.n)}>
          <div className="pn-bags">{times(Math.floor(round.n / 10)).map((i) => <span key={i} className="pn-bag"><TenBag /></span>)}</div>
          <div className="pn-ones">{times(round.n % 10).map((i) => <span key={i} className="pn-marble"><Marble n={i} /></span>)}</div>
        </div>}
        {round.kind === 'banding' && <div className="pn-jars">{round.jars.map((n) => <button key={n} type="button" className={`pn-jar${mark(n, round.answer)}`} disabled={right || wrong.includes(n)} onClick={() => choose(n, round.answer)}><Jar n={n} />{n}</button>)}</div>}
        {round.kind === 'susun' && <>
          <div className="pn-row">{round.order.map((n, i) => <span key={n} className={`pn-tile${placed[i] === undefined ? ' pn-gap' : ' pn-yes'}`}>{placed[i] ?? ''}</span>)}</div>
          <div className="pn-row">{round.tiles.map((n) => <button key={n} type="button" className="pn-tile" disabled={placed.includes(n)} style={{ visibility: placed.includes(n) ? 'hidden' : undefined }} onClick={() => tapTile(n)}>{n}</button>)}</div>
        </>}
        {round.kind === 'hilang' && <div className="pn-row">{round.row.map((n, i) => <span key={n} className={`pn-tile${i !== round.gap ? '' : right ? ' pn-yes' : ' pn-gap'}`}>{i !== round.gap || right ? n : '?'}</span>)}</div>}
        {round.kind === 'ikatan' && <div className="pn-bond">
          <div className="pn-half"><div className="pn-ones">{times(round.a).map((i) => <span key={i} className="pn-marble"><Marble n={i} /></span>)}</div><b>{round.a}</b></div>
          <div className="pn-half">{right ? <><div className="pn-ones">{times(round.b).map((i) => <span key={i} className="pn-marble"><Marble n={i + 2} /></span>)}</div><b>{round.b}</b></> : <span className="pn-lid"><HidingBox /></span>}</div>
        </div>}
      </div>}
    </div>
    <div className="pn-panel">
      <div className="pn-guide"><Guide /><div className="pn-say" aria-live="polite">{slips > 0 && !right && round.kind !== 'isi' && <span style={{ display: 'block' }}>{guliPrompt(round)[lang]}</span>}{say[lang]}</div></div>
      {!right && round.kind === 'isi' && <>
        <div className="pn-add">
          <button type="button" className="pn-btn" disabled={bags >= 10 || bags * 10 + ones > 90} onClick={() => setBags(bags + 1)}><TenBag />{L('Tambah 10', 'Add 10')}</button>
          <button type="button" className="pn-btn" disabled={full} onClick={addOne}><Marble />{L('Tambah 1', 'Add 1')}</button>
        </div>
        <button type="button" className="pn-btn pn-go" disabled={!bags && !ones} onClick={() => (bags * 10 + ones === round.n ? win() : slip())}>{L('Siap', 'Done')}</button>
      </>}
      {!right && buttons && <div className="pn-choices">{buttons.map((n) => <button key={n} type="button" className={`pn-btn${wrong.includes(n) ? ' pn-wrong' : ''}`} disabled={wrong.includes(n)} onClick={() => choose(n, target)}>{n}</button>)}</div>}
      {right && <>
        <div className="pn-sum">{guliFact(round)[lang]}</div>
        <button ref={forward} type="button" className="pn-btn pn-go" onClick={next}>{index < visit.length - 1 ? L('Seterusnya', 'Next') : L('Lihat bintang', 'See my stars')}</button>
      </>}
      <div className="pn-progress" aria-hidden="true">{visit.map((_, i) => <i key={i} className={i < index ? 'pn-ok' : i === index ? 'pn-on' : ''} />)}</div>
    </div>
  </div>;
}
