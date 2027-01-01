'use client';

import { useEffect, useState } from 'react';
import { tahun2Store } from '@/lib/learning/tahun-2';
import type { YearProgress, YearStore } from '@/lib/learning/year-progress';

/** One year's progress from this device. Null until it has been read, so the first paint matches the server. */
export function useYearProgress<Id extends string>(store: YearStore<Id>): YearProgress<Id> | null {
  const [progress, setProgress] = useState<YearProgress<Id> | null>(null);
  useEffect(() => {
    const load = () => setProgress(store.read());
    load();
    window.addEventListener(store.event, load);
    window.addEventListener('storage', load);
    return () => { window.removeEventListener(store.event, load); window.removeEventListener('storage', load); };
  }, [store]);
  return progress;
}
export const useTahun2 = () => useYearProgress(tahun2Store);
