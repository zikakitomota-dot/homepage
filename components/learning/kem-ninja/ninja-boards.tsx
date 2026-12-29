'use client';

// The hands-on boards of Kem Ninja.
import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react';
import type { GiveRound, JarRound, PackRound, SpotRound, StoryRound, WipeRound } from '@/lib/learning/act-rounds';
import { EMERGENCY, moveNames, ninjas, supports, tempoNames, walk, type ApiRound, type BackRound, type BodyPart, type BolaRound, type BreathRound, type CallRound, type ClockRound, type Contact, type ContactRound, type DanceRound, type HartaRound, type HatiRound, type ImbangRound, type JagaRound, type JumpRound, type LompatRound, type MapRound, type Move, type NinjaId, type PatternRound, type PoseId, type PulseRound, type RehatRound, type RentakRound, type SihatRound, type StorRound, type SupportRound, type TempoRound, type ThrowRound } from '@/lib/learning/kem-ninja';
import { bi, type Bi } from '@/lib/learning/lang';
import type { OrderRound, SortRound } from '@/lib/learning/play-rounds';
import { GiveBoard, JarBoard, PackBoard, SpotBoard, StoryBoard, WipeBoard, type Face } from '../tahun-2/act-boards';
import { Icon } from '../tahun-2/icons';
import { Pad, Pull, useCarry, type Play } from '../tahun-2/play';
import { Choose, OrderBoard, SortBoard } from '../tahun-2/shared-boards';
import { Ninja, NinjaFace, Pose, poses } from './ninja-art';

export type CampRound = StorRound | ApiRound | LompatRound | ImbangRound | BolaRound | RentakRound | HartaRound | RehatRound | HatiRound | SihatRound | JagaRound;
type Of<K extends CampRound['kind']> = Extract<CampRound, { kind: K }>;
const face: Face = (who, mood) => <Ninja who={who as NinjaId} mood={mood} />;
const css = (vars: Record<string, string | number>) => vars as CSSProperties;

