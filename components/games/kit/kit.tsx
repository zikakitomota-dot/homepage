'use client';

// Shared game kit: the pieces every game world is built from. Each world sets its own colours on the
// frame (see game-kit.css), so a storybook, a toy workshop or a puzzle box can look different while
// the buttons, guide, stars, progress and drag-and-drop behave the same everywhere.
import { useEffect, useRef, useState, type ReactNode } from 'react';
import { Star } from './art';
import './game-kit.css';

export type KitWorld = 'story' | 'workshop' | 'notebook' | 'passport' | 'puzzle' | 'town';

/** `attrs` carries extra data-* attributes a game already exposes (for example data-memory-phase). */
export function GameFrame({ world, phase, label, labelledBy, className = '', attrs, children }: { world: KitWorld; phase: 'intro' | 'playing' | 'results'; label?: string; labelledBy?: string; className?: string; attrs?: Record<`data-${string}`, string | undefined>; children: ReactNode }) {
  return <section className={`gk gk-${world} gk-frame ${className}`} data-theme-keep="" data-game-phase={phase} aria-label={labelledBy ? undefined : label} aria-labelledby={labelledBy} {...attrs}>{children}</section>;
}

export function TopBar({ title, children }: { title: string; children?: ReactNode }) {
  return <div className="gk-top"><strong>{title}</strong>{children}</div>;
}

export function Chip({ children, label }: { children: ReactNode; label?: string }) {
  return <span className="gk-chip" aria-label={label}>{children}</span>;
}

/** The guide character and a speech bubble. */
export function Say({ guide, children, live = false }: { guide: ReactNode; children: ReactNode; live?: boolean }) {
  return <div className="gk-guide">{guide}<div className="gk-say" role={live ? 'status' : undefined} aria-live={live ? 'polite' : undefined}>{children}</div></div>;
}

export function Stars({ count, max = 3, big = false, label }: { count: number; max?: number; big?: boolean; label?: string }) {
  return <span className={big ? 'gk-stars gk-stars-big' : 'gk-stars'} role="img" aria-label={label ?? `${count} of ${max} stars`}>
    {Array.from({ length: max }, (_, i) => <Star key={i} on={i < count} />)}
  </span>;
}

/** One segment per question: done right, done with a miss, the current one, or still to come. */
export function Progress({ results, current, total }: { results: readonly boolean[]; current: number; total: number }) {
  return <div className="gk-progress" role="progressbar" aria-label="Game progress" aria-valuemin={0} aria-valuemax={total} aria-valuenow={Math.min(current + 1, total)}>
    {Array.from({ length: total }, (_, i) => <i key={i} className={i < results.length ? (results[i] ? 'gk-ok' : 'gk-miss') : i === current ? 'gk-on' : ''} />)}
  </div>;
}

type DragState<T> = { item: T; x0: number; y0: number; x: number; y: number; moved: boolean; over: string | null };

/**
 * Drag something onto a named target, or tap it. `onDrop` gets the target id it landed on, or null
 * when it was tapped (moved less than 8px) or dropped somewhere else. Keyboard users press the item
 * like a button, which the component treats the same as a tap.
 */
export function useDragDrop<T>(onDrop: (item: T, target: string | null, tapped: boolean) => void) {
  const targets = useRef(new Map<string, HTMLElement>());
  const drop = useRef(onDrop);
  const [drag, setDrag] = useState<DragState<T> | null>(null);
  useEffect(() => { drop.current = onDrop; });

  useEffect(() => {
    if (!drag) return;
    const hit = (x: number, y: number) => {
      for (const [id, el] of Array.from(targets.current)) {
        const r = el.getBoundingClientRect();
        if (x > r.left && x < r.right && y > r.top && y < r.bottom) return id;
      }
      return null;
    };
    const move = (e: PointerEvent) => setDrag((d) => d && { ...d, x: e.clientX, y: e.clientY, over: hit(e.clientX, e.clientY), moved: d.moved || Math.hypot(e.clientX - d.x0, e.clientY - d.y0) > 8 });
    const up = (e: PointerEvent) => {
      const d = drag;
      setDrag(null);
      drop.current(d.item, d.moved ? hit(e.clientX, e.clientY) : null, !d.moved);
    };
    const cancel = () => setDrag(null);
    window.addEventListener('pointermove', move);
    window.addEventListener('pointerup', up, { once: true });
    window.addEventListener('pointercancel', cancel, { once: true });
    return () => { window.removeEventListener('pointermove', move); window.removeEventListener('pointerup', up); window.removeEventListener('pointercancel', cancel); };
  }, [drag]);

  const target = (id: string) => (el: HTMLElement | null) => { if (el) targets.current.set(id, el); else targets.current.delete(id); };
  const start = (item: T) => (e: React.PointerEvent) => {
    if (e.button !== 0) return;
    e.preventDefault();
    // Without this, phones treat a quick drag as a page fling and ignore the next tap for half a second.
    e.currentTarget.addEventListener('touchstart', (touch) => touch.preventDefault(), { once: true, passive: false });
    setDrag({ item, x0: e.clientX, y0: e.clientY, x: e.clientX, y: e.clientY, moved: false, over: null });
  };
  return { drag, target, start };
}

/** A sticker badge: a round, dashed-edge sticker in the game's colour with its drawn icon. */
export function Sticker({ colour, children, earned = true, size = 'shelf', label }: { colour: string; children: ReactNode; earned?: boolean; size?: 'shelf' | 'big'; label: string }) {
  return <span className={`gk-sticker gk-sticker-${size}${earned ? '' : ' gk-sticker-empty'}`} style={earned ? { background: colour } : undefined} role="img" aria-label={label}>{children}</span>;
}
