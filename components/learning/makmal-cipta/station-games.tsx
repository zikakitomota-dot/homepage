'use client';

// The hands-on boards for the ten stations of Makmal Cipta.
import { useState, type CSSProperties, type ReactNode } from 'react';
import { bi, type Bi } from '@/lib/learning/lang';
import { clarity, COLUMNS, comps, cupSpeed, flow, models, needs, partNames, ways, type AirRound, type AlatRound, type AnginRound, type BayangRound, type BesarRound, type BinaRound, type CampurRound, type Clarity, type Comp, type Cup, type HaiwanRound, type KebunRound, type LitarRound, type Look, type Need, type PartId, type Puppet, type Way } from '@/lib/learning/makmal-cipta';
import type { OrderRound, SortRound } from '@/lib/learning/play-rounds';
import { range } from '@/lib/learning/rand';
import { Icon } from '../tahun-2/icons';
import { ModelArt, PartArt } from '../tahun-2/models';
import { Pull, useCarry, type Play } from '../tahun-2/play';
import { Choose, OrderBoard, SortBoard } from '../tahun-2/shared-boards';

type Of<R, K> = Extract<R, { kind: K }>;
const say = (ms: string, en: string) => bi(ms, en);
const css = (vars: Record<string, string | number>) => vars as CSSProperties;
/** Sorting and ordering rounds look the same at every station. */
function common(p: Play<never>): ReactNode {
  const r = p.round as SortRound | OrderRound;
  return r.kind === 'sort' ? <SortBoard p={p as unknown as Play<SortRound>} /> : r.kind === 'order' ? <OrderBoard p={p as unknown as Play<OrderRound>} /> : null;
}

export const alatAsk = (r: AlatRound): Bi => r.ask;
export function AlatBoard({ p }: { p: Play<AlatRound> }) { return common(p as unknown as Play<never>); }
export const haiwanAsk = (r: HaiwanRound): Bi => r.ask;
export function HaiwanBoard({ p }: { p: Play<HaiwanRound> }) { return common(p as unknown as Play<never>); }

