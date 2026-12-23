import test from 'node:test';
import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { createRequire } from 'node:module';
import { mkdtempSync, readFileSync, readdirSync, rmSync } from 'node:fs';
import { join } from 'node:path';
import { tmpdir } from 'node:os';
import { spawnSync } from 'node:child_process';

const out = mkdtempSync(join(tmpdir(), 'zalea-hotel-'));
const compiled = spawnSync(process.execPath, ['node_modules/typescript/bin/tsc', 'lib/learning/wobbly-hotel.ts', '--module', 'commonjs', '--moduleResolution', 'node', '--target', 'es2022', '--skipLibCheck', '--resolveJsonModule', '--esModuleInterop', '--outDir', out, '--rootDir', 'lib/learning'], { encoding: 'utf8' });
if (compiled.status) throw Error(compiled.stdout + compiled.stderr);
const wh = createRequire(import.meta.url)(join(out, 'wobbly-hotel.js'));
test.after(() => rmSync(out, { recursive: true, force: true }));

function seeded(seed) { let s = seed >>> 0; return () => ((s = (s * 1664525 + 1013904223) >>> 0) / 2 ** 32); }
function memory() { const m = new Map(); return { getItem: (k) => (m.has(k) ? m.get(k) : null), setItem: (k, v) => m.set(k, String(v)) }; }

test('six rooms follow the areas of the document and all are open', () => {
  assert.deepEqual(wh.rooms.map((r) => [r.name, r.area]), [['Room Service', '1.0 Listening Skill'], ['Front Desk', '2.0 Speaking Skill'], ['Breakfast Room', '3.0 Reading Skill'], ['Post Room', '4.0 Writing Skill'], ['Music Room', 'Language Arts'], ['Lost and Found', 'Language Awareness']]);
  assert.deepEqual(wh.rooms.map((r) => r.route), ['room-service', 'front-desk', 'breakfast-room', 'post-room', 'music-room', 'lost-and-found'].map((r) => '/learning/malaysia/curriculum/primary/tahun-1/bahasa-inggeris/' + r));
  assert.deepEqual([...wh.hotelRoutes], [wh.hotelPath, wh.roomServicePath, wh.frontDeskPath, wh.breakfastRoomPath, wh.postRoomPath, wh.musicRoomPath, wh.lostAndFoundPath]);
  assert.deepEqual(wh.serviceStandards, ['1.2.1', '1.3.1', '1.2.2', '1.2.3']);
});

test('requests are correct English and unique', () => {
  assert.equal(new Set(wh.calls.map((c) => c.id)).size, wh.calls.length);
  assert.equal(new Set(wh.calls.map((c) => c.text)).size, wh.calls.length);
  for (const c of wh.calls) {
    const article = c.text.match(/^(An?) (\w)/);
    if (article) assert.equal(article[1], 'aeiou'.includes(article[2]) ? 'An' : 'A', c.text);
    assert.equal(!!c.fixture, c.kind === 'action', c.id);
  }
});

test('every request and reply has a clip that says it, and the files match the list', () => {
  const byId = Object.fromEntries(wh.clips.map((c) => [c.id, c]));
  const wanted = [...wh.calls.map((c) => [c.id, c.text]), ...Object.entries(wh.replies).map(([id, text]) => [`reply-${id}`, text])];
  assert.deepEqual(wh.clips.map((c) => c.id).sort(), wanted.map(([id]) => id).sort());
  for (const [id, text] of wanted) {
    assert.equal(byId[id].text, text, id);
    const file = readFileSync(`public${byId[id].path}`);
    assert.equal(createHash('sha256').update(file).digest('hex'), byId[id].sha256, id);
    assert.ok(byId[id].duration > 0.4 && byId[id].duration < 6, `${id} lasts ${byId[id].duration}s`);
  }
  assert.equal(readdirSync('public/audio/room-service').filter((f) => f.endsWith('.wav')).length, wanted.length);
});

test('shifts are well formed for many seeds', () => {
  for (let seed = 1; seed <= 400; seed++) {
    const shift = wh.createShift(seeded(seed), 'bear');
    assert.equal(shift.length, wh.GUESTS_PER_SHIFT);
    assert.equal(new Set(shift.map((v) => v.guest)).size, shift.length);
    assert.notEqual(shift[0].guest, 'bear');
    const ids = shift.flatMap((v) => v.requests.map((r) => r.call.id));
    assert.equal(ids.length, wh.GUESTS_PER_SHIFT * wh.REQUESTS_PER_GUEST);
    assert.equal(new Set(ids).size, ids.length);
    for (const { call, tray } of shift.flatMap((v) => v.requests)) {
      if (call.kind === 'action') { assert.equal(tray.length, 0); assert.ok(wh.isRight(call, call.fixture)); continue; }
      assert.equal(tray.length, 4, call.id);
      assert.equal(new Set(tray.map(wh.itemKey)).size, 4, call.id);
      assert.equal(tray.filter((i) => wh.isRight(call, i)).length, 1, call.id);
      if (call.kind === 'colour') for (const i of tray) assert.ok(wh.colourKinds.includes(i.kind), i.kind);
      // Without a number or a colour in the request, no two things on the tray may share a name.
      if (call.kind === 'bring' || call.kind === 'question') assert.equal(new Set(tray.map((i) => i.kind)).size, 4, call.id);
    }
  }
});

test('stars and answers', () => {
  assert.deepEqual([0, 1, 3, 4].map(wh.shiftStars), [3, 2, 2, 1]);
  const call = wh.calls.find((c) => c.id === 'action-window');
  assert.ok(wh.isRight(call, 'window')); assert.ok(!wh.isRight(call, 'lamp'));
});

test('progress gives the key and survives bad data', () => {
  const store = memory();
  const segments = { words: { correct: 4, tries: 5 }, instructions: { correct: 2, tries: 2 }, questions: { correct: 1, tries: 2 } };
  wh.recordShift({ stars: 2, lastGuest: 'tiger', segments }, store);
  const p = wh.recordShift({ stars: 1, lastGuest: 'bird', segments }, store);
  assert.deepEqual(p.keys, ['service']); assert.equal(p.shifts, 2); assert.equal(p.bestStars, 2); assert.equal(p.lastGuest, 'bird');
  assert.deepEqual(wh.readHotelProgress(store).service.words, { correct: 8, tries: 10 });
  assert.deepEqual(wh.parseHotelProgress('{"version":1,"keys":["x","service"],"shifts":-1,"bestStars":9,"service":{"words":{"correct":5,"tries":2}}}'), { ...wh.emptyHotelProgress(), keys: ['service'] });
  store.setItem(wh.HOTEL_STORAGE_KEY, 'not json');
  assert.deepEqual(wh.readHotelProgress(store), wh.emptyHotelProgress());
});

test('the world is in the sitemap, on the train map and in the app', () => {
  assert.match(readFileSync('app/sitemap.ts', 'utf8'), /\.\.\.hotelRoutes\.map/);
  assert.match(readFileSync('components/learning/laluan/train-map.tsx', 'utf8'), /bi: \{ played: h\.visits > 0/);
  const home = readFileSync('components/games/kurikulum/kurikulum-home.tsx', 'utf8');
  assert.equal(home.match(/^ {2}bi: /gm).length, 2);
});
