'use client';

// The hands-on boards for eight rooms of Kilang Coklat. Dulang Darab lives in its own file.
import { useRef, useState, type CSSProperties, type KeyboardEvent, type PointerEvent, type ReactNode } from 'react';
import { bandShape, bigger, digital, digits, enWords, flats, flavours, MONEY, msWords, partText, rm, SCOOPS, solids, timeWords, type CartaRound, type DapurRound, type Flat, type GudangRound, type JamRound, type KedaiRound, type KotakRound, type MejaRound, type Part, type Peg, type Solid, type TongRound } from '@/lib/learning/kilang-rooms';
import { bi, type Bi } from '@/lib/learning/lang';
import { range } from '@/lib/learning/rand';
import { Icon } from '../tahun-2/icons';
import { Pad, Pull, useCarry, type Play } from '../tahun-2/play';
import { Choose, SortBoard } from '../tahun-2/shared-boards';

const css = (vars: Record<string, string | number>) => vars as CSSProperties;
const say = (ms: string, en: string) => bi(ms, en);
type Of<R, K> = Extract<R, { kind: K }>;

export function Frac({ p }: { p: Part }) { return p.dec ? <span className="t2-dec">{partText(p)}</span> : <span className="t2-frac" role="img" aria-label={partText(p)}><i>{p.num}</i><i>{p.den}</i></span>; }

// ---- Gudang Seribu ----
export const gudangAsk = (r: GudangRound): Bi => (r.kind === 'bina' ? (r.words ? say(`Muatkan ${msWords(r.n)} coklat.`, `Load ${enWords(r.n)} chocolates.`) : say(`Muatkan ${r.n} coklat ke dalam lori.`, `Load ${r.n} chocolates onto the lorry.`))
  : r.kind === 'pola' ? say('Satu kotak hilang! Yang mana patut di situ?', 'One crate is missing! Which one belongs there?') : say(`Van di ${r.n}. Pandu ke stesen ratus yang terdekat.`, `The van is at ${r.n}. Drive to the nearest hundred.`));
const PLACES = [{ size: 100, name: bi('ratus', 'hundreds') }, { size: 10, name: bi('puluh', 'tens') }, { size: 1, name: bi('sa', 'ones') }];
export function GudangBoard({ p }: { p: Play<GudangRound> }) {
  const r = p.round;
  return r.kind === 'bina' ? <Load p={p as Play<Of<GudangRound, 'bina'>>} /> : r.kind === 'pola' ? <Belt p={p as Play<Of<GudangRound, 'pola'>>} /> : <Road p={p as Play<Of<GudangRound, 'bundar'>>} />;
}
function Load({ p }: { p: Play<Of<GudangRound, 'bina'>> }) {
  const { round: r, L, lang, done } = p, want = digits(r.n);
  const [have, setHave] = useState([0, 0, 0]);
  const change = (i: number, by: number) => { if (!done) { p.say(null); setHave(have.map((n, k) => (k === i ? Math.min(9, Math.max(0, n + by)) : n))); } };
  const { item } = useCarry((id, zone) => { if (zone === 'lori') change(+id, 1); }, { onTap: (id) => change(+id, 1) });
  const go = () => {
    const i = have.findIndex((n, k) => n !== want[k]);
    if (i < 0) { p.win(bi(...(['ms', 'en'] as const).map(() => want.map((n, k) => n * PLACES[k].size).filter(Boolean).join(' + ') + ` = ${r.n}`) as [string, string])); return; }
    const { name, size } = PLACES[i];
    p.slip(have[i] > want[i] ? say(`Terlebih kotak ${size}. Ada berapa ${name.ms}?`, `Too many ${size} crates. How many ${name.en}?`) : say(`Belum cukup kotak ${size}. Ada berapa ${name.ms}?`, `Not enough ${size} crates. How many ${name.en}?`));
  };
  return <>
    <div className="t2-lorry" data-zone="lori">{PLACES.map((x, i) => <button key={x.size} type="button" data-size={x.size} data-have={have[i]} disabled={done || !have[i]} aria-label={L(`Keluarkan satu ${x.size}. Ada ${have[i]}.`, `Take out one ${x.size}. There are ${have[i]}.`)} onClick={() => change(i, -1)}><span>{range(1, have[i]).map((n) => <i key={n} />)}</span><b>{have[i] * x.size}</b></button>)}</div>
    {!done && <><div className="t2-tray t2-crates">{PLACES.map((x, i) => <button key={x.size} {...item(String(i))} data-size={x.size} aria-label={L(`Muatkan satu kotak ${x.size}`, `Load one crate of ${x.size}`)}><i /><b>{x.size}</b><span>{x.name[lang]}</span></button>)}</div>
    <button type="button" className="kc-go" disabled={have.every((n) => !n)} onClick={go}>{L('Hantar lori', 'Send the lorry')}</button></>}
  </>;
}
function Belt({ p }: { p: Play<Of<GudangRound, 'pola'>> }) {
  const { round: r, L, done } = p, k = r.gap === 1 ? 2 : 0, gap = Math.abs(r.step), sign = r.step > 0 ? '+' : '−';
  const { item, here } = useCarry((id, zone) => {
    if (zone !== 'gap' || done) return;
    if (+id === r.seq[r.gap]) p.win(say(`Betul! Setiap kali ${sign}${gap}.`, `Yes! It is ${sign}${gap} every time.`));
    else p.slip(say(`Lihat ${r.seq[k]} ke ${r.seq[k + 1]}. Beza berapa? Naik atau turun?`, `Look at ${r.seq[k]} to ${r.seq[k + 1]}. How much? Up or down?`));
  });
  return <>
    <div className="t2-belt" data-done={done || undefined}>{r.seq.map((n, i) => (i === r.gap && !done ? <div key={i} className="t2-gap" data-zone="gap">?{here('gap', L('Letak di sini', 'Put it here'))}</div> : <div key={i} className={i === r.gap ? 't2-pop' : undefined}>{n}</div>))}</div>
    {!done && <div className="t2-tray t2-nums">{r.choices.map((n) => <button key={n} {...item(String(n))}>{n}</button>)}</div>}
  </>;
}
function Road({ p }: { p: Play<Of<GudangRound, 'bundar'>> }) {
  const { round: r, L, done } = p, high = r.low + 100, near = Math.abs(r.n - r.answer);
  const [at, setAt] = useState(r.n);
  const park = (n: number) => {
    if (n !== r.low && n !== high) return;
    if (n === r.answer) { p.win(say(`${r.n} paling dekat dengan ${n}. Cuma ${near} langkah!`, `${r.n} is nearest to ${n}. Only ${near} steps!`)); return; }
    setAt(r.n);
    p.slip(say(`Kira langkah: ke ${r.low} ada ${r.n - r.low}, ke ${high} ada ${high - r.n}. Mana lebih dekat?`, `Count the steps: ${r.n - r.low} to ${r.low}, ${high - r.n} to ${high}. Which is nearer?`));
  };
  return <div className="t2-road"><div className="t2-stops">{[r.low, high].map((n) => <b key={n} className={done && n === r.answer ? 't2-lit' : undefined}>{n}</b>)}</div>
    <Pull value={at} min={r.low} max={high} step={10} onChange={(n) => { setAt(n); p.say(null); }} onEnd={park} disabled={done} label={L('Pandu van', 'Drive the van')} text={String(at)} className="t2-lane">{range(0, 10).map((n) => <em key={n} style={{ left: `${n * 10}%` }}>{n === 5 ? r.low + 50 : ''}</em>)}</Pull>
  </div>;
}