// ---- Dinding Tumbesaran ----
const partOf = { rambut: bi('rambut', 'hair'), mata: bi('warna mata', 'eye colour'), kulit: bi('warna kulit', 'skin colour') };
export const besarAsk = (r: BesarRound): Bi => (r.kind === 'sort' || r.kind === 'order' ? r.ask : r.kind === 'dinding' ? say('Tarik setiap orang ke tinggi yang ditulis.', 'Pull each person up to the height shown.') : { ms: `Lihat ${partOf[r.ask].ms} anak ini. Serupa ibu atau bapa?`, en: `Look at this child’s ${partOf[r.ask].en}. Is it like Mum’s or Dad’s?` });
export function BesarBoard({ p }: { p: Play<BesarRound> }) {
  const r = p.round;
  return r.kind === 'dinding' ? <Wall p={p as Play<Of<BesarRound, 'dinding'>>} /> : r.kind === 'waris' ? <Family p={p as Play<Of<BesarRound, 'waris'>>} /> : common(p as unknown as Play<never>);
}
const LOW = 60, HIGH = 140, SHIRTS = ['#ef7d32', '#4f9d3a', '#c2325a', '#3f7fc4', '#7a4fb5', '#d9a010', '#2b8a7a'];
function Wall({ p }: { p: Play<Of<BesarRound, 'dinding'>> }) {
  const { round: r, L, lang, done } = p, [v, setV] = useState(r.people.map(() => LOW));
  const go = () => { const i = r.people.findIndex((x, k) => Math.abs(x.cm - v[k]) > 1); if (i < 0) { setV(r.people.map((x) => x.cm)); p.win(r.fact); } else p.slip(say(`${r.people[i].name.ms}: sepatutnya ${r.people[i].cm} cm.`, `${r.people[i].name.en}: it should be ${r.people[i].cm} cm.`)); };
  return <>
    <div className="t2-wall"><div className="t2-axis" aria-hidden="true">{range(6, 14).map((n) => <i key={n} style={{ bottom: `${((n * 10 - LOW) / (HIGH - LOW)) * 100}%` }}>{n * 10}</i>)}</div>
      {r.people.map((x, i) => <div key={i}><Pull upright value={v[i]} min={LOW} max={HIGH} onChange={(n) => { setV(v.map((o, k) => (k === i ? n : o))); p.say(null); }} disabled={done} label={L(`Tinggi ${x.name.ms}`, `Height of ${x.name.en}`)} text={`${v[i]} cm`} className="t2-tall">
        <svg viewBox="0 0 40 100" preserveAspectRatio="none" aria-hidden="true" style={{ height: `${(v[i] / HIGH) * 100}%` }}><rect x="11" y="58" width="7" height="42" rx="2" fill="#33507a" /><rect x="22" y="58" width="7" height="42" rx="2" fill="#33507a" /><rect x="8" y="28" width="24" height="36" rx="7" fill={SHIRTS[x.who]} /><ellipse cx="20" cy="15" rx="11" ry="13" fill="#e0a878" /><path d="M9 14q0-13 11-13t11 13q-11-7-22 0z" fill="#26333a" /><ellipse cx="16" cy="17" rx="1.5" ry="1.8" fill="#26333a" /><ellipse cx="24" cy="17" rx="1.5" ry="1.8" fill="#26333a" /></svg></Pull>
        <b>{x.name[lang]}</b><span>{x.cm} cm</span><output>{v[i]} cm</output></div>)}</div>
    {!done && <button type="button" className="kc-go" onClick={go}>{L('Tanda di dinding', 'Mark the wall')}</button>}
  </>;
}
const SKIN = ['#f2cfa8', '#d39a68', '#8f5b38'], HAIR = { hitam: '#26201d', perang: '#8a5227' }, EYES = { hitam: '#1d1a19', coklat: '#8a5a22' };
function Face({ k, grown }: { k: Look; grown?: 'ibu' | 'bapa' }) {
  const f = HAIR[k.hairColour];
  return <svg viewBox="0 0 80 80" aria-hidden="true">
    {grown === 'ibu' && (k.hair === 'lurus' ? <path d="M14 34h52v34H14z" fill={f} /> : range(0, 5).map((i) => <circle key={i} cx={i < 3 ? 15 : 65} cy={36 + (i % 3) * 12} r="8" fill={f} />))}
    <path d="M22 80q0-14 18-14t18 14z" fill={grown === 'ibu' ? '#c2325a' : grown === 'bapa' ? '#3f7fc4' : '#ef9d2a'} /><ellipse cx="40" cy="42" rx="23" ry="26" fill={SKIN[k.skin]} />
    {k.hair === 'lurus' ? <path d="M15 40Q12 10 40 10t25 30q-4-16-14-18-16 8-36 18z" fill={f} /> : range(0, 6).map((i) => <circle key={i} cx={17 + i * 7.7} cy={i === 0 || i === 6 ? 30 : i === 1 || i === 5 ? 20 : 15} r="8.5" fill={f} />)}
    {[30, 50].map((x) => <g key={x}><ellipse cx={x} cy="42" rx="6.5" ry="5.5" fill="#fff" /><circle cx={x} cy="42" r="4.3" fill={EYES[k.eyes]} /><circle cx={x} cy="42" r="1.7" fill="#000" /><circle cx={x + 1.5} cy="40.5" r="1.1" fill="#fff" /></g>)}
    <path d="M32 55q8 7 16 0" stroke="#26201d" strokeWidth="2.5" fill="none" strokeLinecap="round" />
    {grown === 'bapa' && <path d="M31 51q9-5 18 0" stroke={f} strokeWidth="3.5" fill="none" strokeLinecap="round" />}
  </svg>;
}
function Family({ p }: { p: Play<Of<BesarRound, 'waris'>> }) {
  const { round: r, L, lang, done } = p, part = partOf[r.ask];
  const who = { ibu: bi('ibu', 'Mum'), bapa: bi('bapa', 'Dad') };
  return <div className="t2-family">
    <div className="t2-child" data-done={done || undefined}><Face k={r.child} /><b>{L('Anak', 'Child')}</b></div>
    <Choose list={['ibu', 'bapa'] as const} right={r.answer} done={done} className="t2-parents" face={(x) => <><Face k={x === 'ibu' ? r.mum : r.dad} grown={x} /><b>{L(x === 'ibu' ? 'Ibu' : 'Bapa', who[x].en)}</b></>} label={(x) => who[x][lang]}
      onRight={() => p.win({ ms: `Ya! Ciri ${part.ms} ini diwarisi daripada ${who[r.answer].ms}.`, en: `Yes! This ${part.en} was passed on by ${who[r.answer].en}.` })} onWrong={() => p.slip({ ms: `Bandingkan ${part.ms} sahaja, satu demi satu.`, en: `Compare only the ${part.en}, one face at a time.` })} />
  </div>;
}

// ---- Pod Benih ----
export const kebunAsk = (r: KebunRound): Bi => (r.kind === 'order' ? r.ask : { ms: `${r.story.ms} Hidupkan suis yang perlu.`, en: `${r.story.en} Turn on what it needs.` });
export function KebunBoard({ p }: { p: Play<KebunRound> }) { return p.round.kind === 'order' ? common(p as unknown as Play<never>) : <Pod p={p as Play<Of<KebunRound, 'pod'>>} />; }
const NEED_CLUE: Record<Need, Bi> = { air: bi('Ia masih dahaga. Apa yang kurang?', 'It is still thirsty. What is missing?'), udara: bi('Ia tertutup rapat. Apa yang tidak boleh masuk?', 'It is shut in tight. What cannot get in?'), suhu: bi('Tempatnya terlalu sejuk. Apa perlu diubah?', 'The place is too cold. What should change?'), nutrien: bi('Daunnya pucat. Tanah perlukan sesuatu.', 'The leaves are pale. The soil needs something.'), cahaya: bi('Di sini gelap. Apa yang pokok perlukan?', 'It is dark in here. What does a plant need?'), muzik: bi('Muzik seronok, tetapi tumbuhan tidak perlukannya.', 'Music is fun, but plants do not need it.') };
function Pod({ p }: { p: Play<Of<KebunRound, 'pod'>> }) {
  const { round: r, L, lang, done } = p, [on, setOn] = useState<Need[]>(r.on);
  const go = () => { const extra = on.find((n) => !r.must.includes(n)), gone = r.must.find((n) => !on.includes(n)); if (gone) p.slip(NEED_CLUE[gone]); else if (extra) p.slip(NEED_CLUE[extra]); else p.win(r.fact); };
  return <>
    <div className="t2-pod" data-done={done || undefined} data-dark={(r.stage === 'pokok' && !on.includes('cahaya')) || undefined}><Icon id={r.stage === 'benih' ? (done ? 'cambah' : 'benih') : done ? 'berbunga' : 'anakpokok'} className={done ? 't2-grow' : r.stage === 'pokok' ? 't2-wilt' : undefined} /></div>
    <div className="t2-switches">{r.panel.map((n) => <button key={n} type="button" data-need={n} aria-pressed={on.includes(n)} disabled={done} onClick={() => { p.say(null); setOn(on.includes(n) ? on.filter((x) => x !== n) : [...on, n]); }}><Icon id={`n-${n}`} /><span>{needs[n][lang]}</span><i>{on.includes(n) ? L('Ada', 'On') : L('Tiada', 'Off')}</i></button>)}</div>
    {!done && <button type="button" className="kc-go" onClick={go}>{L('Mula tumbuh', 'Start growing')}</button>}
  </>;
}

