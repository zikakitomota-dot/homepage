// Drawn pictures for Float or Sink and Food Chains, in the same 48 by 48 style as the Life Skills pictures.
import type { ReactNode } from 'react';
import type { FloatId } from '@/lib/games/float-or-sink';
import type { LivingId } from '@/lib/games/food-chains';

const ink = '#1f2a22';
const line = { stroke: ink, strokeWidth: 2, strokeLinejoin: 'round', strokeLinecap: 'round' } as const;
const eye = (cx: number, cy: number, r = 1.7) => <circle cx={cx} cy={cy} r={r} fill={ink} stroke="none" />;

const floatArt: Record<FloatId, ReactNode> = {
  ball: <><circle cx="24" cy="24" r="18" fill="#fff" /><path d="M24 24 24 6a18 18 0 0 1 15.6 9zM24 24l15.6 9A18 18 0 0 1 24 42zM24 24 8.4 33a18 18 0 0 1 0-18z" fill="#e8503a" /><circle cx="24" cy="24" r="3" fill="#ffc727" /></>,
  duck: <><path d="M6 27c4 3 9 2 12-1-6-13 12-20 17-8 1 4 0 7-2 9 14 8 3 15-8 14C12 41 5 38 6 27z" fill="#ffd13d" /><path d="M35 16h8c0 4-5 5-8 4z" fill="#f2802a" />{eye(29, 15)}</>,
  leaf: <><path d="M8 40C4 16 20 6 42 7c0 22-10 34-30 29z" fill="#6aa84f" /><path d="M6 43c8-12 16-20 27-27M19 28l-1-10M19 28l11 1" fill="none" /></>,
  cork: <><path d="M13 12h22l-3 28H16z" fill="#d9a566" /><ellipse cx="24" cy="12" rx="11" ry="4" fill="#edc894" /><path d="M20 22h3M27 28h3M19 32h3M26 19h2" /></>,
  bottle: <><path d="M20 10h8v5c0 3 6 5 6 10v15c0 3-1 4-4 4H18c-3 0-4-1-4-4V25c0-5 6-7 6-10z" fill="#dff3f7" /><path d="M19 4h10v6H19z" fill="#e8503a" /><path d="M19 27v10" stroke="#fff" strokeWidth="3" /></>,
  log: <><path d="M10 15h28v20H10z" fill="#a8703d" stroke="none" /><path d="M10 15h28c7 0 7 20 0 20H10M18 21h14M22 28h14" fill="none" /><ellipse cx="10" cy="25" rx="6" ry="10" fill="#e9c795" /><ellipse cx="10" cy="25" rx="2.5" ry="5" fill="none" /></>,
  apple: <><path d="M24 15c-14-6-19 7-15 17 4 11 10 10 15 8 5 2 11 3 15-8 4-10-1-23-15-17z" fill="#d9453a" /><path d="M24 15c0-5 2-8 5-9" fill="none" /><path d="M26 10c4-5 9-4 10-3-1 4-6 6-10 3z" fill="#6aa84f" /></>,
  watermelon: <><ellipse cx="24" cy="26" rx="20" ry="15" fill="#4f9a40" /><path d="M12 15c-4 8-4 15 0 22M20 12c-3 9-3 19 0 28M29 12c3 9 3 19 0 28M37 15c4 8 4 15 0 22" fill="none" stroke="#1f6b33" strokeWidth="3" /></>,
  ice: <><path d="m8 15 18-7 14 7v20l-16 7-16-7z" fill="#cfeefa" /><path d="m8 15 16 7 16-7M24 22v20" fill="none" /><path d="m13 24 5 9" stroke="#fff" strokeWidth="3" /></>,
  candle: <><path d="M16 20h16v22H16z" fill="#f59bb6" /><path d="M16 20c0 8 5 8 5 2 0 7 6 7 6 0 0 6 5 6 5-2z" fill="#fbd3df" /><path d="M24 20v-5" /><path d="M24 3c6 7 5 12 0 12s-6-5 0-12z" fill="#ffc727" /></>,
  orange: <><circle cx="24" cy="26" r="17" fill="#f2902a" /><path d="M24 10c0-4 5-7 10-5-1 4-5 6-10 5z" fill="#6aa84f" /><path d="M15 23h.1M20 32h.1M29 21h.1M32 31h.1M25 38h.1" strokeWidth="2.6" stroke="#b9600f" /></>,
  stone: <><path d="M5 37 11 18 26 9l14 8 4 20z" fill="#8f9aa0" /><path d="m17 20 8 5 10-4M28 28l-3 7" fill="none" /></>,
  key: <><circle cx="15" cy="16" r="10" fill="#c3a04a" /><circle cx="15" cy="16" r="3.5" fill="#fff" /><path d="m21 24 17 18 5-5-4-4 2-3-4-3-2 2-8-10z" fill="#c3a04a" /></>,
  coin: <><circle cx="24" cy="24" r="17" fill="#c3cdd4" /><circle cx="24" cy="24" r="12.5" fill="none" /><path d="m24 16 2.4 5 5.4.7-4 3.8 1 5.5-4.8-2.7-4.8 2.7 1-5.5-4-3.8 5.4-.7z" fill="#8f9aa0" strokeWidth="1.5" /></>,
  spoon: <><path d="M20 20 40 43" strokeWidth="7" /><path d="M20 20 40 43" stroke="#c3d0d6" strokeWidth="3" /><ellipse cx="15" cy="14" rx="8" ry="11" transform="rotate(-40 15 14)" fill="#dfe7ec" /></>,
  brick: <><path d="m4 22 8-8h32v18l-8 8H4z" fill="#c2553a" /><path d="M4 22h32v18M36 22l8-8" fill="none" /><path d="M12 29h.1M20 34h.1M28 28h.1" strokeWidth="3" stroke="#7d2813" /></>,
  peeled: <><circle cx="24" cy="25" r="16" fill="#ffc46b" /><path d="M24 9v32M10 18c8 2 20 12 27 17M38 18c-8 2-20 12-27 17" fill="none" stroke="#d97f1c" /><circle cx="24" cy="25" r="2.5" fill="#fff" stroke="none" /></>,
  grape: <><ellipse cx="24" cy="27" rx="12" ry="14" fill="#7d4bb0" /><path d="M24 13V6" /><path d="M18 23c0-3 2-5 4-5" stroke="#d9c2f0" strokeWidth="3" fill="none" /></>,
  marble: <><circle cx="24" cy="24" r="14" fill="#8fd0e8" /><path d="M15 31c2-12 16-2 18-14 4 8 0 18-8 20-4 0-8-2-10-6z" fill="#2f80ed" strokeWidth="1.5" /><path d="M16 20c1-3 3-4 5-5" stroke="#fff" strokeWidth="3" fill="none" /></>,
  potato: <><path d="M9 29C5 17 15 9 26 11c13 1 18 12 13 21-6 10-26 11-30-3z" fill="#c99a5b" /><path d="M18 20h.1M30 19h.1M25 29h.1M34 28h.1M17 31h.1" strokeWidth="3" stroke="#7d531c" /></>,
  egg: <><path d="M24 6c8 0 14 13 14 21 0 20-28 20-28 0C10 19 16 6 24 6z" fill="#fbe0c3" /><path d="M17 21c1-4 3-7 5-8" stroke="#fff" strokeWidth="3" fill="none" /></>,
};