// ---- Tong Adunan ----
export const tongAsk = (r: TongRound): Bi => (r.kind === 'tambah' ? say(`${r.nums.join(' + ')} = ? Tuang semua jag ke dalam tong.`, `${r.nums.join(' + ')} = ? Pour every jug into the tank.`) : say(`${r.nums.join(' − ')} = ? Ketik lajur untuk keluarkan coklat.`, `${r.nums.join(' − ')} = ? Tap a column to take chocolate out.`));
export function TongBoard({ p }: { p: Play<TongRound> }) {
  const { round: r, L, lang, done } = p, plus = r.kind === 'tambah';
  const [cols, setCols] = useState<number[]>(plus ? [0, 0, 0] : digits(r.nums[0]));
  const [used, setUsed] = useState<number[]>([]); // jugs poured
  const [k, setK] = useState(1); // which number is being taken away
  const [need, setNeed] = useState<number[]>(plus ? [0, 0, 0] : digits(r.nums[1]));
  const swap = plus && cols.some((n, i) => i > 0 && n > 9);
  const ready = plus ? used.length === r.nums.length && !swap : k >= r.nums.length;
  const pour = (i: number) => { if (used.includes(i) || done) return; const d = digits(r.nums[i]), now = cols.map((n, j) => n + d[j]); setUsed([...used, i]); setCols(now); p.say(now[2] > 9 || now[1] > 9 ? say('Lajur penuh! Ketik lajur itu: 10 jadi 1 di sebelah kiri.', 'A column is full! Tap it: 10 become 1 on the left.') : null); };
  const { item } = useCarry((id, zone) => { if (zone === 'tong') pour(+id); }, { onTap: (id) => pour(+id) });
  const trade = (i: number, dir: 1 | -1) => cols.map((n, j) => (j === i - 1 ? n + dir : j === i ? n - 10 * dir : n));
  const tap = (i: number) => {
    if (done) return;
    if (plus) {
      if (i === 0 || cols[i] < 10) { p.say(say('Lajur ini belum sampai 10.', 'This column has not reached 10.')); return; }
      const now = trade(i, 1); setCols(now);
      p.say(now[1] > 9 || now[2] > 9 ? say('Masih ada lajur yang penuh. Ketik lagi!', 'There is still a full column. Tap again!') : used.length === r.nums.length ? say('Sekarang baca tong: ada berapa semuanya?', 'Now read the tank: how many altogether?') : null);
      return;
    }
    if (!need[i]) { p.say(say('Lajur ini sudah selesai.', 'This column is done.')); return; }
    if (cols[i] < need[i]) { p.say(say(`Tak cukup ${PLACES[i].name.ms}: ada ${cols[i]}, perlu ${need[i]}. Ketik “Pecah 1” di sebelah kiri!`, `Not enough ${PLACES[i].name.en}: ${cols[i]}, but we need ${need[i]}. Tap “Break 1” on the left!`)); return; }
    const left = need.map((n, j) => (j === i ? 0 : n));
    setCols(cols.map((n, j) => (j === i ? n - need[i] : n)));
    if (left.some(Boolean)) { setNeed(left); p.say(null); return; }
    if (k + 1 < r.nums.length) { setNeed(digits(r.nums[k + 1])); p.say(say(`Bagus! Sekarang keluarkan ${r.nums[k + 1]} pula.`, `Good! Now take out ${r.nums[k + 1]} too.`)); } else p.say(say('Siap! Baca tong: tinggal berapa?', 'Done! Read the tank: how many are left?'));
    setK(k + 1);
  };
  const smash = (i: number) => { if (cols[i] > 0) { setCols(trade(i + 1, -1)); p.say(say(`1 ${PLACES[i].name.ms} jadi 10 ${PLACES[i + 1].name.ms}.`, `1 of the ${PLACES[i].name.en} becomes 10 ${PLACES[i + 1].name.en}.`)); } else p.say(say(`Tiada ${PLACES[i].name.ms} untuk dipecahkan. Pecahkan 1 ratus dahulu.`, `There are no ${PLACES[i].name.en} to break. Break 1 hundred first.`)); };
  const sum = `${r.nums.join(plus ? ' + ' : ' − ')} = ${r.total}`;
  const answer = (n: number) => (n === r.total ? p.win(bi(sum, sum)) : p.slip(say('Baca dari kiri: ratus, puluh, kemudian sa.', 'Read from the left: hundreds, tens, then ones.')));
  return <>
    <div className="t2-tray t2-jugs">{plus ? r.nums.map((n, i) => <button key={i} {...item(String(i))} disabled={used.includes(i)}>{n}</button>) : r.nums.slice(1).map((n, i) => <b key={i} className={i + 1 === k ? 't2-now' : i + 1 < k ? 't2-past' : undefined}>− {n}</b>)}</div>
    <div className="t2-tank" data-zone="tong">{PLACES.map((x, i) => <div key={x.size}>
      <button type="button" className={plus && i > 0 && cols[i] > 9 ? 't2-burst' : undefined} data-col={i} data-size={x.size} disabled={done} aria-label={L(`${cols[i]} ${x.name.ms}`, `${cols[i]} ${x.name.en}`)} onClick={() => tap(i)}><small>{x.name[lang]}</small><span>{range(1, cols[i]).map((n) => <i key={n} />)}</span><b>{cols[i]}</b></button>
      {!plus && !ready && <em>{need[i] ? `− ${need[i]}` : '✓'}</em>}
      {!plus && !ready && i < 2 && <button type="button" className="t2-smash" data-smash={i} onClick={() => smash(i)}>{L('Pecah 1 →', 'Break 1 →')}</button>}
    </div>)}</div>
    {ready && !done && <Pad digits={3} onOk={answer} L={L} />}
  </>;
}

