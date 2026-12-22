'use client';

import { useEffect, useRef, useState } from 'react';
import { usePathname, useRouter } from 'next/navigation';
import { ArrowLeft, House } from 'lucide-react';
import { APP_HOME, appLinkFor } from '@/lib/games-app/app-links';
import { isRunningAsApp } from '@/lib/games-app/install-prompt';
import './games-app-mode.css';

// Inside the installed Zalea Games app only: hides the website's menus, adds a
// small Home / Back bar, and keeps every link inside the games and the Malaysia
// curriculum. In a normal browser tab this renders nothing visible.
export function GamesAppMode() {
  const router = useRouter();
  const pathname = usePathname();
  const [notice, setNotice] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  useEffect(() => {
    if (!isRunningAsApp()) return;
    document.documentElement.dataset.zaleaApp = 'games';

    const onClick = (event: MouseEvent) => {
      if (event.defaultPrevented || event.button !== 0) return;
      const anchor = (event.target as Element | null)?.closest?.('a[href]');
      if (!(anchor instanceof HTMLAnchorElement) || anchor.hasAttribute('download')) return;
      const link = appLinkFor(anchor.getAttribute('href') ?? '', window.location.href);
      if (link.kind === 'allow') {
        // Same-app pages open in the app window, never a new browser window.
        if (anchor.target && anchor.target !== '_self') {
          event.preventDefault();
          event.stopPropagation();
          const url = new URL(anchor.href);
          router.push(`${url.pathname}${url.search}${url.hash}`);
        }
        return;
      }
      // Runs before Next.js's own link handler, so it can redirect or stop it.
      event.preventDefault();
      event.stopPropagation();
      if (link.kind === 'go') {
        router.push(link.path);
        return;
      }
      setNotice(true);
      clearTimeout(timer.current);
      timer.current = setTimeout(() => setNotice(false), 3500);
    };

    document.addEventListener('click', onClick, true);
    return () => {
      document.removeEventListener('click', onClick, true);
      clearTimeout(timer.current);
      delete document.documentElement.dataset.zaleaApp;
    };
  }, [router]);

  const atHome = pathname === APP_HOME;

  const goBack = () => {
    if (window.history.length > 1) router.back();
    else router.push(APP_HOME);
  };

  return (
    <>
      <nav className="zga-bar" aria-label="Zalea Games app">
        <button type="button" onClick={goBack} className="zga-btn" disabled={atHome} aria-label="Back">
          <ArrowLeft className="h-5 w-5" aria-hidden="true" />
          <span>Back</span>
        </button>
        <span className="zga-title">Zalea Games</span>
        <button type="button" onClick={() => router.push(APP_HOME)} className="zga-btn" aria-label="Home" aria-current={atHome ? 'page' : undefined}>
          <House className="h-5 w-5" aria-hidden="true" />
          <span>Home</span>
        </button>
      </nav>
      <div className="zga-notice" role="status" aria-live="polite" data-show={notice ? 'true' : 'false'}>
        {notice ? 'That page is not in the games app. · Halaman itu tiada dalam aplikasi ini.' : ''}
      </div>
    </>
  );
}
