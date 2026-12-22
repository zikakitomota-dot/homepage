// Drawn pictures for the Life Skills games: everyday things for routine steps and for the market stall.
import type { ReactNode } from 'react';
import type { PictureId } from '@/lib/games/town-things';

const ink = '#1b2a3a';
const line = { stroke: ink, strokeWidth: 2, strokeLinejoin: 'round', strokeLinecap: 'round' } as const;
const box = (lid: ReactNode) => <g {...line}><path d="M7 22h34v19H7z" fill="#e39a3b" /><circle cx="24" cy="31" r="5" fill="#ffd96b" />{lid}</g>;

const pictures: Record<PictureId, ReactNode> = {
  apple: <g {...line}><path d="M24 15c-14-6-19 7-15 17 4 11 10 10 15 8 5 2 11 3 15-8 4-10-1-23-15-17z" fill="#d9453a" /><path d="M24 15c0-5 2-8 5-9" fill="none" /><path d="M26 10c4-5 9-4 10-3-1 4-6 6-10 3z" fill="#6aa84f" /></g>,
  bag: <g {...line}><path d="M18 11c0-7 12-7 12 0" fill="none" /><rect x="9" y="11" width="30" height="31" rx="8" fill="#2f80ed" /><rect x="14" y="25" width="20" height="13" rx="3" fill="#8fc0fa" /><path d="M14 19h20" /></g>,
  ball: <g {...line}><circle cx="24" cy="24" r="17" fill="#fff" /><path d="M24 7c-6 10-6 24 0 34M7 24c10-6 24-6 34 0" fill="none" /><path d="M24 7a17 17 0 0 0-17 17c6-4 11-5 15-5 0-4 0-8 2-12zM41 24a17 17 0 0 1-17 17c-2-4-3-9-2-15 7 0 13-1 19-2z" fill="#e8503a" /></g>,
  balloon: <g {...line}><ellipse cx="24" cy="18" rx="13" ry="14" fill="#e8503a" /><path d="m21 35 3-3 3 3zM24 35c-4 4 4 6 0 11" fill="none" /><path d="M17 14c1-3 3-4 5-5" stroke="#fff" fill="none" /></g>,
  bath: <g {...line}><path d="M5 25h38c0 11-5 15-11 15H16C10 40 5 36 5 25z" fill="#fff" /><path d="M13 25V11c0-6 9-6 9 0" fill="none" /><path d="M9 25c2-7 8-5 9-3 3-4 8-3 9 0 3-3 10-3 11 3z" fill="#bfe3f5" /><path d="m14 40-2 4M34 40l2 4" /></g>,
  bed: <g {...line}><path d="M5 10v32M43 26v16M5 36h38" fill="none" /><path d="M5 26h38v10H5z" fill="#2f80ed" /><rect x="8" y="19" width="13" height="8" rx="3" fill="#fff" /></g>,
  blanket: <g {...line}><rect x="7" y="9" width="34" height="30" rx="4" fill="#9b51e0" /><path d="M7 19h34M7 29h34M18 9v30M30 9v30" stroke="#e3cdf7" /><path d="M10 39v4M17 39v4M24 39v4M31 39v4M38 39v4" /></g>,
  blocks: <g {...line}><rect x="6" y="25" width="17" height="17" rx="2" fill="#e8503a" /><rect x="25" y="25" width="17" height="17" rx="2" fill="#2f80ed" /><rect x="15" y="7" width="17" height="17" rx="2" fill="#f4b63f" /></g>,
  book: <g {...line}><path d="M24 13c-5-4-12-4-18-3v28c6-1 13-1 18 3 5-4 12-4 18-3V10c-6-1-13-1-18 3z" fill="#fff" /><path d="M24 13v28M11 18h7M11 24h7M30 18h7M30 24h7" fill="none" /></g>,
  bowl: <g {...line}><path d="M6 22h36l-5 17H11z" fill="#2f80ed" /><ellipse cx="24" cy="22" rx="18" ry="5" fill="#bfe3f5" /></g>,
  boxshut: box(<path d="M5 15h38v7H5z" fill="#c47c1f" />),
  bus: <g {...line}><rect x="4" y="12" width="40" height="24" rx="5" fill="#f4b63f" /><path d="M9 17h8v8H9zM20 17h8v8h-8zM31 17h8v8h-8z" fill="#cfe9f4" /><circle cx="14" cy="37" r="4.5" fill="#55606b" /><circle cx="34" cy="37" r="4.5" fill="#55606b" /></g>,
  cake: <g {...line}><path d="M7 25h34v16H7z" fill="#fbe0b8" /><path d="M7 25c0-9 34-9 34 0 0 6-6 6-6 1 0 6-8 6-8 0 0 6-8 6-8 0 0 6-12 5-12-1z" fill="#f59bb6" /><path d="M24 18V9" stroke="#2f80ed" strokeWidth="4" /><path d="M24 7V4" stroke="#e08a00" /></g>,
  catfood: <g {...line}><path d="M8 13v23c0 6 32 6 32 0V13" fill="#1aa6b7" /><ellipse cx="24" cy="13" rx="16" ry="5" fill="#dfe7ec" /><path d="M14 28c5-6 11-6 15 0l5-4v8l-5-4c-4 6-10 6-15 0z" fill="#fff" /></g>,
  cereal: <g {...line}><path d="M5 23h38c0 11-7 17-13 17H18C12 40 5 34 5 23z" fill="#e8503a" /><ellipse cx="24" cy="23" rx="19" ry="5" fill="#fff" /><circle cx="17" cy="22" r="2.6" fill="#f4b63f" /><circle cx="25" cy="24" r="2.6" fill="#f4b63f" /><circle cx="32" cy="21" r="2.6" fill="#f4b63f" /></g>,
  comic: <g {...line}><rect x="9" y="5" width="30" height="38" rx="2" fill="#ffd96b" /><path d="m24 12 3 6 7-1-4 6 4 6-7-1-3 6-3-6-7 1 4-6-4-6 7 1z" fill="#e8503a" /><path d="M14 38h20" /></g>,
  cup: <g {...line}><path d="M28 4v18" stroke="#2f80ed" strokeWidth="4" /><path d="M24 4h7v6h-7z" fill="#fff" /><path d="M10 19h28l-3 24H13z" fill="#bfe3f5" /></g>,
  door: <g {...line}><path d="M5 22 24 6l19 16v21H5z" fill="#fbe0b8" /><path d="M3 23 24 5l21 18" fill="none" stroke="#b5462a" strokeWidth="4" /><rect x="17" y="25" width="14" height="18" fill="#a3361a" /><circle cx="27" cy="34" r="1" fill="#fff" /></g>,
  duck: <g {...line}><path d="M7 26c4 3 8 2 11-1-6-13 12-20 17-8 1 4 0 7-2 9 14 8 3 16-8 15C13 42 6 38 7 26z" fill="#ffd13d" /><path d="M35 16h8c0 4-5 5-8 4z" fill="#f2802a" /><circle cx="29" cy="15" r="1.5" fill={ink} /></g>,
  eggs: <g {...line}><path d="M17 12c5 0 9 9 9 15 0 11-18 11-18 0 0-6 4-15 9-15z" fill="#fff" /><path d="M32 15c5 0 9 8 9 14 0 11-18 11-18 0 0-6 4-14 9-14z" fill="#f0c79a" /></g>,
  hand: <g {...line}><rect x="5" y="5" width="13" height="13" rx="2" fill="#e8503a" /><path d="M16 25V13c0-4 5-4 5 0v8-11c0-4 5-4 5 0v11-9c0-4 5-4 5 0v10-6c0-4 5-4 5 0v13c0 16-17 18-23 7l-5-9c-2-4 4-5 8-2z" fill="#c98b5a" /></g>,
  hat: <g {...line}><path d="M13 29C12 7 36 7 35 29z" fill="#ffd96b" /><ellipse cx="24" cy="31" rx="20" ry="7" fill="#ffd96b" /><path d="M13 26c7 4 15 4 22 0" fill="none" stroke="#e8503a" strokeWidth="4" /></g>,
  icecream: <g {...line}><path d="m14 23 10 21 10-21z" fill="#e9b872" /><circle cx="17" cy="18" r="8" fill="#f59bb6" /><circle cx="31" cy="18" r="8" fill="#fff" /><circle cx="24" cy="12" r="8" fill="#a5dcc4" /></g>,
  lamp: <g {...line}><path d="M15 7h18l7 18H8z" fill="#55606b" /><path d="M24 25v14M14 41h20" fill="none" strokeWidth="3" /><path d="M32 25v7" fill="none" /></g>,
  list: <g {...line}><rect x="9" y="8" width="30" height="35" rx="3" fill="#fff" /><rect x="17" y="4" width="14" height="8" rx="2" fill="#f4b63f" /><path d="m14 20 3 3 4-5M14 32l3 3 4-5" stroke="#2f7d3c" strokeWidth="3" fill="none" /><path d="M26 21h8M26 33h8" /></g>,
  lunch: <g {...line}><path d="M17 15c0-8 14-8 14 0" fill="none" /><rect x="6" y="15" width="36" height="26" rx="5" fill="#27ae60" /><path d="M6 25h36" /><rect x="20" y="22" width="8" height="7" rx="1" fill="#ffd96b" /></g>,
  magnifier: <g {...line}><path d="m30 30 12 12" strokeWidth="6" /><circle cx="20" cy="20" r="14" fill="#dff3f7" /><path d="M12 18c1-4 4-6 7-6" stroke="#fff" strokeWidth="3" fill="none" /></g>,
  moon: <g {...line}><rect x="4" y="4" width="40" height="40" rx="8" fill="#2c3e75" /><path d="M29 10a15 15 0 1 0 8 23A14 14 0 0 1 29 10z" fill="#ffe27a" /><circle cx="35" cy="14" r="1.4" fill="#fff" stroke="none" /><circle cx="39" cy="23" r="1.2" fill="#fff" stroke="none" /></g>,
  notebook: <g {...line}><rect x="10" y="5" width="29" height="38" rx="3" fill="#1aa6b7" /><rect x="18" y="12" width="15" height="9" rx="1" fill="#fff" /><path d="M7 12h6M7 20h6M7 28h6M7 36h6" /></g>,
  paper: <g {...line}><path d="M5 15h33l5 6v20H10z" fill="#fff" /><path d="M13 24h9v10h-9z" fill="#c3d0d6" /><path d="M26 24h11M26 29h11M26 34h11" /></g>,
  paste: <g {...line}><path d="M9 10h20l3 24H6z" fill="#fff" transform="rotate(-20 20 22)" /><path d="M12 22h16" stroke="#2f80ed" strokeWidth="5" transform="rotate(-20 20 22)" /><path d="m22 35 7-2 2 5-7 2z" fill="#e8503a" /><path d="M33 40c3-3 8-1 8 2" fill="none" stroke="#1aa6b7" strokeWidth="4" /></g>,
  pencil: <g {...line}><path d="m9 31 23-23 8 8-23 23-11 3z" fill="#f4b63f" /><path d="m32 8 3-3c3-2 9 4 7 7l-2 4z" fill="#f59bb6" /><path d="m9 31 8 8-11 3z" fill="#fbe0b8" /></g>,
  plant: <g {...line}><path d="M14 30h20l-3 13H17z" fill="#b5462a" /><path d="M24 30V15" fill="none" /><path d="M24 20C13 21 10 13 11 8c9 0 13 5 13 12zM24 24c0-9 6-12 13-12 0 9-5 13-13 12z" fill="#6aa84f" /></g>,
  plate: <g {...line}><circle cx="24" cy="25" r="15" fill="#fff" /><path d="M16 27c0-9 16-9 16 0z" fill="#fbe0b8" /><path d="M17 28h7v4c-4 0-7-1-7-4z" fill="#6aa84f" /><path d="M25 28h7c0 3-3 4-7 4z" fill="#e8503a" /><path d="M4 10v28M44 10v28M2 10v7c0 3 4 3 4 0v-7" fill="none" /></g>,
  pyjamas: <g {...line}><path d="M16 7 6 14l4 8 5-3v22h18V19l5 3 4-8-10-7c-3 5-13 5-16 0z" fill="#8fc0fa" /><path d="M24 12v29" /><path d="M20 30a5 5 0 1 1-2-7 4 4 0 0 0 2 7z" fill="#fff" strokeWidth="1" /></g>,
  rain: <g {...line}><path d="M13 27C2 27 4 13 14 15c3-11 20-9 20 1 11 0 10 11 1 11z" fill="#c3d0d6" /><path d="m14 33-3 8M24 33l-3 8M34 33l-3 8" stroke="#2f80ed" strokeWidth="3" /></g>,
  ribbon: <g {...line}><path d="M24 20C13 8 5 11 7 20s9 8 17 2c8 6 15 7 17-2S35 8 24 20z" fill="#f2679a" /><path d="m22 24-8 17 7-3 4-12 3 12 7 3-8-17z" fill="#f2679a" /><circle cx="24" cy="21" r="4" fill="#fbb8d0" /></g>,
  rice: <g {...line}><path d="M12 12c4-3 20-3 24 0 7 10 7 23 2 30H10C5 35 5 22 12 12z" fill="#fff6e6" /><path d="M14 12c-1-4 4-6 10-6s11 2 10 6" fill="#d9ab72" /><path d="M16 26c2-7 14-7 16 0l-3 8H19z" fill="#e8503a" /><path d="M17 26c2-6 12-6 14 0z" fill="#fff" /></g>,
  robot: <g {...line}><path d="M24 9V4M8 24v10M40 24v10" strokeWidth="3" /><rect x="12" y="9" width="24" height="14" rx="3" fill="#9fb4c4" /><rect x="12" y="25" width="24" height="15" rx="2" fill="#2f80ed" /><circle cx="19" cy="16" r="2.4" fill="#ffd96b" /><circle cx="29" cy="16" r="2.4" fill="#ffd96b" /><path d="M17 40v4M31 40v4M19 32h10" /></g>,
  shelf: <g {...line}><path d="M8 9h7v30H8z" fill="#e8503a" /><path d="M15 13h7v26h-7z" fill="#f4b63f" /><path d="M22 7h7v32h-7z" fill="#27ae60" /><path d="m31 13 6-2 6 27-6 1z" fill="#2f80ed" /><path d="M4 41h40" strokeWidth="4" stroke="#7d531c" /></g>,
  shirt: <g {...line}><path d="M16 7 5 14l5 10 5-3v21h18V21l5 3 5-10-11-7c-3 6-13 6-16 0z" fill="#27ae60" /><path d="M15 28h18" stroke="#fff" strokeWidth="4" /></g>,
  shoes: <g {...line}><path d="M4 15h11c1 5 6 7 10 8 4 1 5 4 5 8H4z" fill="#374a5c" /><path d="M20 23h9c1 5 5 6 9 7 4 1 6 4 6 8H20z" fill="#55708a" /><path d="M4 31h20M20 38h24" stroke="#fff" /></g>,
  soap: <g {...line}><rect x="6" y="24" width="36" height="17" rx="8" fill="#a5dcc4" /><path d="M16 32h16" stroke="#fff" strokeWidth="3" /><circle cx="15" cy="14" r="6" fill="#dff3f7" /><circle cx="28" cy="11" r="4" fill="#dff3f7" /><circle cx="35" cy="18" r="3" fill="#dff3f7" /></g>,
  socks: <g {...line}><path d="M9 6h11v18c0 3 7 4 7 9 0 6-9 6-13 3-5-3-5-6-5-10z" fill="#9b51e0" /><path d="M26 6h11v18c0 3 7 4 7 9 0 6-9 6-13 3-5-3-5-6-5-10z" fill="#9b51e0" /><path d="M9 12h11M26 12h11" stroke="#fff" strokeWidth="3" /></g>,
  soup: <g {...line}><path d="M5 26h38c0 10-7 15-13 15H18C12 41 5 36 5 26z" fill="#1aa6b7" /><ellipse cx="24" cy="26" rx="19" ry="4" fill="#f2994a" /><path d="M16 18c-4-5 3-6 0-11M25 18c-4-5 3-6 0-11M34 18c-4-5 3-6 0-11" stroke="#7d8b96" fill="none" /></g>,
  sponge: <g {...line}><rect x="6" y="20" width="36" height="20" rx="5" fill="#ffd13d" /><path d="M6 31h36v4c0 3-2 5-5 5H11c-3 0-5-2-5-5z" fill="#27ae60" /><circle cx="15" cy="26" r="1.6" fill="#c98a00" stroke="none" /><circle cx="25" cy="25" r="1.6" fill="#c98a00" stroke="none" /><circle cx="34" cy="27" r="1.6" fill="#c98a00" stroke="none" /><circle cx="18" cy="12" r="4" fill="#dff3f7" /><circle cx="29" cy="9" r="3" fill="#dff3f7" /></g>,
  spoon: <g {...line}><path d="M20 20 40 43" stroke={ink} strokeWidth="7" /><path d="M20 20 40 43" stroke="#c3d0d6" strokeWidth="3" /><ellipse cx="15" cy="14" rx="8" ry="11" transform="rotate(-40 15 14)" fill="#dfe7ec" /><circle cx="13" cy="13" r="2.4" fill="#f4b63f" /><circle cx="18" cy="16" r="2.4" fill="#f4b63f" /></g>,
  stickers: <g {...line}><rect x="6" y="6" width="36" height="36" rx="4" fill="#fff" /><path d="m16 11 2 4 4 .6-3 3 .7 4.2-3.7-2-3.7 2 .7-4.2-3-3 4-.6z" fill="#ffc727" strokeWidth="1.5" /><circle cx="32" cy="17" r="6" fill="#e8503a" strokeWidth="1.5" /><path d="M16 38c-9-6-5-12 0-8 5-4 9 2 0 8z" fill="#f2679a" strokeWidth="1.5" /><rect x="26" y="27" width="11" height="11" rx="2" fill="#2f80ed" strokeWidth="1.5" /></g>,
  sun: <g {...line}><path d="M24 3v6M24 39v6M3 24h6M39 24h6M9 9l4 4M35 35l4 4M39 9l-4 4M13 35l-4 4" stroke="#e08a00" strokeWidth="3" /><circle cx="24" cy="24" r="11" fill="#ffd13d" /><path d="M20 26q4 4 8 0" fill="none" /><path d="M20 21v1M28 21v1" /></g>,
  sweets: <g {...line}><path d="m14 21-9-6v14zM34 21l9-6v14z" fill="#f59bb6" /><circle cx="24" cy="22" r="11" fill="#e8503a" /><path d="M18 15c5 4 8 9 8 17" stroke="#fff" strokeWidth="3" fill="none" /></g>,
  swimsuit: <g {...line}><path d="M9 17h30l3 23H28l-4-12-4 12H6z" fill="#1aa6b7" /><path d="M9 23h30" stroke="#fff" /><path d="M5 10c4-4 6 3 10 0s6 3 10 0 6 3 10 0 5 1 8 0" stroke="#2f80ed" fill="none" strokeWidth="3" /></g>,
  tap: <g {...line}><path d="M8 16h20c7 0 9 4 9 11h-8c0-3-1-4-4-4H8z" fill="#9fb4c4" /><path d="M18 16V8M12 7h12" strokeWidth="4" /><path d="M33 32c4 5 4 9 0 9s-4-4 0-9z" fill="#5fb4e8" /></g>,
  teddy: <g {...line}><circle cx="13" cy="12" r="6" fill="#c98b5a" /><circle cx="35" cy="12" r="6" fill="#c98b5a" /><circle cx="24" cy="23" r="16" fill="#c98b5a" /><ellipse cx="24" cy="29" rx="7" ry="5.5" fill="#fbe0b8" /><circle cx="18" cy="20" r="1.7" fill={ink} /><circle cx="30" cy="20" r="1.7" fill={ink} /><path d="M22 27h4l-2 2z" fill={ink} /></g>,
  tissues: <g {...line}><path d="M15 23c0-8 5-6 7-16 4 6 12 6 11 16z" fill="#fff" /><path d="M5 23h38v18H5z" fill="#8fc0fa" /><path d="M14 23h20" strokeWidth="4" /></g>,
  toothbrush: <g {...line}><path d="M7 27h35v7H7z" fill="#2f80ed" transform="rotate(-25 24 30)" /><path d="M29 17h12v10H29z" fill="#fff" transform="rotate(-25 24 30)" /><path d="M33 17v9M37 17v9" transform="rotate(-25 24 30)" /></g>,
  torch: <g {...line}><path d="m27 9 17-4v28l-17-6z" fill="#ffe27a" stroke="none" /><path d="M17 12h10v14H17z" fill="#e8503a" /><path d="M4 15h13v8H4z" fill="#374a5c" /><path d="M9 15v-3" strokeWidth="3" /></g>,
  towel: <g {...line}><path d="M4 9h40" strokeWidth="4" stroke="#7d531c" /><path d="M11 9h26v31H11z" fill="#f59bb6" /><path d="M11 30h26M11 34h26" stroke="#fff" strokeWidth="2.5" /></g>,
  toybox: box(<><path d="M5 22 9 9h30l4 13z" fill="#7d531c" /><path d="M15 22v-8h8v8z" fill="#e8503a" /><circle cx="31" cy="18" r="5" fill="#2f80ed" /><path d="M7 22h34" /></>),
  toycar: <g {...line}><path d="M4 26c0-4 5-5 8-5l5-8h14l6 8c5 1 7 3 7 7v7H4z" fill="#e8503a" /><path d="m17 21 3-5h4v5zM27 16h3l4 5h-7z" fill="#cfe9f4" /><circle cx="14" cy="35" r="5" fill="#55606b" /><circle cx="34" cy="35" r="5" fill="#55606b" /></g>,
  umbrella: <g {...line}><path d="M24 22v17c0 6-8 6-8 0" fill="none" strokeWidth="3" /><path d="M4 25C5 3 43 3 44 25c-4-4-9-4-13 0-4-4-10-4-14 0-4-4-9-4-13 0z" fill="#9b51e0" /></g>,
  vegetables: <g {...line}><path d="M9 20c7-6 14 1 10 7L7 43c-4-4-3-15 2-23z" fill="#f2802a" transform="rotate(-18 14 30)" /><path d="M13 18 8 8M14 17l3-11" stroke="#4f8f3a" strokeWidth="4" /><path d="M31 27v13" stroke="#8fbf6a" strokeWidth="8" /><path d="M22 27c-3-7 3-10 5-8 1-6 10-6 11 0 5-1 7 6 3 9-3 3-16 3-19-1z" fill="#4f9a40" /></g>,
  water: <g {...line}><path d="M19 4h10v7H19z" fill="#2f80ed" /><path d="M18 11h12c1 4 5 5 5 10v19c0 3-2 4-4 4H17c-2 0-4-1-4-4V21c0-5 4-6 5-10z" fill="#dff3f7" /><path d="M13 25h22v15c0 3-2 4-4 4H17c-2 0-4-1-4-4z" fill="#8fcdf0" /></g>,
};

export function TownPicture({ id }: { id: PictureId }) {
  return <svg viewBox="0 0 48 48" aria-hidden="true" focusable="false" className="tw-picture">{pictures[id]}</svg>;
}

/** Drawn game coins, not real money: a plain gold disc with a star. */
export function GameCoin({ spent = false }: { spent?: boolean }) {
  return <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false" className="tw-gamecoin">
    {spent ? <circle cx="12" cy="12" r="9.5" fill="none" stroke="#8b7a63" strokeWidth="1.8" strokeDasharray="3 3" /> : <><circle cx="12" cy="12" r="10.5" fill="#ffc727" stroke="#8a5f00" strokeWidth="1.8" /><path d="m12 6.5 1.7 3.5 3.8.5-2.8 2.6.7 3.8-3.4-1.8-3.4 1.8.7-3.8-2.8-2.6 3.8-.5z" fill="#8a5f00" /></>}
  </svg>;
}