// ---- Meja Potong ----
export const mejaAsk = (r: MejaRound): Bi => (r.kind === 'potong' ? say(`Pelanggan mahu ${r.num}/${r.den} coklat. Tarik pisau, kemudian ketik bahagiannya.`, `The customer wants ${r.num}/${r.den} of the bar. Pull the knife, then tap the pieces.`)
  : r.kind === 'sepuluh' ? (r.code === '3.2.1' ? say(`Warnakan ${r.n}/10, kemudian pilih perpuluhannya.`, `Colour ${r.n}/10, then pick the matching decimal.`) : say(`Tarik coklat hingga 0.${r.n} bar.`, `Pull the chocolate to 0.${r.n} of the bar.`)) : say('Tarik kedua-dua bar, kemudian ketik yang lebih besar.', 'Fill both bars, then tap the bigger one.'));
export function MejaBoard({ p }: { p: Play<MejaRound> }) {
  const r = p.round;
  return r.kind === 'potong' ? <Cut p={p as Play<Of<MejaRound, 'potong'>>} /> : r.kind === 'sepuluh' ? <Tenths p={p as Play<Of<MejaRound, 'sepuluh'>>} /> : <Compare p={p as Play<Of<MejaRound, 'banding'>>} />;
}
function Cut({ p }: { p: Play<Of<MejaRound, 'potong'>> }) {
  const { round: r, L, done } = p, [n, setN] = useState(1), [on, setOn] = useState<number[]>([]);
  const go = () => {
    if (n !== r.den) p.slip(say(`Nombor bawah ialah ${r.den}. Potong ${r.den} bahagian sama besar.`, `The bottom number is ${r.den}. Cut ${r.den} equal pieces.`));
    else if (on.length !== r.num) p.slip(say(`Nombor atas ialah ${r.num}. Ambil ${r.num} bahagian.`, `The top number is ${r.num}. Take ${r.num}.`));
    else p.win(say(`${r.num} daripada ${r.den} bahagian sama besar ialah ${r.num}/${r.den}.`, `${r.num} out of ${r.den} equal pieces is ${r.num}/${r.den}.`));
  };
  return <>
    <p className="kc-order"><b><Frac p={r} /></b></p>
    <div className="t2-bar" style={css({ '--n': n })}>{range(1, n).map((i) => <button key={i} type="button" data-piece={i} aria-pressed={on.includes(i)} disabled={done} aria-label={L(`Bahagian ${i} daripada ${n}`, `Piece ${i} of ${n}`)} onClick={() => { p.say(null); setOn(on.includes(i) ? on.filter((x) => x !== i) : [...on, i]); }} />)}</div>
    {!done && <><Pull value={n} min={1} max={10} onChange={(x) => { setN(x); setOn([]); p.say(null); }} label={L('Pisau: berapa bahagian', 'Knife: how many pieces')} text={L(`${n} bahagian`, `${n} pieces`)} className="t2-knife">{range(1, 10).map((x) => <em key={x} className={x === n ? 't2-lit' : undefined} style={{ left: `${((x - 1) / 9) * 100}%` }}>{x}</em>)}</Pull>
    <button type="button" className="kc-go" disabled={!on.length} onClick={go}>{L('Beri pelanggan', 'Serve it')}</button></>}
  </>;
}
function Bar({ part, value, onChange, locked, L, name }: { part: number; value: number; onChange: (n: number) => void; locked: boolean; L: (ms: string, en: string) => string; name: string }) {
  return <Pull value={value} max={part} onChange={onChange} disabled={locked} label={name} text={L(`${value} daripada ${part}`, `${value} out of ${part}`)} className="t2-fillbar">{range(1, part).map((i) => <s key={i} className={i <= value ? 't2-on' : undefined} />)}</Pull>;
}
function Tenths({ p }: { p: Play<Of<MejaRound, 'sepuluh'>> }) {
  const { round: r, L, done } = p, [n, setN] = useState(0), [filled, setFilled] = useState(false), toDec = r.code === '3.2.1';
  const fact = say(`${r.n} daripada 10 bahagian: ${r.n}/10 = 0.${r.n}`, `${r.n} out of 10 pieces: ${r.n}/10 = 0.${r.n}`);
  const go = () => { if (n !== r.n) { p.slip(say(`Bar ini ada 10 bahagian. Kamu perlu ${r.n}.`, `The bar has 10 pieces. You need ${r.n}.`)); return; } if (!toDec) { p.win(fact); return; } setFilled(true); p.say(say(`Bagus! ${r.n}/10 sama dengan perpuluhan mana?`, `Good! Which decimal equals ${r.n}/10?`)); };
  return <>
    <p className="kc-order"><b><Frac p={{ num: r.n, den: 10, dec: !toDec }} /></b></p>
    <Bar part={10} value={n} onChange={(x) => { setN(x); p.say(null); }} locked={done || filled} L={L} name={L('Tarik coklat', 'Pull the chocolate')} />
    {!done && !filled && <button type="button" className="kc-go" disabled={!n} onClick={go}>{L('Siap', 'Done')}</button>}
    {filled && <Choose list={r.choices} right={r.n} done={done} face={(x) => `0.${x}`} onRight={() => p.win(fact)} onWrong={(x) => p.slip(say(`0.${x} ialah ${x} daripada 10 bahagian.`, `0.${x} means ${x} pieces out of 10.`))} />}
  </>;
}
function Compare({ p }: { p: Play<Of<MejaRound, 'banding'>> }) {
  const { round: r, L, done } = p, [v, setV] = useState([0, 0]), sides = [r.a, r.b], ok = sides.map((s, i) => v[i] === s.num), big = bigger(r), [hi, lo] = big === 'a' ? [r.a, r.b] : [r.b, r.a];
  return <div className="t2-duel">{sides.map((s, i) => { const id = i ? 'b' : 'a'; return <div key={id} className={done && id === big ? 't2-winner' : undefined}>
    <Frac p={s} />
    <Bar part={s.den} value={v[i]} onChange={(x) => { setV(v.map((o, j) => (j === i ? x : o))); p.say(null); }} locked={done} L={L} name={partText(s)} />
    <button type="button" className="kc-soft" data-side={id} disabled={done || !ok[0] || !ok[1]} onClick={() => (id === big ? p.win(say(`${partText(hi)} lebih besar daripada ${partText(lo)}.`, `${partText(hi)} is bigger than ${partText(lo)}.`)) : p.slip(say('Lihat bar: yang mana lebih panjang?', 'Look at the bars: which one is longer?')))}>{L(`${partText(s)} lebih besar`, `${partText(s)} is bigger`)}</button>
  </div>; })}</div>;
}

