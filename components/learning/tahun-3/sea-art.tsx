// The art of Selaman Tahun 3: the submarine, the two worlds, their guides, and one picture per room. Our own drawings.
import type { ReactNode } from 'react';
import type { UseId } from '@/lib/learning/kren-takal';

const k = { stroke: '#0e2a3d', strokeWidth: 4, strokeLinejoin: 'round', strokeLinecap: 'round' } as const;

export const Ship = () => <><g {...k}><path d="M-84 6h170l-16 52c-30 12-108 12-134 0z" fill="#8a4f24" /><path d="M-76 30h152M-40 8v50M0 8v56M40 8v52" fill="none" strokeWidth="3" /><path d="M-20 6V-70M34 6V-48" strokeWidth="8" /><path d="M-20 6V-70M34 6V-48" stroke="#b9793f" strokeWidth="3" /><path d="M-14-66c34 6 34 40 0 50zM38-44c24 6 24 28 0 36z" fill="#fff8e8" /><path d="M-20-70l-22 7 22 8z" fill="#d8432b" /><circle cx="-52" cy="34" r="9" fill="#ffc93c" /><circle cx="0" cy="38" r="9" fill="#ffc93c" /><circle cx="48" cy="34" r="9" fill="#ffc93c" /></g></>;
export const Whale = () => <><g {...k}><path d="M66 6c20-4 26-18 24-38 12 4 18 10 20 18 8-8 16-8 24-6-4 24-22 44-50 46z" fill="#5f8fa3" /><path d="M-92 14c0-44 40-62 86-62 50 0 86 28 92 72-10 24-52 36-98 36-50 0-80-16-80-46z" fill="#7fb0c2" /><path d="M-90 26c40 10 60 8 84-4-8 34-34 38-50 36-18-4-32-16-34-32z" fill="#fff8e8" /><path d="M-70 30v16M-54 32v22M-38 31v24M-22 27v20" strokeWidth="3" /><path d="M14 46c4 20 18 26 32 24-2-14-8-22-16-28z" fill="#5f8fa3" /><circle cx="4" cy="-14" r="13" fill="#ffc93c" /><circle cx="40" cy="-8" r="13" fill="#ffc93c" /><circle cx="-48" cy="-4" r="5" fill="#0e2a3d" /><path d="M-20-48v-14h30v14" fill="#d8432b" /></g><g fill="#0e2a3d"><circle cx="-80" cy="2" r="2.5" /><circle cx="64" cy="24" r="2.5" /><circle cx="24" cy="-34" r="2.5" /><circle cx="60" cy="0" r="2.5" /></g></>;
export const Sub = () => <><g {...k}><path d="M-8-26v-16h20" fill="none" strokeWidth="6" /><path d="M-18-22h34v-10h-34z" fill="#d8432b" /><path d="M52-10l16-12v40L52 6z" fill="#d8432b" /><rect x="-54" y="-24" width="110" height="46" rx="23" fill="#ffc93c" /><circle cx="-24" cy="-2" r="11" fill="#cdeef2" /><circle cx="6" cy="-2" r="11" fill="#cdeef2" /><circle cx="35" cy="-2" r="8" fill="#cdeef2" /></g></>;
/** Crab, who runs the whale's science station. */
export const CrabShape = () => <><g {...k}><path d="M-20 10l-10 10M20 10l10 10M-22 2l-14 4M22 2l14 4" fill="none" /><path d="M-22-6c-16-2-20-16-10-22l4 10 8-6c2 8 0 14-2 18zM22-6c16-2 20-16 10-22l-4 10-8-6c-2 8 0 14 2 18z" fill="#f08a24" /><ellipse cy="4" rx="26" ry="17" fill="#f08a24" /><path d="M-7 10c5 4 9 4 14 0" fill="none" strokeWidth="3" /><circle cx="-8" cy="-8" r="6" fill="#fff" /><circle cx="8" cy="-8" r="6" fill="#fff" /></g><circle cx="-7" cy="-8" r="2.5" fill="#0e2a3d" /><circle cx="9" cy="-8" r="2.5" fill="#0e2a3d" /></>;
export const Crab = () => <svg viewBox="-44 -36 88 66" aria-hidden="true"><CrabShape /></svg>;
/** Kapten Kurita, captain of the sunken ship. */
export const Octopus = () => <svg viewBox="0 0 72 70" aria-hidden="true"><g {...k}><path d="M14 46c-10 2-10 16-2 16M28 50c-6 8-2 14 2 14M44 50c6 8 2 14-2 14M58 46c10 2 10 16 2 16" fill="none" strokeWidth="10" /><path d="M14 46c-10 2-10 16-2 16M28 50c-6 8-2 14 2 14M44 50c6 8 2 14-2 14M58 46c10 2 10 16 2 16" fill="none" stroke="#d8432b" strokeWidth="4" /><path d="M10 34C10-4 62-4 62 34c0 16-10 20-26 20S10 50 10 34z" fill="#d8432b" /><path d="M12 14l48-4-6-9H16z" fill="#0e2a3d" /><circle cx="27" cy="30" r="7" fill="#fff" /><circle cx="45" cy="30" r="7" fill="#fff" /><path d="M30 43c4 4 8 4 12 0" fill="none" strokeWidth="3" /></g><circle cx="28" cy="31" r="3" fill="#0e2a3d" /><circle cx="46" cy="31" r="3" fill="#0e2a3d" /><circle cx="36" cy="7" r="3" fill="#ffc93c" /></svg>;
export const Submarine = () => <svg viewBox="-62 -50 136 82" aria-hidden="true"><Sub /></svg>;

