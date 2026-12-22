// Breakfast Room's pictures, in the hotel's thick round outline and fixed colours. Each sits in a 100 x 100 box.
import type { ThingId } from '@/lib/learning/breakfast-room';
import { BLUE, GREEN, INK, ItemArt, RED, YELLOW } from './art';

const ln = { stroke: INK, strokeWidth: 4, strokeLinejoin: 'round', strokeLinecap: 'round' } as const;

function Drawing({ id }: { id: ThingId }) {
  switch (id) {
    case 'jam': return <><path d="M20 34H80Q86 40 86 50V80Q86 92 74 92H26Q14 92 14 80V50Q14 40 20 34Z" fill={RED} {...ln} /><rect x="18" y="14" width="64" height="20" rx="6" fill={YELLOW} {...ln} /><rect x="28" y="48" width="44" height="28" rx="6" fill="#ffffff" {...ln} strokeWidth={3} /><path d="M50 72C38 64 38 54 44 54Q48 54 50 58Q52 54 56 54C62 54 62 64 50 72Z" fill={RED} /></>;
    case 'bun': return <><path d="M10 62Q8 22 50 20T90 62Q90 82 74 82H26Q10 82 10 62Z" fill="#d98b3f" {...ln} /><path d="M14 66H86" stroke="#f3c98b" strokeWidth="8" /><path d="M34 40l5 5M52 32l5 5M66 44l5 5M46 50l5 5" stroke="#fff3d6" strokeWidth="4" strokeLinecap="round" /></>;
    case 'nut': return <><path d="M50 8C70 8 76 26 68 42Q64 50 70 60C80 78 68 94 50 94S20 78 30 60Q36 50 32 42C24 26 30 8 50 8Z" fill="#d9a35c" {...ln} /><path d="M42 20v14M56 18v16M40 64v16M54 62v20M64 70v10" stroke="#a8693a" strokeWidth="4" strokeLinecap="round" /></>;
    case 'pan': return <><path d="M66 56L96 28" stroke={INK} strokeWidth="16" strokeLinecap="round" /><path d="M66 56L96 28" stroke="#8a5a2b" strokeWidth="8" strokeLinecap="round" /><circle cx="42" cy="58" r="36" fill="#4a5566" {...ln} /><circle cx="42" cy="58" r="25" fill="#6f7c90" /></>;
    case 'jug': return <><path d="M72 34Q98 32 94 56T70 76" fill="none" {...ln} strokeWidth={9} /><path d="M22 12L10 20 22 32Q12 56 20 90H70Q80 56 70 12Z" fill="#d7eef7" {...ln} /><path d="M17 52Q46 44 74 52Q76 72 69 88H21Q15 70 17 52Z" fill="#f2a93b" /></>;
    case 'bag': return <><path d="M34 34V24Q34 10 50 10T66 24V34" fill="none" {...ln} strokeWidth={6} /><path d="M14 34H86L92 90H8Z" fill={BLUE} {...ln} /><rect x="38" y="50" width="24" height="18" rx="4" fill={YELLOW} {...ln} strokeWidth={3} /></>;
    case 'plum': return <><path d="M50 26Q50 14 58 8" fill="none" {...ln} /><path d="M56 20Q68 6 84 14Q74 28 56 20Z" fill={GREEN} {...ln} /><ellipse cx="50" cy="60" rx="36" ry="34" fill="#6d3b8e" {...ln} /><path d="M50 28Q38 56 48 92" fill="none" stroke="#4d2567" strokeWidth="4" /><path d="M26 48Q30 40 36 38" stroke="#ffffff" strokeWidth="5" fill="none" strokeLinecap="round" /></>;
    case 'crab': return <><path d="M24 64L8 74M26 74L14 88M76 64L92 74M74 74L86 88M26 50Q12 44 14 30M74 50Q88 44 86 30" fill="none" {...ln} strokeWidth={5} /><path d="M4 22Q8 8 20 14L14 24 26 24Q22 38 10 34Q2 30 4 22ZM96 22Q92 8 80 14L86 24 74 24Q78 38 90 34Q98 30 96 22Z" fill={RED} {...ln} /><ellipse cx="50" cy="62" rx="32" ry="24" fill={RED} {...ln} /><path d="M40 42V32M60 42V32" {...ln} /><circle cx="40" cy="30" r="6" fill="#ffffff" {...ln} strokeWidth={3} /><circle cx="60" cy="30" r="6" fill="#ffffff" {...ln} strokeWidth={3} /><path d="M40 68Q50 78 60 68" fill="none" {...ln} /></>;
    case 'drum': return <><path d="M14 38V76Q14 92 50 92T86 76V38" fill={RED} {...ln} /><path d="M14 46L32 86 50 54 68 86 86 46" fill="none" stroke={YELLOW} strokeWidth="5" strokeLinejoin="round" /><ellipse cx="50" cy="38" rx="36" ry="14" fill="#ffffff" {...ln} /><path d="M36 34L10 8M64 34L90 8" stroke="#8a5a2b" strokeWidth="6" strokeLinecap="round" /><circle cx="37" cy="35" r="5" fill={INK} /><circle cx="63" cy="35" r="5" fill={INK} /></>;
    case 'flag': return <><path d="M22 94V8" {...ln} strokeWidth={7} /><path d="M24 12Q42 4 58 14T92 12V54Q74 64 58 54T24 56Z" fill={GREEN} {...ln} /><circle cx="58" cy="34" r="10" fill={YELLOW} /></>;
    default: return null;
  }
}
/** Things Room Service already draws are drawn the same way here. */
export function PlateArt({ id }: { id: ThingId }) {
  if (id === 'egg' || id === 'fish' || id === 'banana' || id === 'apple' || id === 'cup' || id === 'hat') return <ItemArt item={{ kind: id, count: 1, colour: ({ egg: 'yellow', fish: 'blue', banana: 'yellow', apple: 'red', cup: 'green', hat: 'blue' } as const)[id] }} />;
  return <svg viewBox="0 0 100 100" className="wh-item" aria-hidden="true"><Drawing id={id} /></svg>;
}
