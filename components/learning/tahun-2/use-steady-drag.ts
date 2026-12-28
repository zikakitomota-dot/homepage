'use client';

import { useEffect, type RefObject } from 'react';

/** Phones treat a quick drag as a flick and then ignore the next tap. This keeps drags inside a game from doing that. */
export function useSteadyDrag(shell: RefObject<HTMLElement | null>, stage: string) {
  useEffect(() => {
    const el = shell.current;
    if (!el) return;
    const hold = (e: TouchEvent) => { if ((e.target as Element).closest('.t2-item,.t2-pull,.t2-clock,.kc-tray')) e.preventDefault(); };
    el.addEventListener('touchmove', hold, { passive: false });
    return () => el.removeEventListener('touchmove', hold);
  }, [shell, stage]);
}
