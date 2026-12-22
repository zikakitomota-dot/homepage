// Front Desk's small pictures, in the hotel's thick round outline. Each sits in a 100 x 100 box.
import type { Prop } from '@/lib/learning/front-desk';
import { BLUE, INK, ItemArt, RED, YELLOW } from './art';

const ln = { stroke: INK, strokeWidth: 4, strokeLinejoin: 'round', strokeLinecap: 'round' } as const;
export function PropArt({ id }: { id: Prop }) {
  if (id === 'apple' || id === 'banana') return <ItemArt item={{ kind: id, count: 1, colour: id === 'apple' ? 'red' : 'yellow' }} />;
  return <svg viewBox="0 0 100 100" className="wh-item" aria-hidden="true">{{
    sun: <><path d="M50 6V18M50 82V94M6 50H18M82 50H94M19 19L27 27M73 73L81 81M81 19L73 27M27 73L19 81" {...ln} strokeWidth={6} /><circle cx="50" cy="50" r="22" fill={YELLOW} {...ln} /></>,
    moon: <><path d="M62 12A40 40 0 1 0 88 66A34 34 0 0 1 62 12Z" fill={YELLOW} {...ln} /><path d="M78 20l3 7 7 3-7 3-3 7-3-7-7-3 7-3Z" fill="#fff" {...ln} strokeWidth={2.5} /></>,
    key: <><circle cx="32" cy="32" r="20" fill={YELLOW} {...ln} /><circle cx="32" cy="32" r="7" fill="#fff" {...ln} /><path d="M46 46L84 84M70 70L80 60M80 80L90 70" {...ln} strokeWidth={8} /></>,
    suitcase: <><path d="M36 28V16Q36 10 42 10H58Q64 10 64 16V28" fill="none" {...ln} strokeWidth={6} /><rect x="8" y="28" width="84" height="58" rx="10" fill="#9a5a2b" {...ln} /><path d="M28 28V86M72 28V86" stroke="#f0c27a" strokeWidth="8" /><path d="M20 88V94M80 88V94" {...ln} strokeWidth={7} /></>,
    bag: <g transform="rotate(-24 50 56)"><path d="M36 36V26Q36 12 50 12T64 26V36" fill="none" {...ln} strokeWidth={6} /><path d="M18 36H82L88 88H12Z" fill={BLUE} {...ln} /><circle cx="50" cy="60" r="9" fill={RED} {...ln} /></g>,
  }[id]}</svg>;
}
