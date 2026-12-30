'use client';

import { useEffect, useRef, useState } from 'react';
import { TRACE_RADIUS, offPathShare, traceDone, traceSegment, type Point, type Shape } from '@/lib/learning/studio-poster';
import { steadyTouch } from '@/lib/steady-touch';

const SAMPLE_STEP = 3;

/** Trace a shape stroke by stroke with a finger, pen or mouse. Calls onDone once every stroke is traced. */
export function TraceBoard({ shape, lettered, onDone, onHint }: { shape: Shape; lettered: boolean; onDone: () => void; onHint: (text: string, mistake: boolean) => void }) {
  const svg = useRef<SVGSVGElement>(null);
  const guides = useRef<(SVGPathElement | null)[]>([]);
  const furthest = useRef(-1);
  const drawing = useRef(false);
  const last = useRef<Point | null>(null);
  const strokeInk = useRef<Point[]>([]);
  const [ink, setInk] = useState<Point[][]>([]);       // the child's own lines, one per pointer stroke
  const [stroke, setStroke] = useState(0);
  const [reached, setReached] = useState(-1);
  const [geo, setGeo] = useState<{ samples: Point[][]; lengths: number[] } | null>(null); // sampled strokes, once measured
  const ready = geo !== null;
  const finished = stroke >= shape.strokes.length;

  // Sample each stroke from the real SVG path once it is in the page.
  useEffect(() => {
    const samples = guides.current.map((path) => {
      if (!path) return [];
      const len = path.getTotalLength();
      const pts: Point[] = [];
      for (let d = 0; d <= len; d += SAMPLE_STEP) { const p = path.getPointAtLength(d); pts.push({ x: p.x, y: p.y }); }
      const end = path.getPointAtLength(len); pts.push({ x: end.x, y: end.y });
      return pts;
    });
    furthest.current = -1;
    setGeo({ samples, lengths: guides.current.map((p) => p?.getTotalLength() ?? 0) });
  }, [shape]);

  const toLocal = (e: React.PointerEvent): Point | null => {
    const m = svg.current?.getScreenCTM(); if (!m) return null;
    const p = new DOMPoint(e.clientX, e.clientY).matrixTransform(m.inverse());
    return { x: p.x, y: p.y };
  };
  const current = geo?.samples[stroke] ?? [];

  const down = (e: React.PointerEvent<SVGSVGElement>) => {
    steadyTouch(e);
    if (finished || !ready) return;
    const p = toLocal(e); if (!p) return;
    const target = current[Math.max(0, furthest.current)];
    if (target && Math.hypot(target.x - p.x, target.y - p.y) > TRACE_RADIUS * 2.2) {
      onHint(furthest.current < 0 ? `Mula di titik nombor ${stroke + 1}, kemudian ikut anak panah.` : 'Sambung dari tempat kamu berhenti.', false);
    }
    try { e.currentTarget.setPointerCapture(e.pointerId); } catch { /* some pointers cannot be captured; tracing still works */ }
    drawing.current = true; last.current = p; strokeInk.current = [p];
    setInk((all) => [...all, [p]]);
  };
  const move = (e: React.PointerEvent<SVGSVGElement>) => {
    if (!drawing.current || finished) return;
    const p = toLocal(e); if (!p || !last.current) return;
    furthest.current = traceSegment(current, furthest.current, last.current, p);
    last.current = p; strokeInk.current.push(p);
    setInk((all) => [...all.slice(0, -1), [...(all.at(-1) ?? []), p]]);
    setReached(furthest.current);
    if (traceDone(current, furthest.current)) {
      drawing.current = false;
      const nextStroke = stroke + 1;
      furthest.current = -1; setReached(-1); setStroke(nextStroke);
      if (nextStroke >= shape.strokes.length) onDone();
      else onHint(`Bagus! Sekarang garisan ${nextStroke + 1}: mula di titik nombor ${nextStroke + 1}.`, false);
    }
  };
  const up = () => {
    if (!drawing.current) return;
    drawing.current = false;
    if (strokeInk.current.length > 8 && offPathShare(current, strokeInk.current) > 0.45) onHint('Hampir! Cuba ikut garisan titik dengan perlahan.', true);
  };

  const start = current[0], ahead = current[Math.min(4, current.length - 1)];
  const angle = start && ahead ? (Math.atan2(ahead.y - start.y, ahead.x - start.x) * 180) / Math.PI : 0;
  const frac = (i: number) => (i < stroke ? 1 : i === stroke && current.length > 1 ? Math.max(0, reached) / (current.length - 1) : 0);

  return <svg ref={svg} className={`sp-board ${finished ? 'sp-finished' : ''}`} viewBox="0 0 100 100" role="img"
    aria-label={finished ? `${shape.name}: siap` : `Tekap ${shape.name}, garisan ${Math.min(stroke + 1, shape.strokes.length)} daripada ${shape.strokes.length}`}
    onPointerDown={down} onPointerMove={move} onPointerUp={up} onPointerCancel={up}>
    {lettered && <g className="sp-lines" aria-hidden="true"><path d="M4 12H96" /><path d="M4 38H96" strokeDasharray="3 3" /><path d="M4 84H96" className="sp-base" /></g>}
    {shape.strokes.map((d, i) => <path key={`t${i}`} d={d} className="sp-track" aria-hidden="true" />)}
    {shape.strokes.map((d, i) => <path key={`g${i}`} ref={(el) => { guides.current[i] = el; }} d={d} className={`sp-guide ${i === stroke ? 'sp-active' : ''}`} />)}
    {geo && shape.strokes.map((d, i) => geo.lengths[i] ? <path key={`f${i}`} d={d} className="sp-fill" strokeDasharray={`${geo.lengths[i] * frac(i)} ${geo.lengths[i] + 1}`} /> : null)}
    {ink.map((line, i) => <polyline key={i} points={line.map((p) => `${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(' ')} className="sp-ink" />)}
    {!finished && start && reached < 0 && <g className="sp-start" aria-hidden="true">
      <circle cx={start.x} cy={start.y} r="6" /><text x={start.x} y={start.y + 2.6} textAnchor="middle">{stroke + 1}</text>
      <path d="M0 -3 L6 0 L0 3 Z" transform={`translate(${start.x + Math.cos((angle * Math.PI) / 180) * 10} ${start.y + Math.sin((angle * Math.PI) / 180) * 10}) rotate(${angle})`} />
    </g>}
  </svg>;
}
