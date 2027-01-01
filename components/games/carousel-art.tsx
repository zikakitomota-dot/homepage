// The Painted Carousel's drawings, shared by the Art & Music page, its games and the subject cards. An animal is
// plain white until its game is finished, and then it is in full colour.
const INK = '#2b1420', PLAIN = '#f6eef1';
const line = { stroke: INK, strokeWidth: 3, strokeLinejoin: 'round', strokeLinecap: 'round' } as const;

export const carouselOrder = ['paint-pot', 'mirror-picture', 'copy-the-beat', 'bell-ladder'] as const;
export type CarouselGame = (typeof carouselOrder)[number];

/** Each animal is drawn around 0,0 and is about 130 wide and 90 tall. */
export function CarouselAnimal({ game, painted }: { game: CarouselGame; painted: boolean }) {
  const c = (colour: string) => painted ? colour : PLAIN, mark = (colour: string) => painted ? colour : INK;
  if (game === 'paint-pot') return <g><g {...line}>
    <path d="M-52 34c20 4 62 4 84 0 16-3 22-16 20-34-1-8-14-8-16 0-1 12-6 18-18 18z" fill={c('#f7c52b')} /><path d="M40-6l-4-16M50-6l8-15" fill="none" />
    <circle cx="-10" cy="-2" r="34" fill={c('#e0362c')} /><path d="M-10-2c0-8 12-6 12 3 0 12-18 14-24 2-5-14 8-25 22-21 16 5 20 22 11 34" fill="none" stroke={mark('#ffffff')} strokeWidth="6" />
  </g><circle cx="44" cy="2" r="3" fill={INK} /></g>;
  if (game === 'mirror-picture') return <g {...line}>
    <path d="M-4-4C-24-48-62-40-54-10c3 12 24 14 50 8zM4-4C24-48 62-40 54-10 51 2 30 4 4-2z" fill={c('#7b3a9e')} /><path d="M-4 4c-30-2-44 12-34 28 10 12 28 2 34-20zM4 4c30-2 44 12 34 28C28 44 10 34 4 12z" fill={c('#f5861f')} />
    <circle cx="-34" cy="-14" r="8" fill={c('#f7c52b')} /><circle cx="34" cy="-14" r="8" fill={c('#f7c52b')} /><path d="M-3-16C-6-30-12-34-18-34M3-16c3-14 9-18 15-18" fill="none" /><rect x="-6" y="-18" width="12" height="50" rx="6" fill={c('#2369c9')} />
  </g>;
  if (game === 'copy-the-beat') return <g><g {...line}>
    <path d="M-44 22l-6 18h18l4-14M24 24l4 16h18l-6-20M-46 14l-14 6 12 6M36 14c4-20 30-24 32-4 1 12-12 16-30 14z" fill={c('#3a9e4a')} /><path d="M-46 24V-4h86v28z" fill={c('#a3184a')} />
    <path d="M-46-2l14 24L-18-2-4 22 10-2l14 24L40-2" fill="none" stroke={mark('#f7c52b')} /><ellipse cx="-3" cy="-6" rx="44" ry="12" fill={c('#fff3cf')} />
  </g><circle cx="56" cy="6" r="3" fill={INK} /></g>;
  return <g><g {...line}>
    <path d="M-34 4l-28-16 4 22z" fill={c('#0d6468')} /><path d="M-40 6C-34-30 4-30 14-22c2-20 36-22 38 2 1 30-22 50-50 48-22-1-38-10-42-22z" fill={c('#2369c9')} /><path d="M50-22l18 6-17 8z" fill={c('#f7c52b')} />
    <path d="M-22 2c14-14 28-8 32 4-10 16-28 12-32-4z" fill={c('#8ec5f0')} /><path d="M16 6c8 6 20 6 28-2" fill="none" stroke={mark('#e0362c')} strokeWidth="5" /><path d="M22 22c0-12 18-12 18 0l4 8H18z" fill={c('#f7c52b')} />
  </g><circle cx="38" cy="-20" r="3.5" fill={INK} /></g>;
}

export function AnimalPicture({ game, painted }: { game: CarouselGame; painted: boolean }) {
  return <svg viewBox="-70 -54 140 104" aria-hidden="true" focusable="false"><CarouselAnimal game={game} painted={painted} /></svg>;
}

/** Where each animal stands in the 720 by 420 picture. */
export const animalSpots: Record<CarouselGame, { x: number; y: number }> = { 'paint-pot': { x: 126, y: 278 }, 'mirror-picture': { x: 282, y: 236 }, 'copy-the-beat': { x: 438, y: 278 }, 'bell-ladder': { x: 594, y: 236 } };
const stripes = 12, wide = 640 / stripes;

/** The ride itself, without the sky, in a 720 by 420 space. `move` names the class that makes an animal bob. */
export function CarouselRide({ painted, move }: { painted: (game: CarouselGame) => boolean; move: string }) {
  const edge = (i: number) => +(40 + i * wide).toFixed(1);
  return <>
    <path d="M96 156h528v210H96z" fill="#7fc9c4" /><path d="M322 156h76v206h-76z" fill="#0d6468" />
    <path d="M334 176l26 16 26-16v34l-26 16-26-16zM334 296l26 16 26-16v34l-26 16-26-16z" fill="#f7c52b" />
    {carouselOrder.map((game) => <path key={game} d={`M${animalSpots[game].x} 150v206`} stroke="#b98a00" strokeWidth="10" />)}
    {carouselOrder.map((game) => <path key={game} d={`M${animalSpots[game].x} 150v206`} stroke="#f7c52b" strokeWidth="5" />)}
    {carouselOrder.map((game) => <g key={game} className={move}><g transform={`translate(${animalSpots[game].x} ${animalSpots[game].y}) scale(1.06)`}><CarouselAnimal game={game} painted={painted(game)} /></g></g>)}
    {Array.from({ length: stripes }, (_, i) => <path key={i} d={`M360 34L${edge(i)} 146H${edge(i + 1)}z`} fill={i % 2 ? '#fff' : '#a3184a'} />)}
    {Array.from({ length: stripes }, (_, i) => <path key={i} d={`M${edge(i)} 146H${edge(i + 1)}v10a${(wide / 2).toFixed(1)} 22 0 0 1-${wide.toFixed(1)} 0z`} fill={i % 2 ? '#a3184a' : '#f7c52b'} />)}
    {Array.from({ length: stripes }, (_, i) => <circle key={i} className="cr-bulb" cx={+(edge(i) + wide / 2).toFixed(1)} cy="146" r="6" fill="#fff" stroke="#710c30" strokeWidth="2" />)}
    <path d="M360 34V8" stroke={INK} strokeWidth="4" /><path d="M362 8l34 9-34 10z" fill="#0d6468" />
    <path d="M52 352h616l22 26H30z" fill="#f7c52b" /><path d="M30 378h660v24H30z" fill="#a3184a" />
    {Array.from({ length: 16 }, (_, i) => <circle key={i} cx={52 + i * 41} cy="390" r="5" fill="#fff3cf" />)}
  </>;
}
