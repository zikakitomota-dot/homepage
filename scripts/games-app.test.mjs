import assert from 'node:assert/strict';
import { readdirSync, readFileSync, statSync } from 'node:fs';
import path from 'node:path';
import test from 'node:test';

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