// ---- Skrin Bayang ----
export const bayangAsk = (r: BayangRound): Bi => (r.kind === 'sort' ? r.ask : r.kind === 'boneka' ? say('Bayang siapa di skrin? Letak boneka itu di depan lampu.', 'Whose shadow is on the screen? Put that puppet in front of the light.') : { ms: `${r.name.ms} di depan lampu suluh. Bagaimana bayangnya?`, en: `${r.name.en} in front of the torch. What will its shadow be like?` });
const PUPPET: Record<Puppet, Bi> = { arnab: bi('arnab', 'rabbit'), rama: bi('rama-rama', 'butterfly'), ikan: bi('ikan', 'fish'), kucing: bi('kucing', 'cat'), gajah: bi('gajah', 'elephant'), penyu: bi('penyu', 'turtle') };
export function BayangBoard({ p }: { p: Play<BayangRound> }) {
  const r = p.round;
  return r.kind === 'boneka' ? <Shadow p={p as Play<Of<BayangRound, 'boneka'>>} /> : r.kind === 'bahan' ? <Clear p={p as Play<Of<BayangRound, 'bahan'>>} /> : common(p as unknown as Play<never>);
}
function Shadow({ p }: { p: Play<Of<BayangRound, 'boneka'>> }) {
  const { round: r, L, lang, done } = p;
  const { item, here } = useCarry((id, zone) => { if (zone !== 'cahaya' || done) return; if (id === r.answer) p.win(say('Betul! Boneka menghalang cahaya, jadi terhasil bayang.', 'Yes! The puppet blocks the light, and that makes a shadow.')); else p.slip(say('Bentuknya lain. Lihat telinga, sayap atau ekor pada bayang.', 'That is a different shape. Look at the ears, wings or tail.')); });
  return <>
    <div className="t2-stage"><Icon id="suluh" /><div className="t2-beam" data-zone="cahaya">{done ? <Icon id={r.answer} className="t2-pop" /> : here('cahaya', L('Letak di depan lampu', 'Put it in front of the light'))}</div><div className="t2-screen"><Icon id={r.answer} className="t2-black" /></div></div>
    {!done && <div className="t2-tray">{r.choices.map((x) => <button key={x} {...item(x)}><Icon id={x} /><span>{PUPPET[x][lang]}</span></button>)}</div>}
  </>;
}
function Clear({ p }: { p: Play<Of<BayangRound, 'bahan'>> }) {
  const { round: r, lang, done } = p;
  const why: Record<Clarity, Bi> = { jelas: say('Ya! Cahaya tidak dapat menembusinya, jadi bayangnya jelas.', 'Yes! Light cannot get through, so the shadow is clear.'), kurang: say('Ya! Sedikit cahaya menembusinya, jadi bayangnya kurang jelas.', 'Yes! Some light gets through, so the shadow is faint.'), tiada: say('Ya! Hampir semua cahaya menembusinya, jadi tiada bayang.', 'Yes! Almost all the light gets through, so there is no shadow.') };
  const clue: Record<Clarity, Bi> = { jelas: say('Bolehkah kamu nampak melaluinya? Tidak langsung.', 'Can you see through it? Not at all.'), kurang: say('Kamu nampak sedikit sahaja melaluinya.', 'You can only see through it a little.'), tiada: say('Kamu nampak jelas melaluinya, seperti tingkap.', 'You can see right through it, like a window.') };
  return <>
    <div className="t2-stage"><Icon id="suluh" /><div className="t2-beam"><i className={`t2-sheet t2-${r.clear}`} /></div><div className="t2-screen">{done ? <i className={`t2-shade t2-${r.clear}`} /> : <b>?</b>}</div></div>
    <Choose list={['jelas', 'kurang', 'tiada'] as const} right={r.clear} done={done} className="t2-wordy" face={(x) => <><i className={`t2-shade t2-${x}`} /><span>{clarity[x][lang]}</span></>} onRight={() => p.win(why[r.clear])} onWrong={() => p.slip(clue[r.clear])} />
  </>;
}