// ---- Jam Kilang ----
export const jamAsk = (r: JamRound): Bi => (r.kind === 'jarum' ? (r.words ? { ms: `Putar jarum ke ${timeWords(r.h, r.m).ms}.`, en: `Turn the hands to ${timeWords(r.h, r.m).en}.` } : say(`Putar jarum ke ${digital(r.h, r.m)}.`, `Turn the hands to ${digital(r.h, r.m)}.`))
  : r.unit === 'jam' ? say(`${r.n} jam ada berapa minit? Ketik mesin sekali untuk setiap jam.`, `How many minutes in ${r.n} hours? Tap the machine once for each hour.`) : say(`${r.n} hari ada berapa jam? Ketik mesin sekali untuk setiap hari.`, `How many hours in ${r.n} day${r.n > 1 ? 's' : ''}? Tap the machine once for each day.`));
export function JamBoard({ p }: { p: Play<JamRound> }) { return p.round.kind === 'jarum' ? <Clock p={p as Play<Of<JamRound, 'jarum'>>} /> : <Machine p={p as Play<Of<JamRound, 'tukar'>>} />; }
const spot = (deg: number, far: number): [number, number] => [100 + Math.sin((deg * Math.PI) / 180) * far, 100 - Math.cos((deg * Math.PI) / 180) * far].map((n) => Math.round(n * 10) / 10) as [number, number];
function Clock({ p }: { p: Play<Of<JamRound, 'jarum'>> }) {
  const { round: r, L, done } = p, snap = r.words ? 1 : 5;
  const [h, setH] = useState(Math.floor(r.start / 60)), [m, setM] = useState(0);
  const face = useRef<HTMLDivElement>(null), grab = useRef<'h' | 'm' | null>(null);
  const hourAt = h * 30 + m / 2, minAt = m * 6, H = spot(hourAt, 44), M = spot(minAt, 70);
  const move = (hand: 'h' | 'm', deg: number) => { if (hand === 'h') setH(Math.round((deg - m / 2 + 360) / 30) % 12); else setM((Math.round(deg / 6 / snap) * snap) % 60); p.say(null); };
  const where = (e: PointerEvent) => { const b = face.current!.getBoundingClientRect(); return [((e.clientX - b.left) / b.width) * 200, ((e.clientY - b.top) / b.height) * 200]; };
  const down = (e: PointerEvent<HTMLDivElement>) => { if (done) return; const [x, y] = where(e), far = (q: [number, number]) => Math.hypot(q[0] - x, q[1] - y); grab.current = far(H) < far(M) ? 'h' : 'm'; e.currentTarget.setPointerCapture(e.pointerId); };
  const drag = (e: PointerEvent) => { if (!grab.current || done) return; const [x, y] = where(e); if (Math.hypot(x - 100, y - 100) > 12) move(grab.current, ((Math.atan2(x - 100, 100 - y) * 180) / Math.PI + 360) % 360); };
  const keys = (hand: 'h' | 'm') => (e: KeyboardEvent) => { const d = { ArrowUp: 1, ArrowRight: 1, ArrowDown: -1, ArrowLeft: -1 }[e.key]; if (!d || done) return; e.preventDefault(); p.say(null); if (hand === 'h') setH((h + d + 12) % 12); else setM((m + d * snap + 60) % 60); };
  const go = () => {
    if (m !== r.m) p.slip(say(`Jarum biru yang panjang tunjuk minit. Kira lima-lima dari 12 hingga ${r.m}.`, `The long blue hand shows minutes. Count in fives from 12 to ${r.m}.`));
    else if (h !== r.h % 12) p.slip(say(`Jarum merah yang pendek tunjuk jam. Cari ${r.h}.`, `The short red hand shows the hour. Find ${r.h}.`));
    else { const w = timeWords(r.h, r.m); p.win({ ms: `Betul! ${digital(r.h, r.m)} ialah ${w.ms}.`, en: `Yes! ${digital(r.h, r.m)} is ${w.en}.` }); }
  };
  const knob = (hand: 'h' | 'm', at: [number, number], now: number, max: number, name: string, text: string) => <div className={`t2-knob t2-${hand}`} data-hand={hand} role="slider" tabIndex={done ? -1 : 0} aria-label={name} aria-valuemin={0} aria-valuemax={max} aria-valuenow={now} aria-valuetext={text} style={{ left: `${at[0] / 2}%`, top: `${at[1] / 2}%` }} onKeyDown={keys(hand)} />;
  return <>
    <p className="kc-order"><b className={r.words ? 't2-small' : undefined}>{r.words ? timeWords(r.h, r.m)[p.lang] : digital(r.h, r.m)}</b></p>
    <div ref={face} className="t2-clock" data-h={h} data-m={m} onPointerDown={down} onPointerMove={drag} onPointerUp={() => { grab.current = null; }} onPointerCancel={() => { grab.current = null; }}>
      <svg viewBox="0 0 200 200" aria-hidden="true"><circle cx="100" cy="100" r="97" fill="#6e3a22" /><circle cx="100" cy="100" r="84" fill="#fff" />
        {range(0, 11).map((n) => { const [a, b] = spot(n * 30, 90.5), [x, y] = spot(n * 30, 62); return <g key={n}><text x={a} y={b + 3.5} textAnchor="middle" fontSize="10" fontWeight="800" fill="#ffd45c">{n * 5}</text><text x={x} y={y + 6} textAnchor="middle" fontSize="17" fontWeight="800" fill="#3b1d12">{n || 12}</text></g>; })}
        {range(0, 59).map((n) => { const [a, b] = spot(n * 6, 83), [x, y] = spot(n * 6, n % 5 ? 80 : 76); return <path key={n} d={`M${a} ${b}L${x} ${y}`} stroke="#a07a68" strokeWidth={n % 5 ? 1 : 2.5} />; })}
        <path d={`M100 100L${M[0]} ${M[1]}`} stroke="#1f5f8a" strokeWidth="6" strokeLinecap="round" /><path d={`M100 100L${H[0]} ${H[1]}`} stroke="#c2325a" strokeWidth="9" strokeLinecap="round" /><circle cx="100" cy="100" r="7" fill="#3b1d12" /></svg>
      {knob('m', M, m, 59, L('Jarum minit', 'Minute hand'), L(`${m} minit`, `${m} minutes`))}{knob('h', H, h, 11, L('Jarum jam', 'Hour hand'), String(h || 12))}
    </div>
    {!done && <button type="button" className="kc-go" onClick={go}>{L('Bunyikan loceng', 'Ring the bell')}</button>}
  </>;
}
function Machine({ p }: { p: Play<Of<JamRound, 'tukar'>> }) {
  const { round: r, L, done } = p, [n, setN] = useState(0), each = r.unit === 'jam' ? 60 : 24, total = each * r.n;
  const small = bi(r.unit === 'jam' ? 'minit' : 'jam', r.unit === 'jam' ? 'minutes' : 'hours'), one = r.unit === 'jam' ? bi('jam', 'hour') : bi('hari', 'day');
  const sum = `${Array(r.n).fill(each).join(' + ')} = ${total}`;
  return <>
    <button type="button" className="t2-crank" disabled={n >= r.n} aria-label={L(`Putar satu ${one.ms}`, `Turn one ${one.en}`)} onClick={() => { setN(n + 1); p.say(n + 1 === r.n ? say(`Cukup ${r.n} pusingan. Campurkan semuanya!`, `That is ${r.n} turns. Add them all up!`) : null); }}>
      <svg viewBox="0 0 100 100" aria-hidden="true" style={{ transform: `rotate(${n * 360}deg)` }}><circle cx="50" cy="50" r="46" fill="#c2325a" /><circle cx="50" cy="50" r="33" fill="#ffd45c" /><path d="M50 50V10" stroke="#5a3020" strokeWidth="9" strokeLinecap="round" /><circle cx="50" cy="12" r="10" fill="#5a3020" /><circle cx="50" cy="50" r="9" fill="#5a3020" /></svg>
    </button>
    <div className="t2-turns">{range(1, r.n).map((i) => <span key={i} className={i <= n ? 't2-pop' : undefined}>{i <= n ? <><small>{L(`1 ${one.ms}`, `1 ${one.en}`)}</small><b>{each}</b><small>{small[p.lang]}</small></> : '?'}</span>)}</div>
    {n >= r.n && !done && <Pad digits={3} L={L} onOk={(x) => (x === total ? p.win({ ms: `${sum} ${small.ms}`, en: `${sum} ${small.en}` }) : p.slip(say(`Tambah satu demi satu: ${each}, ${each * 2}…`, `Add one at a time: ${each}, ${each * 2}…`)))} />}
  </>;
}

