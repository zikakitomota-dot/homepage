'use client';

// The hands-on boards of Bot Memerang.
import { useRef, useState, type CSSProperties, type PointerEvent, type ReactNode } from 'react';
import type { GiveRound, JarRound, PackRound, SpotRound, StoryRound, WipeRound } from '@/lib/learning/act-rounds';
import { covers, duties, dutyAt, family, fun, kin, otters, strength, turnFault, type AgreeRound, type BantuRound, type BeraniRound, type CardRound, type EnoughRound, type GilirRound, type HeningRound, type JadualRound, type KataRound, type KeluargaRound, type KongsiRound, type Otter as OtterId, type PasarRound, type PullRound, type ShareRound, type TarikRound, type TreeRound, type TurnRound, type WheelRound } from '@/lib/learning/bot-memerang';
import { bi, type Bi } from '@/lib/learning/lang';
import type { OrderRound, SortRound } from '@/lib/learning/play-rounds';
import { GiveBoard, JarBoard, PackBoard, SpotBoard, StoryBoard, WipeBoard, type Face } from '../tahun-2/act-boards';
import { Icon } from '../tahun-2/icons';
import { Pull, useCarry, type Play } from '../tahun-2/play';
import { OrderBoard, SortBoard } from '../tahun-2/shared-boards';
import { Otter } from './otters';

export type BotRound = HeningRound | BantuRound | JadualRound | KataRound | KeluargaRound | KongsiRound | BeraniRound | TarikRound | PasarRound | GilirRound;
type Of<K extends BotRound['kind']> = Extract<BotRound, { kind: K }>;
const face: Face = (who, mood) => <Otter who={who as OtterId} mood={mood} />;
const css = (vars: Record<string, string | number>) => vars as CSSProperties;

export function botAsk(r: BotRound): Bi {
  switch (r.kind) {
    case 'roda': return bi('Pusing roda supaya semua dapat tugas yang mereka boleh buat.', 'Turn the wheel until everyone has a job they can do.');
    case 'kad': return bi(`${r.gift.did.ms} Buat kad terima kasih!`, `${r.gift.did.en} Make a thank-you card!`);
    case 'salasilah': return bi('Lala kakak saya, Pipi adik saya. Gantung setiap gambar di tempatnya.', 'Lala is older than me and Pipi is younger. Hang each picture in its place.');
    case 'kongsi': return r.pile ? bi(`Bahagikan ${r.name.ms} supaya semua dapat sama banyak.`, `Share the ${r.name.en} so everyone gets the same.`) : bi(`Ini tidak adil! Alihkan ${r.name.ms} supaya sama banyak.`, `This is not fair! Move the ${r.name.en} so all have the same.`);
    case 'tarik': return bi(`Berat ${r.thing.name.ms} ini ${r.load}. Ajak ahli keluarga menarik bersama.`, `This ${r.thing.name.en} weighs ${r.load}. Ask the family to pull together.`);
    case 'cukup': return bi(`Seorang makan ${r.per} ${r.name.ms}. Tarik sampai cukup untuk ${r.people.length} orang.`, `Each otter eats ${r.per} ${r.name.en}. Pull until there is enough for ${r.people.length}.`);
    case 'sepakat': return bi('Mereka mahu bermain bersama. Cari yang kedua-duanya suka.', 'They want to play together. Find what both of them like.');
    case 'gilir': return bi('Siapa guna buaian? Ketik petak kosong. Giliran mesti sama banyak.', 'Who has the hammock? Tap the empty boxes. Turns must be equal.');
    default: return r.ask;
  }
}
export function BotBoard({ p }: { p: Play<BotRound> }): ReactNode {
  const as = <K extends BotRound['kind']>() => p as unknown as Play<Of<K>>;
  switch (p.round.kind) {
    case 'kisah': return <StoryBoard p={p as unknown as Play<StoryRound>} face={face} />;
    case 'spot': return <SpotBoard p={p as unknown as Play<SpotRound>} />;
    case 'pack': return <PackBoard p={p as unknown as Play<PackRound>} />;
    case 'lap': return <WipeBoard p={p as unknown as Play<WipeRound>} />;
    case 'beri': return <GiveBoard p={p as unknown as Play<GiveRound>} face={face} />;
    case 'balang': return <JarBoard p={p as unknown as Play<JarRound>} />;
    case 'sort': return <SortBoard p={p as unknown as Play<SortRound>} />;
    case 'order': return <OrderBoard p={p as unknown as Play<OrderRound>} />;
    case 'roda': return <Wheel p={as<'roda'>()} />;
    case 'kad': return <Card p={as<'kad'>()} />;
    case 'salasilah': return <Tree p={as<'salasilah'>()} />;
    case 'kongsi': return <Share p={as<'kongsi'>()} />;
    case 'tarik': return <Rope p={as<'tarik'>()} />;
    case 'cukup': return <Enough p={as<'cukup'>()} />;
    case 'sepakat': return <Agree p={as<'sepakat'>()} />;
    case 'gilir': return <Turns p={as<'gilir'>()} />;
  }
}

