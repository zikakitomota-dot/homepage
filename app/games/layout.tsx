import type { Metadata, Viewport } from 'next';
import { GamesAppMode } from '@/components/games/games-app-mode';
import { GamesAppSetup } from '@/components/games/games-app-setup';

// Makes everything under /games installable as the "Zalea Games" home-screen app.
export const metadata: Metadata = {
  manifest: '/games/app/manifest.webmanifest',
  appleWebApp: {
    capable: true,
    title: 'Zalea Games',
    statusBarStyle: 'default',
  },
  icons: {
    icon: { url: '/favicon-96x96.png', sizes: '96x96', type: 'image/png' },
    apple: { url: '/games/app/apple-touch-icon.png', sizes: '180x180', type: 'image/png' },
  },
};

export const viewport: Viewport = {
  themeColor: '#F26B5B',
};

export default function GamesLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <GamesAppSetup />
      <GamesAppMode />
      {children}
    </>
  );
}
