import test from 'node:test';
import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { createRequire } from 'node:module';
import { mkdtempSync, readFileSync, readdirSync, rmSync } from 'node:fs';
import { join } from 'node:path';
import { tmpdir } from 'node:os';
import { spawnSync } from 'node:child_process';

const out = mkdtempSync(join(tmpdir(), 'zalea-desk-'));
const compiled = spawnSync(process.execPath, ['node_modules/typescript/bin/tsc', 'lib/learning/front-desk.ts', '--module', 'commonjs', '--moduleResolution', 'node', '--target', 'es2022', '--skipLibCheck', '--resolveJsonModule', '--esModuleInterop', '--outDir', out, '--rootDir', 'lib/learning'], { encoding: 'utf8' });
if (compiled.status) throw Error(compiled.stdout + compiled.stderr);
const require = createRequire(import.meta.url);
const b = require(join(out, 'front-desk.js')), wh = require(join(out, 'wobbly-hotel.js'));
test.after(() => rmSync(out, { recursive: true, force: true }));
function seeded(seed) { let s = seed >>> 0; return () => ((s = (s * 1664525 + 1013904223) >>> 0) / 2 ** 32); }
function memory() { const d = new Map(); return { getItem: (k) => d.get(k) ?? null, setItem: (k, v) => d.set(k, v) }; }

test('days at the desk are fair for many seeds', () => {
  const seen = new Set();
  for (let seed = 1; seed <= 1500; seed++) {
    const day = b.createDeskDay(seeded(seed * 7919), 'bear');
    assert.deepEqual(day.map((r) => r.kind), ['polite', 'polite', 'polite', 'polite', 'me', 'me', 'me', 'ask', 'ask', 'ask', 'help']);
    assert.notEqual(day[0].guest, 'bear');
    assert.equal(new Set(day.filter((r) => r.talk).map((r) => r.talk.id)).size, 7, 'nothing is asked twice');
    assert.equal(new Set(day.filter((r) => r.kind === 'ask').map((r) => r.guest)).size, 1);
    for (const r of day) {
      const note = JSON.stringify(r);
      assert.equal(new Set(r.choices).size, 3, note); assert.ok(r.choices.includes(r.answer), note);
      // Answers to “for breakfast” and “do you like” are too alike for one to be the wrong choice for the other.
      if (['tuppy-food', 'tuppy-breakfast'].includes(r.answer)) assert.ok(!(r.choices.includes('tuppy-food') && r.choices.includes('tuppy-breakfast')), note);
      if (r.kind === 'help') assert.equal(r.choices.filter((c) => ['say-understand', 'say-again'].includes(c)).length, 1, note);
      assert.ok(b.winClips(r).every(Boolean), note);
      if (r.talk) assert.ok(b.openingClip(r), note);
      seen.add(r.answer);
    }
  }
  assert.deepEqual([...seen].sort(), Object.keys(b.says).sort(), 'every phrase gets its turn');
});

test('every line has a clip that says it, and the files match the list', () => {
  const byId = Object.fromEntries(b.clips.map((c) => [c.id, c]));
  assert.deepEqual(Object.keys(byId).sort(), Object.keys(b.clipTexts).sort());
  for (const [id, text] of Object.entries(b.clipTexts)) {
    assert.equal(byId[id].text, text, id);
    assert.equal(createHash('sha256').update(readFileSync(`public${byId[id].path}`)).digest('hex'), byId[id].sha256, id);
    assert.ok(byId[id].duration > 0.4 && byId[id].duration < 6, `${id} lasts ${byId[id].duration}s`);
  }
  assert.equal(readdirSync('public/audio/front-desk').filter((f) => f.endsWith('.wav')).length, Object.keys(b.clipTexts).length);
});

test('Front Desk never uses the microphone', () => {
  assert.doesNotMatch(readFileSync('components/learning/wobbly-hotel/front-desk-game.tsx', 'utf8'), /getUserMedia|MediaRecorder|SpeechRecognition/);
});

test('Front Desk keeps its own progress and leaves the other rooms as they were', () => {
  const store = memory();
  // Saved before Front Desk opened.
  store.setItem(wh.HOTEL_STORAGE_KEY, '{"version":1,"keys":["service","breakfast"],"shifts":4,"bestStars":3,"lastGuest":"bird","service":{"words":{"correct":4,"tries":5}},"breakfast":{"visits":2,"bestStars":2,"segments":{"menu":{"correct":3,"tries":4}}}}');
  const one = { correct: 1, tries: 1 };
  const p = wh.recordDesk({ stars: 3, lastGuest: 'tiger', segments: { polite: { correct: 3, tries: 4 }, me: one, ask: one, help: one } }, store);
  assert.deepEqual(p.keys, ['service', 'desk', 'breakfast']); assert.equal(p.shifts, 4);
  assert.equal(p.breakfast.visits, 2); assert.deepEqual(p.breakfast.segments.menu, { correct: 3, tries: 4 });
  assert.equal(p.desk.visits, 1); assert.deepEqual(p.desk.segments.polite, { correct: 3, tries: 4 });
  assert.deepEqual(wh.readHotelProgress(store), p); assert.deepEqual(wh.hotelTotals(p), { visits: 7, stars: 8 });
});