const livingArt: Record<LivingId, ReactNode> = {
  grass: <><path d="M5 42c2-12 0-20-3-26 8 5 11 13 11 20 1-12 0-20-3-30 9 8 12 18 12 30 1-14 4-22 9-30 1 10-1 20-2 30 2-8 6-14 12-18-2 8-1 15 2 24z" fill="#5cab48" /></>,
  cabbage: <><path d="M5 31C1 20 11 15 14 17 14 6 34 6 34 17c3-2 13 3 9 14 2 10-36 14-38 0z" fill="#6fb552" /><circle cx="24" cy="26" r="13" fill="#b5dd8b" /><path d="M24 38V18M24 26l-7-6M24 26l7-6M24 33l-8-3M24 33l8-3" fill="none" /></>,
  rice: <><path d="M22 44C22 28 20 16 12 6M24 44c0-14 4-26 14-34" fill="none" stroke="#4f8a3a" strokeWidth="3.5" /><path d="M21 32C14 28 8 30 4 36c8 2 13 1 17-4zM25 34c5-6 11-6 18-3-5 6-11 8-18 3z" fill="#6aa84f" /><g fill="#f4cf6a" strokeWidth="1.5"><ellipse cx="11" cy="6" rx="3" ry="4.5" /><ellipse cx="9" cy="13" rx="3" ry="4.5" /><ellipse cx="18" cy="12" rx="3" ry="4.5" /><ellipse cx="14" cy="20" rx="3" ry="4.5" /><ellipse cx="38" cy="8" rx="3" ry="4.5" /><ellipse cx="31" cy="11" rx="3" ry="4.5" /><ellipse cx="39" cy="17" rx="3" ry="4.5" /></g></>,
  seaplants: <><g strokeWidth="1.8"><circle cx="13" cy="13" r="7" fill="#7cc36b" /><path d="M13 6v14M6 13h14" /><path d="m31 7 9 5v9l-9 4-7-5v-8z" fill="#a5dcc4" /><path d="M10 32c6-6 12 4 18-2M10 37c6-6 12 4 18-2" fill="none" stroke="#2f7348" strokeWidth="3.5" /><circle cx="37" cy="34" r="6" fill="#c5dd6a" /><circle cx="37" cy="34" r="2" fill="#4f8a3a" /><circle cx="22" cy="43" r="2.5" fill="#7cc36b" /></g></>,
  rabbit: <><path d="M17 20C9 4 15 1 21 17M27 17C32 1 39 4 31 20" fill="#c9b6a2" /><path d="M8 40c-2-10 6-13 16-13s18 3 16 13c-1 5-31 5-32 0z" fill="#c9b6a2" /><ellipse cx="24" cy="25" rx="12" ry="10.5" fill="#e2d3c2" />{eye(19, 23)}{eye(29, 23)}<path d="m22 27 2 2 2-2zM24 29v3" fill="#e0608f" /></>,
  caterpillar: <><g fill="#8fce5a"><circle cx="8" cy="33" r="6" /><circle cx="17" cy="30" r="7" /><circle cx="26" cy="32" r="7" /></g><circle cx="36" cy="26" r="9" fill="#6fb552" /><path d="M32 18c-1-5-3-8-6-9M39 18c0-5 2-8 5-9" fill="none" />{eye(34, 25)}{eye(40, 25)}<path d="M34 30q3 2 5 0M9 39v4M17 37v5M26 39v4" fill="none" /></>,
  snail: <><path d="M3 40c2-7 9-5 15-5h12c4 0 4-10 5-15 3-4 10-1 9 4-1 10-6 16-14 16z" fill="#e2bd8a" /><circle cx="20" cy="24" r="14" fill="#c97b4a" /><path d="M20 24c0-4 7-3 7 2 0 7-13 7-13-2 0-9 14-10 17-4" fill="none" /><path d="M36 19 33 9M41 19l3-9" /><circle cx="33" cy="8" r="2" fill={ink} stroke="none" /><circle cx="44" cy="9" r="2" fill={ink} stroke="none" /></>,
  grasshopper: <><path d="M4 30c10-10 22-10 32-5 6 0 9 4 7 9-10 4-28 4-39-4z" fill="#8fbf3f" /><path d="M8 27c8-9 17-9 24-3-7 5-16 6-24 3z" fill="#5f9130" /><path d="M20 32 14 10 7 42M28 36l-3 7M35 36l2 7M40 26c0-7 2-12 6-15M38 25c-1-7-2-11-6-14" fill="none" strokeWidth="2.5" />{eye(40, 29)}</>,
  mouse: <><path d="M38 36c9 1 8-12 3-13" fill="none" stroke="#b98c86" strokeWidth="3" /><path d="M4 32c3-9 13-15 23-13 10 1 15 9 13 18-10 4-27 4-36-5z" fill="#a9a19a" /><circle cx="17" cy="16" r="7" fill="#c9b9b0" /><circle cx="17" cy="16" r="3.5" fill="#f0b8b8" stroke="none" />{eye(12, 27)}<circle cx="4" cy="32" r="2.2" fill="#e0608f" strokeWidth="1" /><path d="M17 39v3M31 39v3" /></>,
  zebra: <><path d="M15 6c9-3 15 3 15 9l6 27H14l1-14c-7 5-13 2-12-4 5-7 7-15 12-18z" fill="#fff" /><path d="M13 7 11 2l7 3M20 6c2-3 12-1 15 11l5 25h-5" fill="#374a5c" /><path d="m18 14 9-3M19 20l10-2M18 27l13-2M16 34l17-1M10 18l5 3" strokeWidth="3.5" /><path d="M3 24c0 5 6 6 9 2-2-4-5-5-9-2z" fill="#374a5c" />{eye(14, 14)}</>,
  songbird: <><path d="M33 29 46 24l-3 12-12 2z" fill="#3b6ea5" /><path d="M6 20C7 8 22 6 27 17c6 3 10 8 9 14-3 10-20 11-26 2-3-4-4-9-4-13z" fill="#5f9bd4" /><path d="M9 26c2 10 12 13 20 8-4-8-12-11-20-8z" fill="#f2a65a" /><path d="m6 19-5 3 6 2z" fill="#ffc727" /><path d="M20 23c8-2 13 3 14 9-7 1-13-2-14-9z" fill="#3b6ea5" />{eye(13, 17)}<path d="M18 38v5M24 38v5" /></>,
  frog: <><path d="M5 42c0-7 5-9 9-9M43 42c0-7-5-9-9-9" fill="#5cab48" /><ellipse cx="24" cy="31" rx="16" ry="12" fill="#7cc36b" /><circle cx="15" cy="17" r="7" fill="#7cc36b" /><circle cx="33" cy="17" r="7" fill="#7cc36b" /><circle cx="15" cy="17" r="3.8" fill="#fff" strokeWidth="1" /><circle cx="33" cy="17" r="3.8" fill="#fff" strokeWidth="1" />{eye(15, 17, 2)}{eye(33, 17, 2)}<path d="M14 30c6 5 14 5 20 0M14 41l-4 2M34 41l4 2" fill="none" /></>,
  snake: <><path d="M10 41c26 4 36-4 28-10-7-5-24 1-27-7-3-7 8-9 16-9" fill="none" strokeWidth="11" /><path d="M10 41c26 4 36-4 28-10-7-5-24 1-27-7-3-7 8-9 16-9" fill="none" stroke="#c99a2e" strokeWidth="7" /><path d="M24 7c8-4 17 0 17 7s-9 10-16 7z" fill="#c99a2e" />{eye(34, 11)}<path d="M41 15h5l2-2M46 15l2 2" stroke="#d64545" /></>,
  fox: <><path d="M8 4 10 22M40 4 38 22" stroke="#e8823e" strokeWidth="7" /><path d="M6 3c8 3 11 8 12 11h12c1-3 4-8 12-11 1 9 0 16-2 21-3 10-11 19-16 19S11 34 8 24C6 19 5 12 6 3z" fill="#e8823e" /><path d="M8 25c6 0 12 3 16 9 4-6 10-9 16-9-3 9-11 18-16 18S11 34 8 25z" fill="#fff4e6" />{eye(17, 22)}{eye(31, 22)}<circle cx="24" cy="40" r="2.8" fill={ink} /></>,
  owl: <><path d="M9 7l8 5h14l8-5c2 10 2 14 1 24-1 9-9 13-16 13S9 40 8 31C7 21 7 17 9 7z" fill="#9a6a42" /><path d="M15 32c0-7 18-7 18 0 0 11-18 11-18 0z" fill="#ecd3ad" /><circle cx="17" cy="20" r="7" fill="#fff" /><circle cx="31" cy="20" r="7" fill="#fff" />{eye(17, 20, 3)}{eye(31, 20, 3)}<path d="m21 25 3 5 3-5z" fill="#f4b63f" /></>,
  eagle: <><path d="M24 20C18 8 8 6 1 9c1 12 8 20 19 22zM24 20c6-12 16-14 23-11-1 12-8 20-19 22z" fill="#7d531c" /><path d="M17 26h14l-3 12 4 6H16l4-6z" fill="#8a5a2b" /><path d="M16 15c0-10 16-10 16 0 0 7-3 11-8 11s-8-4-8-11z" fill="#fff" /><path d="M21 17h6c1 5-1 8-3 9-2-1-4-4-3-9z" fill="#ffc727" />{eye(20, 14)}{eye(28, 14)}</>,
  lion: <><circle cx="24" cy="24" r="21" fill="#b5651d" /><circle cx="13" cy="13" r="4.5" fill="#f4b95f" /><circle cx="35" cy="13" r="4.5" fill="#f4b95f" /><circle cx="24" cy="25" r="14" fill="#f4b95f" /><ellipse cx="24" cy="31" rx="7" ry="5.5" fill="#fff0d2" strokeWidth="1.5" />{eye(18, 22, 2)}{eye(30, 22, 2)}<path d="m21 27 3 3 3-3z" fill={ink} /><path d="M24 30v3" /></>,
  shrimp: <><path d="M12 12C28 4 44 16 40 31c-2 8-10 11-15 9 7-3 9-10 6-16-4-6-12-6-18-3-5-1-6-7-1-9z" fill="#f58a72" /><path d="M25 40l-9 4 1-8zM27 12l-3 10M35 17l-7 7M39 26l-8 1M38 34l-8-2" fill="#f58a72" /><path d="M11 13C4 11 2 6 3 3M10 17c-5 1-8-1-9-4M17 21l-3 7M23 21l-1 7" fill="none" />{eye(15, 15)}</>,
  littlefish: <><path d="M32 24 45 14v20z" fill="#5f8fd0" /><path d="M3 24c8-13 24-13 32 0-8 13-24 13-32 0z" fill="#8fc0fa" /><path d="M9 29c7 5 16 5 23-1M17 17c-2 4-2 10 0 14" fill="none" />{eye(11, 22, 2)}</>,
  bigfish: <><path d="M34 24 46 8c1 10 1 22 0 32zM18 10l10-8 3 12zM20 38l6 7 3-9z" fill="#1f5f8a" /><path d="M1 25C8 8 30 7 39 24 30 42 8 42 1 25z" fill="#3b86b5" /><path d="M3 29c10 8 25 8 33-2-8 15-25 16-33 2z" fill="#dff3f7" strokeWidth="1.5" /><path d="M16 17c-2 5-2 11 0 15" fill="none" />{eye(9, 22, 2.2)}</>,
  seal: <><path d="M12 15c2-10 17-11 20 1 2 11 6 17 13 20-2 4-7 4-9 3 1 3-1 5-4 5-12 0-20-4-20-17-5 0-8-2-8-5 3-3 6-3 8-7z" fill="#8f9fb0" /><path d="M21 33c-5 3-9 7-9 10 5 1 11-2 13-7z" fill="#6f8092" />{eye(16, 16, 2.2)}<circle cx="6" cy="20" r="2.2" fill={ink} /><path d="M10 23 4 27M12 24l-3 5" strokeWidth="1.5" /></>,
  shark: <><path d="M18 15 26 3l6 13zM36 24 47 10c0 9-1 14-4 17 2 3 3 7 3 11zM20 33l-3 11 12-10z" fill="#55707f" /><path d="M1 24c10-13 30-13 40 1-12 13-28 13-36 7l7-3z" fill="#7d98a8" /><path d="M8 32c9 4 20 2 31-6-9 14-24 15-31 6z" fill="#fff" strokeWidth="1.5" /><path d="m5 29 3 1 1-3 3 1 1-3M22 21v7M26 20v8" fill="none" />{eye(12, 20, 2)}</>,
};