// ---- Papan Litar ----
export const litarAsk = (r: LitarRound): Bi => (r.kind === 'pasang' ? say('Pasang komponen yang hilang supaya mentol menyala.', 'Fit the missing parts so the bulb lights up.') : r.kind === 'rosak' ? say('Mentol tidak menyala! Ketik bahagian yang rosak.', 'The bulb will not light! Tap the part that is wrong.') : { ms: `Sambungkan ${r.name.ms.toLowerCase()} pada litar. Menyala atau tidak?`, en: `Join the ${r.name.en.toLowerCase()} into the circuit. Will the bulb light?` });
const SEAT: Comp[] = ['mentol', 'suis', 'sel', 'wayar'];
const WRONG: Record<Comp, Bi> = { sel: bi('Sel kering ini tidak bersambung: ada ruang kosong.', 'The dry cell is not joined up: there is a gap.'), mentol: bi('Dawai di dalam mentol sudah putus.', 'The wire inside the bulb has snapped.'), suis: bi('Suis masih terbuka.', 'The switch is still open.'), wayar: bi('Wayar sudah putus.', 'The wire is cut.') };
export function LitarBoard({ p }: { p: Play<LitarRound> }) {
  const r = p.round;
  return r.kind === 'pasang' ? <Wire p={p as Play<Of<LitarRound, 'pasang'>>} /> : r.kind === 'rosak' ? <Fault p={p as Play<Of<LitarRound, 'rosak'>>} /> : <Test p={p as Play<Of<LitarRound, 'uji'>>} />;
}
/** A part sitting in the circuit; `bad` draws what is wrong with it. */
function Part({ id, lit, bad }: { id: Comp; lit: boolean; bad?: boolean }) {
  if (id === 'suis') return <svg viewBox="0 0 48 48" aria-hidden="true"><rect x="3" y="31" width="42" height="8" rx="3" fill="#8a5a34" /><circle cx="12" cy="28" r="4" fill="#ffc531" /><circle cx="36" cy="28" r="4" fill="#ffc531" /><path d={bad ? 'M12 27L33 9' : 'M12 27H36'} stroke="#7f929b" strokeWidth="5" strokeLinecap="round" /><circle cx={bad ? 34 : 38} cy={bad ? 8 : 26} r="4" fill="#d8402a" /></svg>;
  if (id === 'wayar') return <svg viewBox="0 0 48 48" aria-hidden="true"><path d={bad ? 'M3 24q8-10 15-2M45 24q-8 10-15 2' : 'M3 24q10-14 21 0t21 0'} fill="none" stroke="#d8402a" strokeWidth="6" strokeLinecap="round" />{bad && <path d="M19 23l4-3M19 24l5 2M29 25l-4 3M29 24l-5-2" stroke="#c98a35" strokeWidth="2.5" strokeLinecap="round" />}</svg>;
  if (id === 'mentol') return <svg viewBox="0 0 48 48" aria-hidden="true">{lit && <circle cx="24" cy="18" r="22" fill="#ffd21f" opacity=".45" />}<circle cx="24" cy="18" r="13" fill={lit ? '#ffe14d' : '#e4eaec'} stroke="#9a8440" strokeWidth="2" /><path d={bad ? 'M20 29v-9l3-5M28 29v-8l1-6' : 'M20 29v-10l4 3 4-3v10'} fill="none" stroke={bad ? '#26333a' : '#b5741a'} strokeWidth="2.5" strokeLinecap="round" /><rect x="17" y="30" width="14" height="10" rx="2" fill="#7f8d96" /><rect x="21" y="40" width="6" height="4" fill="#26333a" /></svg>;
  return <svg viewBox="0 0 48 48" aria-hidden="true"><path d={bad ? 'M0 24h2' : 'M0 24h5M43 24h5'} stroke="#d8402a" strokeWidth="5" /><g transform={bad ? 'rotate(24 24 24)' : undefined}><rect x="5" y="15" width="34" height="18" rx="3" fill="#ef7d32" /><path d="M8 15h9v18H8q-3 0-3-3V18q0-3 3-3z" fill="#26333a" /><rect x="39" y="20" width="4" height="8" fill="#9fb0b8" /><path d="M29 20v8M25 24h8M9 24h5" stroke="#fff" strokeWidth="2.5" strokeLinecap="round" /></g></svg>;
}
function Ring({ lit, children }: { lit: boolean; children: ReactNode }) { return <div className="t2-ring" data-lit={lit || undefined}><svg viewBox="0 0 100 70" preserveAspectRatio="none" aria-hidden="true"><rect x="16" y="14" width="68" height="42" fill="none" stroke={lit ? '#ef7d32' : '#7f929b'} strokeWidth="2.5" /></svg>{children}</div>; }
function Wire({ p }: { p: Play<Of<LitarRound, 'pasang'>> }) {
  const { round: r, L, lang, done } = p, [fit, setFit] = useState<string[]>([]);
  const { item, here } = useCarry((id, zone) => {
    if (fit.includes(id) || done) return;
    if (!(id in comps)) { p.slip(say('Itu bukan komponen litar elektrik.', 'That is not part of an electric circuit.')); return; }
    if (id !== zone) { const c = comps[id as Comp]; p.slip({ ms: `${c.name.ms} ${c.job.ms}. Cari tempatnya.`, en: `The ${c.name.en.toLowerCase()} ${c.job.en}. Find its place.` }); return; }
    const now = [...fit, id]; setFit(now); p.say(null);
    if (now.length === r.missing.length) p.win(say('Litar lengkap! Elektrik boleh mengalir dan mentol menyala.', 'The circuit is complete! Electricity flows and the bulb lights up.'));
  });
  return <>
    <Ring lit={done}>{SEAT.map((c) => { const empty = r.missing.includes(c) && !fit.includes(c); return <div key={c} className={`t2-seat t2-at-${c}`} data-zone={c} data-empty={empty || undefined}>{empty ? <><small>{comps[c].job[lang]}</small>{here(c, L(`Letak di tempat yang ${comps[c].job.ms}`, `Put it where a part ${comps[c].job.en}`))}</> : <><Part id={c} lit={done} /><span>{comps[c].name[lang]}</span></>}</div>; })}</Ring>
    {!done && <div className="t2-tray">{r.tray.filter((x) => !fit.includes(x)).map((x) => <button key={x} {...item(x)}><Icon id={x} /><span>{x in comps ? comps[x as Comp].name[lang] : L({ batu: 'Batu', daun: 'Daun', pensil: 'Pensil', getah: 'Gelang getah' }[x]!, { batu: 'Rock', daun: 'Leaf', pensil: 'Pencil', getah: 'Rubber band' }[x]!)}</span></button>)}</div>}
  </>;
}
function Fault({ p }: { p: Play<Of<LitarRound, 'rosak'>> }) {
  const { round: r, lang, done } = p;
  return <Ring lit={done}>{SEAT.map((c) => <button key={c} type="button" data-comp={c} disabled={done} className={`t2-seat t2-at-${c}`} onClick={() => (c === r.fault ? p.win({ ms: `Jumpa! ${WRONG[c].ms} Sekarang sudah dibaiki.`, en: `Found it! ${WRONG[c].en} Now it is fixed.` }) : p.slip({ ms: `${comps[c].name.ms} ini elok. Lihat bahagian lain dengan teliti.`, en: `This ${comps[c].name.en.toLowerCase()} is fine. Look closely at the other parts.` }))}><Part id={c} lit={done} bad={!done && c === r.fault} /><span>{comps[c].name[lang]}</span></button>)}</Ring>;
}
function Test({ p }: { p: Play<Of<LitarRound, 'uji'>> }) {
  const { round: r, L, lang, done } = p;
  return <>
    <Ring lit={done && r.lights}>{SEAT.map((c) => <div key={c} className={`t2-seat t2-at-${c}`}>{c === 'suis' ? <><Icon id={r.id} /><span>{r.name[lang]}</span></> : <><Part id={c} lit={done && r.lights} /><span>{comps[c].name[lang]}</span></>}</div>)}</Ring>
    <Choose list={['ya', 'tidak'] as const} right={r.lights ? 'ya' : 'tidak'} done={done} className="t2-wordy" face={(x) => (x === 'ya' ? L('Menyala', 'It lights') : L('Tidak menyala', 'It stays dark'))}
      onRight={() => p.win(r.lights ? say(`${r.name.ms} ialah konduktor: elektrik boleh melaluinya.`, `The ${r.name.en.toLowerCase()} is a conductor: electricity can pass through.`) : say(`${r.name.ms} ialah penebat: elektrik tidak boleh melaluinya.`, `The ${r.name.en.toLowerCase()} is an insulator: electricity cannot pass through.`))}
      onWrong={() => p.slip(r.lights ? say('Ini logam. Bagaimana elektrik dengan logam?', 'This is metal. What does electricity do in metal?') : say('Ini bukan logam. Boleh elektrik melaluinya?', 'This is not metal. Can electricity pass through?'))} />
  </>;
}