export function ninjaAsk(r: CampRound): Bi {
  switch (r.kind) {
    case 'nadi': return bi(`${r.story.ms} Yang mana jantungnya?`, `${r.story.en} Which heart is it?`);
    case 'lompat': return bi('Tarik untuk bengkokkan lutut. Lompat ke batu yang berbendera!', 'Pull to bend the knees. Jump to the stone with the flag!');
    case 'tapak': return bi('Ketik setiap bahagian badan yang menyokong di tanah.', 'Tap every body part that holds the ninja up on the ground.');
    case 'baling': return bi('Tarik untuk kumpul daya. Kemudian baling ke gelung.', 'Pull to gather force. Then throw into the hoop.');
    case 'tempo': return bi('Tetapkan rentak gendang yang sesuai dengan gerakan ini.', 'Set the drum to a beat that suits this move.');
    case 'corak': return bi('Gerakan apa yang hilang? Lengkapkan corak.', 'Which move is missing? Complete the pattern.');
    case 'reka': return bi('Cipta tarian kamu: pilih 4 gerakan, kemudian ikut rentak.', 'Make your own dance: pick 4 moves, then follow the beat.');
    case 'arah': return r.choices ? bi('Ninja memandang pukul 12. Harta di arah pukul berapa?', 'The ninja faces 12. At what o’clock is the treasure?') : bi(`Harta di arah pukul ${r.hour}! Ketik batu itu.`, `Treasure at ${r.hour} o’clock! Tap that stone.`);
    case 'peta': return bi('Ikut arahan dari tempat ninja. Ketik petak harta.', 'Follow the clues from the ninja. Tap the treasure square.');
    case 'postur': return r.how === 'duduk' ? bi(`${ninjas[r.who].ms} duduk membongkok. Tarik supaya belakangnya tegak.`, `${ninjas[r.who].en} is slouching. Pull until that back is straight.`) : bi(`${ninjas[r.who].ms} berdiri membongkok. Tarik supaya badannya tegak.`, `${ninjas[r.who].en} stands bent over. Pull until that body is straight.`);
    case 'nafas': return bi('Tarik teratai naik sambil tarik nafas. Perlahan-lahan…', 'Pull the lily up as you breathe in. Nice and slow…');
    case 'telefon': return bi('Ini telefon mainan. Dail nombor kecemasan!', 'This is a toy phone. Dial the emergency number!');
    default: return r.ask;
  }
}
export function NinjaBoard({ p }: { p: Play<CampRound> }): ReactNode {
  const as = <K extends CampRound['kind']>() => p as unknown as Play<Of<K>>;
  switch (p.round.kind) {
    case 'kisah': return <StoryBoard p={p as unknown as Play<StoryRound>} face={face} pose={(id) => <Pose id={id as PoseId} who={(p.round as StoryRound).who as NinjaId} ground />} />;
    case 'spot': return <SpotBoard p={p as unknown as Play<SpotRound>} />;
    case 'pack': return <PackBoard p={p as unknown as Play<PackRound>} />;
    case 'lap': return <WipeBoard p={p as unknown as Play<WipeRound>} />;
    case 'beri': return <GiveBoard p={p as unknown as Play<GiveRound>} face={face} />;
    case 'balang': return <JarBoard p={p as unknown as Play<JarRound>} />;
    case 'sort': return <SortBoard p={p as unknown as Play<SortRound>} />;
    case 'order': return <OrderBoard p={p as unknown as Play<OrderRound>} />;
    case 'nadi': return <Pulse p={as<'nadi'>()} />;
    case 'lompat': return <Jump p={as<'lompat'>()} />;
    case 'tapak': return <Support p={as<'tapak'>()} />;
    case 'baling': return <Throw p={as<'baling'>()} />;
    case 'kontak': return <Touch p={as<'kontak'>()} />;
    case 'tempo': return <Tempo p={as<'tempo'>()} />;
    case 'corak': return <Pattern p={as<'corak'>()} />;
    case 'reka': return <Dance p={as<'reka'>()} />;
    case 'arah': return <Clock p={as<'arah'>()} />;
    case 'peta': return <Map p={as<'peta'>()} />;
    case 'postur': return <Back p={as<'postur'>()} />;
    case 'nafas': return <Breath p={as<'nafas'>()} />;
    case 'telefon': return <Call p={as<'telefon'>()} />;
  }
}
/** Shown when a round invites the child to move for real. */
const Safe = ({ L }: { L: Play<unknown>['L'] }) => <p className="t2-safe">{L('Mahu cuba betul-betul? Lapangkan ruang, dan ajak orang dewasa.', 'Want to try it for real? Clear some space and ask a grown-up.')}</p>;

/** Two beating hearts. The drawn line shows the same thing for anyone who has turned movement off. */
function Pulse({ p }: { p: Play<PulseRound> }) {
  const { round: r, L, done } = p, right = r.fast ? 'cepat' : 'perlahan', order = r.left === 'cepat' ? (['cepat', 'perlahan'] as const) : (['perlahan', 'cepat'] as const);
  const wave = (n: number) => `M0 20${Array.from({ length: n }, (_, i) => { const x = ((i + 0.5) * 120) / n; return `L${x - 6} 20L${x - 2} 4L${x + 2} 34L${x + 6} 20`; }).join('')}L120 20`;
  return <>
    <div className="t2-solo"><Ninja who={r.who} mood={done ? 'gembira' : 'biasa'} /></div>
    <Choose list={order} right={right} done={done} className="t2-pulse" label={(x) => (x === 'cepat' ? L('Jantung yang laju', 'The fast heart') : L('Jantung yang perlahan', 'The slow heart'))} face={(x) => <><Icon id="hati" className={`t2-beat-${x}`} /><svg viewBox="0 0 120 38" aria-hidden="true"><path d={wave(x === 'cepat' ? 7 : 3)} fill="none" stroke="#b5301f" strokeWidth="3" strokeLinejoin="round" /></svg></>}
      onRight={() => p.win(r.fact)} onWrong={() => p.slip(r.fast ? bi('Selepas bergerak aktif, jantung bekerja lebih kuat. Cari yang laju.', 'After being active the heart works harder. Find the fast one.') : bi('Badan sedang berehat. Cari yang tenang.', 'The body is resting. Find the calm one.'))} />
  </>;
}