// ---- Dapur Sukat ----
export const dapurAsk = (r: DapurRound): Bi => (r.kind === 'sort' ? r.ask : r.kind === 'panjang' ? say(`Tarik coklat hingga ${r.n} cm.`, `Pull the chocolate to ${r.n} cm.`) : r.kind === 'jisim' ? say(`Letak pemberat hingga jarum tunjuk ${r.n} g.`, `Add scoops until the needle shows ${r.n} g.`) : say(`Isi jag hingga ${r.n} ml.`, `Fill the jug to ${r.n} ml.`));
export function DapurBoard({ p }: { p: Play<DapurRound> }) { return p.round.kind === 'sort' ? <SortBoard p={p as Play<Of<DapurRound, 'sort'>>} /> : <Measure p={p as Play<Exclude<DapurRound, { kind: 'sort' }>>} />; }
function Measure({ p }: { p: Play<Exclude<DapurRound, { kind: 'sort' }>> }) {
  const { round: r, L, done } = p, [n, setN] = useState(0), [pan, setPan] = useState<number[]>([]);
  const mass = pan.reduce((a, b) => a + b, 0), now = r.kind === 'jisim' ? mass : n, unit = { panjang: 'cm', jisim: 'g', isipadu: 'ml' }[r.kind];
  const add = (g: number) => { if (done) return; if (mass + g > 1000) { p.say(say('Penimbang ini sampai 1000 g sahaja.', 'This scale only goes up to 1000 g.')); return; } p.say(null); setPan([...pan, g].sort((a, b) => b - a)); };
  const { item } = useCarry((id, zone) => { if (zone === 'dulang') add(+id); }, { onTap: (id) => add(+id) });
  const set = (x: number) => { setN(x); p.say(null); };
  const go = () => {
    if (now === r.n) p.win(r.kind === 'jisim' ? bi(`${pan.join(' + ')} = ${r.n} g`, `${pan.join(' + ')} = ${r.n} g`) : say(`Tepat ${r.n} ${unit}!`, `Exactly ${r.n} ${unit}!`));
    else p.slip(now > r.n ? say(`Terlebih! Cari tanda ${r.n} ${unit}.`, `Too much! Find the ${r.n} ${unit} mark.`) : say(`Belum sampai. Cari tanda ${r.n} ${unit}.`, `Not there yet. Find the ${r.n} ${unit} mark.`));
  };
  return <>
    {r.kind === 'panjang' && <Pull value={n} max={16} onChange={set} disabled={done} label={L('Panjang coklat', 'Length of the chocolate')} text={`${n} cm`} className="t2-ruler"><u />{range(0, 16).map((x) => <em key={x} style={{ left: `${(x / 16) * 100}%` }}>{x}</em>)}</Pull>}
    {r.kind === 'isipadu' && <div className="t2-jugbox"><Pull upright value={n} max={1000} step={50} onChange={set} disabled={done} label={L('Paras susu', 'Milk level')} text={`${n} ml`} className="t2-jug"><u />{range(0, 10).map((x) => <em key={x} style={{ bottom: `${x * 10}%` }}>{x ? `${x * 100}` : '0'}</em>)}</Pull></div>}
    {r.kind === 'jisim' && <><div className="t2-scale"><div className="t2-pan" data-zone="dulang">{pan.map((g, i) => <button key={i} type="button" disabled={done} data-g={g} aria-label={L(`Keluarkan ${g} g`, `Take out ${g} g`)} onClick={() => { p.say(null); setPan(pan.filter((_, k) => k !== i)); }}>{g}</button>)}</div>
      <svg viewBox="0 0 200 116" role="img" aria-label={L(`Jarum menunjuk ${mass} g`, `The needle shows ${mass} g`)}><path d="M3 116V104a97 97 0 0 1 194 0v12z" fill="#fff" stroke="#1f5f8a" strokeWidth="6" />{range(0, 20).map((x) => { const a = ((x * 9 - 90) * Math.PI) / 180, s = Math.sin(a), c = Math.cos(a), R = (v: number) => Math.round(v * 10) / 10, big = x % 2 === 0; return <g key={x}><path d={`M${R(100 + s * 90)} ${R(102 - c * 90)}L${R(100 + s * (big ? 81 : 85))} ${R(102 - c * (big ? 81 : 85))}`} stroke="#3b1d12" strokeWidth={big ? 2.5 : 1.5} />{big && <text x={R(100 + s * 67)} y={R(105 - c * 67)} fontSize="9.5" fontWeight="800" textAnchor="middle" fill="#3b1d12">{x * 50}</text>}</g>; })}<g className="t2-needle" style={{ transform: `rotate(${mass * 0.18 - 90}deg)` }}><path d="M100 102V26" stroke="#c2325a" strokeWidth="4" strokeLinecap="round" /></g><circle cx="100" cy="102" r="7" fill="#c2325a" /></svg></div>
      {!done && <div className="t2-tray t2-scoops">{SCOOPS.map((g) => <button key={g} {...item(String(g))} data-g={g}>{g} g</button>)}</div>}</>}
    {!done && <button type="button" className="kc-go" disabled={!now} onClick={go}>{L('Siap sukat', 'Measured!')}</button>}
  </>;
}