// ---- Mesin Asing ----
export const campurAsk = (r: CampurRound): Bi => (r.kind === 'asing' ? { ms: `${r.name.ms} bercampur! Hantar alat yang boleh mengasingkannya.`, en: `${r.name.en} are mixed up! Send the tool that can separate them.` }
  : r.kind === 'larut' ? { ms: `Kacau ${r.name.ms.toLowerCase()} dalam air. Larut atau tidak?`, en: `Stir ${r.name.en.toLowerCase()} into water. Will it dissolve?` } : r.kind === 'lumba' ? say('Gula mana habis larut dahulu? Ketik gelasnya.', 'Which sugar will finish dissolving first? Tap the glass.') : say('Pilih cara yang paling cepat untuk larutkan gula.', 'Choose the fastest way to dissolve the sugar.'));
export function CampurBoard({ p }: { p: Play<CampurRound> }) {
  const r = p.round;
  return r.kind === 'asing' ? <Separate p={p as Play<Of<CampurRound, 'asing'>>} /> : r.kind === 'larut' ? <Dissolve p={p as Play<Of<CampurRound, 'larut'>>} /> : r.kind === 'lumba' ? <Race p={p as Play<Of<CampurRound, 'lumba'>>} /> : <Fastest p={p as Play<Of<CampurRound, 'cepat'>>} />;
}
const DOTS = range(0, 23).map((i) => [Math.round(12 + ((i * 0.7549) % 1) * 76), Math.round(40 + ((i * 0.5698) % 1) * 46)] as const);
function Glass({ children, water }: { children: ReactNode; water?: string }) { return <svg viewBox="0 0 100 100" className="t2-glass" aria-hidden="true"><path d="M8 12h84l-8 82H16z" fill="#f4fbfd" />{water && <path d="M11 32h78l-6 60H17z" fill={water} />}{children}<path d="M8 12l8 82h68l8-82" fill="none" stroke="#7fa6b3" strokeWidth="3" strokeLinejoin="round" /></svg>; }
const squeeze = (x: number, y: number) => 50 + (x - 50) * (0.92 - ((y - 40) / 60) * 0.12);
function Separate({ p }: { p: Play<Of<CampurRound, 'asing'>> }) {
  const { round: r, L, lang, done } = p, wet = r.way === 'turas';
  const { item, here } = useCarry((id, zone) => { if (zone !== 'balang' || done) return; const w = ways[id as Way]; if (id === r.way) p.win(w.how); else p.slip({ ms: `${w.how.ms} Sesuai untuk campuran ini?`, en: `${w.how.en} Does that fit this mixture?` }); });
  const bits = (which: 'a' | 'b' | null) => DOTS.map(([x, y], i) => { const a = i % 3 === 0; if ((which === 'a' && !a) || (which === 'b' && a) || (wet && !a)) return null; return <circle key={i} cx={squeeze(x, y)} cy={y} r={a && !wet ? 6 : 3.2} fill={a ? r.a : r.b} stroke="#5f6d76" strokeWidth=".8" />; });
  return <>
    <div className="t2-lab" data-zone="balang">{done ? <><Glass>{bits('a')}</Glass><Icon id={r.way} className="t2-pop" /><Glass water={wet ? r.b : undefined}>{bits('b')}</Glass></> : <><Glass water={wet ? r.b : undefined}>{bits(null)}</Glass>{here('balang', L('Guna di sini', 'Use it here'))}</>}</div>
    {!done && <div className="t2-tray">{(Object.keys(ways) as Way[]).map((w) => <button key={w} {...item(w)}><Icon id={w} /><span>{ways[w].name[lang]}</span></button>)}</div>}
  </>;
}
function Dissolve({ p }: { p: Play<Of<CampurRound, 'larut'>> }) {
  const { round: r, L, done } = p, tint = done && r.melts && r.colour === '#6b3f22' ? '#a8784f' : '#bfe6f7', gone = done && r.melts;
  return <>
    <div className="t2-lab"><Glass water={tint}>{!gone && DOTS.slice(0, 14).map(([x, y], i) => <circle key={i} cx={squeeze(x, done ? 84 : y)} cy={done ? 82 + (i % 3) * 3 : y} r="4" fill={r.colour} stroke="#5f6d76" strokeWidth=".8" />)}<g className={done ? 't2-stir' : undefined}><path d="M62 4L50 74" stroke="#7f929b" strokeWidth="5" strokeLinecap="round" /></g></Glass></div>
    <Choose list={['ya', 'tidak'] as const} right={r.melts ? 'ya' : 'tidak'} done={done} className="t2-wordy" face={(x) => (x === 'ya' ? L('Larut', 'Dissolves') : L('Tidak larut', 'Does not dissolve'))}
      onRight={() => p.win(r.melts ? say(`Larut! ${r.name.ms} sudah tidak kelihatan dalam air.`, `It dissolves! You cannot see the ${r.name.en.toLowerCase()} any more.`) : say(`Tidak larut. ${r.name.ms} masih ada di dasar gelas.`, `It does not dissolve. The ${r.name.en.toLowerCase()} can still be seen at the bottom.`))}
      onWrong={() => p.slip(r.melts ? say('Ingat minuman di rumah: selepas dikacau, masih nampak?', 'Think of drinks at home: after stirring, can you still see it?') : say('Bayangkan ia dalam air semalaman. Hilang atau masih ada?', 'Imagine it in water all night. Gone, or still there?'))} />
  </>;
}
const cupText = (c: Cup): Bi => ({ ms: `${c.fine ? 'Gula halus' : 'Gula ketul'}, ${c.stir ? 'dikacau' : 'tidak dikacau'}`, en: `${c.fine ? 'Fine sugar' : 'Sugar lump'}, ${c.stir ? 'stirred' : 'not stirred'}` });
function Sugar({ c, left }: { c: Cup; left: number }) { return <Glass water="#bfe6f7">{c.fine ? DOTS.slice(0, 20).map(([x, y], i) => i < 20 * left && <circle key={i} cx={squeeze(x, 84)} cy={74 + (y % 16)} r="2.2" fill="#fff" stroke="#7f929b" strokeWidth=".6" />) : <rect x={50 - 15 * left} y={90 - 30 * left} width={30 * left} height={30 * left} rx="2" fill="#fff" stroke="#7f929b" strokeWidth="1.5" />}{c.stir && <path d="M66 4L54 72M26 48q24 12 48 0M30 60q20 10 40 0" fill="none" stroke="#7f929b" strokeWidth="3.5" strokeLinecap="round" />}</Glass>; }
function Race({ p }: { p: Play<Of<CampurRound, 'lumba'>> }) {
  const { round: r, lang, done } = p, best = cupSpeed(r.left) > cupSpeed(r.right) ? 'kiri' : 'kanan', cup = { kiri: r.left, kanan: r.right }, w = cup[best], x = cup[best === 'kiri' ? 'kanan' : 'kiri'];
  const why = w.stir !== x.stir ? say('Kacau membantu gula larut lebih cepat.', 'Stirring helps sugar dissolve faster.') : say('Butir yang lebih kecil larut lebih cepat.', 'Smaller pieces dissolve faster.');
  return <Choose list={['kiri', 'kanan'] as const} right={best} done={done} className="t2-race" face={(k) => <><Sugar c={cup[k]} left={done ? (k === best ? 0 : 0.6) : 1} /><span>{cupText(cup[k])[lang]}</span></>} onRight={() => p.win({ ms: `Betul! ${why.ms}`, en: `Yes! ${why.en}` })} onWrong={() => p.slip(w.stir !== x.stir ? say('Fikir: apa jadi apabila kamu kacau minuman?', 'Think: what happens when you stir a drink?') : say('Fikir: mana lebih mudah hilang, ketul besar atau butir halus?', 'Think: which goes away faster, a big lump or fine grains?'))} />;
}
function Fastest({ p }: { p: Play<Of<CampurRound, 'cepat'>> }) {
  const { L, done } = p, [c, setC] = useState<Cup>({ fine: false, stir: false });
  const two = (key: keyof Cup, off: string, on: string) => <div className="t2-two">{[false, true].map((v) => <button key={String(v)} type="button" data-set={`${key}-${v}`} aria-pressed={c[key] === v} disabled={done} onClick={() => { setC({ ...c, [key]: v }); p.say(null); }}>{v ? on : off}</button>)}</div>;
  return <>
    <div className="t2-lab"><Sugar c={c} left={done ? 0 : 1} /></div>
    {two('fine', L('Gula ketul', 'Sugar lump'), L('Gula halus', 'Fine sugar'))}{two('stir', L('Biarkan', 'Leave it'), L('Kacau', 'Stir it'))}
    {!done && <button type="button" className="kc-go" onClick={() => (c.fine && c.stir ? p.win(say('Paling cepat: butir halus dan dikacau!', 'The fastest way: fine grains, and stir!')) : p.slip(c.fine ? say('Boleh lebih cepat! Biarkan sahaja, atau kacau?', 'It can go faster! Leave it alone, or stir?') : say('Boleh lebih cepat! Ketul besar atau butir halus?', 'It can go faster! A big lump, or fine grains?')))}>{L('Mula!', 'Start!')}</button>}
  </>;
}