/** Bend the knees more to jump farther. */
function Jump({ p }: { p: Play<JumpRound> }) {
  const { round: r, L, done } = p, [bend, setBend] = useState(0), [at, setAt] = useState(0);
  const go = () => { setAt(bend); if (bend === r.stone) p.win(r.fact); else p.slip(bend < r.stone ? bi('Terlalu dekat! Bengkokkan lutut lebih dalam.', 'Too short! Bend your knees deeper.') : bi('Terlalu jauh! Bengkokkan kurang sedikit.', 'Too far! Bend a little less.')); };
  return <>
    <div className="t2-stones" style={css({ '--at': at })} data-done={done || undefined}>
      {[0, 1, 2, 3, 4, 5].map((n) => <i key={n} data-goal={n === r.stone || undefined}>{n === r.stone && <Icon id="flag" />}<b>{n || ''}</b></i>)}
      <div key={at} data-jumped={at || undefined}><span style={{ transform: at ? undefined : `scale(${1 + bend * 0.03},${1 - bend * 0.07})` }}><Pose id={done ? 'cangkung' : bend && !at ? 'cangkung' : 'tegak'} /></span></div>
    </div>
    <Pull value={bend} max={5} onChange={(n) => { setBend(n); setAt(0); p.say(null); }} disabled={done} label={L('Bengkokkan lutut', 'Bend the knees')} text={String(bend)} className="t2-power"><output>{L('Lutut', 'Knees')}: {bend}</output></Pull>
    {done ? <Safe L={L} /> : <button type="button" className="kc-go" disabled={!bend} onClick={go}>{L('Lompat!', 'Jump!')}</button>}
  </>;
}

const PARTS: Record<BodyPart, { at: 'hl' | 'hr' | 'fl' | 'fr' | 'hip'; name: Bi }> = { tanganKiri: { at: 'hl', name: bi('satu tangan', 'one hand') }, tanganKanan: { at: 'hr', name: bi('tangan sebelah lagi', 'the other hand') }, kakiKiri: { at: 'fl', name: bi('satu kaki', 'one foot') }, kakiKanan: { at: 'fr', name: bi('kaki sebelah lagi', 'the other foot') }, punggung: { at: 'hip', name: bi('punggung', 'bottom') } };
function Support({ p }: { p: Play<SupportRound> }) {
  const { round: r, L, lang, done } = p, [hit, setHit] = useState<BodyPart[]>([]), need = supports[r.pose]!;
  const tap = (x: BodyPart) => { if (!need.includes(x)) { p.slip(bi('Bahagian itu di udara. Lihat garisan tanah.', 'That part is in the air. Look at the ground line.')); return; } const now = [...hit, x]; setHit(now); if (now.length === need.length) p.win(r.fact); else p.say(null); };
  return <>
    <div className="t2-figure"><Pose id={r.pose} ground />{(Object.keys(PARTS) as BodyPart[]).map((x) => { const [a, b] = poses[r.pose][PARTS[x].at]; return <button key={x} type="button" data-part={x} aria-label={PARTS[x].name[lang]} aria-pressed={hit.includes(x)} disabled={done || hit.includes(x)} style={{ left: `${a}%`, top: `${b}%` }} onClick={() => tap(x)} />; })}</div>
    <p className="t2-count">{L('Tapak sokongan', 'Support points')}: <b>{hit.length}</b></p>
    {done && <Safe L={L} />}
  </>;
}