// ---- Bilik Kotak ----
const face = '#ffcf8a', fold = '#8a4a2b', F = { fill: face, stroke: fold, strokeWidth: 2.5, strokeLinejoin: 'round' as const };
const nets: Record<Solid, ReactNode> = {
  kubus: <path {...F} d="M60 6h30v30H60zM30 36h30v30H30zM60 36h30v30H60zM90 36h30v30H90zM120 36h30v30h-30zM60 66h30v30H60z" />,
  kuboid: <path {...F} d="M44 4h50v20H44zM44 24h50v28H44zM24 24h20v28H24zM94 24h20v28H94zM44 52h50v20H44zM44 72h50v28H44z" />,
  piramid: <path {...F} d="M66 34h36v36H66zM66 34L84 4l18 30zM66 70l18 30 18-30zM66 34L36 52l30 18zM102 34l30 18-30 18z" />,
  silinder: <g {...F}><rect x="34" y="32" width="100" height="40" /><circle cx="84" cy="17" r="15" /><circle cx="84" cy="87" r="15" /></g>,
  kon: <g {...F}><path d="M84 6L42 58a66 66 0 0 0 84 0z" /><circle cx="84" cy="87" r="15" /></g>,
};
const stamps: Record<Flat, ReactNode> = { sama: <rect x="54" y="22" width="56" height="56" rx="2" />, tepat: <rect x="38" y="28" width="90" height="44" rx="2" />, tiga: <path d="M83 16l36 66H47z" />, bulat: <circle cx="83" cy="50" r="32" /> };
const band = { sama: bi('segi empat sama: 4 sisi sama panjang', 'a square: 4 equal sides'), tepat: bi('segi empat tepat: 2 sisi panjang, 2 sisi pendek', 'a rectangle: 2 long sides, 2 short sides'), tiga: bi('segi tiga: 3 sisi', 'a triangle: 3 sides') };
export const kotakAsk = (r: KotakRound): Bi => (r.kind === 'sort' ? r.ask : r.kind === 'bentangan' ? say('Lipat bentangan ini. Bentuk 3D mana yang jadi?', 'Fold this net. Which 3D shape does it make?') : r.kind === 'cap' ? say('Bentuk 3D mana boleh buat cap ini?', 'Which 3D shape can make this stamp?') : { ms: `Ketik paku untuk buat ${band[r.shape].ms}.`, en: `Tap the pegs to make ${band[r.shape].en}.` });
export function KotakBoard({ p }: { p: Play<KotakRound> }) {
  const r = p.round;
  if (r.kind === 'sort') return <SortBoard p={p as Play<Of<KotakRound, 'sort'>>} />;
  if (r.kind === 'papan') return <Pegs p={p as Play<Of<KotakRound, 'papan'>>} />;
  return <Fold3D p={p as Play<Of<KotakRound, 'bentangan' | 'cap'>>} />;
}
function Fold3D({ p }: { p: Play<Of<KotakRound, 'bentangan' | 'cap'>> }) {
  const { round: r, lang, done, L } = p, net = r.kind === 'bentangan', right = net ? r.solid : r.answer;
  const { item, here } = useCarry((id, zone) => {
    if (zone !== 'meja' || done) return;
    const s = solids[id as Solid], w = solids[right];
    if (id === right) p.win(net ? say(`Betul, itu bentangan ${w.name.ms.toLowerCase()}!`, `Yes, that is the net of a ${w.name.en.toLowerCase()}!`) : say(`Tapak ${w.name.ms.toLowerCase()} ada bentuk ini.`, `A ${w.name.en.toLowerCase()} has this shape on it.`));
    else { const f = (k: 'ms' | 'en') => s.faces.map((x) => flats[x][k]).join(k === 'ms' ? ' dan ' : ' and '); p.slip(say(`${s.name.ms} ada ${f('ms')}. Lihat semula bentuk ini.`, `A ${s.name.en.toLowerCase()} has: ${f('en')}. Look again.`)); }
  });
  return <>
    <div className="t2-net" data-zone="meja" data-stamp={net ? undefined : true}>{done ? <Icon id={`b-${right}`} className="t2-folded" /> : <svg viewBox="0 0 168 104" aria-hidden="true">{r.kind === 'bentangan' ? nets[r.solid] : <g fill="#c2325a">{stamps[r.face]}</g>}</svg>}{here('meja', L('Letak di sini', 'Put it here'))}</div>
    {!done && <div className="t2-tray">{r.choices.map((s) => <button key={s} {...item(s)}><Icon id={`b-${s}`} /><span>{solids[s].name[lang]}</span></button>)}</div>}
  </>;
}
function Pegs({ p }: { p: Play<Of<KotakRound, 'papan'>> }) {
  const { round: r, L, done } = p, [on, setOn] = useState<Peg[]>([]);
  const mid = [0, 1].map((k) => on.reduce((a, q) => a + q[k], 0) / (on.length || 1));
  const loop = [...on].sort((a, b) => Math.atan2(a[1] - mid[1], a[0] - mid[0]) - Math.atan2(b[1] - mid[1], b[0] - mid[0]));
  const toggle = (x: number, y: number) => { p.say(null); setOn(on.some((q) => q[0] === x && q[1] === y) ? on.filter((q) => q[0] !== x || q[1] !== y) : [...on, [x, y]]); };
  const go = () => {
    const got = bandShape(loop), f = band[r.shape];
    if (got === r.shape) p.win({ ms: `Betul, ${f.ms}!`, en: `Yes, ${f.en}!` });
    else if (r.shape === 'tiga') p.slip(say('Segi tiga ada 3 bucu sahaja. Pilih 3 paku yang tidak segaris.', 'A triangle has just 3 corners. Pick 3 pegs that are not in one line.'));
    else if (got === 'sama') p.slip(say('Semua sisi sama panjang. Jadikan dua sisi lebih panjang.', 'All sides are equal. Make two sides longer.'));
    else if (got === 'tepat') p.slip(say('Dua sisi lebih panjang. Kira jarak supaya semua sama.', 'Two sides are longer. Count so that all sides match.'));
    else p.slip(say('Perlu 4 bucu, dan setiap bucu seperti penjuru buku.', 'It needs 4 corners, each like the corner of a book.'));
  };
  return <>
    <div className="t2-pegs"><svg viewBox="0 0 100 100" aria-hidden="true">{loop.length > 1 && <polygon points={loop.map((q) => `${10 + q[0] * 20},${10 + q[1] * 20}`).join(' ')} fill="#f47c98" fillOpacity=".55" stroke="#c2325a" strokeWidth="3" strokeLinejoin="round" />}</svg>
      {range(0, 24).map((i) => { const x = i % 5, y = Math.floor(i / 5), lit = on.some((q) => q[0] === x && q[1] === y); return <button key={i} type="button" data-peg={`${x},${y}`} disabled={done} aria-pressed={lit} aria-label={L(`Paku baris ${y + 1}, lajur ${x + 1}`, `Peg row ${y + 1}, column ${x + 1}`)} onClick={() => toggle(x, y)}><i /></button>; })}</div>
    {!done && <button type="button" className="kc-go" disabled={on.length < 3} onClick={go}>{L('Siap', 'Done')}</button>}
  </>;
}