// ---- Menara Air ----
export const airAsk = (r: AirRound): Bi => (r.kind === 'curam' ? say('Ketik papan untuk ubah condongnya. Bawa air ke itik!', 'Tap the boards to tilt them. Bring the water to the duck!') : r.ask);
export function AirBoard({ p }: { p: Play<AirRound> }) { return p.round.kind === 'curam' ? <Slopes p={p as Play<Of<AirRound, 'curam'>>} /> : common(p as unknown as Play<never>); }
function Slopes({ p }: { p: Play<Of<AirRound, 'curam'>> }) {
  const { round: r, L, done } = p, [tilt, setTilt] = useState<number[]>(r.tilt), [ran, setRan] = useState(false);
  const path = flow(r.from, tilt), n = tilt.length, x = (c: number) => 10 + c * 20, H = 26 + n * 26 + 24;
  const go = () => { setRan(true); if (path[n] === r.to) p.win(say('Air sentiasa mengalir dari tempat tinggi ke tempat rendah.', 'Water always flows from high places to low places.')); else p.slip(say('Air turun ikut arah papan condong. Ikut laluannya dengan jari.', 'Water runs down the way the board tilts. Trace its path with a finger.')); };
  return <>
    <div className="t2-slopes" style={css({ '--h': H })}>
      <svg viewBox={`0 0 100 ${H}`} aria-hidden="true"><path d={`M${x(r.from) - 6} 2h12v8h-12z`} fill="#7f929b" /><path d={`M${x(r.from)} 10v5`} stroke="#3f9fd8" strokeWidth="4" />
        {ran && <path className="t2-stream" pathLength={1} d={`M${x(r.from)} 12${path.slice(1).map((c, i) => `L${x(path[i])} ${19 + i * 26}L${x(c)} ${32 + i * 26}`).join('')}V${H - 16}`} fill="none" stroke="#3f9fd8" strokeWidth="4" strokeLinejoin="round" strokeLinecap="round" />}
        <path d={`M0 ${H - 6}h100v6H0z`} fill="#6fbf4d" />{range(0, COLUMNS - 1).map((c) => <path key={c} d={`M${x(c) - 8} ${H - 12}h16l-2 8h-12z`} fill={c === r.to ? '#3f9fd8' : '#c9b48a'} />)}
        <g transform={`translate(${x(r.to)} ${H - 16})`}><ellipse cx="0" cy="2" rx="6" ry="4" fill="#ffc531" /><circle cx="4" cy="-4" r="3.5" fill="#ffc531" /><path d="M7-5l4 1.5-4 1.5z" fill="#ef7d32" /><circle cx="5" cy="-5" r=".8" fill="#26333a" /></g></svg>
      {tilt.map((t, i) => <button key={i} type="button" data-row={i} data-tilt={t} disabled={done} style={{ top: `${((17 + i * 26) / H) * 100}%`, height: `${(24 / H) * 100}%` }} aria-label={L(`Papan ${i + 1}: condong ke ${t > 0 ? 'kanan' : 'kiri'}`, `Board ${i + 1}: tilts ${t > 0 ? 'right' : 'left'}`)} onClick={() => { setTilt(tilt.map((o, k) => (k === i ? -o : o))); setRan(false); p.say(null); }}>{range(0, COLUMNS - 1).map((c) => <i key={c} style={{ transform: `translateX(${t * 43}%) rotate(${t * 33}deg)` }} />)}</button>)}
    </div>
    {!done && <button type="button" className="kc-go" onClick={go}>{L('Buka paip', 'Turn on the tap')}</button>}
  </>;
}