/** Seen from above: more force sends the ball farther up the court. */
function Throw({ p }: { p: Play<ThrowRound> }) {
  const { round: r, L, done } = p, [force, setForce] = useState(0), [ball, setBall] = useState(0);
  const go = () => { setBall(force); if (force === r.ring) p.win(r.fact); else p.slip(force < r.ring ? bi('Bola jatuh dekat. Tambah daya!', 'The ball dropped short. More force!') : bi('Bola terlepas jauh. Kurangkan daya.', 'The ball flew past. Less force.')); };
  return <>
    <div className="t2-court" style={css({ '--ball': ball })}>{[1, 2, 3, 4, 5, 6].map((n) => <i key={n} data-goal={n === r.ring || undefined} style={css({ '--n': n })} />)}<span className="t2-ballfly" key={ball}><Icon id="bola" /></span><Ninja mood={done ? 'gembira' : 'biasa'} /></div>
    <Pull value={force} max={6} onChange={(n) => { setForce(n); setBall(0); p.say(null); }} disabled={done} label={L('Daya balingan', 'Force of the throw')} text={String(force)} className="t2-power"><output>{L('Daya', 'Force')}: {force}</output></Pull>
    {!done && <button type="button" className="kc-go" disabled={!force} onClick={go}>{L('Baling!', 'Throw!')}</button>}
  </>;
}

const SPOTS: Record<Contact, Bi> = { atas: bi('atas', 'top'), tengah: bi('tengah', 'middle'), bawah: bi('bawah', 'bottom') };
function Touch({ p }: { p: Play<ContactRound> }) {
  const { round: r, lang, L, done } = p, [no, setNo] = useState<Contact[]>([]);
  const clue: Record<Contact, Bi> = { atas: bi('Dari atas, ia akan ditolak ke bawah.', 'From the top, it gets pushed down.'), tengah: bi('Di tengah, ia bergerak lurus sahaja.', 'In the middle, it just goes straight.'), bawah: bi('Dari bawah, ia akan melambung naik.', 'From underneath, it flies up.') };
  return <div className="t2-touch" data-go={done ? r.answer : undefined}>
    <div><Icon id={r.thing} />{(Object.keys(SPOTS) as Contact[]).map((x) => <button key={x} type="button" data-touch={x} aria-label={L(`Kena di ${SPOTS[x].ms}`, `Touch the ${SPOTS[x].en}`)} disabled={done || no.includes(x)} className={no.includes(x) ? 'kc-wrong' : undefined} onClick={() => { if (x === r.answer) p.win(r.fact); else { setNo([...no, x]); p.slip(clue[x]); } }}><i /><span>{SPOTS[x][lang]}</span></button>)}</div>
  </div>;
}

function Tempo({ p }: { p: Play<TempoRound> }) {
  const { round: r, lang, L, done } = p, [t, setT] = useState<1 | 2 | 3>(r.answer === 2 ? 1 : 2);
  return <>
    <div className="t2-drumbox" data-tempo={t}><Icon id="drum" /><div><b>{r.story[lang]}</b><span aria-hidden="true">{Array.from({ length: 2 ** t }, (_, i) => <i key={i} />)}</span></div></div>
    <Pull value={t} min={1} max={3} onChange={(n) => { setT(n as 1 | 2 | 3); p.say(null); }} disabled={done} label={L('Rentak gendang', 'Drum beat')} text={tempoNames[t][lang]} className="t2-power"><output>{tempoNames[t][lang]}</output></Pull>
    {!done && <button type="button" className="kc-go" onClick={() => { if (t === r.answer) p.win(r.fact); else p.slip(t < r.answer ? bi('Terlalu perlahan untuk gerakan ini.', 'Too slow for this move.') : bi('Terlalu laju untuk gerakan ini.', 'Too fast for this move.')); }}>{L('Main gendang', 'Play the drum')}</button>}
  </>;
}

