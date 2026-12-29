// Tiny drawing helpers for the 48 x 48 pictures.
import { createElement, Fragment, type ReactNode } from 'react';

export const g = (...n: ReactNode[]) => createElement(Fragment, null, ...n);
export const c = (cx: number, cy: number, r: number, fill: string) => <circle cx={cx} cy={cy} r={r} fill={fill} />;
export const o = (cx: number, cy: number, rx: number, ry: number, fill: string, turn = 0) => <ellipse cx={cx} cy={cy} rx={rx} ry={ry} fill={fill} transform={turn ? `rotate(${turn} ${cx} ${cy})` : undefined} />;
export const p = (d: string, fill: string) => <path d={d} fill={fill} />;
export const l = (d: string, stroke: string, w = 3) => <path d={d} fill="none" stroke={stroke} strokeWidth={w} strokeLinecap="round" strokeLinejoin="round" />;
export const r = (x: number, y: number, w: number, h: number, fill: string, rx = 0) => <rect x={x} y={y} width={w} height={h} rx={rx} fill={fill} />;
export const eye = (x: number, y: number, s = 1.8) => c(x, y, s, ink);
export const at = (x: number, y: number, k: number, n: ReactNode) => <g transform={`translate(${x} ${y}) scale(${k})`}>{n}</g>;
export const ink = '#26333a', leaf = '#4f9d3a', wood = '#8a5a34', steel = '#9fb0b8', glass = '#d6eef5', edge = '#7fa6b3', sea = '#3f9fd8', skin = '#e0a878';