/** Turn the wheel (drag it round, or tap for one step) until every job suits the otter beside it. */
function Wheel({ p }: { p: Play<WheelRound> }) {
  const { round: r, lang, L, done } = p, [turn, setTurn] = useState(0), [extra, setExtra] = useState(0);
  const box = useRef<HTMLButtonElement>(null), spin = useRef<{ from: number; total: number } | null>(null), dragged = useRef(false);
  const angle = (e: PointerEvent) => { const b = box.current!.getBoundingClientRect(); return (Math.atan2(e.clientY - b.top - b.height / 2, e.clientX - b.left - b.width / 2) * 180) / Math.PI; };
  const step = (n: number) => { p.say(null); setTurn(turn + n); };
  const move = (e: PointerEvent) => { const s = spin.current; if (!s) return; const a = angle(e); let d = a - s.from; d -= Math.round(d / 360) * 360; s.total += d; s.from = a; setExtra(s.total); };
  const up = () => { const s = spin.current; spin.current = null; setExtra(0); if (s && Math.abs(s.total) > 12) { dragged.current = true; step(Math.round(s.total / 90)); } };
  const deg = turn * 90 + extra, job = (i: number) => dutyAt(r.wheel, i, turn);
  const go = () => { const i = r.crew.findIndex((_, k) => !r.can[k].includes(job(k))); if (i < 0) { p.win(bi('Semua dapat tugas yang sesuai. Bot sedia belayar!', 'Everyone has a job that suits them. Ready to sail!')); return; } p.slip(bi(`${otters[r.crew[i]].ms} tidak boleh ${duties[job(i)].name.ms}. Pusing lagi.`, `${otters[r.crew[i]].en} cannot ${duties[job(i)].name.en}. Keep turning.`)); };
  return <>
    <div className="t2-duty">
      {r.crew.map((w, i) => <div key={w} data-seat={i}><Otter who={w} mood={done ? 'gembira' : 'biasa'} /><b>{otters[w][lang]}</b><span role="img" aria-label={L(`Boleh: ${r.can[i].map((x) => duties[x].name.ms).join(', ')}`, `Can: ${r.can[i].map((x) => duties[x].name.en).join(', ')}`)}>{r.can[i].map((x) => <Icon key={x} id={duties[x].icon} />)}</span></div>)}
      <button ref={box} type="button" className="t2-helm" data-turn={((turn % 4) + 4) % 4} disabled={done} style={{ '--deg': `${deg}deg` } as CSSProperties} aria-label={L(`Pusing roda. Sekarang: ${r.crew.map((w, i) => `${otters[w].ms} ${duties[job(i)].name.ms}`).join(', ')}`, `Turn the wheel. Now: ${r.crew.map((w, i) => `${otters[w].en}: ${duties[job(i)].name.en}`).join(', ')}`)}
        onPointerDown={(e) => { dragged.current = false; spin.current = { from: angle(e), total: 0 }; e.currentTarget.setPointerCapture(e.pointerId); }} onPointerMove={move} onPointerUp={up} onPointerCancel={() => { spin.current = null; setExtra(0); }}
        onClick={() => { if (dragged.current) { dragged.current = false; return; } step(1); }}>
        <span>{r.wheel.map((x, i) => <i key={x} data-at={i}><Icon id={duties[x].icon} /></i>)}</span></button>
    </div>
    <ul className="t2-key">{r.wheel.map((x) => <li key={x}><Icon id={duties[x].icon} />{duties[x].name[lang]}</li>)}</ul>
    {!done && <button type="button" className="kc-go" onClick={go}>{L('Mula bekerja', 'Start work')}</button>}
  </>;
}