// ---- Terowong Angin ----
export const anginAsk = (r: AnginRound): Bi => (r.kind === 'layar' ? say(`Pulau di tanda ${r.island}. Tarik kipas: makin kuat angin, makin jauh kapal.`, `The island is at mark ${r.island}. Pull the fan: stronger wind, farther boat.`) : r.ask);
export function AnginBoard({ p }: { p: Play<AnginRound> }) { return p.round.kind === 'layar' ? <Sail p={p as Play<Of<AnginRound, 'layar'>>} /> : common(p as unknown as Play<never>); }
function Sail({ p }: { p: Play<Of<AnginRound, 'layar'>> }) {
  const { round: r, L, done } = p, [wind, setWind] = useState(0), [boat, setBoat] = useState(0);
  const go = () => { setBoat(wind); if (wind === r.island) p.win(say('Sampai! Udara yang bergerak, iaitu angin, menolak layar kapal.', 'We made it! Moving air, called wind, pushes the sail.')); else p.slip(wind > r.island ? say('Terlalu jauh! Perlahankan angin.', 'Too far! Make the wind gentler.') : say('Belum sampai! Kuatkan angin.', 'Not far enough! Make the wind stronger.')); };
  return <>
    <div className="t2-sea"><i className="t2-island" style={{ left: `${8 + r.island * 13}%` }}><Icon id="kelapapokok" /></i><i className="t2-boat" style={{ left: `${8 + boat * 13}%` }}><Icon id="kapal" /></i><p>{range(0, 6).map((n) => <b key={n} style={{ left: `${8 + n * 13}%` }}>{n}</b>)}</p></div>
    {!done && <><Pull value={wind} max={6} onChange={(n) => { setWind(n); p.say(null); }} label={L('Kekuatan angin', 'Strength of the wind')} text={String(wind)} className="t2-wind">{range(0, 6).map((n) => <em key={n} className={n && n <= wind ? 't2-lit' : undefined} style={{ left: `${(n / 6) * 100}%` }}>{n}</em>)}</Pull>
    <button type="button" className="kc-go" disabled={!wind} onClick={go}>{L('Tiup!', 'Blow!')}</button></>}
  </>;
}