/** The five places that are not open yet: pale shapes further off. */
export const farShapes: Record<string, ReactNode> = {
  bm: <><path d="M-30 14c0-30 60-30 60 0zM-30 18c0 22 60 22 60 0z" /><circle cy="14" r="6" fill="#fff8e8" /></>,
  bi: <><path d="M-24 22c0-50 48-50 48 0zM-30 22h60v8h-60z" /><circle cy="2" r="9" fill="#1b6f8f" /></>,
  pi: <><path d="M-20 28v-24M0 28v-44M20 28V0M-20 12l-12-12M0 0l14-12M0 8l-12-8M20 12l12-12" fill="none" stroke="#7cc3d2" strokeWidth="10" strokeLinecap="round" /></>,
  pm: <><ellipse cy="6" rx="26" ry="18" /><circle cx="34" cy="0" r="9" /><path d="M-16 18l-10 14M14 20l8 12M-8-8l16 26M8-8L-8 18" stroke="#1b6f8f" strokeWidth="4" fill="none" /></>,
  pj: <><path d="M-18 30c-14-20 12-30-2-54M2 30c-14-24 14-34 0-60M22 30c-12-18 10-28 0-48" fill="none" stroke="#7cc3d2" strokeWidth="9" strokeLinecap="round" /></>,
};

const roomArt: Record<string, ReactNode> = {
  mozek: <g {...k} strokeWidth="3">{Array.from({ length: 16 }, (_, i) => <rect key={i} x={-26 + (i % 4) * 13} y={-26 + Math.floor(i / 4) * 13} width="13" height="13" fill={(Math.floor(i / 4) + (i % 4)) % 3 ? '#d8432b' : '#ffc93c'} />)}</g>,
  kunci: <><g {...k}><path d="M-14-4v-10c0-18 28-18 28 0v10" fill="none" /><rect x="-22" y="-4" width="44" height="30" rx="6" fill="#ffc93c" /><path d="M0 6v8" /></g></>,
  harta: <><g {...k}><ellipse cy="16" rx="24" ry="9" fill="#ffc93c" /><ellipse cy="5" rx="24" ry="9" fill="#ffc93c" /><ellipse cy="-6" rx="24" ry="9" fill="#ffc93c" /></g></>,
  loceng: <><g {...k}><path d="M-22 14c8-8 4-36 22-36s14 28 22 36z" fill="#ffc93c" /><circle cy="20" r="5" fill="#0e2a3d" /></g></>,
  muatan: <><g {...k}><path d="M-22-8L0-20l22 12v24L0 28l-22-12z" fill="#b9793f" /><path d="M-22-8L0 4l22-12M0 4v24" fill="none" /></g></>,
  peta: <><g {...k}><path d="M-26-16l17-6 18 6 17-6v36l-17 6-18-6-17 6z" fill="#fff8e8" /><path d="M-16 6l8-8 8 6" fill="none" strokeDasharray="1 8" /><path d="M6-6l10 10M16-6L6 4" stroke="#d8432b" /></g></>,
  roda: <><g {...k}><path d="M0-28v56M-28 0h56M-20-20l40 40M20-20l-40 40" /><circle r="18" fill="#5fb3bf" /><path d="M0 0v-18a18 18 0 0 1 15 27z" fill="#ffc93c" /></g></>,
  tingkap: <><g {...k}><path d="M-12-24h24l16 16v20L12 26h-24l-16-14V-8z" fill="#5fb3bf" /><path d="M0-24v50" stroke="#d8432b" strokeDasharray="6 7" /></g></>,
  enjin: <><g {...k}><circle cx="-8" cy="4" r="16" fill="#ffc93c" /><circle cx="-8" cy="4" r="5" fill="#fff" /><circle cx="17" cy="-12" r="10" fill="#d8432b" /></g></>,
  takal: <><g {...k}><circle cy="-10" r="15" fill="#ffc93c" /><circle cy="-10" r="4" fill="#fff" /><path d="M-15-10v20M15-10v34" fill="none" /><rect x="-25" y="10" width="20" height="16" fill="#b9793f" /></g></>,
  gigi: <><g {...k}><path d="M-20-10c0-20 14-14 20-10 6-4 20-10 20 10 0 16-6 36-12 36-5 0-2-18-8-18s-3 18-8 18c-6 0-12-20-12-36z" fill="#fff" /></g></>,
  dapur: <><g {...k}><path d="M0-26l30 50h-60z" fill="#58a35b" /><path d="M-10-8h20M-20 8h40"  /></g></>,
  perut: <><g {...k}><path d="M-4-26v12c-26 4-22 38 4 38 20 0 26-20 18-34-6-8-12-4-14-4v-12z" fill="#ef9a9a" /></g></>,
  makan: <><g {...k}><path d="M-26 0c10-18 34-18 44 0-10 18-34 18-44 0zM18 0l12-10v20z" fill="#f08a24" /></g><circle cx="-12" cy="-3" r="3" fill="#0e2a3d" /></>,
  kebun: <><g {...k}><path d="M0 26V-6" fill="none" /><path d="M0 4c-22 0-24-14-24-22 16 0 24 6 24 22zM0-4c0-16 10-22 24-22 0 14-8 22-24 22z" fill="#58a35b" /></g></>,
  ukur: <><g {...k}><rect x="-28" y="-9" width="56" height="20" fill="#ffc93c" /><path d="M-16-9v9M-4-9v9M8-9v9M20-9v9" /></g></>,
  tangki: <><g {...k}><path d="M-24-20v44h48v-44" fill="#8fd3dc" /><path d="M-24-8h48" /><circle cx="-8" cy="-9" r="7" fill="#d8432b" /><circle cx="10" cy="15" r="7" fill="#5d5234" /></g></>,
  warna: <><g {...k}><path d="M-8-26h16M-5-26v16l-17 34h44L5-10v-16" fill="#fff" /><path d="M-16 12h32l6 12h-44z" fill="#7a4aa0" /></g></>,
  bintang: <><g {...k}><circle cx="-4" r="12" fill="#ffc93c" /><ellipse rx="30" ry="14" fill="none" strokeWidth="3" /><circle cx="27" cy="-6" r="6" fill="#5fb3bf" /></g></>,
};
export const RoomArt = ({ id }: { id: string }) => <svg viewBox="-34 -32 68 64" aria-hidden="true">{roomArt[id]}</svg>;

