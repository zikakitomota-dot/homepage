'use client';

// The hands-on boards of Taman Rama-rama.
import { useRef, useState, type CSSProperties, type KeyboardEvent, type PointerEvent } from 'react';
import type { GiveRound, JarRound, StoryRound } from '@/lib/learning/act-rounds';
import { bi, type Bi } from '@/lib/learning/lang';
import type { OrderRound, SortRound } from '@/lib/learning/play-rounds';
import { bugs, jawi, trustThings, type BangkuRound, type Bug as BugId, type DenaiRound, type HandRound, type PetalRound, type PiknikRound, type QiblaRound, type ReadRound, type RowRound, type SayapRound, type SediaRound, type TitipRound, type TrustRound, type UlatRound, type WingRound } from '@/lib/learning/taman-rama-rama';
import { GiveBoard, JarBoard, StoryBoard, type Face } from '../tahun-2/act-boards';
import { Icon } from '../tahun-2/icons';
import { useCarry, type Play } from '../tahun-2/play';
import { Choose, OrderBoard, SortBoard } from '../tahun-2/shared-boards';
import { Bug, Jawi, LookPic } from './garden-art';

export type TamanRound = PiknikRound | BangkuRound | TitipRound | SediaRound | UlatRound | SayapRound | DenaiRound;
const face: Face = (who, mood) => <Bug who={who as BugId} mood={mood} />;
const css = (vars: Record<string, string | number>) => vars as CSSProperties;

export function tamanAsk(r: TamanRound): Bi {
  switch (r.kind) {
    case 'titip': return bi('Kawan menitipkan barang. Ingat siapa punya, kemudian simpan dalam kotak.', 'Friends left things with you. Remember whose is whose, then put them in the box.');
    case 'kelopak': return bi('Apakah syarat sah solat? Letak lima kelopak pada bunga.', 'What are the conditions of solat? Put five petals on the flower.');
    case 'kiblat': return bi('Pusing sejadah supaya bahagian atasnya menghala ke tanda kiblat.', 'Turn the mat so that its top points to the qibla sign.');
    case 'rangkai': return r.look === 'ulat' ? bi(`Bina “${r.rumi}”. Mula dari kanan!`, `Build “${r.rumi}” (${r.en}). Start from the right!`) : bi(`Susun: “${r.rumi}”. Mula dari kanan!`, `Lay out “${r.rumi}”. Start from the right!`);
    case 'sayap': return bi(`Bina “${r.rumi}”. Perkataan pertama di sayap kanan.`, `Build “${r.rumi}” (${r.en}). The first word goes on the right wing.`);
    default: return r.ask;
  }
}

export function TamanBoard({ p }: { p: Play<TamanRound> }) {
  switch (p.round.kind) {
    case 'kisah': return <StoryBoard p={p as Play<StoryRound>} face={face} />;
    case 'balang': return <JarBoard p={p as Play<JarRound>} />;
    case 'beri': return <GiveBoard p={p as Play<GiveRound>} face={face} />;
    case 'sort': return <SortBoard p={p as Play<SortRound>} />;
    case 'order': return <OrderBoard p={p as Play<OrderRound>} />;
    case 'tangan': return <Hands p={p as Play<HandRound>} />;
    case 'titip': return <Trust p={p as Play<TrustRound>} />;
    case 'kelopak': return <Petals p={p as Play<PetalRound>} />;
    case 'kiblat': return <Qibla p={p as Play<QiblaRound>} />;
    case 'rangkai': return <Row p={p as Play<RowRound>} />;
    case 'jawi': return <ReadJawi p={p as Play<ReadRound>} />;
    case 'sayap': return <Wings p={p as Play<WingRound>} />;
  }
}

