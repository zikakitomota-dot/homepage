import assert from 'node:assert/strict';
import { readdirSync, readFileSync, statSync } from 'node:fs';
import path from 'node:path';
import test from 'node:test';
import vm from 'node:vm';

const root = path.resolve(import.meta.dirname, '..');
const site = path.join(root, 'app/learning/malaysia/curriculum');
const app = path.join(root, 'app/games/kurikulum');

function pages(dir) {
  const found = [];
  for (const name of readdirSync(dir)) {
    const full = path.join(dir, name);
    if (statSync(full).isDirectory()) found.push(...pages(full));
    else if (name === 'page.tsx') found.push(path.relative(dir, full).replaceAll('\\', '/'));
  }
  return found.sort();
}

test('every curriculum page is also in the Zalea Games app, and nothing else is', () => {
  assert.deepEqual(pages(app), pages(site));
});

// The curriculum's front door and the primary collection open on the app's own
// game-style screen; every other page is the website page as it is.
const frontDoors = ['page.tsx', 'primary/page.tsx'];

test('each app copy re-exports its website page', () => {
  for (const page of pages(app)) {
    const text = readFileSync(path.join(app, page), 'utf8');
    const target = `@/app/learning/malaysia/curriculum/${page.replace(/\.tsx$/, '')}`;
    if (frontDoors.includes(page)) {
      assert.ok(text.includes(`export { metadata } from '${target}';`), `${page} should keep the metadata of ${target}`);
      assert.ok(text.includes('<KurikulumHome />'), `${page} should show the app's curriculum front door`);
    } else {
      assert.ok(text.includes(`export { default, metadata } from '${target}';`), `${page} should re-export ${target}`);
    }
  }
});

test('the installed app opens on its own home screen', () => {
  const manifest = JSON.parse(readFileSync(path.join(root, 'public/games/app/manifest.webmanifest'), 'utf8'));
  assert.equal(manifest.start_url, '/games/play');
  assert.equal(manifest.scope, '/games');
  const worker = readFileSync(path.join(root, 'public/games-sw.js'), 'utf8');
  assert.ok(worker.includes("'/games/play'"), 'the service worker should save the app home screen for offline use');
});

// Runs the real service worker against a pretend phone. `storage` is 'ok', 'full'
// (every save fails) or 'broken' (the cache cannot even be opened).
function phone({ storage = 'ok', saved = {}, fetch }) {
  const store = new Map(Object.entries(saved));
  const key = (request) => new URL(request.url).pathname;
  const cache = {
    match: async (request) => store.get(key(request))?.clone(),
    put: async (request, response) => {
      const body = await response.arrayBuffer();
      if (storage === 'full') throw new Error('QuotaExceededError');
      store.set(key(request), new Response(body, { headers: response.headers }));
    },
    keys: async () => [],
    delete: async () => true,
  };
  const caches = {
    open: async () => {
      if (storage === 'broken') throw new Error('UnknownError');
      return cache;
    },
  };
  const listeners = {};
  const self = { location: { origin: 'https://zalea.test' }, addEventListener: (type, fn) => (listeners[type] = fn) };
  const code = readFileSync(path.join(root, 'public/games-sw.js'), 'utf8');
  vm.runInNewContext(code, { self, caches, fetch, Request, Response, Headers, URL, Promise, setTimeout: (fn, ms) => setTimeout(fn, ms).unref() });
  const open = async (pathname, { page = false, headers = {} } = {}) => {
    let answer;
    const waiting = [];
    listeners.fetch({
      request: { method: 'GET', url: `https://zalea.test${pathname}`, mode: page ? 'navigate' : 'no-cors', headers: new Headers(headers) },
      respondWith: (promise) => (answer = promise),
      waitUntil: (promise) => waiting.push(promise),
    });
    const response = await answer;
    const text = await response.text();
    await Promise.all(waiting);
    return { status: response.status, text };
  };
  return { open, store };
}

const online = (text) => async () => Object.defineProperty(new Response(text), 'type', { value: 'basic' });
const offline = async () => {
  throw new TypeError('Failed to fetch');
};
const dropsHalfway = async () => {
  let sent = false;
  const body = new ReadableStream({
    pull(controller) {
      if (sent) controller.error(new TypeError('network error'));
      else controller.enqueue(new TextEncoder().encode('half'));
      sent = true;
    },
  });
  return Object.defineProperty(new Response(body), 'type', { value: 'basic' });
};
const game = '/games/kurikulum';
const kinds = [
  ['page', game, { page: true }],
  ['in-app page change', game, { headers: { RSC: '1' } }],
  ['game code', '/_next/static/chunks/a.js', {}],
  ['picture', '/games/app/icon-192.png', {}],
  ['sound', '/audio/a.wav', { headers: { range: 'bytes=0-' } }],
];

for (const storage of ['ok', 'full', 'broken']) {
  test(`online with storage ${storage}: everything that arrives is shown`, async () => {
    for (const [name, url, options] of kinds) {
      const result = await phone({ storage, fetch: online('fresh') }).open(url, options);
      assert.deepEqual(result, { status: 200, text: 'fresh' }, name);
    }
  });
}

test('with working storage, an opened page is saved and opens offline', async () => {
  const first = phone({ fetch: online('fresh') });
  await first.open(game, { page: true });
  assert.ok(first.store.has(game));
  const later = phone({ saved: Object.fromEntries(first.store), fetch: offline });
  assert.deepEqual(await later.open(game, { page: true }), { status: 200, text: 'fresh' });
});

test('really offline with nothing saved still shows the offline page', async () => {
  for (const storage of ['ok', 'full', 'broken']) {
    const result = await phone({ storage, fetch: offline }).open(game, { page: true });
    assert.equal(result.status, 503, storage);
    assert.match(result.text, /You're offline/);
  }
});

test('a connection that drops halfway never shows half a page', async () => {
  const saved = { [game]: new Response('saved') };
  assert.deepEqual(await phone({ saved, fetch: dropsHalfway }).open(game, { page: true }), { status: 200, text: 'saved' });
  assert.equal((await phone({ fetch: dropsHalfway }).open(game, { page: true })).status, 503);
});

test('the Kurikulum screen keeps its own tile spacing, apart from the app home tiles', () => {
  const css = readFileSync(path.join(root, 'components/games/kurikulum/kurikulum-home.css'), 'utf8');
  assert.match(css, /\.zgk-worlds \.zgp-tile \{[^}]*padding: 18px/);
});