/** Choose a cover and the right reason, then hand over the card. */
function Card({ p }: { p: Play<CardRound> }) {
  const { round: r, lang, L, done } = p, [cover, setCover] = useState<string | null>(null), [why, setWhy] = useState<string | null>(null);
  const name = otters[r.gift.who];
  return <>
    <div className="t2-card" data-done={done || undefined}><Otter who={r.gift.who} mood={done ? 'gembira' : 'biasa'} /><div>{cover ? <Icon id={cover} className="t2-pop" /> : <i aria-hidden="true" />}<p>{L(`Terima kasih, ${name.ms},`, `Thank you, ${name.en},`)} {why ? r.reasons.find((g) => g.who === why)!.reason[lang] : '…'}</p></div></div>
    {!done && <>
      <div className="t2-covers" role="group" aria-label={L('Pilih gambar kad', 'Choose a picture')}>{covers.map((x) => <button key={x} type="button" data-cover={x} aria-pressed={cover === x} aria-label={{ bunga: L('bunga', 'flower'), matahari: L('matahari', 'sun'), hati: L('hati', 'heart'), rama: L('rama-rama', 'butterfly') }[x]} onClick={() => setCover(x)}><Icon id={x} /></button>)}</div>
      <div className="t2-choose t2-says" role="group" aria-label={L('Pilih sebabnya', 'Choose the reason')}>{r.reasons.map((g) => <button key={g.who} type="button" data-why={g.who} aria-pressed={why === g.who} onClick={() => { p.say(null); setWhy(g.who); }}>{g.reason[lang]}</button>)}</div>
      <button type="button" className="kc-go" disabled={!cover || !why} onClick={() => { if (why === r.gift.who) p.win(r.fact); else p.slip(bi(`Itu bukan sebabnya. ${r.gift.did.ms}`, `That is not the reason. ${r.gift.did.en}`)); }}>{L('Beri kad', 'Give the card')}</button>
    </>}
  </>;
}

/** The family tree on the wall. Each empty frame says who belongs in it. */
function Tree({ p }: { p: Play<TreeRound> }) {
  const { round: r, lang, L, done } = p, [hung, setHung] = useState<OtterId[]>([]);
  const { item, here } = useCarry((id, zone) => {
    const z = zone as OtterId; if (hung.includes(z) || !r.gaps.includes(z)) return;
    if (id !== zone) { p.slip(bi(`Bingkai itu untuk ${kin[z].ms}. Siapa dia?`, `That frame is for ${kin[z].en}. Who is that?`)); return; }
    const now = [...hung, z]; setHung(now);
    if (now.length === r.gaps.length) p.win(r.fact); else p.say(null);
  });
  const row = (list: readonly OtterId[]) => <div>{list.map((w) => { const gap = r.gaps.includes(w) && !hung.includes(w); return <div key={w} className="t2-frame" data-zone={w} data-gap={gap || undefined}>{gap ? <><i aria-hidden="true">?</i><small>{kin[w][lang]}</small>{here(w, L(`Gantung di bingkai ${kin[w].ms}`, `Hang in the frame for ${kin[w].en}`))}</> : <><Otter who={w} mood={done ? 'gembira' : 'biasa'} /><b>{otters[w][lang]}</b></>}</div>; })}</div>;
  return <>
    <div className="t2-tree">{row(family.slice(0, 2))}{row(family.slice(2, 4))}{row(family.slice(4))}</div>
    <div className="t2-tray t2-heads">{r.tray.filter((w) => !hung.includes(w)).map((w) => <button key={w} {...item(w)}><Otter who={w} /><span>{otters[w][lang]}</span></button>)}</div>
  </>;
}

