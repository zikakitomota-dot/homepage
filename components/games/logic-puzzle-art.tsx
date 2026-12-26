// Drawings for Horse Hop, Tangle-Free and What Changed?. Colours are fixed across site themes.
import type { ReactNode } from 'react';
import type { RoomColour, RoomThing } from '@/lib/games/what-changed';

const ink = '#22173a';

export function Horse() {
  return <svg viewBox="0 0 100 100" aria-hidden="true"><path d="M28 92c0-22 12-27 15-38-8 5-18 8-25 2-5-6 1-13 9-19 6-9 13-18 26-20l4-12 8 13c18 10 23 42 17 74z" fill="#9a5a2c" stroke="#4a2c12" strokeWidth="4" strokeLinejoin="round" /><path d="M59 17c17 6 28 40 24 75H70c5-30 1-52-15-66z" fill="#4a2c12" /><circle cx="48" cy="36" r="5" fill="#22130a" /><circle cx="46.5" cy="34.5" r="1.6" fill="#fff" /><circle cx="24" cy="49" r="2.6" fill="#4a2c12" /><path d="M33 58c4-1 7-3 9-6" stroke="#4a2c12" strokeWidth="3" fill="none" strokeLinecap="round" /></svg>;
}

export function Carrot() {
  return <svg viewBox="0 0 48 48" aria-hidden="true"><path d="M7 42 17 15c6-5 17 3 15 9z" fill="#f08a24" stroke="#9c4a08" strokeWidth="2.5" strokeLinejoin="round" /><path d="M21 15l-1-11M26 16l8-11M30 20l13-4" stroke="#2f7d3c" strokeWidth="5" strokeLinecap="round" /><path d="m16 24 5 3m-9 6 5 3" stroke="#9c4a08" strokeWidth="2.5" strokeLinecap="round" /></svg>;
}

// In the same order as tanglePictures: star, moon, leaf, heart, drop, house.
export const tangleColours = ['#c8402b', '#1f6fb0', '#2f7d3c', '#a8327a', '#0f7680', '#8a4a00'] as const;
const tanglePaths = [
  'M50 18l9 21 23 2-17 15 5 23-20-12-20 12 5-23-17-15 23-2z',
  'M62 20a32 32 0 1 0 18 46A28 28 0 0 1 62 20z',
  'M22 78C10 40 40 20 80 22c2 40-20 66-58 56zM22 78l34-34',
  'M50 80C10 52 20 24 38 26c8 1 12 8 12 12 0-4 4-11 12-12 18-2 28 26-12 54z',
  'M50 16c18 24 26 34 26 44a26 26 0 0 1-52 0c0-10 8-20 26-44z',
  'M18 50 50 20l32 30h-8v30H26V50z',
] as const;

/** One picture on its coloured disc, drawn in a 100 by 100 square. */
export function TanglePicture({ pair, picked = false }: { pair: number; picked?: boolean }) {
  return <>
    <circle cx="50" cy="50" r="40" fill={tangleColours[pair]} stroke={picked ? ink : '#fff'} strokeWidth="6" />
    <path transform="translate(20 20) scale(.6)" d={tanglePaths[pair]} fill="#fff" stroke="#fff" strokeWidth="4" strokeLinejoin="round" />
  </>;
}

export const roomHex: Record<RoomColour, string> = { red: '#d63a2f', blue: '#2b6fd0', yellow: '#ffc727', green: '#2f8f46', pink: '#f08ab8', white: '#ffffff' };