/** The child's own two hands, seen from behind: food goes in the right one. */
function Hands({ p }: { p: Play<HandRound> }) {
  const { round: r, lang, L } = p, [held, setHeld] = useState<string[]>([]);
  const { item, here } = useCarry((id, zone) => {
    if (held.includes(id)) return;
    if (zone !== 'kanan') { p.slip(bi('Itu tangan kiri. Adab makan: guna tangan kanan.', 'That is the left hand. Good manners: use the right hand.')); return; }
    const now = [...held, id]; setHeld(now);
    if (now.length === r.items.length) p.win(r.fact); else p.say(null);
  });
  const hand = (side: 'kiri' | 'kanan', name: string) => <div data-zone={side} role="group" aria-label={name}>
    <svg viewBox="0 0 100 120" aria-hidden="true"><g transform={side === 'kanan' ? 'translate(100 0) scale(-1 1)' : undefined}><path d="M24 120V92Q12 80 12 60V34a7 7 0 0 1 14 0v20V18a7.500 7.500 0 0 1 15 0v34V12a7.500 7.500 0 0 1 15 0v40V20a7.500 7.500 0 0 1 15 0v46q6-14 14-14 8 2 4 12-8 22-17 30v26z" fill="#e0a878" stroke="#a8693c" strokeWidth="3" strokeLinejoin="round" /></g></svg>
    <span>{side === 'kanan' && r.items.filter((x) => held.includes(x.id)).map((x) => <Icon key={x.id} id={x.icon} className="t2-pop" />)}</span><b>{name}</b>{here(side, L(`Letak di tangan ${side}`, `Put it in the ${side === 'kiri' ? 'left' : 'right'} hand`))}</div>;
  return <>
    <div className="t2-tray t2-three">{r.items.filter((x) => !held.includes(x.id)).map((x) => <button key={x.id} {...item(x.id)}><Icon id={x.icon} /><span>{x.name[lang]}</span></button>)}</div>
    <div className="t2-hands">{hand('kiri', L('Kiri', 'Left'))}{hand('kanan', L('Kanan', 'Right'))}</div>
  </>;
}

/** Look at who left what, close the box, then give each thing back to its owner. */
function Trust({ p }: { p: Play<TrustRound> }) {
  const { round: r, lang, L, done } = p, [shut, setShut] = useState(false), [back, setBack] = useState<string[]>([]);
  const { item, here } = useCarry((id, zone) => {
    const o = r.owners.find((x) => x.who === zone);
    if (!o || back.includes(id)) return;
    if (o.thing !== id) { p.slip(bi(`Itu bukan barang ${bugs[o.who]}. Ingat semula, atau lihat sekali lagi.`, `That does not belong to ${bugs[o.who]}. Think back, or take another look.`)); return; }
    const now = [...back, id]; setBack(now);
    if (now.length === r.owners.length) p.win(r.fact); else p.say(null);
  });
  const thing = (id: string) => <><Icon id={id} /><span>{trustThings[id][lang]}</span></>;
  return <>
    <ul className="t2-owners" data-n={r.owners.length}>{r.owners.map((o) => { const got = back.includes(o.thing), seen = !shut || got; return <li key={o.who} data-zone={shut ? o.who : undefined} data-got={got || undefined}>
      <Bug who={o.who} mood={got ? 'gembira' : 'biasa'} /><b>{bugs[o.who]}</b><div>{seen ? <span key={String(shut)} className="t2-pop">{thing(o.thing)}</span> : <i aria-hidden="true">?</i>}</div>
      {shut && !got && here(o.who, L(`Pulangkan kepada ${bugs[o.who]}`, `Give it back to ${bugs[o.who]}`))}</li>; })}</ul>
    {shut ? !done && <><div className="t2-tray t2-three t2-trustbox">{r.tray.filter((x) => !back.includes(x)).map((x) => <button key={x} {...item(x)}>{thing(x)}</button>)}</div>
      <button type="button" className="kc-soft" onClick={() => { setShut(false); p.say(null); }}>{L('Lihat semula', 'Look again')}</button></>
      : <button type="button" className="kc-go" onClick={() => { setShut(true); p.say(bi('Sekarang pulangkan. Barang siapa ini?', 'Now give them back. Whose is this?')); }}>{L('Simpan dalam kotak', 'Put them in the box')}</button>}
  </>;
}

/** Five right cards make five petals. */
function Petals({ p }: { p: Play<PetalRound> }) {
  const { round: r, lang, L, done } = p, [on, setOn] = useState<string[]>([]), [no, setNo] = useState<string[]>([]);
  const put = (id: string) => {
    if (done || on.includes(id) || no.includes(id)) return;
    if (!r.cards.find((x) => x.id === id)!.good) { setNo([...no, id]); p.slip(bi('Itu elok, tetapi bukan syarat sah solat. Cari yang lain.', 'That is nice, but it is not a condition of solat. Try another.')); return; }
    const now = [...on, id]; setOn(now);
    if (now.length === 5) p.win(r.fact); else p.say(null);
  };
  const { item } = useCarry((id, zone) => { if (zone === 'bunga') put(id); }, { onTap: put });
  return <>
    <div className="t2-petals" data-zone="bunga" role="img" aria-label={L(`${on.length} daripada 5 kelopak`, `${on.length} of 5 petals`)}><svg viewBox="0 0 120 150" aria-hidden="true"><path d="M60 62v86M60 118q22-2 26-22M60 130q-22-2-26-22" fill="none" stroke="#5c8a34" strokeWidth="6" strokeLinecap="round" />
      {[0, 1, 2, 3, 4].map((i) => <ellipse key={`${i}${i < on.length}`} cx="60" cy="25" rx="17" ry="21" transform={`rotate(${i * 72} 60 56)`} fill={i < on.length ? '#d8577a' : '#fffaf0'} stroke={i < on.length ? '#a8375a' : '#9db27a'} strokeWidth="3" strokeDasharray={i < on.length ? undefined : '6 5'} />)}<circle cx="60" cy="56" r="14" fill="#f2b92e" /></svg>
      {done && <ul>{r.cards.filter((x) => x.good).map((x) => <li key={x.id}>{x.name[lang]}</li>)}</ul>}</div>
    {!done && <div className="t2-tray t2-words">{r.cards.filter((x) => !on.includes(x.id)).map((x) => <button key={x.id} {...item(x.id, no.includes(x.id) ? 'kc-wrong' : '')} disabled={no.includes(x.id)}>{x.name[lang]}</button>)}</div>}
  </>;
}