function Pattern({ p }: { p: Play<PatternRound> }) {
  const { round: r, lang, L, done } = p;
  const { item, here } = useCarry((id, zone) => { if (zone !== 'corak' || done) return; if (id === r.seq[r.gap]) p.win(r.fact); else p.slip(bi('Sebut gerakan dari mula. Bahagian mana yang berulang?', 'Say the moves from the start. Which part repeats?')); });
  const show = (m: Move) => <><Pose id={m} /><span>{moveNames[m][lang]}</span></>;
  return <>
    <ol className="t2-moves">{r.seq.map((m, i) => i === r.gap && !done ? <li key={i} data-zone="corak" data-gap="true"><b>?</b>{here('corak', L('Letak di sini', 'Put it here'))}</li> : <li key={i} className={i === r.gap ? 't2-pop' : undefined}>{show(m)}</li>)}</ol>
    {done ? <Safe L={L} /> : <div className="t2-tray t2-three t2-poses">{r.options.map((m) => <button key={m} {...item(m)}>{show(m)}</button>)}</div>}
  </>;
}

/** Pick four moves, then the drum plays them twice while the child follows. There is no wrong dance. */
function Dance({ p }: { p: Play<DanceRound> }) {
  const { round: r, lang, L, done } = p, [list, setList] = useState<Move[]>([]), [beat, setBeat] = useState(-1), latest = useRef(p);
  useEffect(() => { latest.current = p; });
  useEffect(() => { if (beat < 0) return; const t = setTimeout(() => { if (beat < 7) setBeat(beat + 1); else { setBeat(-1); latest.current.win(latest.current.round.fact); } }, 850); return () => clearTimeout(t); }, [beat]);
  const { item } = useCarry((id, zone) => { if (zone === 'tarian' && list.length < 4) setList([...list, id as Move]); }, { onTap: (id) => { if (list.length < 4) setList([...list, id as Move]); } });
  const on = beat >= 0;
  return <>
    {on && <div className="t2-solo t2-dancer" key={beat}><Pose id={list[beat % 4]} ground /></div>}
    <ol className="t2-moves t2-four" data-zone="tarian">{[0, 1, 2, 3].map((i) => <li key={i} data-now={(on && beat % 4 === i) || undefined}>{list[i] ? <button type="button" disabled={on || done} aria-label={L(`Buang ${moveNames[list[i]].ms}`, `Remove ${moveNames[list[i]].en}`)} onClick={() => setList(list.filter((_, k) => k !== i))}><Pose id={list[i]} /><span>{moveNames[list[i]][lang]}</span></button> : <b>{i + 1}</b>}</li>)}</ol>
    {!on && !done && <div className="t2-tray t2-three t2-poses">{r.cards.map((m) => <button key={m} {...item(m)} disabled={list.length === 4}><Pose id={m} /><span>{moveNames[m][lang]}</span></button>)}</div>}
    {(on || done) && <Safe L={L} />}
    {!on && !done && <button type="button" className="kc-go" disabled={list.length < 4} onClick={() => setBeat(0)}>{L('Mula menari', 'Start dancing')}</button>}
  </>;
}

const HOURS = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12];
function Clock({ p }: { p: Play<ClockRound> }) {
  const { round: r, L, done } = p;
  const spot = (h: number): CSSProperties => ({ left: `${50 + 41 * Math.sin((h * Math.PI) / 6)}%`, top: `${50 - 41 * Math.cos((h * Math.PI) / 6)}%` });
  const chest = (h: number) => (done || r.choices) && h === r.hour;
  const label = (h: number) => (chest(h) ? <Icon id="trunk" className={done ? 't2-pop' : undefined} /> : h % 3 === 0 ? h : <s />);
  return <>
    <div className="t2-compass"><div aria-hidden="true"><svg viewBox="0 0 100 100"><path d="M50 40V8M43 17l7-9 7 9" fill="none" stroke="#c8402c" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" /></svg><Ninja mood={done ? 'gembira' : 'biasa'} /></div>
      {HOURS.map((h) => r.choices ? <i key={h} style={spot(h)}>{label(h)}</i> : <button key={h} type="button" data-hour={h} disabled={done} aria-label={L(`Batu ${h} dari atas, ikut arah jam`, `Stone ${h} clockwise from the top`)} style={spot(h)} onClick={() => { if (h === r.hour) p.win(r.fact); else p.slip(bi('Bayangkan muka jam: 3 di kanan, 6 di belakang, 9 di kiri.', 'Picture a clock face: 3 on the right, 6 behind, 9 on the left.')); }}>{label(h)}</button>)}</div>
    {r.choices && <Choose list={r.choices} right={r.hour} done={done} face={(h) => L(`Pukul ${h}`, `${h} o’clock`)} className="t2-wordy" onRight={() => p.win(r.fact)} onWrong={() => p.slip(bi('Kira batu dari 12, ikut pusingan jam.', 'Count the stones from 12, going clockwise.'))} />}
  </>;
}

