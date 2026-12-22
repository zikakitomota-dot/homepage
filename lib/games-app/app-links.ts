// Where a link may go inside the installed Zalea Games app.
// The app shows only the games and the Malaysia curriculum. The curriculum lives
// at /learning/malaysia/curriculum on the website, and is also served at
// /games/kurikulum (app/games/kurikulum re-exports each page) so it stays inside
// the app's /games scope.

export const APP_HOME = '/games/play';
export const APP_CURRICULUM = '/games/kurikulum';
const SITE_CURRICULUM = '/learning/malaysia/curriculum';

export type AppLink =
  | { kind: 'go'; path: string } // open this path inside the app instead
  | { kind: 'allow' } // fine as it is
  | { kind: 'block' }; // not part of the app

// Printables, audio notices and other files open as they are.
const FILE = /\/[^/]+\.[a-z0-9]{2,5}$/i;

// `page` is the address of the page the link is on, so relative and #hash links resolve.
export function appLinkFor(href: string, page: string): AppLink {
  let url: URL;
  let here: URL;
  try {
    here = new URL(page);
    url = new URL(href, here);
  } catch {
    return { kind: 'block' };
  }
  if (url.protocol !== 'http:' && url.protocol !== 'https:') return { kind: 'block' };
  if (url.origin !== here.origin) return { kind: 'block' };
  // A jump within the same page.
  if (url.pathname === here.pathname && url.search === here.search) return { kind: 'allow' };

  const path = url.pathname.replace(/\/+$/, '') || '/';
  const rest = `${url.search}${url.hash}`;

  if (path === '/' || path === '/games') return { kind: 'go', path: `${APP_HOME}${rest}` };
  if (path === '/learning' || path === '/learning/malaysia') return { kind: 'go', path: `${APP_CURRICULUM}${rest}` };
  if (path === SITE_CURRICULUM || path.startsWith(`${SITE_CURRICULUM}/`)) {
    return { kind: 'go', path: `${APP_CURRICULUM}${path.slice(SITE_CURRICULUM.length)}${rest}` };
  }
  if (path.startsWith('/games/')) return { kind: 'allow' };
  if (FILE.test(path)) return { kind: 'allow' };
  return { kind: 'block' };
}

/** A curriculum page's address inside the app (other paths are returned unchanged). */
export function inApp(path: string) {
  const link = appLinkFor(path, 'https://app.invalid/');
  return link.kind === 'go' ? link.path : path;
}
