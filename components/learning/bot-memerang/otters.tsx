// The otter family of Bot Memerang. Our own art, 48 x 48, with three moods.
import type { Otter as OtterId } from '@/lib/learning/bot-memerang';
import { c, g, ink, l, o, p } from '../tahun-2/draw';

export type Mood = 'biasa' | 'gembira' | 'sedih';
const FUR: Record<OtterId, [string, string]> = { datuk: ['#8d8078', '#d9d0c6'], nenek: ['#a3958a', '#e8dfd4'], ayah: ['#6e4a30', '#d9b893'], ibu: ['#8a5c3a', '#edcfa9'], lala: ['#a06a3e', '#f0d5b0'], memo: ['#8f5b33', '#f2d9b6'], pipi: ['#b98252', '#f8e4c8'] };
const SHIRT: Record<OtterId, string> = { datuk: '#4f6b52', nenek: '#7a5fae', ayah: '#2f5f8f', ibu: '#c0563a', lala: '#d98a1c', memo: '#c8402c', pipi: '#3f9a8a' };
const wear: Record<OtterId, () => React.ReactNode> = {
  datuk: () => g(p('M8 14Q10 2 24 2t16 12q-16-5-32 0z', '#4f6b52'), l('M6 14q18-6 36 0', '#38503b', 3), l('M15 32q4 3 9 0 5 3 9 0', '#fff', 3)),
  nenek: () => g(c(24, 4, 5, '#cfc6bc'), <g fill="none" stroke="#5a4a86" strokeWidth="1.8"><circle cx="16.5" cy="20" r="5.5" /><circle cx="31.5" cy="20" r="5.5" /><path d="M22 20h4" /></g>),
  ayah: () => g(p('M9 13Q11 3 24 3t15 10z', '#fff'), p('M8 12h32v4H8z', '#1f3f63'), c(24, 8, 2.6, '#ffc531')),
  ibu: () => g(c(37, 8, 3.4, '#ffc531'), ...[0, 72, 144, 216, 288].map((a) => <ellipse key={a} cx="37" cy="3.5" rx="2.4" ry="3" fill="#fff" transform={`rotate(${a} 37 8)`} />), c(37, 8, 2, '#ef7d20')),
  lala: () => g(p('M24 7L13 1v11zM24 7l11-6v11z', '#d8412f'), c(24, 7, 3, '#a32a1c')),
  memo: () => null,
  pipi: () => l('M24 9q-3-7 2-8 4 1 1 4', '#8a5a34', 2.4),
};
/** One of the otters. Pipi is drawn a little smaller. */
export function Otter({ who, mood = 'biasa', className }: { who: OtterId; mood?: Mood; className?: string }) {
  const [fur, pale] = FUR[who];
  const eyes = mood === 'gembira' ? l('M13 21q3.5-5 7 0M28 21q3.5-5 7 0', ink, 2.6) : g(c(16.5, 20, 2.8, ink), c(31.5, 20, 2.8, ink), c(17.4, 19, 0.9, '#fff'), c(32.4, 19, 0.9, '#fff'));
  const mouth = mood === 'gembira' ? p('M17 31q7 9 14 0z', '#8f2f22') : mood === 'sedih' ? g(l('M18 35q6-6 12 0', ink, 2.2), l('M12 14l7 1.5M36 14l-7 1.5', ink, 2.2), p('M36 24q4 5 0 7.5-4-2.500 0-7.500z', '#4f9fd8')) : l('M18 31q3 3 6 0 3 3 6 0', ink, 2.2);
  return <svg viewBox={who === 'pipi' ? '-4 -8 56 56' : '0 0 48 48'} className={className} aria-hidden="true">{g(p('M9 48q1-11 15-11t15 11z', SHIRT[who]), c(8.500, 13, 5, fur), c(39.5, 13, 5, fur), c(8.500, 13, 2.4, pale), c(39.5, 13, 2.4, pale), p('M24 5q18 0 18 19 0 16-18 16T6 24Q6 5 24 5z', fur), o(24, 29, 12.5, 9.5, pale), eyes, mouth, p('M20 24.500q4-3 8 0-1 4-4 4t-4-4z', ink), l('M8 28l6 .5M8 32.500l6-1M40 28l-6 .5M40 32.500l-6-1', '#fff', 1.2), wear[who]())}</svg>;
}
/** Memo, who shows the player round the boat. */
export const Memo = () => <Otter who="memo" />;