function Map({ p }: { p: Play<MapRound> }) {
  const { round: r, L, done } = p, stops = r.steps.map((_, i) => walk(r.from, r.steps.slice(0, i + 1)).join());
  return <>
    <ol className="t2-clues">{r.steps.map((s, i) => <li key={i}><b>{L(`Pukul ${s.dir}`, `${s.dir} o’clock`)}</b>{L(`${s.n} langkah`, `${s.n} step${s.n > 1 ? 's' : ''}`)}</li>)}</ol>
    <div className="t2-map"><em>12</em><em>3</em><em>6</em><em>9</em><div>{Array.from({ length: r.size ** 2 }, (_, i) => { const x = i % r.size, y = Math.floor(i / r.size), me = x === r.from[0] && y === r.from[1], goal = done && x === r.goal[0] && y === r.goal[1]; return <button key={i} type="button" data-cell={`${x},${y}`} data-stop={(done && stops.includes(`${x},${y}`)) || undefined} disabled={done || me} aria-label={me ? L('Ninja di sini', 'The ninja is here') : L(`Baris ${y + 1}, petak ${x + 1}`, `Row ${y + 1}, square ${x + 1}`)}
      onClick={() => { if (x === r.goal[0] && y === r.goal[1]) p.win(r.fact); else p.slip(bi('Belum tepat. Mula dari ninja, ikut satu arahan dahulu.', 'Not quite. Start at the ninja and follow one clue first.')); }}>{me ? <Ninja /> : goal ? <Icon id="trunk" className="t2-pop" /> : null}</button>; })}</div></div>
  </>;
}

/** Pull the head up until the back is straight. */
function Back({ p }: { p: Play<BackRound> }) {
  const { round: r, L, done } = p, [v, setV] = useState(2), k = (10 - v) / 10, sit = r.how === 'duduk';
  const hip = sit ? [78, 124] : [84, 104], neck = [hip[0] + 34 * k, hip[1] - 58 + 26 * k], mid = [hip[0] - 14 * k, hip[1] - 34], head = [neck[0] + 9 * k, neck[1] - 16 + 8 * k];
  return <>
    <div className="t2-posture"><svg viewBox="0 0 200 180" aria-hidden="true">
      <path d="M4 174h192" stroke="#6f9a3f" strokeWidth="6" strokeLinecap="round" />
      {sit ? <><path d="M52 132h52M58 132v40M98 132v40M52 132V84" fill="none" stroke="#8a5a34" strokeWidth="7" strokeLinecap="round" /><path d="M118 104h70M176 104v68" fill="none" stroke="#a8683a" strokeWidth="8" strokeLinecap="round" /><path d="M140 99l12-6 12 6 12-6 12 6" fill="none" stroke="#fff" strokeWidth="6" /><path d={`M${hip[0]} ${hip[1]}h38v44`} fill="none" stroke="#29375c" strokeWidth="13" strokeLinecap="round" strokeLinejoin="round" /><ellipse cx="121" cy="169" rx="10" ry="5" fill="#5f422a" /></> : <><path d={`M${hip[0]} ${hip[1]}l-4 32 2 32`} fill="none" stroke="#29375c" strokeWidth="13" strokeLinecap="round" strokeLinejoin="round" /><ellipse cx="88" cy="169" rx="11" ry="5" fill="#5f422a" /></>}
      <path d={`M${hip[0]} ${hip[1]}Q${mid[0]} ${mid[1]} ${neck[0]} ${neck[1]}`} fill="none" stroke="#29375c" strokeWidth="20" strokeLinecap="round" />
      <path d={sit ? `M${neck[0]} ${neck[1] + 5}L${neck[0] + 22} ${neck[1] + 32 - 6 * k}L138 100` : `M${neck[0]} ${neck[1] + 5}L${neck[0] + 5 * k} ${neck[1] + 26}L${neck[0] + 8 * k} ${neck[1] + 48}`} fill="none" stroke="#46568a" strokeWidth="9" strokeLinecap="round" strokeLinejoin="round" />
      <path d={`M${hip[0]} ${hip[1]}Q${mid[0]} ${mid[1]} ${neck[0]} ${neck[1]}`} fill="none" stroke={done ? '#8fd06a' : '#ffd45c'} strokeWidth="4" strokeDasharray="3 7" strokeLinecap="round" />
      <g transform={`translate(${head[0] - 19} ${head[1] - 20}) rotate(${26 * k} 19 20) scale(.8)`}><NinjaFace who={r.who} mood={done ? 'gembira' : 'biasa'} /></g>
    </svg>
      <Pull upright value={v} max={10} onChange={(n) => { setV(n); p.say(null); }} disabled={done} label={L('Tegakkan badan', 'Straighten up')} text={`${v * 10}%`} className="t2-spine" /></div>
    {!done && <button type="button" className="kc-go" onClick={() => { if (v >= 9) { setV(10); p.win(r.fact); } else p.slip(bi('Belakang masih bongkok. Tarik ke atas lagi.', 'The back is still bent. Pull up some more.')); }}>{L('Sudah tegak!', 'Straight now!')}</button>}
  </>;
}