/** Move food between the pot and the plates until everyone has the same. */
function Share({ p }: { p: Play<ShareRound> }) {
  const { round: r, lang, L, done } = p;
  const [at, setAt] = useState<number[]>(() => [...r.start.flatMap((n, i) => Array<number>(n).fill(i)), ...Array<number>(r.pile).fill(-1)]);
  const { item, here } = useCarry((id, zone) => { if (done) return; p.say(null); setAt(at.map((x, i) => (String(i) === id ? +zone : x))); });
  const on = (z: number) => at.flatMap((x, i) => (x === z ? [i] : []));
  const bits = (z: number) => <div className="t2-bites">{on(z).map((i) => <button key={i} {...item(String(i))} disabled={done} aria-label={r.name[lang]}><Icon id={r.food} /></button>)}</div>;
  const go = () => {
    if (on(-1).length) { p.slip(bi('Masih ada yang belum dibahagikan.', 'Some has not been shared out yet.')); return; }
    const n = r.who.map((_, i) => on(i).length); if (n.every((x) => x === r.each)) { p.win(r.fact); return; }
    const hi = n.indexOf(Math.max(...n)), lo = n.indexOf(Math.min(...n));
    p.slip(bi(`${otters[r.who[hi]].ms} dapat ${n[hi]}, ${otters[r.who[lo]].ms} dapat ${n[lo]}. Belum sama.`, `${otters[r.who[hi]].en} has ${n[hi]} and ${otters[r.who[lo]].en} has ${n[lo]}. Not equal yet.`));
  };
  const mood = (i: number) => { if (done) return 'gembira'; const n = on(i).length; return n < Math.max(...r.who.map((_, k) => on(k).length)) && !on(-1).length ? 'sedih' : 'biasa'; };
  return <>
    <div className="t2-plates" data-n={r.who.length}>{r.who.map((w, i) => <div key={w} className="t2-plate" data-zone={i} role="group" aria-label={`${otters[w][lang]}: ${on(i).length}`}><Otter who={w} mood={mood(i)} /><b>{otters[w][lang]}: {on(i).length}</b>{bits(i)}{here(String(i), L(`Beri kepada ${otters[w].ms}`, `Give to ${otters[w].en}`))}</div>)}</div>
    {r.pile > 0 && !done && <div className="t2-pot" data-zone="-1" role="group" aria-label={L('Periuk', 'Pot')}>{bits(-1)}{here('-1', L('Letak semula dalam periuk', 'Put it back in the pot'))}</div>}
    {!done && <button type="button" className="kc-go" onClick={go}>{L('Sudah adil?', 'Is it fair?')}</button>}
  </>;
}

/** Everybody on the rope adds their strength; the load comes up as far as the strength allows. */
function Rope({ p }: { p: Play<PullRound> }) {
  const { round: r, lang, L, done } = p, [team, setTeam] = useState<OtterId[]>([]);
  const sum = team.reduce((n, x) => n + strength[x], 0), add = (id: string) => { if (done || team.includes(id as OtterId)) return; p.say(null); setTeam([...team, id as OtterId]); };
  const { item } = useCarry((id, zone) => { if (zone === 'tali') add(id); }, { onTap: add });
  const dots = (w: OtterId) => <em aria-label={L(`kekuatan ${strength[w]}`, `strength ${strength[w]}`)}>{Array.from({ length: strength[w] }, (_, i) => <i key={i} />)}</em>;
  return <>
    <div className="t2-haul" data-done={done || undefined} style={css({ '--up': Math.min(1, sum / r.load) })}><div className="t2-load"><s /><Icon id={r.thing.icon} /><b>{r.load}</b></div>
      <div className="t2-rope" data-zone="tali" role="group" aria-label={L('Tali', 'Rope')}>{team.map((w) => <button key={w} type="button" data-off={w} disabled={done} aria-label={L(`${otters[w].ms} berhenti`, `${otters[w].en} stops`)} onClick={() => setTeam(team.filter((x) => x !== w))}><Otter who={w} mood={done ? 'gembira' : 'biasa'} className="t2-pop" /></button>)}<output>{L('Kekuatan', 'Strength')}: {sum}</output></div></div>
    <div className="t2-tray t2-heads">{r.crew.filter((w) => !team.includes(w)).map((w) => <button key={w} {...item(w)}><Otter who={w} /><span>{otters[w][lang]}</span>{dots(w)}</button>)}</div>
    {!done && <button type="button" className="kc-go" disabled={!team.length} onClick={() => { if (sum >= r.load) p.win(r.fact); else p.slip(bi(`Kekuatan kita ${sum}, berat ${r.thing.name.ms} ${r.load}. Ajak lagi!`, `Our strength is ${sum} and the ${r.thing.name.en} weighs ${r.load}. Ask more!`)); }}>{L('Satu, dua, tarik!', 'One, two, pull!')}</button>}
  </>;
}

