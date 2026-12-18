// Holds the browser's deferred install prompt for the Zalea Games app.
// Chrome and Edge fire `beforeinstallprompt` once per page load, often before the
// install card mounts, so the games layout captures it here and the card reads it.

export interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed'; platform: string }>;
}

export type InstallState = {
  prompt: BeforeInstallPromptEvent | null;
  installed: boolean;
};

let state: InstallState = { prompt: null, installed: false };
const listeners = new Set<() => void>();

function emit(next: Partial<InstallState>) {
  state = { ...state, ...next };
  listeners.forEach((listener) => listener());
}

export function getInstallState(): InstallState {
  return state;
}

export function subscribeInstallState(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

let attached = false;

export function attachInstallListeners() {
  if (attached || typeof window === 'undefined') return;
  attached = true;
  window.addEventListener('beforeinstallprompt', (event) => {
    event.preventDefault();
    emit({ prompt: event as BeforeInstallPromptEvent });
  });
  window.addEventListener('appinstalled', () => {
    emit({ prompt: null, installed: true });
  });
}

export async function showInstallPrompt() {
  const { prompt } = state;
  if (!prompt) return 'unavailable' as const;
  await prompt.prompt();
  const { outcome } = await prompt.userChoice;
  // A prompt can only be used once.
  emit({ prompt: null, installed: outcome === 'accepted' || state.installed });
  return outcome;
}

export function isRunningAsApp() {
  if (typeof window === 'undefined') return false;
  return (
    window.matchMedia('(display-mode: standalone)').matches ||
    // iOS Safari home-screen apps
    (navigator as Navigator & { standalone?: boolean }).standalone === true
  );
}

export function isAppleMobile() {
  if (typeof navigator === 'undefined') return false;
  const ua = navigator.userAgent;
  // iPadOS 13+ reports itself as a Mac; touch support gives it away.
  return /iPhone|iPad|iPod/.test(ua) || (/Macintosh/.test(ua) && navigator.maxTouchPoints > 1);
}
