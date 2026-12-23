import test from 'node:test';
import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { createRequire } from 'node:module';
import { mkdtempSync, readFileSync, readdirSync, rmSync } from 'node:fs';
import { join } from 'node:path';
import { tmpdir } from 'node:os';
import { spawnSync } from 'node:child_process';

const out = mkdtempSync(join(tmpdir(), 'zalea-breakfast-'));
const compiled = spawnSync(process.execPath, ['node_modules/typescript/bin/tsc', 'lib/learning/breakfast-room.ts', '--module', 'commonjs', '--moduleResolution', 'node', '--target', 'es2022', '--skipLibCheck', '--resolveJsonModule', '--esModuleInterop', '--outDir', out, '--rootDir', 'lib/learning'], { encoding: 'utf8' });
if (compiled.status) throw Error(compiled.stdout + compiled.stderr);
const require = createRequire(import.meta.url);
const b = require(join(out, 'breakfast-room.js')), wh = require(join(out, 'wobbly-hotel.js'));
test.after(() => rmSync(out, { recursive: true, force: true }));
function seeded(seed) { let s = seed >>> 0; return () => ((s = (s * 1664525 + 1013904223) >>> 0) / 2 ** 32); }
function memory() { const d = new Map(); return { getItem: (k) => d.get(k) ?? null, setItem: (k, v) => d.set(k, v) }; }

test('words have the shape the curriculum asks for', () => {
  for (const w of b.cvcWords) assert.match(w, /^[^aeiou][aeiou][^aeiou]$/, w);
  for (const w of b.ccvcWords) assert.match(w, /^[^aeiou]{2}[aeiou][^aeiou]$/, w);
  // Each tile is used once, so a word may not repeat a letter.
  for (const w of b.words) assert.equal(new Set(w).size, w.length, w);
  for (const o of b.orders) {
    for (const x of o.wants) assert.ok(o.text.toLowerCase().includes(x), o.id);
    for (const [, article, first] of o.text.matchAll(/\b(an?) (\w)/gi)) assert.equal(article.toLowerCase(), 'aeiou'.includes(first) ? 'an' : 'a', o.text);
  }
});

test('mornings are fair for many seeds', () => {
  for (let seed = 1; seed <= 1500; seed++) {
    const { menu, rounds } = b.createMorning(seeded(seed * 7919), 'bear');
    assert.deepEqual(rounds.map((r) => r.kind), ['spell', 'spell', 'spell', 'spell', 'order', 'order', 'order', 'menu', 'menu', 'menu', 'menu']);
    assert.equal(new Set(rounds.map(b.clipId)).size, rounds.length, 'nothing is asked twice');
    assert.notEqual(rounds[4].guest, 'bear');
    assert.equal(new Set(menu.items.map((x) => x.price)).size, 5); assert.ok(menu.items.every((x) => x.price >= 1 && x.price <= 5));
    for (const r of rounds) {
      const note = JSON.stringify(r);
      if (r.kind === 'spell') {
        const needed = [...r.word].filter((_, i) => !r.given[i]);
        assert.equal(new Set(r.tiles).size, r.tiles.length, note); assert.equal(r.tiles.length, needed.length + 2, note);
        assert.ok(needed.every((l) => r.tiles.includes(l)), note);
        assert.ok(!(r.word.includes('c') && r.tiles.includes('k')), note);
        if (needed.length > 1) assert.ok(!r.tiles.join('').startsWith(r.word), note);
      } else if (r.kind === 'order') { assert.equal(new Set(r.tray).size, 5, note); assert.ok(r.order.wants.every((x) => r.tray.includes(x)), note);
      } else if (r.ask === 'time') { assert.equal(r.answer, menu.opens); assert.equal(new Set(r.choices).size, 3); assert.ok(r.choices.includes(r.answer));
      } else if (r.ask === 'price') { assert.equal(r.answer, menu.items.find((x) => x.food === r.food).price); assert.equal(new Set(r.choices).size, 3); assert.ok(r.choices.includes(r.answer));
      } else assert.equal(menu.items.find((x) => x.price === r.price).food, r.answer);
      if (r.kind === 'menu') assert.equal(b.menuQuestion(r), b.clipTexts[b.clipId(r)]);
    }
  }
});

test('every word, order and question has a clip that says it, and the files match the list', () => {
  const byId = Object.fromEntries(b.clips.map((c) => [c.id, c]));
  assert.deepEqual(Object.keys(byId).sort(), Object.keys(b.clipTexts).sort());
  for (const [id, text] of Object.entries(b.clipTexts)) {
    assert.equal(byId[id].text, text, id);
    assert.equal(createHash('sha256').update(readFileSync(`public${byId[id].path}`)).digest('hex'), byId[id].sha256, id);
    assert.ok(byId[id].duration > 0.4 && byId[id].duration < 6, `${id} lasts ${byId[id].duration}s`);
  }
  assert.equal(readdirSync('public/audio/breakfast-room').filter((f) => f.endsWith('.wav')).length, Object.keys(b.clipTexts).length);
});

test('Breakfast Room keeps its own progress and leaves Room Service as it was', () => {
  const store = memory();
  // Saved before Breakfast Room opened.
  store.setItem(wh.HOTEL_STORAGE_KEY, '{"version":1,"keys":["service"],"shifts":4,"bestStars":3,"lastGuest":"bird","service":{"words":{"correct":4,"tries":5}}}');
  const segments = { words: { correct: 3, tries: 4 }, orders: { correct: 3, tries: 3 }, menu: { correct: 4, tries: 4 } };
  wh.recordBreakfast({ stars: 2, lastGuest: 'tiger', segments }, store);
  const p = wh.recordBreakfast({ stars: 1, lastGuest: 'bear', segments }, store);
  assert.deepEqual(p.keys, ['service', 'breakfast']); assert.equal(p.shifts, 4); assert.equal(p.bestStars, 3);
  assert.deepEqual(p.service.words, { correct: 4, tries: 5 });
  assert.equal(p.breakfast.visits, 2); assert.equal(p.breakfast.bestStars, 2); assert.deepEqual(p.breakfast.segments.words, { correct: 6, tries: 8 });
  assert.deepEqual(wh.readHotelProgress(store), p);
  assert.deepEqual(wh.hotelTotals(p), { visits: 6, stars: 5 });
  assert.equal(wh.roomReport('post', p).visits, 0); assert.equal(wh.roomReport('breakfast', p).visits, 2);
});
