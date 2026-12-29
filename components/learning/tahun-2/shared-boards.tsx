'use client';

import { useState, type ReactNode } from 'react';
import type { OrderRound, SortRound } from '@/lib/learning/play-rounds';
import { Icon } from './icons';
import { useCarry, type Play } from './play';

/** Answers to choose from. A wrong one is crossed out. */
export function Choose<T extends string | number>({ list, right, onRight, onWrong, face, done, label, className = '' }: { list: readonly T[]; right: T; onRight: () => void; onWrong: (x: T) => void; face: (x: T) => ReactNode; done: boolean; label?: (x: T) => string; className?: string }) {
  const [wrong, setWrong] = useState<T[]>([]);
  return <div className={`t2-choose ${className}`} data-n={list.length}>{list.map((x) => <button key={x} type="button" data-pick={x} aria-label={label?.(x)} disabled={done || wrong.includes(x)} className={wrong.includes(x) ? 'kc-wrong' : done && x === right ? 't2-right' : undefined} onClick={() => { if (x === right) onRight(); else { setWrong([...wrong, x]); onWrong(x); } }}>{face(x)}</button>)}</div>;
}

/** Drag each thing into the bin it belongs to. */
export function SortBoard({ p }: { p: Play<SortRound> }) {
  const { round: r, lang, L } = p;
  const [placed, setPlaced] = useState<string[]>([]);
  const { item, here } = useCarry((id, zone) => {
    const x = r.items.find((i) => i.id === id);
    if (!x || placed.includes(id)) return;
    if (x.bin !== zone) { p.slip(r.why[x.bin]); return; }
    const now = [...placed, id];
    setPlaced(now);
    if (now.length === r.items.length) p.win(r.fact); else p.say(null);
  });
  const face = (x: SortRound['items'][number]) => <>{x.icon && <Icon id={x.icon} />}<span>{x.name[lang]}</span></>;
  return <>
    <div className={`t2-tray${r.items.some((x) => x.icon) ? '' : ' t2-words'}`}>{r.items.filter((x) => !placed.includes(x.id)).map((x) => <button key={x.id} {...item(x.id)}>{face(x)}</button>)}</div>
    <div className="t2-bins" data-n={r.bins.length}>{r.bins.map((b) => <div key={b.id} className="t2-bin" data-zone={b.id} role="group" aria-label={b.name[lang]}>
      <b>{b.name[lang]}</b>
      <div>{r.items.filter((x) => x.bin === b.id && placed.includes(x.id)).map((x) => <span key={x.id} className="t2-in">{face(x)}</span>)}</div>
      {here(b.id, L(`Letak di ${b.name.ms}`, `Put it in ${b.name.en}`))}
    </div>)}</div>
  </>;
}

/** Drag the pieces into the right order. */
export function OrderBoard({ p }: { p: Play<OrderRound> }) {
  const { round: r, lang, L } = p;
  const [placed, setPlaced] = useState<number[]>([]);
  const { item, here } = useCarry((id, zone) => {
    const n = +id, slot = +zone;
    if (placed.includes(n)) return;
    if (n !== slot) {
      const s = r.steps[n].name;
      p.slip(r.clue ?? { ms: `“${s.ms}” bukan nombor ${slot + 1}. Fikir: apa yang jadi sebelum itu?`, en: `“${s.en}” is not number ${slot + 1}. Think: what happens before it?` });
      return;
    }
    const now = [...placed, n];
    setPlaced(now);
    if (now.length === r.steps.length) p.win(r.fact); else p.say(null);
  });
  const face = (n: number) => <>{r.steps[n].icon && <Icon id={r.steps[n].icon!} />}<span>{r.steps[n].name[lang]}</span></>;
  return <>
    <ol className={`t2-line${r.steps[0].icon ? '' : ' t2-words'}`} data-n={r.steps.length}>{r.steps.map((_, i) => <li key={i} data-zone={i} className={placed.includes(i) ? 't2-full' : undefined}><i>{i + 1}</i>{placed.includes(i) ? face(i) : here(String(i), L(`Letak di nombor ${i + 1}`, `Put it at number ${i + 1}`))}</li>)}</ol>
    <div className={`t2-tray${r.steps[0].icon ? '' : ' t2-words'}`}>{r.mixed.filter((n) => !placed.includes(n)).map((n) => <button key={n} {...item(String(n))}>{face(n)}</button>)}</div>
  </>;
}