// ---- Bengkel Binaan ----
export const binaAsk = (r: BinaRound): Bi => { const m = models[r.model].name, a = m.ms.toLowerCase(), b = m.en.toLowerCase(); return r.kind === 'cari' ? say(`Masukkan komponen untuk ${a} ke dalam kotak.`, `Put the parts for the ${b} in the box.`) : r.kind === 'susun' ? say(`Pasang ${a} ikut nombor dalam manual.`, `Build the ${b} by the numbers in the manual.`) : say(`Buka semula ${a}. Yang akhir dipasang, dibuka dahulu!`, `Take the ${b} apart. The last part on comes off first!`); };
export function BinaBoard({ p }: { p: Play<BinaRound> }) {
  const { round: r, L, lang, done } = p, all = models[r.model].parts, [moved, setMoved] = useState<PartId[]>([]);
  const name = models[r.model].name, order = r.kind === 'buka' ? [...all].reverse() : all, shown = r.kind === 'buka' ? all.filter((x) => !moved.includes(x)) : moved;
  const { item, here } = useCarry((id, zone) => {
    const part = id as PartId;
    if (zone !== 'kotak' || moved.includes(part) || done) return;
    if (r.kind === 'cari' && !all.includes(part)) { p.slip(say(`${partNames[part].ms} ini bukan untuk ${name.ms.toLowerCase()}. Lihat gambar.`, `That (${partNames[part].en.toLowerCase()}) is not for the ${name.en.toLowerCase()}. Look at the picture.`)); return; }
    if (r.kind !== 'cari' && part !== order[moved.length]) { p.slip(r.kind === 'susun' ? say(`Lihat manual: apa nombor ${moved.length + 1}?`, `Check the manual: what is number ${moved.length + 1}?`) : say('Lihat manual. Buka dari nombor paling besar.', 'Check the manual. Start from the biggest number left.')); return; }
    const now = [...moved, part]; setMoved(now); p.say(null);
    if (now.length === all.length) p.win(r.kind === 'cari' ? say('Semua komponen sudah ada!', 'All the parts are here!') : r.kind === 'susun' ? { ms: `${name.ms} siap ikut manual!`, en: `The ${name.en.toLowerCase()} is built, just like the manual!` } : say('Semua dibuka ikut urutan dan disimpan dalam kotak.', 'Taken apart in order and stored in the box.'));
  });
  return <>
    {r.kind !== 'cari' && <ol className="t2-manual" aria-label="Manual">{all.map((x, i) => <li key={x} className={moved.includes(x) ? 't2-past' : undefined}><i>{i + 1}</i><PartArt id={r.model} part={x} /><span>{partNames[x][lang]}</span></li>)}</ol>}
    <div className="t2-bench"><div className="t2-build" data-zone={r.kind === 'susun' ? 'kotak' : undefined}><ModelArt id={r.model} parts={r.kind === 'cari' ? all : shown} />{r.kind === 'susun' && here('kotak', L('Pasang di sini', 'Fit it here'))}</div>
      {r.kind !== 'susun' && <div className="t2-box" data-zone="kotak"><b>{L('Kotak', 'Box')}</b><div>{moved.map((x) => <PartArt key={x} id={r.model} part={x} />)}</div>{here('kotak', L('Letak dalam kotak', 'Put it in the box'))}</div>}</div>
    {!done && <div className="t2-tray t2-parts">{r.tray.filter((x) => !moved.includes(x)).map((x) => <button key={x} {...item(x)}><PartArt id={r.model} part={x} /><span>{partNames[x][lang]}</span></button>)}</div>}
  </>;
}