/** Turn the mat by pulling it round, tapping where its top should point, or with the arrow keys. */
function Qibla({ p }: { p: Play<QiblaRound> }) {
  const { round: r, L, done } = p, [turn, setTurn] = useState(r.start), dial = useRef<HTMLDivElement>(null), pulling = useRef(false);
  const at = ((turn % 8) + 8) % 8;
  const aim = (e: PointerEvent) => {
    const b = dial.current!.getBoundingClientRect(), x = e.clientX - b.left - b.width / 2, y = e.clientY - b.top - b.height / 2;
    if (Math.hypot(x, y) < 14) return;
    const to = (Math.round(Math.atan2(x, -y) / (Math.PI / 4)) + 8) % 8, step = ((to - at + 12) % 8) - 4; // the short way round
    if (step) { setTurn(turn + step); p.say(null); }
  };
  const keys = (e: KeyboardEvent) => { const d = { ArrowRight: 1, ArrowUp: 1, ArrowLeft: -1, ArrowDown: -1 }[e.key]; if (d && !done) { e.preventDefault(); setTurn(turn + d); p.say(null); } };
  const names = lang8[p.lang];
  return <>
    <div ref={dial} className="t2-qibla" data-turn={at} data-done={done || undefined}
      onPointerDown={(e) => { if (done) return; pulling.current = true; e.currentTarget.setPointerCapture(e.pointerId); aim(e); }} onPointerMove={(e) => { if (pulling.current && !done) aim(e); }} onPointerUp={() => { pulling.current = false; }} onPointerCancel={() => { pulling.current = false; }}>
      <div className="t2-sign" style={css({ '--a': `${r.sign * 45}deg` })}><span><Icon id="kompas" /><b>{L('Kiblat', 'Qibla')}</b></span></div>
      <div className="t2-mat" role="slider" tabIndex={done ? -1 : 0} aria-label={L('Arah sejadah', 'Direction of the mat')} aria-valuemin={0} aria-valuemax={7} aria-valuenow={at} aria-valuetext={at === r.sign ? L('menghala ke tanda kiblat', 'pointing at the qibla sign') : names[at]} onKeyDown={keys} style={{ rotate: `${turn * 45}deg` }}><Icon id="sejadah" /></div>
    </div>
    {!done && <button type="button" className="kc-go" onClick={() => { if (at === r.sign) p.win(r.fact); else p.slip(bi('Belum. Tarik bahagian atas sejadah ke arah tanda kiblat.', 'Not yet. Pull the top of the mat towards the qibla sign.')); }}>{L('Sudah sedia', 'Ready')}</button>}
  </>;
}
const lang8 = { ms: ['atas', 'atas kanan', 'kanan', 'bawah kanan', 'bawah', 'bawah kiri', 'kiri', 'atas kiri'], en: ['up', 'up right', 'right', 'down right', 'down', 'down left', 'left', 'up left'] };

