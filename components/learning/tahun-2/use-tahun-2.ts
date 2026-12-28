'use client';

import { useEffect, useState } from 'react';
import { readTahun2, TAHUN2_EVENT, type Tahun2Progress } from '@/lib/learning/tahun-2';

/** Tahun 2 progress from this device. Null until it has been read, so the first paint matches the server. */
export function useTahun2(): Tahun2Progress | null {
  const [progress, setProgress] = useState<Tahun2Progress | null>(null);
  useEffect(() => {
    const load = () => setProgress(readTahun2());
    load();
    window.addEventListener(TAHUN2_EVENT, load);
    window.addEventListener('storage', load);
    return () => { window.removeEventListener(TAHUN2_EVENT, load); window.removeEventListener('storage', load); };
  }, []);
  return progress;
}