// ---- Papan Carta ----
export const cartaAsk = (r: CartaRound): Bi => {
  const f = (i: number, k: 'ms' | 'en') => flavours[i].name[k].toLowerCase();
  if (r.kind === 'kumpul') return say('Susun coklat ikut perisa. Satu lajur, satu perisa.', 'Sort the chocolates by flavour. One column for each.');
  if (r.kind === 'bina') return say('Tarik setiap palang supaya sama dengan jadual.', 'Pull each bar to match the table.');
  if (r.kind === 'baca') return r.q === 'banyak' ? say('Ketik perisa yang paling banyak.', 'Tap the flavour with the most.') : r.q === 'sikit' ? say('Ketik perisa yang paling sedikit.', 'Tap the flavour with the fewest.') : say(`Ketik perisa yang ada ${r.data[r.answer]} kotak.`, `Tap the flavour with ${r.data[r.answer]} boxes.`);
  return r.q === 'satu' ? say(`Berapa kotak ${f(r.i, 'ms')}?`, `How many boxes of ${f(r.i, 'en')}?`) : r.q === 'beza' ? say(`Berapa lebih banyak ${f(r.i, 'ms')} daripada ${f(r.j, 'ms')}?`, `How many more ${f(r.i, 'en')} than ${f(r.j, 'en')}?`) : say(`Berapa kotak ${f(r.i, 'ms')} dan ${f(r.j, 'ms')} semuanya?`, `How many boxes of ${f(r.i, 'en')} and ${f(r.j, 'en')} altogether?`);
};
export function CartaBoard({ p }: { p: Play<CartaRound> }) {
  const r = p.round;
  return r.kind === 'kumpul' ? <Pile p={p as Play<Of<CartaRound, 'kumpul'>>} /> : r.kind === 'bina' ? <Build p={p as Play<Of<CartaRound, 'bina'>>} /> : <Read p={p as Play<Of<CartaRound, 'baca' | 'berapa'>>} />;
}
const Axis = () => <div className="t2-axis" aria-hidden="true">{range(0, 8).map((n) => <i key={n} style={{ bottom: `${n * 12.5}%` }}>{n}</i>)}</div>;
function Pile({ p }: { p: Play<Of<CartaRound, 'kumpul'>> }) {
  const { round: r, lang, L, done } = p, [out, setOut] = useState<number[]>([]);
  const { item, here } = useCarry((id, zone) => {
    const i = +id, f = r.pile[i];
    if (out.includes(i)) return;
    if (f !== +zone) { p.slip(say(`Itu perisa ${flavours[f].name.ms.toLowerCase()}. Cari lajurnya.`, `That one is ${flavours[f].name.en.toLowerCase()}. Find its column.`)); return; }
    const now = [...out, i]; setOut(now); p.say(null);
    if (now.length === r.pile.length) { const t = (k: 'ms' | 'en') => flavours.map((x, j) => `${x.name[k]} ${r.pile.filter((y) => y === j).length}`).join(', '); p.win({ ms: `Carta siap! ${t('ms')}.`, en: `The chart is ready! ${t('en')}.` }); }
  });
  const count = (f: number) => out.filter((i) => r.pile[i] === f).length;
  return <>
    <div className="t2-chart" data-short><div className="t2-cols">{flavours.map((f, i) => <div key={f.id} className="t2-colbox" data-zone={i} style={css({ '--c': f.colour })}><span className="t2-stack">{range(1, count(i)).map((n) => <i key={n} />)}</span><b>{f.name[lang]}{done && ` · ${count(i)}`}</b>{here(String(i), L(`Letak di ${f.name.ms}`, `Put it in ${f.name.en}`))}</div>)}</div></div>
    {!done && <div className="t2-tray t2-chocs">{r.pile.map((f, i) => !out.includes(i) && <button key={i} {...item(String(i))} aria-label={flavours[f].name[lang]} style={css({ '--c': flavours[f].colour })}><i /><span>{flavours[f].name[lang]}</span></button>)}</div>}
  </>;
}
function Read({ p }: { p: Play<Of<CartaRound, 'baca' | 'berapa'>> }) {
  const { round: r, lang, L, done } = p, d = r.data;
  const pick = (i: number) => { if (r.kind !== 'baca') return; if (i === r.answer) p.win(say(`Betul! ${flavours[i].name.ms}: ${d[i]} kotak.`, `Yes! ${flavours[i].name.en}: ${d[i]} boxes.`)); else p.slip(r.q === 'siapa' ? say(`Cari ${d[r.answer]} di tepi, kemudian lihat ke kanan.`, `Find ${d[r.answer]} on the side, then look across.`) : r.q === 'banyak' ? say('Paling banyak ialah palang yang paling tinggi.', 'The most is the tallest bar.') : say('Paling sedikit ialah palang yang paling rendah.', 'The fewest is the shortest bar.')); };
  const sum = r.kind === 'berapa' ? (r.q === 'satu' ? `${flavours[r.i].name[lang]}: ${r.answer}` : `${d[r.i]} ${r.q === 'beza' ? '−' : '+'} ${d[r.j]} = ${r.answer}`) : '';
  return <>
    <div className="t2-chart"><Axis /><div className="t2-cols">{flavours.map((f, i) => { const inner = <><span className="t2-rise" style={{ height: `${d[i] * 12.5}%` }} /><b>{f.name[lang]}</b></>, look = { className: `t2-colbox${r.kind === 'berapa' && (i === r.i || i === r.j) ? ' t2-asked' : ''}`, style: css({ '--c': f.colour }) };
      return r.kind === 'baca' ? <button key={f.id} type="button" data-bar={i} disabled={done} {...look} aria-label={L(`${f.name.ms}, ${d[i]} kotak`, `${f.name.en}, ${d[i]} boxes`)} onClick={() => pick(i)}>{inner}</button> : <div key={f.id} role="img" aria-label={L(`${f.name.ms}, ${d[i]} kotak`, `${f.name.en}, ${d[i]} boxes`)} {...look}>{inner}</div>; })}</div></div>
    {r.kind === 'berapa' && !done && <Pad digits={2} L={L} onOk={(n) => (n === r.answer ? p.win(bi(sum, sum)) : p.slip(r.q === 'satu' ? say('Lihat hujung atas palang, kemudian baca nombor di tepi.', 'Look at the top of the bar, then read the number on the side.') : r.q === 'beza' ? say(`Baca kedua-dua palang, kemudian tolak.`, 'Read both bars, then subtract.') : say('Baca kedua-dua palang, kemudian tambah.', 'Read both bars, then add.')))} />}
  </>;
}
function Build({ p }: { p: Play<Of<CartaRound, 'bina'>> }) {
  const { round: r, lang, L, done } = p, [v, setV] = useState([0, 0, 0, 0]);
  const go = () => { const i = r.data.findIndex((n, k) => n !== v[k]); if (i < 0) p.win(say('Palang sama dengan jadual. Kemas!', 'The bars match the table. Neat!')); else p.slip(say(`Lihat ${flavours[i].name.ms.toLowerCase()}: jadual kata ${r.data[i]}.`, `Check ${flavours[i].name.en.toLowerCase()}: the table says ${r.data[i]}.`)); };
  return <>
    <table className="t2-table"><tbody><tr>{flavours.map((f) => <th key={f.id} scope="col">{f.name[lang]}</th>)}</tr><tr>{r.data.map((n, i) => <td key={i}>{n}</td>)}</tr></tbody></table>
    <div className="t2-chart"><Axis /><div className="t2-cols">{flavours.map((f, i) => <div key={f.id} className="t2-colbox" style={css({ '--c': f.colour })}><Pull upright value={v[i]} max={8} onChange={(n) => { setV(v.map((o, k) => (k === i ? n : o))); p.say(null); }} disabled={done} label={f.name[lang]} text={L(`${v[i]} kotak`, `${v[i]} boxes`)} className="t2-riser"><span className="t2-rise" style={{ height: `${v[i] * 12.5}%` }} /></Pull><b>{f.name[lang]}</b></div>)}</div></div>
    {!done && <button type="button" className="kc-go" onClick={go}>{L('Siap', 'Done')}</button>}
  </>;
}