/** Put bits of Jawi in a row from right to left. A finished word turns the caterpillar into a butterfly. */
function Row({ p }: { p: Play<RowRound> }) {
  const { round: r, L, done } = p, [n, setN] = useState(0);
  const put = (id: string) => {
    if (done || +id < n) return;
    if (+id !== n) { const want = r.bits[n].rumi; p.slip(r.look === 'ulat' ? bi(`Itu “${r.bits[+id].rumi}”. Sekarang kita cari “${want}”.`, `That is “${r.bits[+id].rumi}”. Now we need “${want}”.`) : bi(`Itu “${r.bits[+id].rumi}”. Batu seterusnya “${want}”.`, `That is “${r.bits[+id].rumi}”. The next stone is “${want}”.`)); return; }
    setN(n + 1);
    if (n + 1 === r.count) p.win(r.fact); else p.say(null);
  };
  const { item } = useCarry((id, zone) => { if (zone === 'baris') put(id); }, { onTap: put });
  const slots = <ol dir="rtl" className="t2-row" data-look={r.look} data-n={r.count} data-zone="baris" aria-label={L('Dari kanan ke kiri', 'From right to left')}>
    {r.look === 'ulat' && <li className="t2-face"><Bug who="uli" mood={done ? 'gembira' : 'biasa'} /></li>}
    {r.bits.slice(0, r.count).map((x, i) => <li key={i} data-now={i === n || undefined} data-on={i < n || undefined}>{i < n ? <><Jawi className="t2-pop">{x.jawi}</Jawi><small dir="ltr">{x.rumi}</small></> : <i dir="ltr">{i + 1}</i>}</li>)}</ol>;
  return <>
    {r.look === 'ulat' ? <div className="t2-goal">{r.icon && <Icon id={r.icon} />}{done ? <Jawi className="t2-pop">{r.whole}</Jawi> : <b>{r.rumi}</b>}{done && <Bug who="riri" mood="gembira" className="t2-pop" />}</div> : done && <div className="t2-leaf"><Jawi>{r.whole}</Jawi></div>}
    {slots}
    {!done && <div dir="rtl" className="t2-tray t2-bits">{r.tray.filter((i) => i >= n).map((i) => <button key={i} {...item(String(i))}><Jawi>{r.bits[i].jawi}</Jawi></button>)}</div>}
  </>;
}

/** Jawi on a big leaf, and a few answers underneath. */
function ReadJawi({ p }: { p: Play<ReadRound> }) {
  const { round: r, lang, L, done } = p, of = (id: string) => r.options.find((x) => x.id === id)!, words = Boolean(r.options[0].text);
  return <>
    <div className="t2-leaf" data-lines={r.show.length}>{r.show.map((x) => <Jawi key={x}>{x}</Jawi>)}</div>
    <Choose list={r.options.map((x) => x.id)} right={r.answer} done={done} className={words ? 't2-says' : 't2-seen'} label={words ? undefined : (id) => L(`Gambar ${r.options.findIndex((x) => x.id === id) + 1}`, `Picture ${r.options.findIndex((x) => x.id === id) + 1}`)}
      face={(id) => { const x = of(id); return x.text ? x.text[lang] : x.look ? <LookPic look={x.look} /> : <Icon id={x.icon!} />; }} onRight={() => p.win(r.fact)} onWrong={() => p.slip(r.clue)} />
  </>;
}

/** Two word cards make the two wings of a butterfly. */
function Wings({ p }: { p: Play<WingRound> }) {
  const { round: r, L, done } = p, [on, setOn] = useState<string[]>([]);
  const { item, here } = useCarry((id, zone) => {
    if (on.includes(id)) return;
    const want = zone === 'kanan' ? r.right : r.left;
    if (id !== want) { p.slip(id === r.right || id === r.left ? bi(`“${id}” sayap yang satu lagi. Jawi bermula dari kanan.`, `“${id}” goes on the other wing. Jawi starts from the right.`) : bi(`Itu “${id}”. Kita cari “${want}”.`, `That is “${id}”. We need “${want}”.`)); return; }
    const now = [...on, id]; setOn(now);
    if (now.length === 2) p.win(r.fact); else p.say(null);
  });
  const wing = (zone: 'kiri' | 'kanan', id: string, name: string) => <div data-zone={zone} data-on={on.includes(id) || undefined} role="group" aria-label={name}><svg viewBox="0 0 100 120" preserveAspectRatio="none" aria-hidden="true"><path transform={zone === 'kiri' ? 'translate(100 0) scale(-1 1)' : undefined} d="M2 66C14 8 78-8 95 20c10 22-6 40-20 45 20 8 18 40-4 50C44 124 10 108 2 66z" /></svg>{on.includes(id) ? <Jawi className="t2-pop">{jawi[id]}</Jawi> : <i>{zone === 'kanan' ? 1 : 2}</i>}{here(zone, L(`Letak di sayap ${zone}`, `Put it on the ${zone === 'kanan' ? 'right' : 'left'} wing`))}</div>;
  return <>
    <div className="t2-wings" data-done={done || undefined}>{wing('kiri', r.left, L('Sayap kiri', 'Left wing'))}<div><LookPic look={r.look} /></div>{wing('kanan', r.right, L('Sayap kanan', 'Right wing'))}</div>
    {!done && <div dir="rtl" className="t2-tray t2-bits">{r.tray.filter((x) => !on.includes(x)).map((x) => <button key={x} {...item(x)}><Jawi>{jawi[x]}</Jawi></button>)}</div>}
  </>;
}
