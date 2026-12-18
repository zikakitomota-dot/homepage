'use client';

import { useEffect, useState, useSyncExternalStore } from 'react';
import { Download, Share, SquarePlus } from 'lucide-react';
import {
  getInstallState,
  isAppleMobile,
  isRunningAsApp,
  showInstallPrompt,
  subscribeInstallState,
} from '@/lib/games-app/install-prompt';

const SERVER_STATE = { prompt: null, installed: false };

type Mode = 'hidden' | 'prompt' | 'apple' | 'installed';

// Install card for the /games hub. Chrome, Edge and Samsung Internet get a one-tap
// Install button; iPhone and iPad get the two Share-sheet steps, since Apple
// offers no install prompt. Hidden inside the installed app and in browsers that
// can't install.
export function InstallGamesApp() {
  const install = useSyncExternalStore(subscribeInstallState, getInstallState, () => SERVER_STATE);
  const [platform, setPlatform] = useState<'unknown' | 'app' | 'apple' | 'other'>('unknown');

  useEffect(() => {
    setPlatform(isRunningAsApp() ? 'app' : isAppleMobile() ? 'apple' : 'other');
  }, []);

  let mode: Mode = 'hidden';
  if (platform === 'app') mode = 'hidden';
  else if (install.installed) mode = 'installed';
  else if (install.prompt) mode = 'prompt';
  else if (platform === 'apple') mode = 'apple';

  if (mode === 'hidden') return null;

  return (
    <aside
      aria-label="Install Zalea Games"
      className="mx-auto mt-8 flex max-w-xl flex-col items-center gap-4 rounded-3xl border border-[#F7C2BA] bg-white p-5 text-left shadow-sm sm:flex-row sm:items-center sm:p-6"
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/games/app/icon-192.png" alt="" width={64} height={64} className="h-16 w-16 shrink-0 rounded-2xl" />
      <div className="flex-1 text-center sm:text-left">
        {mode === 'installed' ? (
          <>
            <p className="text-lg font-bold">Zalea Games is installed</p>
            <p className="mt-1 text-sm leading-6 text-muted-foreground">Open it from your home screen or app list.</p>
          </>
        ) : (
          <>
            <p className="text-lg font-bold">Get Zalea Games as an app</p>
            <p className="mt-1 text-sm leading-6 text-muted-foreground">
              Its own icon, full screen, and games you&apos;ve played work offline. Free, no app store.
            </p>
            {mode === 'apple' && (
              <ol className="mt-3 space-y-2 text-sm font-medium">
                <li className="flex items-center justify-center gap-2 sm:justify-start">
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#FDE4E0] text-xs font-bold text-[#B93A2B]">1</span>
                  Tap <Share className="h-4 w-4 text-[#1D6FE0]" aria-label="Share" /> Share in Safari
                </li>
                <li className="flex items-center justify-center gap-2 sm:justify-start">
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#FDE4E0] text-xs font-bold text-[#B93A2B]">2</span>
                  Choose <SquarePlus className="h-4 w-4" aria-hidden="true" /> Add to Home Screen
                </li>
              </ol>
            )}
          </>
        )}
      </div>
      {mode === 'prompt' && (
        <button
          type="button"
          onClick={() => void showInstallPrompt()}
          className="inline-flex min-h-12 w-full shrink-0 items-center justify-center rounded-full bg-[#F26B5B] px-6 font-bold text-white transition-colors hover:bg-[#E0513F] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B93A2B] sm:w-auto"
        >
          <Download className="mr-2 h-5 w-5" aria-hidden="true" />
          Install app
        </button>
      )}
    </aside>
  );
}