const wheel = (x: number, y: number) => <><circle cx={x} cy={y} r="8" fill="#ffc93c" /><circle cx={x} cy={y} r="1.5" /></>;
const useArt: Record<UseId, ReactNode> = {
  bendera: <g {...k}><path d="M8 74h34M24 74V10" /><path d="M32 12v56" strokeWidth="3" />{wheel(28, 10)}<path d="M36 18h34v24H36z" fill="#d8432b" /><path d="M36 30h34" stroke="#fff" /></g>,
  telaga: <g {...k}><path d="M10 74V12h60v62" fill="none" /><path d="M4 14L40 2l36 12z" fill="#d8432b" /><path d="M32 24v22M48 24v44" strokeWidth="3" />{wheel(40, 24)}<path d="M23 46h18l-3 14H26z" fill="#5fb3bf" /><path d="M14 62h52v14H14z" fill="#b9a98c" /></g>,
  kren: <g {...k}><path d="M18 76V10M6 76h26" strokeWidth="6" /><path d="M10 12h58" stroke="#0e2a3d" strokeWidth="9" /><path d="M10 12h58" stroke="#ffc93c" strokeWidth="3" /><path d="M52 24v22M66 24v10" strokeWidth="3" />{wheel(59, 22)}<path d="M40 46h24v20H40z" fill="#8a4f24" /></g>,
  gelongsor: <g {...k}><path d="M18 76V16M34 76V16M18 30h16M18 44h16M18 58h16" fill="none" /><path d="M34 16c16 6 12 46 42 56H62C34 64 40 34 30 22z" fill="#5fb3bf" /></g>,
  gunting: <g {...k}><path d="M26 8l20 44M54 8L34 52" strokeWidth="7" /><circle cx="26" cy="62" r="10" fill="#d8432b" /><circle cx="54" cy="62" r="10" fill="#d8432b" /></g>,
  sorong: <g {...k}><path d="M24 28h46l-8 24H34z" fill="#58a35b" /><path d="M70 28l8-8M58 52l6 20" fill="none" /><circle cx="24" cy="62" r="12" fill="#5d6f7a" /><circle cx="24" cy="62" r="3" fill="#fff" /><path d="M34 50L24 62" /></g>,
  jongkat: <g {...k}><path d="M40 46l14 28H26z" fill="#ffc93c" /><path d="M6 62L74 30" stroke="#0e2a3d" strokeWidth="12" /><path d="M6 62L74 30" stroke="#d8432b" strokeWidth="5" /><path d="M14 58V46M66 34V22" /></g>,
};
export const UseArt = ({ id }: { id: UseId }) => <svg viewBox="0 0 80 80" aria-hidden="true">{useArt[id]}</svg>;
