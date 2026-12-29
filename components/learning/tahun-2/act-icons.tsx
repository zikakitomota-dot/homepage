// 48 x 48 pictures for the Tahun 2 Moral and PE/Health worlds. Our own art.
import type { ReactNode } from 'react';
import { at, c, edge, eye, g, glass, ink, l, o, p, r, sea, steel, wood } from './draw';

const red = '#d0452f', gold = '#ffc531', cream = '#fff6e2', blue = '#2f6fc0', dark = '#3a4a52', brown = '#8a5a34';
const face = (skin: string, ...n: ReactNode[]) => g(c(24, 24, 20, skin), c(16.5, 21, 2.6, ink), c(31.5, 21, 2.6, ink), ...n);

export const actIcons: Record<string, ReactNode> = {
  // the boat
  loceng: g(l('M24 5v5', brown, 4), p('M24 8q12 2 12 17 0 7 4 11H8q4-4 4-11Q12 10 24 8z', gold), r(6, 34, 36, 5, '#d99a1c', 2.5), c(24, 41, 4, '#8a5a08')),
  kemudi: g(...[0, 45, 90, 135].map((a) => <path key={a} d="M24 3v42" stroke={wood} strokeWidth="4" strokeLinecap="round" transform={`rotate(${a} 24 24)`} />), <circle cx="24" cy="24" r="14" fill="none" stroke="#a8683a" strokeWidth="5" />, c(24, 24, 5.5, gold)),
  sampul: g(r(4, 11, 40, 28, '#fff', 3), l('M4 13l20 16 20-16', '#b9a58a', 2.5), l('M5.5 12.5h37v25h-37z', '#b9a58a', 2), at(15, 17, 0.38, p('M24 42Q2 26 6 14 12 3 24 14 36 3 42 14q4 12-18 28z', red))),
  bingkai: g(r(5, 4, 38, 40, brown, 3), r(10, 9, 28, 30, '#dff0f2', 1), c(19, 22, 5, '#a8713f'), p('M11 39q0-11 8-11t8 11z', blue), c(30, 25, 4, '#a8713f'), p('M23 39q0-9 7-9t7 9z', red)),
  pelita: g(l('M14 13Q24-4 34 13', dark, 3), r(15, 12, 18, 5, dark, 2), p('M14 17h20l3 21H11z', '#fff3b8'), l('M14 17h20l3 21H11z', dark, 2.5), p('M24 21q7 8 0 14-7-6 0-14z', '#f08a1c'), r(9, 37, 30, 6, dark, 2)),
  sauh: g(<circle cx="24" cy="8" r="4.5" fill="none" stroke={dark} strokeWidth="4" />, l('M24 13v28M15 19h18', dark, 5), l('M6 27q2 15 18 15t18-15', dark, 5), p('M2 30l5-9 6 8zM46 30l-5-9-6 8z', dark)),
  bakul: g(l('M12 21Q24-6 36 21', brown, 4), p('M5 20h38l-5 23H10z', '#d9a45a'), l('M8 28h32M9 36h30M17 21l2 22M31 21l-2 22', '#a8733a', 2), r(3, 17, 42, 6, '#b5793f', 3)),
  buaian: g(r(3, 5, 4, 39, wood, 2), r(41, 5, 4, 39, wood, 2), l('M6 11L13 22M42 11l-7 11', '#c9b28a', 2.5), p('M9 20q15 26 30 0-15 9-30 0z', red), l('M12 25q12 11 24 0', '#ffd0b8', 2)),
  radio: g(l('M34 12L41 3', dark, 3), r(3, 12, 42, 29, '#c2563a', 5), c(15, 27, 9, '#ffe3bd'), c(15, 27, 4, dark), r(28, 18, 13, 7, cream, 2), c(31, 33, 3, gold), c(39, 33, 3, gold)),
  bantal: g(p('M6 12q18 6 36 0 6 12 0 24-18-6-36 0-6-12 0-24z', '#8fb8d8'), l('M12 18q12 4 24 0M12 30q12-4 24 0', '#fff', 2.5)),
  kacamata: g(l('M5 20L2 15M43 20l3-5M20 24q4-4 8 0', dark, 3), <g fill={glass} stroke={dark} strokeWidth="3.5"><circle cx="13" cy="26" r="8.5" /><circle cx="35" cy="26" r="8.5" /></g>),
  tukul: g(l('M12 43L28 17', wood, 7), p('M15 8l22 8 5-3 3 5-5 12-5-3-23-9z', '#66757d')),
  selimut: g(r(5, 9, 38, 31, '#7a5fae', 4), r(5, 9, 38, 9, '#cbbbe8', 4), l('M13 25h22M13 32h22', '#cbbbe8', 3), l('M9 40v4M17 40v4M25 40v4M33 40v4M40 40v4', '#7a5fae', 2.5)),
  tuala: g(r(4, 7, 40, 5, steel, 2.5), r(10, 9, 28, 33, '#f3a04d', 2), r(10, 29, 28, 5, cream), l('M13 42v3M20 42v3M28 42v3M35 42v3', '#c9741c', 2.5)),
  jaring: g(l('M6 43L26 21', wood, 4.5), <circle cx="33" cy="14" r="10" fill="#e6f2f4" stroke={brown} strokeWidth="3.5" />, l('M27 9l12 11M33 5v18M24 14h18M39 8L27 20', edge, 1.6)),
  hati: p('M24 43Q1 27 5 14 11 2 24 13 37 2 43 14q4 13-19 29z', red),
  kuih: g(p('M7 20l17-9 17 9-17 9z', '#6fb04a'), p('M7 20l17 9v14L7 33z', '#fbf4e2'), p('M41 20l-17 9v14l17-10z', '#e6d9b8'), p('M7 20l17 9v5L7 25zM41 20l-17 9v5l17-9z', '#8fcf6a')),
  pisang: g(p('M10 6q3 24 31 27 3 4-1 6Q8 42 5 9z', gold), l('M9 10q4 22 28 26', '#d99a1c', 2), r(5, 3, 6, 6, '#6b4a1c', 1.5)),
  roti: g(p('M5 26Q5 11 24 11t19 15q0 12-6 12H11q-6 0-6-12z', '#d9954a'), l('M15 18q4 3 3 8M24 16q4 3 3 9M33 18q3 3 2 8', '#fbe0b0', 2.5), r(9, 34, 30, 5, '#b5702f', 2.5)),
  balak: g(r(3, 14, 36, 20, '#9a6236', 9), l('M9 20h20M7 27h24', '#6e4322', 2.2), o(38, 24, 7.5, 10, '#e3b984'), <ellipse cx="38" cy="24" rx="3.6" ry="5.2" fill="none" stroke="#a8733a" strokeWidth="2" />),
  sabun: g(o(24, 33, 19, 11, '#5fb8a8'), o(24, 30, 19, 11, '#8fdccd'), o(24, 30, 11, 5, '#c9f2e9'), c(13, 13, 6, '#cfeaf6'), c(25, 8, 4, '#cfeaf6'), c(34, 15, 5, '#cfeaf6'), c(11, 11, 1.8, '#fff'), c(33, 13, 1.5, '#fff')),
  lolipop: g(l('M24 26v19', '#d8cbb0', 4), c(24, 17, 14, '#ee6a86'), l('M24 17q3-5 6 0t-6 7-11-7T24 7t13 10', '#fff', 3)),
  belon: g(l('M24 33q-5 6 0 13', dark, 1.8), o(24, 18, 13, 15.5, '#e0503a'), p('M21 32h6l-3-4z', '#b53a26'), o(19, 12, 3, 5, '#f59a86', 20)),
  // the camp
  kasut: g(p('M5 17l12 3 5-6q4 9 14 11 8 1 8 8v4H5z', blue), r(3, 35, 42, 6, '#fff', 3), l('M3.5 41h41', dark, 2.5), l('M21 21l5-3M25 25l4-4', '#fff', 2.5)),
  selipar: g(p('M10 6q12-3 13 12 0 25-8 25T7 24q-2-15 3-18z', '#5aa9d6'), p('M29 9q11-4 13 9 1 24-7 25-8 0-8-20-1-11 2-14z', '#5aa9d6'), l('M9 24q4-9 6-9t6 8M29 25q3-9 5-9t7 7', red, 3.5)),
  unggun: g(p('M24 3q15 16 9 29-9 8-18 0-7-13 9-29z', '#ef7d20'), p('M25 15q8 10 4 17-5 4-10 0-3-8 6-17z', '#ffd23f'), l('M7 43l34-9M41 43L7 34', brown, 6)),
  apibesar: g(p('M10 45V23L24 12l14 11v22z', '#d9c9a8'), r(19, 32, 10, 13, brown), p('M24 1q15 13 8 24-8 7-16 0-6-11 8-24z', '#ef6a20'), p('M25 11q7 8 3 13-4 3-8 0-2-7 5-13z', '#ffd23f'), p('M6 24q8 7 3 13-5 3-7-1-1-6 4-12zM41 24q8 7 3 13-5 3-7-1-1-6 4-12z', '#ef7d20')),
  batulompat: g(o(10, 38, 9, 5, '#7f929b'), o(24, 31, 8, 4.5, '#93a5ad'), o(39, 38, 8, 5, '#7f929b'), l('M10 31Q16 6 24 23M24 23Q32 6 39 30', red, 3)),
  titian: g(l('M4 31h40', '#5f9a3a', 8), l('M14 28v6M25 28v6M36 28v6', '#3f6f24', 2), l('M8 35v9M40 35v9', '#3f6f24', 4), c(24, 7, 4.5, ink), l('M24 12v9M13 15l11 1 11-1M24 21l-3 6M24 21l4 6', ink, 3.4)),
  petaharta: g(p('M4 10l13-4 14 5 13-5v32l-13 5-14-5-13 4z', '#eccb8d'), l('M17 6v32M31 11v32', '#c9a05a', 2), <path d="M9 33q6-12 13-6t11-9" fill="none" stroke={brown} strokeWidth="3" strokeDasharray="4 4" />, l('M33 12l7 7M40 12l-7 7', red, 3.5)),
  bajurenang: g(p('M14 4q1 9 10 10 9-1 10-10h4l-1 16q3 8 1 15l-8 9q-6-6-12 0l-8-9q-2-7 1-15L10 4z', '#1f8a9a'), l('M12 25q12 5 24 0', gold, 3.5)),
  gogal: g(l('M3 24q5-13 21-13t21 13', dark, 4), r(4, 19, 18, 14, '#58b6e0', 7), r(26, 19, 18, 14, '#58b6e0', 7), <g fill="none" stroke={red} strokeWidth="3"><rect x="4" y="19" width="18" height="14" rx="7" /><rect x="26" y="19" width="18" height="14" rx="7" /></g>, l('M22 26h4', red, 3.5)),
  lopak: g(p('M6 31q-3-8 7-8 3-7 12-5 9-3 11 5 10 0 7 9-2 8-18 8T6 31z', '#6fb8e0'), l('M14 29q5-3 9 0M26 34q5-3 9 0', '#dff1fa', 2.5), p('M34 4q6 8 0 11-6-3 0-11z', sea), p('M15 7q5 6 0 9-5-3 0-9z', sea)),
  kaca: g(p('M6 40l9-20 7 20zM19 40L29 8l5 32zM33 40l5-14 6 14z', '#a9d9ea'), l('M6 40l9-20 7 20zM19 40L29 8l5 32zM33 40l5-14 6 14z', '#4f8ba3', 2), l('M3 41h42', '#4f8ba3', 3)),
  gelung: <circle cx="24" cy="24" r="17" fill="none" stroke="#e0503a" strokeWidth="4.5" strokeDasharray="9 4.35" />,
  nasi: g(p('M8 26Q10 10 24 10t16 16z', '#fff'), l('M15 20l2-3M22 16l3 1M31 20l-2-3M19 23l3-1M28 23h3', '#c9bfa6', 1.8), p('M4 25h40q-2 17-14 17H18Q6 42 4 25z', blue), l('M8 31h32', '#bcd4f2', 2.5)),
  kentang: g(o(22, 26, 18, 14, '#c99a55', -12), c(15, 22, 1.8, '#8a6128'), c(26, 19, 1.8, '#8a6128'), c(21, 32, 1.8, '#8a6128'), c(33, 28, 1.8, '#8a6128')),
  susu: g(p('M13 14l5-10h12l5 10v30H13z', '#fff'), l('M13 14l5-10h12l5 10v30H13zM13 14h22', '#7fa6c0', 2), r(13, 24, 22, 11, '#7fc0e6'), at(17, 22, 0.3, p('M24 6q18 24 0 34Q6 30 24 6z', '#fff'))),
  soket: g(r(4, 5, 26, 26, '#f4efe4', 3), l('M4 5h26v26H4z', '#a89f8c', 2), c(12, 18, 2.5, ink), c(22, 18, 2.5, ink), l('M17 31q0 11 12 9', dark, 4), l('M30 40l6-4M30 41l7 0M30 42l6 4', '#d98a3a', 2), p('M41 19l-6 9h4l-2 8 7-10h-4z', gold)),
  cerek: g(l('M16 14Q24-3 32 14', dark, 3.5), p('M36 23l9-6 2 4-9 12z', steel), p('M11 20q13-10 26 0l3 20q-16 6-32 0z', '#d0452f'), r(20, 12, 8, 4, dark, 2), l('M44 12q-3-3 0-6M39 11q-3-3 0-6', steel, 2.2)),
  tongkat: g(l('M14 45V13q0-9 8-9t8 9', wood, 5), l('M14 45h.1', dark, 6), at(24, 20, 0.5, g(c(24, 24, 20, '#ffd9b0'), l('M12 20l7 5M19 20l-7 5M29 20l7 5M36 20l-7 5M16 35q8-6 16 0', ink, 3)))),
  kuman: g(...[0, 60, 120, 180, 240, 300].map((a) => <path key={a} d="M24 14V6" stroke="#5d9a32" strokeWidth="4" strokeLinecap="round" transform={`rotate(${a} 24 24)`} />), c(24, 24, 13, '#86c553'), eye(19, 22, 2.4), eye(29, 22, 2.4), l('M19 30q5-4 10 0', ink, 2.2)),
  // feelings
  'r-bimbang': face('#bcd3ea', l('M12 14l8 2M36 14l-8 2', ink, 2.5), l('M15 34q3-4 6 0t6 0 6 0', ink, 2.6), p('M39 9q5 6 0 9-5-3 0-9z', sea)),
  'r-cemburu': face('#b7d58a', l('M12 17l8-2M36 17l-8-2', ink, 2.5), l('M17 34q7-5 14-1', ink, 2.6)),
  'r-gembira': face('#ffd45c', l('M13 30q11 11 22 0', ink, 2.8), o(11, 28, 3, 2, '#f2a03a'), o(37, 28, 3, 2, '#f2a03a')),
};
