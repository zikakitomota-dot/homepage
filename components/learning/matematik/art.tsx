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