// ---- Kedai Coklat ----
export const kedaiAsk = (r: KedaiRound): Bi => r.ask;
export function KedaiBoard({ p }: { p: Play<KedaiRound> }) {
  const { round: r, L, done } = p, [paid, setPaid] = useState<number[]>([]);
  const total = paid.reduce((a, b) => a + b, 0), shown = r.sum === rm(r.total) ? r.sum : `${r.sum} = ${rm(r.total)}`;
  const add = (n: number) => { if (done) return; if (paid.length >= 16) { p.say(say('Kaunter sudah penuh. Guna wang yang lebih besar.', 'The counter is full. Use bigger money.')); return; } p.say(null); setPaid([...paid, n].sort((a, b) => b - a)); };
  const { item } = useCarry((id, zone) => { if (zone === 'kaunter') add(+id); }, { onTap: (id) => add(+id) });
  const go = () => (total === r.total ? p.win(bi(shown, shown)) : p.slip(total > r.total ? say(`${rm(total)} terlebih. Ketik wang untuk ambil semula.`, `${rm(total)} is too much. Tap money to take it back.`) : say(`${rm(total)} belum cukup. Kira semula: ${r.sum}.`, `${rm(total)} is not enough. Work it out again: ${r.sum}.`)));
  const cash = (n: number) => ({ 'data-sen': n, 'data-coin': n < 100 || undefined });
  return <>
    <p className="kc-order"><b className="t2-small">{r.sum}</b></p>
    <div className="t2-counter" data-zone="kaunter"><div>{paid.map((n, i) => <button key={i} type="button" {...cash(n)} disabled={done} aria-label={L(`Ambil semula ${rm(n)}`, `Take back ${rm(n)}`)} onClick={() => { p.say(null); setPaid(paid.filter((_, k) => k !== i)); }}>{rm(n)}</button>)}</div><output>{L('Di kaunter', 'On the counter')}: <b>{rm(total)}</b></output></div>
    {!done && <><div className="t2-tray t2-cash">{MONEY.map((n) => <button key={n} {...item(String(n))} {...cash(n)} aria-label={L(`Letak ${rm(n)}`, `Put down ${rm(n)}`)}>{rm(n)}</button>)}</div>
    <button type="button" className="kc-go" disabled={!total} onClick={go}>{L('Serah wang', 'Hand it over')}</button></>}
  </>;
}
