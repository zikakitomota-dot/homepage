// Small pictures for the Tahun 2 games, each in a 48 box. Our own art.
import { createElement, Fragment, type ReactNode } from 'react';

const g = (...n: ReactNode[]) => createElement(Fragment, null, ...n);
const c = (cx: number, cy: number, r: number, fill: string) => <circle cx={cx} cy={cy} r={r} fill={fill} />;
const o = (cx: number, cy: number, rx: number, ry: number, fill: string, turn = 0) => <ellipse cx={cx} cy={cy} rx={rx} ry={ry} fill={fill} transform={turn ? `rotate(${turn} ${cx} ${cy})` : undefined} />;
const p = (d: string, fill: string) => <path d={d} fill={fill} />;
const l = (d: string, stroke: string, w = 3) => <path d={d} fill="none" stroke={stroke} strokeWidth={w} strokeLinecap="round" strokeLinejoin="round" />;
const r = (x: number, y: number, w: number, h: number, fill: string, rx = 0) => <rect x={x} y={y} width={w} height={h} rx={rx} fill={fill} />;
const eye = (x: number, y: number, s = 1.8) => c(x, y, s, ink);
const at = (x: number, y: number, k: number, n: ReactNode) => <g transform={`translate(${x} ${y}) scale(${k})`}>{n}</g>;
const ink = '#26333a', leaf = '#4f9d3a', wood = '#8a5a34', steel = '#9fb0b8', glass = '#d6eef5', edge = '#7fa6b3', sea = '#3f9fd8', skin = '#e0a878';

const cow = (body: string, patch: string, horn: boolean) => g(r(11, 30, 4, 13, body), r(17, 31, 4, 12, body), r(29, 31, 4, 12, body), r(34, 30, 4, 13, body), r(8, 17, 32, 17, body, 8), o(20, 23, 6, 4.5, patch), o(33, 29, 4, 3, patch), l('M40 20q4 5 2 12', body, 2.5), horn && l('M5 10q-2-5 2-6M15 10q2-5-2-6', '#c9b48a', 2.5), r(3, 9, 14, 16, body, 6), o(10, 22, 7, 4.5, '#f2b3a6'), eye(7, 14), eye(13, 14));
const cat = (f: string) => g(l('M35 38q9-3 6-14', f, 4), o(25, 34, 12, 11, f), p('M11 18V4l8 6h8l8-6v14z', f), c(23, 17, 12, f), eye(18, 16), eye(28, 16), p('M21 20h4l-2 3z', '#d9607a'), l('M23 23q-3 3-5 1M23 23q3 3 5 1', ink, 1.5), l('M10 19l-6-1M10 22l-6 2M36 19l6-1M36 22l6 2', ink, 1.2));
const elephant = g(r(17, 32, 7, 12, '#8d9aa8'), r(31, 32, 7, 12, '#8d9aa8'), o(29, 25, 15, 12, '#9caab8'), c(15, 18, 10, '#9caab8'), o(21, 17, 7, 10, '#7f8d9c'), l('M9 22q-5 8-3 16q1 4 5 2', '#9caab8', 5.5), eye(12, 15), l('M43 24q3 4 2 9', '#7f8d9c', 2));
const eggs = (f: string, spots?: string) => g(o(24, 26, 12, 16, f), l('M18 17q-4 6-3 12', '#fff', 2.5), spots && g(c(27, 20, 2, spots), c(22, 31, 2.4, spots), c(30, 30, 1.8, spots)));
const person = (y: number, k: number, shirt: string, legs: string, hair: ReactNode) => at(24 - 24 * k, y, k, g(r(17, 30, 6, 15, legs, 2), r(25, 30, 6, 15, legs, 2), r(14, 17, 20, 16, shirt, 6), l('M14 21l-4 9M34 21l4 9', skin, 4), c(24, 10, 8, skin), hair, eye(21, 11, 1.2), eye(27, 11, 1.2), l('M21 14q3 2 6 0', ink, 1.2)));
const palm = (h: number, n: number) => g(l(`M24 44q-2-${h / 2} 1-${h}`, wood, 4.5), ...[[-15, 5], [15, 5], [-13, -5], [13, -5], [0, -11]].slice(0, n).map(([x, y]) => l(`M25 ${44 - h}q${x * 0.6} ${y - 6} ${x} ${y + 2}`, leaf, 4)));
const tadpole = (legs: boolean) => g(l('M24 24q9-8 13 0t9-1', '#5d6b45', 5), legs && l('M23 31l4 7h5M20 17l5-6h5', '#5d6b45', 3), o(16, 24, 11, 8.5, '#6f7f52'), eye(11, 21), eye(11, 27));
const water = (d: string) => p(d, sea);
const drop = 'M24 5Q38 24 36 32A12 12 0 0 1 12 32Q10 24 24 5Z';
const cloud = (f: string) => g(c(16, 22, 9, f), c(27, 17, 11, f), c(36, 24, 7, f), r(8, 21, 34, 10, f, 5));
const mug = g(p('M12 8h24l-3 34H15z', glass), l('M12 8h24l-3 34H15z', edge, 2.5));

