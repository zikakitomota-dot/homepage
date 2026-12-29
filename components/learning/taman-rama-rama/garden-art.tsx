// The animals and pictures of Taman Rama-rama. Our own art. Garden animals and everyday things only:
// never a prophet, a companion or an angel.
import localFont from 'next/font/local';
import type { Bug as BugId, How, Look, Noun } from '@/lib/learning/taman-rama-rama';
import { c, eye, g, ink, l, o, p } from '../tahun-2/draw';

/** Served with the site, so every Jawi letter looks the same on every device. */
const naskh = localFont({ src: '../../../app/fonts/noto-naskh-arabic-600.woff2', weight: '600', style: 'normal', display: 'swap', preload: false, adjustFontFallback: 'Times New Roman' });
/** Malay in Jawi script, read from right to left. */
export const Jawi = ({ children, className = '' }: { children: string; className?: string }) => <span lang="ms-Arab" dir="rtl" className={`${naskh.className} t2-jawi ${className}`}>{children}</span>;

export type Mood = 'biasa' | 'gembira' | 'sedih';
const mouth = (mood: Mood, x: number, y: number) => mood === 'gembira' ? p(`M${x - 5} ${y - 1}q5 7 10 0z`, '#8f2f22') : mood === 'sedih' ? g(l(`M${x - 4} ${y + 2}q4-4 8 0`, ink, 2), p(`M${x + 9} ${y - 8}q3 4 0 6-3-2 0-6z`, '#4f9fd8')) : l(`M${x - 4} ${y}q4 3 8 0`, ink, 2);
const eyes = (mood: Mood, x: number, y: number, d = 6) => mood === 'gembira' ? l(`M${x - d - 3} ${y + 1}q3-4 6 0M${x + d - 3} ${y + 1}q3-4 6 0`, ink, 2.2) : g(eye(x - d, y, 2.6), eye(x + d, y, 2.6), c(x - d + 0.8, y - 0.9, 0.8, '#fff'), c(x + d + 0.8, y - 0.9, 0.8, '#fff'));
const feelers = (x: number, y: number, color: string) => g(l(`M${x - 5} ${y}q-2-7-7-8M${x + 5} ${y}q2-7 7-8`, ink, 2), c(x - 12, y - 8, 2.4, color), c(x + 12, y - 8, 2.4, color));
const draw: Record<BugId, (m: Mood) => React.ReactNode> = {
  uli: (m) => g(c(7, 40, 6, '#6fa33a'), c(15, 41, 6.500, '#8fc153'), c(24, 41, 7, '#6fa33a'), feelers(27, 12, '#d8577a'), c(27, 25, 14.5, '#a5d066'), eyes(m, 27, 23), o(17.5, 29, 2.6, 1.8, '#f0a08a'), o(36.5, 29, 2.6, 1.8, '#f0a08a'), mouth(m, 27, 31)),
  riri: (m) => g(p('M22 26C12 2-4 8 3 23c-6 4-1 21 11 17 6-2 8-8 8-14zM26 26C36 2 52 8 45 23c6 4 1 21-11 17-6-2-8-8-8-14z', '#e58a2f'), c(9, 17, 3.6, '#ffe08a'), c(39, 17, 3.6, '#ffe08a'), c(12, 33, 2.8, '#ffe08a'), c(36, 33, 2.8, '#ffe08a'), o(24, 35, 4.500, 11, '#5a3a2c'), feelers(24, 10, '#5a3a2c'), c(24, 19, 9.5, '#f3cfa2'), eyes(m, 24, 18, 4), mouth(m, 24, 23)),
  kiko: (m) => g(p('M4 45q0-6 8-6h22q6 0 6 6z', '#d9b67c'), c(18, 29, 14, '#b0673f'), <path d="M18 29m0 0q5-1 3 4-5 5-9-1-3-9 6-11 12 0 10 13" fill="none" stroke="#f0cd9c" strokeWidth="2.6" strokeLinecap="round" />, l('M33 20l-1-9M41 20l2-9', '#d9b67c', 3), c(32, 10, 2.6, '#d9b67c'), c(43, 10, 2.6, '#d9b67c'), p('M28 44V27a9.500 9.500 0 0 1 19 0v11q0 6-7 7z', '#e7c892'), eyes(m, 37.5, 26, 4), mouth(m, 37.5, 33)),
  bibi: (m) => g(o(10, 15, 9, 6, '#d6eef5', 30), o(38, 15, 9, 6, '#d6eef5', -30), feelers(24, 9, '#f2b92e'), o(24, 27, 16, 18, '#f2b92e'), p('M9 33h30q-1 4-3 6.500H12Q10 37 9 33zM16 42.500h16q-3 2.500-8 2.500t-8-2.500z', '#4a3222'), eyes(m, 24, 21), mouth(m, 24, 27)),
  kumbi: (m) => g(l('M7 28l-5 3M41 28l5 3M8 37l-4 5M40 37l4 5', ink, 2.6), o(24, 31, 17, 15, '#c8402c'), l('M24 27v18', ink, 2), c(15, 32, 3, ink), c(33, 32, 3, ink), c(18, 40, 2.4, ink), c(30, 40, 2.4, ink), feelers(24, 7, '#3d3a3a'), c(24, 17, 11, '#4b4646'), c(18, 16, 4.500, '#fff'), c(30, 16, 4.500, '#fff'), m === 'gembira' ? l('M15 17q3-4 6 0M27 17q3-4 6 0', ink, 2.2) : g(eye(18.500, 16.5, 2.4), eye(29.5, 16.5, 2.4)), m === 'sedih' ? l('M20 25q4-4 8 0', '#fff', 2) : l('M20 23q4 4 8 0', '#fff', 2)),
};
export const Bug = ({ who, mood = 'biasa', className }: { who: BugId; mood?: Mood; className?: string }) => <svg viewBox="0 0 48 48" className={className} aria-hidden="true">{draw[who](mood)}</svg>;
/** Riri, who shows the player round the garden. */
export const Riri = () => <Bug who="riri" />;

