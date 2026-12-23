// Pictures for Word Bakery. Things drawn for other games are reused; the rest are drawn here in the same style.
import type { ReactNode } from 'react';
import { PlateArt } from '@/components/learning/wobbly-hotel/breakfast-art';
import { TownPicture } from '@/components/games/town-pictures';
import type { BakeryWord } from '@/lib/games/word-bakery';

const ink = '#1b2a3a';
const ln = { stroke: ink, strokeWidth: 2, strokeLinejoin: 'round', strokeLinecap: 'round' } as const;
const eyes = (x1: number, x2: number, y: number) => <><circle cx={x1} cy={y} r="1.6" fill={ink} stroke="none" /><circle cx={x2} cy={y} r="1.6" fill={ink} stroke="none" /></>;

const drawn: Partial<Record<BakeryWord, ReactNode>> = {
  cat: <g {...ln}><path d="M9 7l3 14h24l3-14-10 6H19z" fill="#f0a04b" /><ellipse cx="24" cy="27" rx="16" ry="14" fill="#f0a04b" />{eyes(18, 30, 25)}<path d="M22 30h4l-2 2zM24 32c-1 3-4 3-5 1M24 32c1 3 4 3 5 1M4 26l8 2M4 33l8-1M44 26l-8 2M44 33l-8-1" fill="none" /></g>,
  map: <g {...ln}><path d="M4 11l13-5 14 5 13-5v31l-13 5-14-5-13 5z" fill="#fbe9b8" /><path d="M17 6v31M31 11v31" /><path d="M8 32c5-9 9 2 14-8s8 0 12-9" fill="none" stroke="#2f80ed" strokeDasharray="1 5" strokeWidth="3" /><path d="m34 11 6 6M40 11l-6 6" stroke="#d64545" strokeWidth="3" /></g>,
  van: <g {...ln}><path d="M3 12h28l9 11 5 2v11H3z" fill="#2f80ed" /><path d="M30 16l7 8h-7z" fill="#dff3f7" /><path d="M8 16h16v7H8z" fill="#fff" /><circle cx="13" cy="37" r="5" fill="#55606b" /><circle cx="35" cy="37" r="5" fill="#55606b" /></g>,
  can: <g {...ln}><path d="M11 10v29c0 6 26 6 26 0V10" fill="#dfe7ec" /><path d="M11 17c5 4 21 4 26 0v17c-5 4-21 4-26 0z" fill="#d64545" /><ellipse cx="24" cy="10" rx="13" ry="4.5" fill="#c3d0d6" /><circle cx="24" cy="28" r="5" fill="#f4b63f" /></g>,
  net: <g {...ln}><path d="M21 24 5 44" stroke="#7d531c" strokeWidth="5" /><ellipse cx="30" cy="16" rx="13" ry="12" fill="#fff" /><path d="M20 9l18 17M27 5l15 14M18 17l11 11M40 9 22 26M33 5 18 19M42 18 32 28" stroke="#6b8597" strokeWidth="1.5" /><ellipse cx="30" cy="16" rx="13" ry="12" fill="none" strokeWidth="3.5" /></g>,
  pen: <g {...ln}><path d="M31 6l11 11-24 24-13 3 3-13z" fill="#2f80ed" /><path d="M8 31l10 10-13 3z" fill="#dfe7ec" /><path d="M28 9l11 11" /><path d="M34 21l-11 11" stroke="#bfe3f5" strokeWidth="3" /></g>,
  hen: <g {...ln}><path d="M20 42v-5M28 42v-5M16 43h6M25 43h6" stroke="#e08a00" /><path d="M8 12c6-6 12-2 13 7 5 4 12 1 15-7 9 4 8 26-12 26C9 38 7 26 8 12z" fill="#b5642a" /><path d="M7 9c0-4 3-4 4-2 1-4 5-3 4 1" fill="#d64545" /><path d="m8 15-6 2 6 3z" fill="#f4b63f" /><path d="M22 25c5 7 11 5 13 0" fill="none" /><circle cx="12" cy="14" r="1.5" fill={ink} /></g>,
  web: <g {...ln} fill="none"><path d="M24 3v42M3 24h42M9 9l30 30M39 9 9 39" stroke="#7d8b96" /><path d="M24 15l6 3 3 6-3 6-6 3-6-3-3-6 3-6zM24 7l12 5 5 12-5 12-12 5-12-5-5-12 5-12z" stroke="#7d8b96" /><path d="M26 28l-6-4M26 34l-7 1M36 28l6-4M36 34l7 1" /><circle cx="31" cy="31" r="6" fill="#6b3fa0" /><circle cx="29" cy="30" r="1.2" fill="#fff" stroke="none" /><circle cx="33" cy="30" r="1.2" fill="#fff" stroke="none" /></g>,
  pig: <g {...ln}><path d="M9 8l9 5-8 9zM39 8l-9 5 8 9z" fill="#f28fae" /><circle cx="24" cy="26" r="16" fill="#f7b0c6" />{eyes(17, 31, 22)}<ellipse cx="24" cy="29" rx="7" ry="5" fill="#f28fae" /><path d="M22 28v2M26 28v2" strokeWidth="2.5" /><path d="M19 37q5 3 10 0" fill="none" /></g>,
  pin: <g {...ln}><path d="M24 26v18" strokeWidth="3" stroke="#6b7a86" /><path d="M16 5h16l-3 5v8l6 8H13l6-8v-8z" fill="#d64545" /><path d="M22 11v7" stroke="#fff" /></g>,
  dog: <g {...ln}><path d="M12 12c8-7 16-7 24 0l1 16c0 17-26 17-26 0z" fill="#d9ab72" /><path d="M13 11C4 9 3 21 6 29c4 2 7-3 7-9zM35 11c9-2 10 10 7 18-4 2-7-3-7-9z" fill="#8a5a3b" />{eyes(19, 29, 22)}<ellipse cx="24" cy="29" rx="4" ry="3" fill={ink} /><path d="M24 32v3" /><path d="M20 35h8c0 9-8 9-8 0z" fill="#f28fae" /></g>,
  log: <g {...ln}><path d="M12 14h25c9 0 9 21 0 21H12z" fill="#a8693a" /><ellipse cx="12" cy="24.5" rx="7" ry="10.5" fill="#f0cf9c" /><ellipse cx="12" cy="24.5" rx="3" ry="5" fill="none" /><path d="M24 20h12M22 28h9" stroke="#6f4120" /><path d="M29 14c0-6 4-8 8-8 0 5-2 8-5 8z" fill="#6aa84f" /></g>,
  fox: <g {...ln}><path d="M6 6l12 9h12l12-9-3 21-15 16L9 27z" fill="#e8823e" /><path d="M9 27c7-2 12 2 15 9 3-7 8-11 15-9L24 43z" fill="#fff4e6" />{eyes(17, 31, 23)}<circle cx="24" cy="41" r="2.5" fill={ink} /></g>,
  box: <g {...ln}><path d="M7 18l17 7 17-7v18l-17 8-17-8z" fill="#d9a35c" /><path d="M24 25v19" /><path d="M7 18 2 11l17-6 5 6zM41 18l5-7-17-6-5 6z" fill="#e9c08a" /><path d="M7 18l17-7 17 7-17 7z" fill="#8a5a2b" /></g>,
  mug: <g {...ln}><path d="M33 18c12-3 12 17 0 15" fill="none" strokeWidth="4" /><path d="M8 13h26v25c0 4-2 5-5 5H13c-3 0-5-1-5-5z" fill="#9b51e0" /><path d="M21 34c-9-6-5-12 0-8 5-4 9 2 0 8z" fill="#fff" stroke="none" /><path d="M16 8c-2-3 2-3 0-6M26 8c-2-3 2-3 0-6" stroke="#7d8b96" fill="none" /></g>,
  ship: <g {...ln}><path d="M4 28h40l-6 12H10z" fill="#d64545" /><path d="M11 19h26v9H11z" fill="#fff" /><path d="M17 8h6v11h-6zM27 8h6v11h-6z" fill="#f4b63f" /><circle cx="17" cy="23.5" r="1.5" /><circle cx="24" cy="23.5" r="1.5" /><circle cx="31" cy="23.5" r="1.5" /><path d="M3 43c4-4 6 2 10 0s6 2 10 0 6 2 10 0 6 2 12-1" stroke="#2f80ed" strokeWidth="3" fill="none" /></g>,
  shop: <g {...ln}><path d="M7 20h34v23H7z" fill="#fbe0b8" /><path d="M8 7h32l5 13H3z" fill="#fff" /><path d="M13 7h7l-2 13h-8zM28 7h7l3 13h-8z" fill="#d64545" /><path d="M11 26h14v10H11z" fill="#bfe3f5" /><path d="M29 26h8v17h-8z" fill="#2f7d3c" /></g>,
  shell: <g {...ln}><path d="M24 42c-3 0-7-1-8-4C6 34 2 26 4 19c2-3 5-3 7-1 0-7 5-11 9-9 1-3 7-3 8 0 4-2 9 2 9 9 2-2 5-2 7 1 2 7-2 15-12 19-1 3-5 4-8 4z" fill="#f7b0c6" /><path d="M24 38V12M19 37 12 19M29 37l7-18" fill="none" stroke="#c4577c" /></g>,
  chick: <g {...ln}><path d="M20 42v-4M28 42v-4M17 43h5M26 43h5" stroke="#e08a00" /><circle cx="24" cy="27" r="13" fill="#ffd13d" /><circle cx="24" cy="15" r="9" fill="#ffd13d" /><path d="M24 6c-1-4 2-4 2-2" fill="none" />{eyes(20.5, 27.5, 14)}<path d="m21 17 3 4 3-4z" fill="#f2802a" /><path d="M12 25c-5 1-5 6 0 7M36 25c5 1 5 6 0 7" fill="#f4b63f" /></g>,
  sock: <g {...ln}><path d="M15 4h17v23c0 4 9 5 9 12 0 7-13 6-19 2-6-3-7-7-7-13z" fill="#27ae60" /><path d="M15 11h17M15 18h17" stroke="#fff" strokeWidth="4" /><path d="M15 4h17v24" fill="none" /></g>,
  lock: <g {...ln}><path d="M14 22v-7c0-13 20-13 20 0v7" fill="none" strokeWidth="6" /><path d="M14 22v-7c0-13 20-13 20 0v7" fill="none" stroke="#c3d0d6" strokeWidth="2.5" /><rect x="8" y="21" width="32" height="23" rx="4" fill="#f4b63f" /><circle cx="24" cy="30" r="3" fill={ink} /><path d="M24 31v6" strokeWidth="3" /></g>,
  ring: <g {...ln}><circle cx="24" cy="30" r="13" fill="none" strokeWidth="7" /><circle cx="24" cy="30" r="13" fill="none" stroke="#f4b63f" strokeWidth="3.5" /><path d="M15 9l4-5h10l4 5-9 10z" fill="#7fd0ee" /><path d="M15 9h18M21 9l3 9 3-9" fill="none" /></g>,
  king: <g {...ln}><path d="M9 45c0-9 30-9 30 0z" fill="#6b3fa0" /><circle cx="24" cy="26" r="12" fill="#c98b5a" /><path d="M12 27c1 17 23 17 24 0-5 5-19 5-24 0z" fill="#5b3a22" /><path d="M10 18 8 5l8 6 8-8 8 8 8-6-2 13z" fill="#ffc727" />{eyes(20, 28, 23)}<path d="M21 32q3 2 6 0" stroke="#fff" fill="none" /></g>,
};

export function BakeryPicture({ word }: { word: BakeryWord }) {
  const art = drawn[word];
  if (art) return <svg viewBox="0 0 48 48" aria-hidden="true" focusable="false">{art}</svg>;
  if (word === 'bed' || word === 'bus' || word === 'sun' || word === 'duck') return <TownPicture id={word} />;
  if (word === 'jam' || word === 'bun' || word === 'pan' || word === 'jug' || word === 'bag' || word === 'cup' || word === 'hat' || word === 'fish') return <PlateArt id={word} />;
  return null;
}
