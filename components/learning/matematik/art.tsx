// Small drawn pieces shared by the Pulau Nombor map and games.
// The child and the star are shared with every game world through the game kit.
export { Kid, Star } from '@/components/games/kit/art';

export function Driver() {
  return <svg viewBox="0 0 32 44" width="32" height="44" aria-hidden="true"><circle cx="16" cy="22" r="9" fill="#c98b5a" /><path d="M7 19c0-7 18-7 18 0" fill="#3a2b20" /><rect x="5" y="15" width="22" height="4" rx="2" fill="#e8503a" /><path d="M4 44c0-9 24-9 24 0" fill="#e8503a" /><circle cx="13" cy="22" r="1.4" fill="#1d2b36" /><circle cx="19" cy="22" r="1.4" fill="#1d2b36" /><path d="M13 26q3 2 6 0" stroke="#1d2b36" strokeWidth="1.4" fill="none" /></svg>;
}

export function Guide() {
  return <svg viewBox="0 0 44 44" aria-hidden="true"><circle cx="22" cy="22" r="21" fill="#ffc727" /><circle cx="22" cy="20" r="11" fill="#e0a57a" /><path d="M10 19c0-11 24-11 24 0-3-4-21-4-24 0z" fill="#2c3338" /><circle cx="18" cy="20" r="1.6" fill="#1d2b36" /><circle cx="26" cy="20" r="1.6" fill="#1d2b36" /><path d="M18 25q4 3 8 0" stroke="#1d2b36" strokeWidth="1.6" fill="none" /></svg>;
}

export function BusSticker() {
  return <svg className="pn-sticker" viewBox="0 0 150 150" role="img" aria-label="Pelekat Bas Sekolah">
    <circle cx="75" cy="75" r="70" fill="#fff6d6" stroke="#ffc727" strokeWidth="6" strokeDasharray="10 6" />
    <rect x="25" y="52" width="100" height="46" rx="12" fill="#ffc727" /><rect x="25" y="88" width="100" height="10" rx="5" fill="#e0a400" />
    {[0, 1, 2, 3].map((i) => <rect key={i} x={34 + i * 22} y="60" width="16" height="16" rx="4" fill="#cfeef5" />)}
    <circle cx="48" cy="102" r="10" fill="#2c3338" /><circle cx="104" cy="102" r="10" fill="#2c3338" />
  </svg>;
}

export function Hills() {
  return <svg className="pn-hills" viewBox="0 0 400 160" preserveAspectRatio="none" aria-hidden="true"><path d="M0 160V90Q60 30 130 80T260 60 400 70V160Z" fill="#b6e3b0" /><path d="M0 160V120Q90 70 190 110T400 100V160Z" fill="#9fd49a" /><circle cx="330" cy="30" r="18" fill="#ffe27a" /></svg>;
}

const glass = ['#1aa6b7', '#c8402b', '#4f9a40', '#7a4fb5', '#e0a400'];
const Ball = ({ x, y, r, n }: { x: number; y: number; r: number; n: number }) => <g transform={`translate(${x} ${y}) scale(${r / 20})`}><circle r="19" fill={glass[n % 5]} stroke="#1d2b36" strokeWidth="2" /><path d="M-12 6Q0 -14 12 -4Q2 0 -4 13Z" fill="#fff" opacity=".85" /><circle cx="-7" cy="-9" r="3.5" fill="#fff" /></g>;
export function Marble({ n = 0 }: { n?: number }) { return <svg viewBox="0 0 44 44" aria-hidden="true"><Ball x={22} y={22} r={20} n={n} /></svg>; }
/** A net bag: always ten marbles, in two columns of five, so ten can be seen as well as trusted. */
export function TenBag() {
  return <svg viewBox="0 0 58 66" aria-hidden="true"><path d="M20 8Q29 14 38 8L36 15Q55 20 53 42Q51 64 29 64T5 42Q3 20 22 15Z" fill="#fff6d6" stroke="#1d2b36" strokeWidth="2.5" strokeLinejoin="round" />{Array.from({ length: 10 }, (_, i) => <Ball key={i} x={i % 2 ? 36 : 22} y={20 + Math.floor(i / 2) * 9.4} r={4.8} n={i} />)}<path d="M19 15H39" stroke="#c8402b" strokeWidth="4" strokeLinecap="round" /></svg>;
}
/** A jar holding n marbles: full rows of ten from the bottom, then the rest. */
export function Jar({ n }: { n: number }) {
  return <svg viewBox="0 0 120 124" aria-hidden="true"><rect x="22" y="2" width="76" height="14" rx="5" fill="#c8402b" stroke="#1d2b36" strokeWidth="3" /><path d="M20 16H100Q114 22 114 36V108Q114 121 101 121H19Q6 121 6 108V36Q6 22 20 16Z" fill="#e6f7fa" stroke="#1d2b36" strokeWidth="3" />{Array.from({ length: n }, (_, i) => <circle key={i} cx={15 + (i % 10) * 10} cy={113 - Math.floor(i / 10) * 9.6} r="4.2" fill={glass[Math.floor(i / 10) % 5]} stroke="#1d2b36" strokeWidth=".8" />)}</svg>;
}
export function HidingBox() {
  return <svg viewBox="0 0 110 96" aria-hidden="true"><rect x="12" y="34" width="86" height="58" rx="6" fill="#c98a4b" stroke="#1d2b36" strokeWidth="3" /><path d="M5 20H105V38H5Z" fill="#a8693a" stroke="#1d2b36" strokeWidth="3" strokeLinejoin="round" /><text x="55" y="79" textAnchor="middle" fontFamily="var(--z-font-display),sans-serif" fontWeight="700" fontSize="36" fill="#1d2b36">?</text></svg>;
}
export function GuliSticker() {
  return <svg className="pn-sticker" viewBox="0 0 150 150" aria-hidden="true"><circle cx="75" cy="75" r="70" fill="#e6f7fa" stroke="#1aa6b7" strokeWidth="6" strokeDasharray="10 6" /><Ball x={75} y={48} r={22} n={1} /><Ball x={50} y={90} r={22} n={0} /><Ball x={100} y={90} r={22} n={4} /></svg>;
}