const paint: Record<How, string> = { merah: '#cc3a2b', biru: '#2f6fc0', kuning: '#f2b92e', hijau: '#4f9d3a', besar: '#c0563a', kecil: '#c0563a' };
const shape: Record<Noun, (f: string) => React.ReactNode> = {
  baju: (f) => g(p('M16 8q8 6 16 0l12 8-5 10-6-3v19H15V23l-6 3-5-10z', f), l('M18 9q6 5 12 0', '#fff', 2)),
  bunga: (f) => g(l('M24 24v21M24 38q8-1 9-8M24 41q-8-1-9-7', '#5c8a34', 3), ...[0, 72, 144, 216, 288].map((a) => <ellipse key={a} cx="24" cy="9" rx="6" ry="7.5" fill={f} transform={`rotate(${a} 24 18)`} />), c(24, 18, 5, '#fff3c4')),
  ikan: (f) => g(p('M33 24l12-10v20z', f), o(20, 24, 17, 11.5, f), c(11, 21, 3, '#fff'), eye(10.5, 21, 1.7), l('M20 16q5 8 0 16', '#fff', 2)),
  bola: (f) => g(c(24, 24, 19, f), p('M5 24a19 19 0 0 1 38 0q-19 9-38 0z', '#fff'), p('M11 10.500Q24 18 37 10.500A19 19 0 0 0 11 10.500z', f)),
  topi: (f) => g(p('M10 32V19Q12 8 24 8t14 11v13z', f), o(24, 33, 21, 5.500, f), p('M10 25h28v6H10z', '#fff')),
  payung: (f) => g(l('M24 22v17q0 5 5 5t5-5', '#5a4636', 3), p('M3 25Q5 5 24 5t21 20q-4-4-7 0-3-4-7 0-3.500-4-7 0-3-4-7 0-3.500-4-7 0-3-4-7 0z', f), l('M24 5v19', '#fff', 1.6)),
};
/** A thing in the colour or size its phrase names. */
export function LookPic({ look, className }: { look: Look; className?: string }) {
  const k = look.how === 'kecil' ? 0.42 : 1;
  return <svg viewBox="0 0 48 48" className={className} aria-hidden="true">{(look.how === 'kecil' || look.how === 'besar') && <path d="M2 47h44" stroke="#9b8f6a" strokeWidth="2" strokeLinecap="round" />}<g transform={`translate(${24 - 24 * k} ${46 - 46 * k}) scale(${k})`}>{shape[look.what](paint[look.how])}</g></svg>;
}
/** One flower of the hub: petals around a pale middle, where the picture sits. */
export const Bloom = () => <svg viewBox="0 0 100 100" aria-hidden="true">{Array.from({ length: 10 }, (_, i) => <ellipse key={i} cx="50" cy="16" rx="14" ry="16" fill={i % 2 ? 'var(--petal)' : 'var(--petal2)'} transform={`rotate(${i * 36} 50 50)`} />)}<circle cx="50" cy="50" r="31" fill="#fffaf0" /></svg>;