const things: Record<RoomThing, (c: string) => ReactNode> = {
  ball: (c) => <><circle cx="50" cy="58" r="36" fill={c} /><path d="M17 45c22 14 44 14 66 0M50 22v72" fill="none" /></>,
  cup: (c) => <><path d="M20 34h50v34c0 34-50 34-50 0zM70 44h8c16 0 16 26-8 26" fill={c} /><path d="M36 24c-5-7 5-9 0-17M54 24c-5-7 5-9 0-17" fill="none" /></>,
  hat: (c) => <><path d="M26 74V34c0-24 48-24 48 0v40z" fill={c} /><path d="M26 58h48v16H26z" fill={ink} /><path d="M8 74h84v16H8z" fill={c} /></>,
  book: (c) => <><path d="M20 12h56v76H20z" fill={c} /><path d="M20 76h56v14H28c-10 0-10-14-8-14z" fill="#fff" /><path d="M34 32h28M34 44h18" fill="none" /></>,
  lamp: (c) => <><path d="M50 50v36M30 92h40" fill="none" strokeWidth="7" /><path d="M34 12h32l20 42H14z" fill={c} /></>,
  boat: (c) => <><path d="M50 8v58" fill="none" /><path d="M54 12l30 44H54z" fill={c} /><path d="M46 22 22 56h24z" fill="#fff" /><path d="M8 66h84L76 92H24z" fill="#9a5a2c" /></>,
  kite: (c) => <><path d="M50 6l32 36-32 40-32-40z" fill={c} /><path d="M50 6v76M18 42h64M50 82c12 4-8 8 8 13" fill="none" /></>,
  drum: (c) => <><path d="M14 40v40c0 16 72 16 72 0V40z" fill={c} /><ellipse cx="50" cy="40" rx="36" ry="13" fill="#fff" /><path d="m22 54 14 32 14-32 14 32 14-32M28 8l18 28M80 10 58 36" fill="none" /></>,
  flower: (c) => <><path d="M50 48v20" fill="none" /><circle cx="50" cy="16" r="12" fill={c} /><circle cx="33" cy="30" r="12" fill={c} /><circle cx="67" cy="30" r="12" fill={c} /><circle cx="41" cy="46" r="12" fill={c} /><circle cx="59" cy="46" r="12" fill={c} /><circle cx="50" cy="33" r="9" fill="#8a4a00" /><path d="M26 68h48l-8 26H34z" fill="#b5653a" /></>,
  boot: (c) => <><path d="M28 10h34v46c26 2 28 14 26 32H28z" fill={c} /><path d="M28 78h61v13H28zM28 10h34v13H28z" fill="#5a4632" /></>,
  fish: (c) => <><path d="M20 50 4 30v42z" fill={c} /><path d="M14 51c18-34 60-34 80 0-20 34-62 34-80 0z" fill={c} /><circle cx="74" cy="44" r="4" fill={ink} /><path d="M52 30c8 12 8 30 0 42" fill="none" /></>,
  rocket: (c) => <><path d="M34 78c-14-34 2-62 16-72 14 10 30 38 16 72z" fill={c} /><path d="M34 58 18 84l18-4M66 58l16 26-18-4" fill="#fff" /><path d="M42 80l8 16 8-16z" fill="#f08a24" /><circle cx="50" cy="38" r="9" fill="#bfe3f5" /></>,
  bell: (c) => <><path d="M12 78c14-10 10-26 14-40 6-24 42-24 48 0 4 14 0 30 14 40z" fill={c} /><path d="M40 80c0 16 20 16 20 0M50 20V8" fill="none" /></>,
  umbrella: (c) => <><path d="M50 50v32c0 14 20 14 20 0" fill="none" /><path d="M6 52C6 0 94 0 94 52c-10-9-20-9-29 0-10-9-20-9-30 0-9-9-19-9-29 0z" fill={c} /></>,
};

export function RoomThingArt({ thing, colour }: { thing: RoomThing; colour: string }) {
  return <svg viewBox="0 0 100 100" aria-hidden="true"><g stroke={ink} strokeWidth="4" strokeLinejoin="round" strokeLinecap="round">{things[thing](colour)}</g></svg>;
}

export function RoomBackdrop() {
  return <svg viewBox="0 0 360 250" preserveAspectRatio="none" aria-hidden="true"><rect width="360" height="250" fill="#bfe0ea" /><path d="M0 172h360v78H0z" fill="#d8a873" /><path d="M0 172h360" stroke="#fff" strokeWidth="7" /><path d="M12 82h336v9H12zM12 160h336v9H12z" fill="#8a5a33" /><path d="M40 91v10M320 91v10" stroke="#5f3a1c" strokeWidth="7" /><ellipse cx="180" cy="224" rx="168" ry="24" fill="#f3e2ff" /><ellipse cx="180" cy="224" rx="148" ry="17" fill="none" stroke="#a77fcb" strokeWidth="4" strokeDasharray="10 7" /></svg>;
}