const picture = (drawing: ReactNode) => <svg viewBox="0 0 48 48" aria-hidden="true" focusable="false"><g {...line}>{drawing}</g></svg>;
export const FloatPicture = ({ id }: { id: FloatId }) => picture(floatArt[id]);
export const LivingPicture = ({ id }: { id: LivingId }) => picture(livingArt[id]);

/** The sun that every food chain starts from. */
export function ChainSun() {
  return <svg viewBox="0 0 48 48" aria-hidden="true" focusable="false"><path d="M24 2v7M24 39v7M2 24h7M39 24h7M8.5 8.5l5 5M34.5 34.5l5 5M39.5 8.5l-5 5M13.5 34.5l-5 5" stroke="#e08a00" strokeWidth="3.5" strokeLinecap="round" /><circle cx="24" cy="24" r="12" fill="#ffc727" stroke="#e08a00" strokeWidth="2" /></svg>;
}

/** The little cargo boat, 240 by 120. The red line is 76 from the top; an empty boat rides with the water at 106. */
export function CargoBoat() {
  return <svg viewBox="0 0 240 120" aria-hidden="true" focusable="false"><path d="M6 46h228l-26 64c-2 5-5 8-10 8H42c-5 0-8-3-10-8z" fill="#2f80ed" stroke={ink} strokeWidth="3" strokeLinejoin="round" /><path d="M6 46h228l-5 12H11z" fill="#fff" stroke={ink} strokeWidth="2" /><path d="M17 76h206" stroke="#ffd13d" strokeWidth="9" /><path d="M17 76h206" stroke="#c23c27" strokeWidth="5" /></svg>;
}