const icons: Record<string, ReactNode> = {
  // tools
  pembaris: g(r(3, 16, 42, 16, '#ffd45c', 2), l('M9 16v7M15 16v4M21 16v7M27 16v4M33 16v7M39 16v4', '#7a5a10', 2)),
  penimbang: g(r(8, 26, 32, 17, '#3f7f8f', 4), r(5, 13, 38, 6, steel, 3), r(20, 18, 8, 9, '#7f929b'), c(24, 35, 6, '#fff'), l('M24 35l3-4', '#d8402a', 2)),
  silinder: g(r(17, 5, 14, 35, glass, 2), r(17, 22, 14, 18, sea, 2), l('M17 5v35h14V5', edge, 2.5), r(11, 40, 26, 4, edge, 2), l('M25 12h5M25 17h5M25 22h5M25 27h5M25 32h5', ink, 1.5)),
  pita: g(r(5, 9, 28, 28, '#ef7d32', 8), c(19, 23, 8, '#ffd9a8'), p('M19 37h26v-7H33z', '#ffd45c'), l('M34 31v3M38 31v3M42 31v3', '#7a5a10', 1.5)),
  jam: g(r(20, 3, 8, 7, steel, 2), l('M36 12l4-4', steel, 4), c(24, 27, 17, '#3f7f8f'), c(24, 27, 13, '#fff'), l('M24 27V18M24 27l5 3', ink, 2.5)),
  kanta: g(l('M30 30l13 13', wood, 6), c(20, 19, 15, '#3f7f8f'), c(20, 19, 11, glass), l('M13 17q2-5 7-6', '#fff', 3)),
  bikar: g(p('M11 8h26v32a3 3 0 0 1-3 3H14a3 3 0 0 1-3-3z', glass), p('M12 24h24v16a2 2 0 0 1-2 2H14a2 2 0 0 1-2-2z', '#8fd3a8'), l('M9 7h28v33q0 3-3 3H14q-3 0-3-3V9', edge, 2.5), l('M29 16h7M29 22h7M29 28h7', edge, 1.8)),
  balang: g(r(11, 11, 26, 33, glass, 6), l('M11 17q0-6 6-6h14q6 0 6 6v21q0 6-6 6H17q-6 0-6-6z', edge, 2.5), r(12, 4, 24, 8, '#ef7d32', 2), l('M17 19v14', '#fff', 3)),
  sudu: g(l('M24 24v19', '#7f929b', 5), o(24, 14, 9, 12, '#7f929b'), o(24, 14, 6, 9, '#c9d6dc'), l('M22 9q-2 3-2 6', '#fff', 2)),
  magnet: g(l('M12 7v17a12 12 0 0 0 24 0V7', '#d8402a', 9), r(7.5, 5, 9, 9, '#c9d6dc'), r(31.5, 5, 9, 9, '#c9d6dc')),
  penapis: g(p('M5 14h32a16 16 0 0 1-32 0z', '#c9d6dc'), l('M11 14v11M17 14v15M23 14v15M30 14v11M7 20h28', '#7f929b', 1.5), l('M4 14h34', '#3f7f8f', 4), l('M38 14l8-5', '#3f7f8f', 4)),
  turas: g(p('M7 8h34L27 30v13h-6V30z', '#fffaf0'), l('M7 8h34L27 30v13h-6V30z', edge, 2.5), l('M14 8l9 21M34 8l-9 21', '#cfdcdf', 2)),
  tangan: g(r(13, 22, 21, 20, skin, 8), l('M16 24V11M22 23V7M28 23V9M33 25V14M14 33l-7-8', skin, 5.5)),
  // people
  bayi: g(o(24, 35, 12, 9, '#8fd0ee'), l('M14 40l-4 4M34 40l4 4', skin, 5), c(24, 17, 12, skin), l('M24 5q4 0 3 4', ink, 2.5), eye(20, 17), eye(28, 17), l('M21 22q3 3 6 0', ink, 1.8)),
  kanak: person(14, 0.74, '#ef7d32', '#3f7f8f', p('M16 9a8 8 0 0 1 16 0q-8-4-16 0z', ink)),
  remaja: person(7, 0.88, '#4f9d3a', '#33507a', p('M15.5 11a8.5 9 0 0 1 17 0q-6-5-17 0z', ink)),
  dewasa: person(1, 1, '#c2325a', '#26333a', g(p('M15.5 10a8.5 9.5 0 0 1 17 0q-9-4-17 0z', ink))),
  murid: person(1, 1, '#ffffff', '#2f5fa8', g(p('M15.5 10a8.5 9.5 0 0 1 17 0q-9-4-17 0z', ink), l('M15 19v11M33 19v11M15 32h18', '#9fb0b8', 1.5))),
  // animals
  ayam: g(l('M20 38v6M27 38v6', '#ef9d2a', 3), p('M38 14q7 8 3 18l-12-6z', '#8a4a2b'), o(24, 28, 15, 11, '#c46a35'), c(12, 16, 7, '#c46a35'), p('M8 10q0-6 4-3q2-4 5 0q3 0 1 5z', '#d8402a'), p('M6 15l-5 3 5 2z', '#ffb52e'), p('M7 21q0 5 3 5t2-5z', '#d8402a'), eye(11, 15), o(27, 28, 8, 5, '#a3522a', -10)),
  katak: g(o(24, 31, 16, 11, '#5fae45'), l('M9 38q-5 4 3 5M39 38q5 4-3 5', '#4a8f34', 5), c(14, 15, 6, '#5fae45'), c(34, 15, 6, '#5fae45'), o(24, 23, 15, 10, '#5fae45'), c(14, 14, 3.5, '#fff'), c(34, 14, 3.5, '#fff'), eye(14, 14, 2), eye(34, 14, 2), l('M14 26q10 7 20 0', ink, 2)),
  penyu: g(o(13, 35, 8, 4, '#6fae7f', 30), o(35, 35, 8, 4, '#6fae7f', -30), c(42, 22, 5.5, '#6fae7f'), p('M5 31a18 17 0 0 1 36 0z', '#3f7a52'), l('M15 30l4-9h9l4 9M19 21l-3-4M28 21l3-4', '#8fcf9d', 2), eye(43.5, 21, 1.5)),
  rama: g(o(14, 17, 11, 10, '#ef7d32', 25), o(34, 17, 11, 10, '#ef7d32', -25), o(16, 33, 8, 8, '#ffc04d'), o(32, 33, 8, 8, '#ffc04d'), c(13, 16, 4, '#fff2d6'), c(35, 16, 4, '#fff2d6'), l('M24 13v25', ink, 4), l('M24 13q-2-7-7-8M24 13q2-7 7-8', ink, 1.8)),
  ular: g(l('M8 39h27q8 0 8-6t-8-6H16q-8 0-8-6t8-6h12', '#7a9a35', 8), l('M12 39h6M24 39h6M20 27h6M30 27h5', '#4f6b1f', 4), o(31, 14, 8, 6, '#7a9a35'), eye(33, 12), l('M39 15h6', '#d8402a', 2)),
  ikan: g(p('M31 24l14-11v22z', '#ef7d32'), o(20, 24, 17, 11, '#ffa53d'), p('M17 14q8-9 12 2z', '#ef7d32'), l('M22 18q4 6 0 12', '#ef7d32', 2.5), eye(11, 22, 2.2)),
  kucing: cat('#e08a3c'),
  anakkucing: at(9, 17, 0.62, cat('#e08a3c')),
  lembu: cow('#b06a3a', '#f3e2c8', true),
  lembumuda: at(5, 10, 0.79, cow('#b06a3a', '#f3e2c8', false)),
  anaklembu: at(10, 19, 0.58, cow('#b06a3a', '#f3e2c8', false)),
  gajah: elephant,
  anakgajah: at(10, 18, 0.6, elephant),
  arnab: g(o(16, 11, 4.5, 11, '#c9b6a6', -8), o(27, 11, 4.5, 11, '#c9b6a6', 8), o(16, 11, 2, 8, '#f2b3a6', -8), o(27, 11, 2, 8, '#f2b3a6', 8), o(27, 36, 14, 9, '#c9b6a6'), c(42, 34, 4, '#fff'), c(21, 25, 11, '#c9b6a6'), eye(17, 24), eye(26, 24), p('M19.5 28h4l-2 2.5z', '#d9607a')),
  paus: g(p('M4 26q0-13 17-13 14 0 17 12 1-6-3-10 6 0 7 4 2-5 5-3-1 10-6 14-5 12-19 12Q4 42 4 26z', '#4a7fb5'), p('M5 30q8 5 24 3-4 8-13 8Q7 40 5 30z', '#d9e8f2'), eye(12, 25), l('M19 11q0-6-5-6M19 11q0-6 5-6', sea, 2.5)),
  tikus: g(l('M38 36q8 0 7-9', '#d98f8f', 2.5), o(27, 32, 14, 9.5, '#9a9a9f'), c(12, 19, 6, '#9a9a9f'), c(23, 18, 7, '#9a9a9f'), c(23, 18, 4, '#e8b0b0'), p('M4 33Q8 20 20 22l4 14z', '#9a9a9f'), c(4, 32, 2, '#d9607a'), eye(13, 28)),
  merpati: g(l('M22 38v6M27 38v6', '#d8705a', 2.5), p('M30 24l16 8-14 6z', '#6f7f90'), o(24, 29, 13, 10, '#8fa0b2'), c(14, 15, 7, '#7a8c9e'), l('M10 22q5 3 10 0', '#6fae9a', 3), p('M7 14l-5 2 5 2z', '#5a5a5a'), eye(13, 14), o(28, 28, 9, 5, '#a9b8c8', 15)),
  enggang: g(p('M28 34l12 11 3-6-9-12z', '#fff'), l('M31 37l8 6', ink, 3), o(27, 28, 11, 13, ink), c(21, 14, 8, ink), p('M15 11Q3 10 2 24q7-6 14-6z', '#ffb52e'), p('M20 7Q9 1 6 9q7-1 13 3z', '#d8402a'), c(20, 13, 2.6, '#fff'), eye(20, 13, 1.4), o(26, 34, 6, 6, '#fff')),
  penguin: g(o(18, 44, 5, 2.5, '#ffa53d'), o(30, 44, 5, 2.5, '#ffa53d'), o(24, 25, 14, 19, '#2f3b48'), o(24, 29, 9.5, 14, '#fff'), c(20, 14, 3, '#fff'), c(28, 14, 3, '#fff'), eye(20, 14), eye(28, 14), p('M20.5 18h7L24 23z', '#ffa53d'), o(9, 27, 3, 9, '#2f3b48', 15), o(39, 27, 3, 9, '#2f3b48', -15)),
  // life cycles
  telur: eggs('#f3d9a8', '#d9b377'),
  telurkatak: g(...[[15, 16], [28, 13], [37, 23], [11, 29], [24, 26], [34, 35], [20, 38]].map(([x, y]) => g(c(x, y, 7, '#bfe3ea'), c(x, y, 2.6, ink)))),
  telurnyamuk: g(r(2, 30, 44, 14, sea, 4), ...[10, 15, 20, 25, 30, 35].map((x) => o(x, 25, 2.4, 7, '#5a4a3a'))),
  ulat: g(...[40, 32, 24, 16].map((x, i) => c(x, i % 2 ? 26 : 30, 7, i % 2 ? '#8fc94a' : '#6fb035')), c(9, 24, 7.5, '#8fc94a'), eye(6, 23), eye(12, 23), l('M6 17l-2-5M12 17l2-5', ink, 1.8), l('M16 34v4M24 38v4M32 34v4M40 38v4', ink, 2)),
  kepompong: g(l('M6 7h36', wood, 4), l('M24 8v5', wood, 2), p('M24 12q12 7 8 20-3 10-8 13-5-3-8-13-4-13 8-20z', '#9ab04a'), l('M17 22q7 4 14 0M16 30q8 4 16 0M19 37q5 3 10 0', '#6f8230', 2)),
  berudu: tadpole(false), berudukaki: tadpole(true),
  jentik: g(r(2, 6, 44, 38, '#cdeaf5', 6), l('M3 8h42', sea, 3), l('M30 9q-1 7-7 12t-8 14', '#7a5f45', 5), c(14, 37, 5.5, '#7a5f45'), eye(12, 37, 1.3), l('M24 18l-6-3M21 23l-7-3M18 29l-6-3', '#7a5f45', 1.8)),
  pupa: g(r(2, 6, 44, 38, '#cdeaf5', 6), l('M3 8h42', sea, 3), l('M20 9v7', '#7a5f45', 2.5), c(20, 24, 9.5, '#7a5f45'), l('M27 28q10 2 5 12-5 2-9-1', '#7a5f45', 4.5), eye(16, 25, 1.6)),
  nyamuk: g(o(31, 14, 5, 12, '#c4dbe4', 50), o(24, 11, 5, 11, '#d6eef5', 10), l('M20 24q10 2 18 11', '#5a4a3a', 5), l('M18 25l-7 9 2 9M21 27l-2 9 4 7M25 27l5 8-1 8', ink, 1.8), c(16, 21, 6, '#5a4a3a'), l('M11 23L3 32', ink, 2), eye(14, 20, 1.4)),
  // plants
  benih: g(p('M4 34h40v10H4z', wood), o(24, 30, 9, 6.5, '#d9a45c', -15), l('M19 29q4-3 8-2', '#a8733a', 2)),
  cambah: g(p('M4 34h40v10H4z', wood), l('M24 35V18', leaf, 3.5), o(17, 16, 7, 4, leaf, 25), o(31, 16, 7, 4, '#6fbf4d', -25), l('M24 36l-4 6M24 36l5 6', '#f0dcc0', 2)),
  anakpokok: g(p('M4 36h40v8H4z', wood), l('M24 37V8', leaf, 3.5), o(15, 27, 8, 4, leaf, 20), o(33, 23, 8, 4, '#6fbf4d', -20), o(16, 14, 7, 3.8, '#6fbf4d', 25), o(31, 10, 7, 3.8, leaf, -25)),
  berbunga: g(p('M4 36h40v8H4z', wood), l('M24 37V16', leaf, 3.5), o(15, 30, 8, 4, leaf, 20), o(33, 28, 8, 4, '#6fbf4d', -20), ...[0, 72, 144, 216, 288].map((a) => <ellipse key={a} cx="24" cy="6.5" rx="4.5" ry="5.5" fill="#f47c98" transform={`rotate(${a} 24 13)`} />), c(24, 13, 4, '#ffd45c')),
  berbuah: g(p('M4 36h40v8H4z', wood), l('M24 37V20', '#7a5a34', 5), c(24, 15, 13, leaf), c(13, 20, 7, leaf), c(35, 20, 7, leaf), c(18, 14, 3.5, '#d8402a'), c(29, 11, 3.5, '#d8402a'), c(33, 21, 3.5, '#d8402a'), c(22, 23, 3.5, '#d8402a')),
  kelapa: g(o(24, 26, 15, 17, '#9a6a3a'), l('M16 15q-4 12 1 23M24 10v32M32 15q4 12-1 23', '#7a4f28', 1.8), p('M18 10l6-5 6 5-6 4z', leaf)),
  kelapacambah: g(o(22, 35, 15, 10, '#9a6a3a'), l('M31 28q-1-12 4-22M31 28q4-8 12-12', leaf, 4), l('M12 42l-4 4M20 44l-1 3', '#e0c9a0', 2)),
  kelapamuda: palm(19, 5),
  kelapapokok: g(palm(31, 5), c(20, 17, 3.6, '#9a6a3a'), c(27, 18, 3.6, '#7a4f28'), c(24, 21, 3.6, '#9a6a3a')),
  daun: g(p('M7 41Q4 12 41 7 44 40 14 37z', '#c98a35'), l('M7 43Q18 24 34 14M18 28l-1-10M24 22l10 1', '#8a5a1f', 2)),
  // light
  matahari: g(l('M24 3v6M24 39v6M3 24h6M39 24h6M9 9l4 4M35 35l4 4M39 9l-4 4M13 35l-4 4', '#f0a020', 4), c(24, 24, 12, '#ffc531')),
  lampu: g(p('M14 6h20l7 20H7z', '#ffc531'), l('M24 26v13', '#7f929b', 4), r(13, 39, 22, 5, '#7f929b', 2)),
  lilin: g(p('M24 3q9 10 0 16-9-6 0-16z', '#ff9f2e'), l('M24 17v5', ink, 2), r(17, 21, 14, 21, '#f3e2c8', 2), l('M17 24q3 6 6 1', '#d9c39a', 2.5), r(11, 41, 26, 4, '#7f929b', 2)),
  suluh: g(p('M29 15L46 7v34L29 33z', '#ffe08a'), p('M20 17l9-4v22l-9-4z', '#d8402a'), r(3, 18, 18, 12, '#3f4f5a', 3), r(9, 15, 6, 4, '#d8402a', 1)),
  kelip: g(c(24, 34, 12, '#fff3a0'), o(16, 21, 5, 11, '#b9c7d0', 25), o(32, 21, 5, 11, '#b9c7d0', -25), o(24, 22, 5.5, 10, ink), o(24, 34, 5.5, 6, '#ffd21f'), c(24, 11, 5, '#d8402a'), l('M21 7l-4-4M27 7l4-4', ink, 1.8)),
  cermin: g(l('M24 32v12', wood, 5), o(24, 18, 13, 16, wood), o(24, 18, 9.5, 12.5, '#cfe6ee'), l('M19 20l7-9M23 25l6-8', '#fff', 2.5)),
  buku: g(p('M24 12Q14 5 4 9v29q10-4 20 3z', '#c2325a'), p('M24 12q10-7 20-3v29q-10-4-20 3z', '#a3214a'), p('M24 14Q15 8 7 11v23q9-2 17 4z', '#fffaf0'), p('M24 14q9-6 17-3v23q-9-2-17 4z', '#f3ead8'), l('M11 17q5-1 9 2M11 23q5-1 9 2M28 19q4-3 9-2M28 25q4-3 9-2', '#9fb0b8', 1.8)),
  kerusi: g(r(12, 4, 5, 40, wood, 2), r(12, 6, 20, 13, '#b5793f', 2), r(12, 25, 23, 5, '#b5793f', 2), r(30, 28, 5, 16, wood, 2)),
  // circuit
  sel: g(r(5, 15, 34, 18, '#ef7d32', 3), r(5, 15, 12, 18, ink, 3), r(39, 20, 4, 8, steel, 1), l('M29 20v8M25 24h8M9 24h5', '#fff', 2.5)),
  mentol: g(c(24, 18, 13, '#fff0a8'), l('M24 5a13 13 0 0 1 7 24h-14a13 13 0 0 1 7-24', '#d9a520', 2), l('M20 28v-9l4 3 4-3v9', '#b5741a', 2), r(17, 30, 14, 10, '#8d9aa3', 2), l('M17 34h14', '#5f6d76', 2), r(21, 40, 6, 4, ink, 1)),
  suis: g(r(3, 31, 42, 8, wood, 3), c(12, 28, 4, '#ffc531'), c(36, 28, 4, '#ffc531'), l('M12 27l22-13', '#7f929b', 4.5), c(35, 13, 4, '#d8402a')),
  wayar: g(l('M5 35q0-22 14-20t8 16 16-15', '#d8402a', 5), l('M5 35v7M43 16v-7', '#c98a35', 3.5)),
  paku: g(l('M12 12l25 25', '#7f8d96', 5), l('M8 16l8-8', '#7f8d96', 5), l('M37 37l5 5', '#7f8d96', 2.5)),
  syiling: g(c(24, 24, 18, '#c98a10'), c(24, 23, 17, '#ffcf4d'), <text x="24" y="29" textAnchor="middle" fontSize="16" fontWeight="800" fill="#7a5205">50</text>),
  klip: g(l('M33 14v19a9 9 0 0 1-18 0V13a6 6 0 0 1 12 0v18a3 3 0 0 1-6 0V16', '#7f8d96', 3)),
  pensil: g(<g transform="rotate(45 24 24)">{r(19, 2, 10, 6, '#f47c98', 2)}{r(19, 8, 10, 27, '#ffc531')}{r(22.5, 8, 3, 27, '#e0a010')}{p('M19 35h10l-5 11z', '#f3d9b0')}{p('M22.2 42h3.6L24 46z', ink)}</g>),
  pemadam: g(<g transform="rotate(-20 24 24)">{r(5, 15, 38, 19, '#f47c98', 5)}{r(17, 15, 26, 19, '#3f7fc4', 3)}</g>),
  guli: g(c(24, 24, 16, '#4f9fd8'), p('M12 28q12-22 24-8-10 2-12 16-8 0-12-8z', '#ffb52e'), c(18, 16, 3.5, '#fff')),
  getah: g(<ellipse cx="24" cy="25" rx="18" ry="12" fill="none" stroke="#d8703a" strokeWidth="5" transform="rotate(-15 24 25)" />),
  batu: g(p('M5 38Q4 18 20 12q16-4 22 12 4 14-3 15z', '#8f989e'), p('M20 12q16-4 22 12l-14 4z', '#aab4ba'), l('M13 29l7 3', '#6f7a81', 2)),
  // water
  hujan: g(cloud('#8aa0b0'), l('M14 35l-2 7M24 35l-2 8M34 35l-2 7', sea, 3.5)),
  sungai: g(r(2, 6, 44, 38, '#9ccf6f', 6), p('M20 6h10q-2 9 5 15t5 23H12q4-10-1-18t9-20z', sea), l('M22 15q3 6 6 9M20 30q5 3 6 9', '#bfe6f7', 2.2)),
  laut: g(r(2, 6, 44, 38, '#cdeefa', 6), c(36, 14, 5, '#ffc531'), p('M2 22q6-6 11 0t11 0 11 0 11 0v18q0 4-4 4H6q-4 0-4-4z', sea), l('M6 33q5-4 9 0t9 0 9 0 9 0', '#bfe6f7', 2.5)),
  tasik: g(r(2, 6, 44, 38, '#9ccf6f', 6), p('M5 22L15 8l8 10 7-9 13 13z', '#7f929b'), o(24, 33, 18, 8, sea), l('M14 33h8M26 36h9', '#bfe6f7', 2.2)),
  mataair: g(r(2, 6, 44, 38, '#cfe8b8', 6), p('M5 40Q6 18 24 18t19 22z', '#8f989e'), l('M24 26v14M19 28q0 6-5 12M29 28q0 6 5 12', sea, 4), o(24, 40, 18, 4, sea)),
  paip: g(r(3, 15, 28, 8, steel, 2), p('M23 15h8q9 0 9 11v3h-8v-3q0-3-3-3h-6z', steel), r(15, 7, 5, 9, '#7f929b'), r(9, 4, 17, 5, '#d8402a', 2), p('M36 33q5 6 0 10-5-4 0-10z', sea)),
  baldi: g(l('M9 16q15-20 30 0', '#7f929b', 2.5), p('M8 16h32l-4 28H12z', '#ef7d32'), o(24, 16, 16, 4.5, sea)),
  botol: g(r(19, 3, 10, 6, '#3f7fc4', 2), p('M20 9h8q0 6 6 9v23q0 3-3 3H17q-3 0-3-3V18q6-3 6-9z', '#cdeaf5'), r(14, 23, 20, 12, '#3f9fd8')),
  kolam: g(r(3, 14, 42, 28, '#cfdbe0', 6), r(8, 19, 32, 18, sea, 3), l('M12 26q4-3 7 0t7 0 7 0', '#bfe6f7', 2.2), l('M31 8v18M38 8v18M31 14h7M31 20h7', '#7f929b', 2.5)),
  wap: g(p('M2 36q6-6 11 0t11 0 11 0 11 0v8H2z', sea), l('M13 28q-5-5 0-10t0-10M24 28q-5-5 0-10t0-10M35 28q-5-5 0-10t0-10', '#86a8b8', 3.5)),
  awan: g(cloud('#a9c3d2')),
  // wind
  layang: g(l('M24 30q-6 5 0 9t-3 7', '#7a5a34', 2), p('M24 3L39 17 24 33 9 17z', '#d8402a'), p('M24 3v30L9 17z', '#ffc531'), l('M24 3v30M9 17h30', '#fff', 1.8)),
  kapal: g(l('M24 4v29', wood, 3), p('M27 6q14 11 13 23H27z', '#ef7d32'), p('M21 10v19H9q3-12 12-19z', '#ffc531'), p('M4 33h40q-3 10-10 10H14Q7 43 4 33z', '#2f6f9f')),
  kincir: g(l('M24 22v23', wood, 3.5), p('M24 22V4q11 2 0 18z', '#d8402a'), p('M24 22h18q-2 11-18 0z', '#ffc531'), p('M24 22v18q-11-2 0-18z', '#3f9fd8'), p('M24 22H6q2-11 18 0z', '#4f9d3a'), c(24, 22, 3, '#fff')),
  almari: g(r(7, 3, 34, 39, wood, 2), r(10, 6, 13, 32, '#b5793f', 1), r(25, 6, 13, 32, '#b5793f', 1), c(21, 23, 1.6, '#ffd45c'), c(27, 23, 1.6, '#ffd45c'), r(9, 42, 5, 4, wood), r(34, 42, 5, 4, wood)),
  kereta: g(p('M10 23l5-10h17l7 10z', '#d8402a'), p('M14 22l3-6h6v6zM25 22v-6h6l4 6z', '#cdeaf5'), r(3, 22, 42, 13, '#d8402a', 5), c(13, 35, 6, ink), c(35, 35, 6, ink), c(13, 35, 2.5, '#c9d6dc'), c(35, 35, 2.5, '#c9d6dc')),
  robot: g(l('M24 9V3', '#7f929b', 2.5), c(24, 3.5, 2.5, '#d8402a'), r(13, 8, 22, 14, '#ffc531', 4), eye(19, 15, 2.2), eye(29, 15, 2.2), r(11, 24, 26, 14, '#3f9fd8', 3), l('M8 26v8M40 26v8', '#7f929b', 4), r(15, 38, 6, 7, '#7f929b'), r(27, 38, 6, 7, '#7f929b'), c(24, 31, 3.5, '#fff')),
  // measuring kitchen
  bas: g(r(3, 11, 42, 25, '#ffc531', 5), r(7, 15, 8, 9, '#cdeaf5', 1), r(17, 15, 8, 9, '#cdeaf5', 1), r(27, 15, 8, 9, '#cdeaf5', 1), r(37, 15, 6, 15, '#cdeaf5', 1), r(3, 27, 32, 3, '#c98a10'), c(13, 37, 5, ink), c(34, 37, 5, ink)),
  bilik: g(r(3, 6, 42, 36, '#f3e2c8', 3), r(9, 10, 30, 15, '#2f6f55', 2), l('M14 16h10M14 20h15', '#fff', 1.8), r(8, 32, 13, 4, wood, 1), r(27, 32, 13, 4, wood, 1), l('M10 36v5M19 36v5M29 36v5M38 36v5', wood, 2)),
  padang: g(r(2, 9, 44, 30, '#6fbf4d', 4), l('M24 9v30M2 18h6v12H2M46 18h-6v12h6', '#fff', 2), <circle cx="24" cy="24" r="6" fill="none" stroke="#fff" strokeWidth="2" />),
  epal: g(p('M24 15q-5-5-12-1-8 6-3 19 5 12 15 9 10 3 15-9 5-13-3-19-7-4-12 1z', '#d8402a'), l('M24 15q0-7 4-10', wood, 3), o(33, 8, 6, 3, leaf, -20), l('M13 20q-2 4 0 9', '#f7a08f', 3)),
  beras: g(p('M10 12q14-8 28 0l4 28q-18 8-36 0z', '#f3e2c8'), l('M12 13q12 5 24 0', '#c9a56a', 3), p('M15 4h18l-4 7H19z', '#e0c494'), l('M24 34V21M24 25l-5-4M24 25l5-4M24 30l-6-4M24 30l6-4', '#a8803a', 2)),
  tembikai: g(o(17, 25, 14, 12, '#3f8f3a'), l('M10 16q-4 9 0 18M17 13v24', '#8fcf6a', 2.5), o(33, 31, 13, 11, '#3f8f3a'), l('M27 23q-3 8 0 16M34 20v22M40 24q2 7 0 13', '#8fcf6a', 2.5)),
  kotak: g(p('M12 15l5-9h14l5 9z', '#cfe6f7'), r(12, 15, 24, 29, '#fff'), l('M12 15h24v29H12z', '#3f7fc4', 2), r(12, 27, 24, 10, '#3f7fc4'), l('M29 6V1l6-0', '#d8402a', 2.5)),
  cawan: g(l('M35 20q9-1 8 6t-10 7', '#fff', 5), l('M35 20q9-1 8 6t-10 7', '#c2325a', 3), p('M7 15h29v17q0 9-9 9H16q-9 0-9-9z', '#c2325a'), o(21.5, 15, 14.5, 4, '#b5703a'), l('M16 9q-2-3 0-6M25 9q-2-3 0-6', '#9fb0b8', 2)),
  akuarium: g(r(3, 9, 42, 33, glass, 3), r(3, 16, 42, 26, '#8fd0ee', 3), r(3, 37, 42, 5, '#e2c07d'), at(11, 15, 0.45, g(p('M31 24l14-11v22z', '#ef7d32'), o(20, 24, 17, 11, '#ff9a2e'), eye(11, 22, 3))), l('M37 37q-4-6 0-11t-1-6', leaf, 2.5), l('M3 9v33h42V9', edge, 2.5)),
  tab: g(l('M10 24V10q0-5 5-5t5 4', '#7f929b', 3), c(26, 20, 5, '#fff'), c(34, 21, 4, '#eaf6fb'), c(18, 21, 4, '#eaf6fb'), p('M3 23h42q0 16-10 16H13Q3 39 3 23z', '#f47c98'), r(11, 39, 5, 5, '#7f929b', 1), r(32, 39, 5, 5, '#7f929b', 1)),
  // solids
  'b-kubus': g(p('M7 16h24v24H7z', '#ef7d32'), p('M7 16l9-9h24l-9 9z', '#ffb375'), p('M31 16l9-9v24l-9 9z', '#b8541a')),
  'b-kuboid': g(p('M3 22h32v18H3z', '#3f9fd8'), p('M3 22l9-9h33l-10 9z', '#9bd2f2'), p('M35 22l10-9v18l-10 9z', '#22699a')),
  'b-piramid': g(p('M22 4L4 36l22 8z', '#6fbf4d'), p('M22 4l4 40 18-12z', '#3f7f2a')),
  'b-silinder': g(p('M10 11v27a14 6 0 0 0 28 0V11z', '#c2325a'), p('M30 14v29q8-2 8-5V11z', '#8f1f40'), o(24, 11, 14, 6, '#f08aa5')),
  'b-kon': g(p('M24 3L8 37a16 7 0 0 0 32 0z', '#ffc531'), p('M24 3l6 40q10-2 10-6z', '#c98a10')),
  // what plants need
  'n-air': g(water(drop), l('M18 28q0 7 5 9', '#bfe6f7', 3)),
  'n-udara': g(l('M4 17h25q7 0 7-5.5T30 6t-5 4M4 26h34q7 0 7 6t-6 6-5-4M4 35h19q5 0 5 4t-4 4', '#6f9fb5', 4)),
  'n-suhu': g(r(18, 4, 12, 30, '#fff', 6), l('M18 28V10a6 6 0 0 1 12 0v18', '#7f929b', 2.5), c(24, 35, 9, '#d8402a'), l('M24 33V17', '#d8402a', 5), l('M36 12h6M36 19h4M36 26h6', '#7f929b', 2.5)),
  'n-nutrien': g(p('M9 14q15-7 30 0l3 28H6z', '#a8733a'), p('M15 4h18l-3 9H18z', '#c9935a'), c(24, 28, 9, '#fff6e2'), l('M24 34v-9', leaf, 2.5), o(20, 24, 4, 2.5, leaf, 25), o(28, 24, 4, 2.5, leaf, -25)),
  'n-cahaya': g(l('M24 3v6M24 39v6M3 24h6M39 24h6M9 9l4 4M35 35l4 4M39 9l-4 4M13 35l-4 4', '#f0a020', 4), c(24, 24, 12, '#ffc531')),
  'n-muzik': g(l('M17 37V11l21-5v25', '#7a4fb5', 4), l('M17 17l21-5', '#7a4fb5', 4), o(12, 38, 7, 5, '#7a4fb5', -15), o(33, 32, 7, 5, '#7a4fb5', -15)),
};
export const hasIcon = (id: string) => id in icons;
export function Icon({ id, className }: { id: string; className?: string }) { return <svg viewBox="0 0 48 48" className={className} aria-hidden="true">{icons[id] ?? mug}</svg>; }

/** Zizi the mousedeer, who runs Makmal Cipta. */
export function Zizi() {
  return <svg viewBox="0 0 48 48" aria-hidden="true">{g(p('M10 48q0-13 14-13t14 13z', '#fff'), l('M24 37v11', '#c4dbe4', 2), o(8, 17, 4, 9, '#a8693a', -38), o(40, 17, 4, 9, '#a8693a', 38), o(8.5, 17.5, 2, 6, '#f2b3a6', -38), o(39.5, 17.5, 2, 6, '#f2b3a6', 38), p('M10 18Q10 5 24 5t14 13q0 10-6 16-8 7-16 0-6-6-6-16z', '#b5763f'), o(24, 32, 7, 6, '#f3dcc0'), o(24, 30, 3.2, 2.2, ink), l('M20 34q4 3 8 0', ink, 1.5), l('M9 15h30', '#2b4a55', 3), c(17, 17, 6.5, '#ff9f2e'), c(31, 17, 6.5, '#ff9f2e'), c(17, 17, 4.6, '#dff4f8'), c(31, 17, 4.6, '#dff4f8'), eye(18, 18, 2.3), eye(30, 18, 2.3), l('M21 6q3-5 6 0', '#8a5227', 2.5))}</svg>;
}
