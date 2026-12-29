import type { ReactNode } from 'react';
import { clothColours, slotOf, type Colour } from '@/lib/learning/big-top';
import type { Outfit, Slot } from '@/lib/learning/word-rounds';

const skin = '#e0a878', ink = '#26333a';
/** Each piece of clothing, drawn in place on a 120 x 200 clown. */
const cloth: Record<string, (f: string) => ReactNode> = {
  cap: (f) => <><path d="M39 27Q39 5 60 5t21 22z" fill={f} /><path d="M58 21q28-3 36 5-2 4-36 2z" fill={f} stroke={ink} strokeOpacity=".3" /></>,
  hat: (f) => <><path d="M43 24V2h34v22z" fill={f} /><rect x="43" y="15" width="34" height="6" fill="#fff" opacity=".6" /><rect x="29" y="22" width="62" height="7" rx="3.5" fill={f} /></>,
  helmet: (f) => <><path d="M36 33Q34 4 60 4t24 29z" fill={f} /><path d="M52 6v24M68 6v24" stroke="#fff" strokeOpacity=".6" strokeWidth="4" /></>,
  'T-shirt': (f) => <path d="M47 64l-21 12 8 16 9-4v36h34V88l9 4 8-16-21-12q-13 8-26 0z" fill={f} />,
  sweater: (f) => <><path d="M47 62L24 76l-8 42 11 3 14-31v35h38V90l14 31 11-3-8-42-23-14q-13 8-26 0z" fill={f} /><path d="M41 100h38M41 112h38" stroke="#fff" strokeOpacity=".55" strokeWidth="4" /></>,
  jacket: (f) => <><path d="M47 62L24 76l-8 42 11 3 14-31v35h38V90l14 31 11-3-8-42-23-14-13 14z" fill={f} /><path d="M60 76v49" stroke={ink} strokeWidth="2.5" /><circle cx="66" cy="92" r="2.4" fill={ink} /><circle cx="66" cy="106" r="2.4" fill={ink} /></>,
  jeans: (f) => <><path d="M42 120h36l3 58H64l-4-40-4 40H39z" fill={f} /><path d="M42 126h36" stroke="#fff" strokeOpacity=".55" strokeWidth="2.5" /></>,
  skirt: (f) => <><path d="M44 120h32l13 36q-29 8-58 0z" fill={f} /><path d="M52 126l-6 30M68 126l6 30M60 126v32" stroke="#fff" strokeOpacity=".5" strokeWidth="2.5" /></>,
  shorts: (f) => <><path d="M42 120h36l4 31H63l-3-15-3 15H38z" fill={f} /><path d="M42 126h36" stroke="#fff" strokeOpacity=".55" strokeWidth="2.5" /></>,
  shoes: (f) => <><path d="M41 178h16v14H27q0-9 14-14zM63 178h16q14 5 14 14H63z" fill={f} /><path d="M27 192h30M63 192h30" stroke={ink} strokeWidth="3" /></>,
  socks: (f) => <><path d="M42 160h14v30H33q0-7 9-10zM64 160h14v20q9 3 9 10H64z" fill={f} /><path d="M42 167h14M64 167h14" stroke="#fff" strokeOpacity=".7" strokeWidth="4" /></>,
};
const Cloth = ({ id }: { id: string }) => { const [colour, thing] = id.split(' '); return cloth[thing](clothColours[colour as Colour]); };
const crop: Record<Slot, string> = { head: '24 -4 74 40', body: '10 56 100 72', legs: '24 114 72 70', feet: '22 154 76 42' };
/** One piece of clothing on its own. */
export const ClothArt = ({ id }: { id: string }) => <svg viewBox={crop[slotOf(id)]} aria-hidden="true"><Cloth id={id} /></svg>;
/** The clown in white underclothes, plus whatever they have on. */
export function Doll({ on }: { on: Outfit }) {
  return <svg viewBox="0 0 120 200" className="t2-doll" aria-hidden="true">
    <path d="M44 70L24 112M76 70l20 42" stroke={skin} strokeWidth="10" strokeLinecap="round" /><path d="M49 120v64M71 120v64" stroke={skin} strokeWidth="13" /><path d="M42 186h15M63 186h15" stroke={skin} strokeWidth="9" strokeLinecap="round" />
    <path d="M46 64h28l4 62H42z" fill="#fff" stroke="#c9d3d8" /><path d="M42 120h36l1 14H62l-2-5-2 5H41z" fill="#fff" stroke="#c9d3d8" />
    <circle cx="37" cy="36" r="10" fill="#ef7d32" /><circle cx="83" cy="36" r="10" fill="#ef7d32" /><circle cx="60" cy="38" r="23" fill={skin} /><circle cx="52" cy="37" r="2.8" fill={ink} /><circle cx="68" cy="37" r="2.8" fill={ink} /><circle cx="60" cy="44" r="4.5" fill="#d8412f" /><path d="M49 50q11 9 22 0" stroke={ink} strokeWidth="2.5" fill="none" strokeLinecap="round" />
    {(['legs', 'feet', 'body', 'head'] as const).map((s) => on[s] && <g key={s} className="t2-pop"><Cloth id={on[s]!} /></g>)}
  </svg>;
}