/** Up is breathe in, down is breathe out. There is no hurry and no wrong answer. */
function Breath({ p }: { p: Play<BreathRound> }) {
  const { round: r, L, done } = p, [v, setV] = useState(0), [rising, setRising] = useState(true), [n, setN] = useState(0);
  const move = (x: number) => {
    setV(x);
    if (rising && x >= 9) { setRising(false); p.say(bi('Bagus. Sekarang hembus perlahan dan turunkan teratai.', 'Good. Now breathe out slowly and lower the lily.')); }
    else if (!rising && x <= 1) { setRising(true); setN(n + 1); if (n + 1 === r.times) p.win(r.fact); else p.say(bi('Sekali lagi. Tarik nafas dan naikkan teratai.', 'Once more. Breathe in and raise the lily.')); }
  };
  return <div className="t2-pond" style={css({ '--v': v / 10 })} data-done={done || undefined}><div><i /><i /><i /><Icon id="teratai" /><b>{done ? L('Tenang', 'Calm') : rising ? L('Tarik nafas', 'Breathe in') : L('Hembus', 'Breathe out')}</b><span>{L(`${n} daripada ${r.times}`, `${n} of ${r.times}`)}</span></div>
    <Pull upright value={v} max={10} onChange={move} disabled={done} label={L('Nafas', 'Breath')} text={rising ? L('tarik nafas', 'breathe in') : L('hembus', 'breathe out')} className="t2-spine" /></div>;
}

function Call({ p }: { p: Play<CallRound> }) {
  const { round: r, lang, L, done } = p, [through, setThrough] = useState(false), text = (id: string) => r.options.find((o) => o.id === id)!;
  return <>
    <div className="t2-tale"><div><Icon id={r.icon} /></div><div><p>{r.story[lang]}</p>{through && <span className="t2-online">{L('Talian 999', 'On the line: 999')}</span>}</div></div>
    {through ? <Choose list={r.options.map((o) => o.id)} right={r.answer} done={done} className="t2-says" face={(id) => text(id).text[lang]} onRight={() => p.win(r.fact)} onWrong={(id) => p.slip(text(id).after)} />
      : <Pad onOk={(n) => { if (String(n) === EMERGENCY) { setThrough(true); p.say(r.ask); } else p.slip(bi('Nombor kecemasan Malaysia ialah 999.', 'Malaysia’s emergency number is 999.')); }} L={L} />}
  </>;
}
