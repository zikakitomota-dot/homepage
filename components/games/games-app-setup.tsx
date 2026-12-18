'use client';

import { useEffect } from 'react';
import { attachInstallListeners } from '@/lib/games-app/install-prompt';

// Mounted once by app/games/layout.tsx: registers the Games service worker and
// starts listening for the install prompt on every /games page.
export function GamesAppSetup() {
  useEffect(() => {
    attachInstallListeners();
    if (!('serviceWorker' in navigator)) return;
    // Skip in `next dev`: cached dev bundles would hide live edits.
    if (process.env.NODE_ENV !== 'production') return;
    navigator.serviceWorker
      .register('/games-sw.js', { scope: '/games', updateViaCache: 'none' })
      .catch(() => {
        // The site works the same without offline support.
      });
  }, []);

  return null;
}