/** Take just enough: too little leaves someone hungry, too much is wasted. */
function Enough({ p }: { p: Play<EnoughRound> }) {
  const { round: r, lang, L, done } = p, [n, setN] = useState(0), want = r.per * r.people.length;
  const fed = (i: number) => n >= (i + 1) * r.per;
  return <>
    <div className="t2-guests">{r.people.map((w, i) => <Otter key={w} who={w} mood={done ? 'gembira' : fed(i) ? 'biasa' : p.misses ? 'sedih' : 'biasa'} />)}</div>
    <div className="t2-stall" role="img" aria-label={`${n} ${r.name[lang]}`}>{Array.from({ length: r.max }, (_, i) => <span key={i} data-on={i < n || undefined}><Icon id={r.icon} /></span>)}</div>
    <Pull value={n} max={r.max} onChange={(x) => { setN(x); p.say(null); }} disabled={done} label={L('Banyaknya', 'How many')} text={`${n} ${r.name[lang]}`} className="t2-take"><output>{n}</output></Pull>
    {!done && <button type="button" className="kc-go" disabled={!n} onClick={() => { if (n === want) p.win(r.fact); else p.slip(n < want ? bi(`Belum cukup. ${n} untuk ${r.people.length} orang, ada yang lapar.`, `Not enough. With ${n} for ${r.people.length}, someone goes hungry.`) : bi('Terlebih! Yang tidak habis akan terbuang.', 'Too many! What is left over will be wasted.')); }}>{L('Ambil', 'Take them')}</button>}
  </>;
}

/** Two otters, two lists of likes, and one thing that suits both. */
function Agree({ p }: { p: Play<AgreeRound> }) {
  const { round: r, lang, L, done } = p;
  const { item, here } = useCarry((id, zone) => {
    if (zone !== 'sepakat' || done) return;
    if (id === r.answer) { p.win(r.fact); return; }
    const a = r.likes[0].includes(id) ? 0 : 1, [x, y] = [r.two[a], r.two[1 - a]];
    p.slip(bi(`${otters[x].ms} suka itu, tetapi ${otters[y].ms} tidak. Cari jalan tengah.`, `${otters[x].en} likes that, but ${otters[y].en} does not. Find a middle way.`));
  });
  const one = (i: 0 | 1) => <div className="t2-likes"><Otter who={r.two[i]} mood={done ? 'gembira' : 'biasa'} /><b>{L(`${otters[r.two[i]].ms} suka`, `${otters[r.two[i]].en} likes`)}</b><ul>{r.likes[i].map((x) => <li key={x}><Icon id={x} /><span>{fun[x][lang]}</span></li>)}</ul></div>;
  return <>
    <div className="t2-agree">{one(0)}{one(1)}<div data-zone="sepakat" className="t2-deal">{done ? <><Icon id={r.answer} className="t2-pop" /><b>{fun[r.answer][lang]}</b></> : <><b>{L('Kita main…', 'Let’s…')}</b>{here('sepakat', L('Pilih ini', 'Choose this'))}</>}</div></div>
    {!done && <div className="t2-tray t2-three">{r.tray.map((x) => <button key={x} {...item(x)}><Icon id={x} /><span>{fun[x][lang]}</span></button>)}</div>}
  </>;
}

/** Tap an empty turn to change who has it. */
function Turns({ p }: { p: Play<TurnRound> }) {
  const { round: r, lang, L, done } = p, [t, setT] = useState(r.turns);
  const count = (w: number) => t.filter((x) => x === w).length;
  const go = () => { const f = turnFault(r.who.length, t as number[]); if (!f) p.win(r.fact); else p.slip(f === 'dua' ? bi('Ada yang naik dua kali berturut-turut. Beri orang lain dulu.', 'Someone goes twice in a row. Let another go first.') : bi('Giliran belum sama banyak. Kira setiap orang.', 'The turns are not equal yet. Count each one.')); };
  return <>
    <div className="t2-hammock"><Icon id="buaian" />{r.who.map((w, i) => <span key={w}><Otter who={w} mood={done ? 'gembira' : 'biasa'} /><b>{otters[w][lang]}: {count(i)}</b></span>)}</div>
    <ol className="t2-turns2" data-n={t.length}>{t.map((x, i) => <li key={i}><button type="button" data-slot={i} disabled={done || r.turns[i] !== null} aria-label={L(`Giliran ${i + 1}: ${x === null ? 'kosong' : otters[r.who[x]].ms}`, `Turn ${i + 1}: ${x === null ? 'empty' : otters[r.who[x]].en}`)} onClick={() => { p.say(null); setT(t.map((o, k) => (k === i ? (o === null ? 0 : (o + 1) % r.who.length) : o))); }}><i>{i + 1}</i>{x === null ? <b>?</b> : <Otter who={r.who[x]} />}</button></li>)}</ol>
    {!done && <button type="button" className="kc-go" disabled={t.includes(null)} onClick={go}>{L('Mula berbuai', 'Start swinging')}</button>}
  </>;
}
