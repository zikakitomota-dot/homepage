// Pasar Malam's drawings. The money is our own picture, never a copy of real notes or coins: only the colour, the value
// and the order of the coin sizes follow Malaysian money, because those are what a child learns to look for.
import { unitOf, type GoodsId, type Piece } from '@/lib/learning/pasar-malam';

const INK = '#1d2b36', ln = { stroke: INK, strokeWidth: 2.5, strokeLinejoin: 'round', strokeLinecap: 'round' } as const;
const face = { fontFamily: 'var(--z-font-display),sans-serif', fontWeight: 700, textAnchor: 'middle' } as const;
const silver = ['#dfe6ec', '#b9c5cf'], gold = ['#ffd766', '#e0a52a'];
const coins: Record<5 | 10 | 20 | 50, { r: number; tone: string[] }> = { 5: { r: 19, tone: silver }, 10: { r: 21.5, tone: silver }, 20: { r: 24.5, tone: gold }, 50: { r: 28, tone: gold } };
const notes: Record<100 | 500 | 1000, { paper: string; deep: string }> = { 100: { paper: '#bcd9f5', deep: '#1c4f8c' }, 500: { paper: '#c5e8c4', deep: '#1d6332' }, 1000: { paper: '#f8c6c0', deep: '#9a2418' } };

export function MoneyArt({ value }: { value: Piece }) {
  if (unitOf(value) === 'kertas') {
    const { paper, deep } = notes[value as 100 | 500 | 1000];
    return <svg viewBox="0 0 104 60" className="pn-note" aria-hidden="true">
      <rect x="2" y="2" width="100" height="56" rx="6" fill={paper} {...ln} />
      <path d="M8 44Q24 32 40 44T72 44T96 42V52H8Z" fill={deep} opacity=".28" />
      <circle cx="84" cy="22" r="11" fill="#fff" opacity=".75" /><path d="M84 14l2.4 5 5.4.7-4 3.7 1 5.4-4.8-2.6-4.8 2.6 1-5.4-4-3.7 5.4-.7Z" fill={deep} />
      <text x="40" y="39" fontSize={value === 1000 ? 21 : 26} fill={deep} {...face}>RM{value / 100}</text>
    </svg>;
  }
  const { r, tone } = coins[value as 5 | 10 | 20 | 50];
  return <svg viewBox="0 0 60 60" className="pn-coin" aria-hidden="true">
    <circle cx="30" cy="30" r={r} fill={tone[0]} {...ln} /><circle cx="30" cy="30" r={r - 4} fill="none" stroke={tone[1]} strokeWidth="2" />
    <text x="30" y="33" fontSize="19" fill={INK} {...face}>{value}</text><text x="30" y="43" fontSize="9.5" fill={INK} {...face}>sen</text>
  </svg>;
}

export function GoodsArt({ id }: { id: GoodsId }) {
  const art = {
    karipap: <><path d="M8 44Q12 14 32 14T56 44Z" fill="#e3a04a" {...ln} /><path d="M8 44Q12 50 16 44T24 44T32 44T40 44T48 44T56 44" fill="none" {...ln} /><path d="M24 26l4 6M34 24l2 7" stroke="#b9742a" strokeWidth="3" strokeLinecap="round" /></>,
    limau: <><circle cx="32" cy="36" r="21" fill="#f39a2d" {...ln} /><path d="M32 16Q34 6 46 8Q44 18 32 16Z" fill="#4f9a40" {...ln} /><circle cx="24" cy="30" r="1.6" fill="#b8641a" /><circle cx="38" cy="42" r="1.6" fill="#b8641a" /><circle cx="28" cy="46" r="1.6" fill="#b8641a" /></>,
    pisang: <path d="M14 12Q14 48 52 50Q58 50 56 43Q32 42 23 9Z" fill="#ffd23f" {...ln} />,
    epal: <><path d="M32 20C22 12 8 18 10 36C11 52 24 60 32 55C40 60 53 52 54 36C56 18 42 12 32 20Z" fill="#c8402b" {...ln} /><path d="M32 20Q32 10 38 6" fill="none" {...ln} /></>,
    topi: <><path d="M14 40Q14 14 32 14T50 40Z" fill="#1aa6b7" {...ln} /><path d="M46 36Q62 38 60 46H14V38Z" fill="#0e7d8c" {...ln} /></>,
    buku: <><path d="M12 10H50V50H16Q12 50 12 54Z" fill="#7a4fb5" {...ln} /><path d="M50 50V58H16Q12 58 12 54T16 50Z" fill="#fff" {...ln} /><rect x="21" y="19" width="20" height="10" rx="2" fill="#fff" /></>,
    payung: <><path d="M32 30V50Q32 57 39 57T45 50" fill="none" {...ln} strokeWidth={4} /><path d="M5 32Q9 7 32 7T59 32Q52 26 46 32Q39 26 32 32Q25 26 18 32Q12 26 5 32Z" fill="#c8402b" {...ln} /></>,
    bola: <><circle cx="32" cy="32" r="23" fill="#ffd23f" {...ln} /><path d="M12 21Q32 33 52 21M12 43Q32 31 52 43" fill="none" stroke="#fff" strokeWidth="4" /></>,
  }[id];
  return <svg viewBox="0 0 64 64" className="pn-goods" aria-hidden="true">{art}</svg>;
}
export function PasarSticker() {
  return <svg className="pn-sticker" viewBox="0 0 150 150" aria-hidden="true"><circle cx="75" cy="75" r="70" fill="#26335c" stroke="#ffc727" strokeWidth="6" strokeDasharray="10 6" /><path d="M36 62H114V112H36Z" fill="#fff6d6" {...ln} strokeWidth={4} /><path d="M30 40H120L126 64H24Z" fill="#c8402b" {...ln} strokeWidth={4} /><path d="M54 40L50 64M75 40V64M96 40L100 64" stroke="#fff" strokeWidth="6" /><circle cx="75" cy="90" r="17" fill="#ffd766" {...ln} strokeWidth={4} /><text x="75" y="97" fontSize="18" fill={INK} {...face}>RM</text></svg>;
}
