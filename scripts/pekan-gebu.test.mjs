import test from 'node:test';
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
import { mkdtempSync, readFileSync, rmSync } from 'node:fs';
import { join } from 'node:path';
import { tmpdir } from 'node:os';
import { spawnSync } from 'node:child_process';

const out = mkdtempSync(join(tmpdir(), 'zalea-gebu-'));
const compiled = spawnSync(process.execPath, ['node_modules/typescript/bin/tsc', 'lib/learning/gebu-days.ts', '--module', 'commonjs', '--moduleResolution', 'node', '--target', 'es2022', '--skipLibCheck', '--outDir', out, '--rootDir', 'lib/learning'], { encoding: 'utf8' });
if (compiled.status) throw Error(compiled.stdout + compiled.stderr);
const pg = createRequire(import.meta.url)(join(out, 'pekan-gebu.js'));
const days = createRequire(import.meta.url)(join(out, 'gebu-days.js'));
test.after(() => rmSync(out, { recursive: true, force: true }));

function seeded(seed) { let s = seed >>> 0; return () => ((s = (s * 1664525 + 1013904223) >>> 0) / 2 ** 32); }
function memory() { const m = new Map(); return { getItem: (k) => (m.has(k) ? m.get(k) : null), setItem: (k, v) => m.set(k, String(v)) }; }
const art = readFileSync('components/learning/pekan-gebu/art.tsx', 'utf8');
const base = '/learning/malaysia/curriculum/primary/tahun-1/pendidikan-moral';

test('five places follow the five Bidang Pembelajaran of the KP2027 document, and all are open', () => {
  assert.deepEqual(pg.places.map((p) => [p.code, p.area]), [['1.0', 'Pembentukan Diri'], ['2.0', 'Keluarga Saya'], ['3.0', 'Hubungan Saya dengan Sekolah'], ['4.0', 'Kemoralan Sosial'], ['5.0', 'Negaraku Malaysia']]);
  assert.deepEqual([...pg.gebuRoutes], [base, ...['/kedai-cermin', '/rumah-sarung-tangan', '/sekolah-topi', '/taman-pompom', '/dataran-perca'].map((x) => base + x)]);
  assert.deepEqual(pg.stops.map((s) => s.code), ['3.1', '3.2', '3.3', '3.4']);
  assert.deepEqual(pg.sekolahStandards, ['3.1.1', '3.1.2', '3.2.1', '3.2.2', '3.3.1', '3.3.2', '3.4.1', '3.4.2']);
});

test('every situation has a fair choice, a gentle "what happens next" and its own drawings', () => {
  assert.equal(new Set(pg.situations.map((s) => s.id)).size, pg.situations.length);
  for (const stop of pg.stops) assert.equal(pg.situations.filter((s) => s.stop === stop.id).length, 2, stop.id);
  for (const s of pg.situations) {
    assert.ok(art.includes(`case '${s.id}':`), s.id);
    assert.equal(s.choices.length, 3, s.id);
    assert.ok(s.choices.some((c) => c.good) && s.choices.some((c) => !c.good), s.id);
    for (const c of s.choices) {
      assert.ok(art.includes(`case '${s.id}-${c.id}':`), `${s.id}-${c.id}`);
      // Each choice changes the picture; the fall-through case is only ever the start.
      assert.ok(c.next.length > 0 && c.next.length <= 60, c.next);
    }
  }
});

test('the words stay kind, short and free of religious teaching', () => {
  const words = [...pg.situations.flatMap((s) => [s.text, ...s.choices.flatMap((c) => [c.text, c.next])]), ...Object.values(pg.tapScenes).flatMap((s) => [s.ask, s.end, ...s.spots.flatMap((x) => [x.name, x.done ?? '', x.leave ?? ''])]), ...pg.realMissions, ...pg.feelings.map((f) => f.reply), ...pg.signs.map((s) => s.done), ...pg.stops.map((s) => s.feel)];
  for (const w of words) assert.doesNotMatch(w, /salah|bodoh|jahat|nakal|malas|teruk|dosa|pahala|tuhan|agama|seret/i, w);
});

test('school days are well formed for many seeds, and the next day brings the other situations', () => {
  for (let seed = 1; seed <= 300; seed++) {
    const rand = seeded(seed), day = pg.createDay(rand), again = pg.createDay(rand, day.situations.map((s) => s.id));
    for (const d of [day, again]) {
      assert.deepEqual(d.situations.map((s) => s.stop), pg.stops.map((s) => s.id));
      for (const s of d.situations) assert.deepEqual(s.choices.map((c) => c.id).sort(), pg.situations.find((x) => x.id === s.id).choices.map((c) => c.id).sort());
      assert.equal(new Set(d.people).size, pg.GREETS);
      assert.deepEqual(d.signs.map((s) => s.place).sort(), pg.signs.map((s) => s.id).sort());
      for (const s of d.signs) { assert.equal(new Set(s.options).size, 3); assert.ok(s.options.includes(s.place)); }
      assert.ok(pg.realMissions.includes(d.mission));
    }
    assert.equal(again.situations.some((s) => day.situations.some((x) => x.id === s.id)), false);
  }
});

test('things to tap: each is either cared for or left alone, drawn, inside the room and clear of the others', () => {
  for (const scene of Object.values(pg.tapScenes)) {
    assert.equal(pg.careSpots(scene).length, 4);
    for (const s of scene.spots) {
      assert.equal(!!s.done, !s.leave, s.id);
      assert.ok(art.includes(`case '${s.id}':`), s.id);
      assert.ok(s.x >= 0 && s.x <= 79 && s.y >= 0 && s.y <= 79, s.id);
      // A spot is up to 21% wide on phones.
      for (const o of scene.spots) if (o !== s) assert.ok(Math.abs(o.x - s.x) >= 21 || Math.abs(o.y - s.y) >= 21, `${s.id} covers ${o.id}`);
    }
  }
});

test('stars never drop below one', () => assert.deepEqual([0, 1, 4, 5, 50].map(pg.dayStars), [3, 2, 2, 1, 1]));

test('progress sews on the button and survives bad data', () => {
  const store = memory();
  const segments = { jaga: { correct: 1, tries: 2 }, bersih: { correct: 2, tries: 2 }, hormat: { correct: 2, tries: 2 }, peraturan: { correct: 3, tries: 4 } };
  pg.recordDay({ stars: 3, situations: ['paip', 'cat', 'tanya', 'loceng'], segments }, store);
  const p = pg.recordDay({ stars: 1, situations: ['kerusi', 'pisang', 'kantin', 'beratur'], segments }, store);
  assert.deepEqual(p.buttons, ['sekolah']);
  assert.deepEqual([p.sekolah.visits, p.sekolah.bestStars, p.sekolah.segments.peraturan], [2, 3, { correct: 6, tries: 8 }]);
  assert.deepEqual(pg.readGebuProgress(store).sekolah.last.sort(), ['beratur', 'kantin', 'kerusi', 'pisang']);
  assert.deepEqual(pg.gebuTotals(p), { visits: 2, stars: 3 });
  assert.deepEqual(pg.parseGebuProgress('{"version":1,"buttons":["x"],"sekolah":{"visits":-1,"bestStars":9,"last":["y"],"segments":{"jaga":{"correct":5,"tries":2}}}}'), pg.emptyGebuProgress());
  store.setItem(pg.GEBU_STORAGE_KEY, 'not json');
  assert.deepEqual(pg.readGebuProgress(store), pg.emptyGebuProgress());
});

test('the world is in the sitemap, on the train map, in the activity list and in the app', () => {
  assert.match(readFileSync('app/sitemap.ts', 'utf8'), /\.\.\.gebuRoutes\.map/);
  assert.match(readFileSync('components/learning/laluan/train-map.tsx', 'utf8'), /pm: \{ played: g\.visits > 0/);
  assert.match(readFileSync('components/learning/curriculum-pages.tsx', 'utf8'), /world:'Pekan Gebu',items:gebuPlaces\.map/);
  assert.equal(readFileSync('components/games/kurikulum/kurikulum-home.tsx', 'utf8').match(/^ {2}pm: /gm).length, 2);
});

test('alignment is labelled provisional on every page, and no ministry document is in the repo', () => {
  const pages = readFileSync('components/learning/pekan-gebu/gebu-pages.tsx', 'utf8');
  assert.equal(pages.match(/\{provisional\}/g).length, 3);
  assert.equal(pages.match(/\{disclaimer\(/g).length, 3);
  assert.equal(spawnSync('git', ['ls-files', '*.pdf'], { encoding: 'utf8' }).stdout.match(/DK PENDIDIKAN MORAL/), null);
});

// ---- The other four places (gebu-days.ts)
const dayArt = readFileSync('components/learning/pekan-gebu/day-art.tsx', 'utf8');
const dayPlaces = Object.values(days.dayPlaces);
const drawn = (id) => dayArt.includes(`case '${id}':`) || /'(moli|kiki|tam|wawa|ibu|ayah|kakak|adik|nenek)'/.test(`'${id}'`);
const rounds = (t) => (t.kind === 'match' ? t.rounds : t.kind === 'gather' ? t.quiz ?? [] : []);

test('each day follows its Subbidang in order, and its codes match the document', () => {
  assert.deepEqual(dayPlaces.map((p) => p.stops.map((s) => s.code).join()), ['1.1,1.2,1.3,1.4', '2.1,2.2,2.3,2.4', '4.1,4.2,4.3', '5.1,5.2,5.3,5.4']);
  for (const p of dayPlaces) {
    assert.equal(p.route, pg.places.find((x) => x.id === p.id).route);
    assert.equal(p.name, pg.places.find((x) => x.id === p.id).name);
    assert.deepEqual(p.stops.map((s) => s.id), [...pg.dayStops[p.id]]);
    for (const s of p.stops) assert.deepEqual([...s.standards, s.real], [1, 2, 3].map((n) => `${s.code}.${n}`));
  }
});

test('every day situation has fair choices, a drawing for each picture it names, and two per stop', () => {
  const ids = dayPlaces.flatMap((p) => p.situations.map((s) => p.id + s.id));
  assert.equal(new Set(ids).size, ids.length);
  for (const p of dayPlaces) {
    for (const stop of p.stops) assert.equal(p.situations.filter((s) => s.stop === stop.id).length, 2, stop.id);
    for (const s of p.situations) {
      assert.match(s.id, /^[a-z]{1,20}$/); // the shape the saved progress accepts
      assert.equal(new Set(s.choices.map((c) => c.id)).size, 3, s.id);
      assert.ok(s.choices.some((c) => c.good) && s.choices.some((c) => !c.good), s.id);
      for (const pic of [s.pic, ...s.choices.flatMap((c) => [c.pic, c.show ?? c.pic])]) assert.ok(drawn(pic), `${s.id}: ${pic}`);
      for (const c of s.choices) assert.ok(c.next.length > 0 && c.next.length <= 60, c.next);
    }
  }
});

test('every task can be finished: answers are on offer, drawn and never doubled', () => {
  for (const { task, id } of dayPlaces.flatMap((p) => p.stops)) {
    for (const r of rounds(task)) {
      assert.equal(r.options.filter((o) => o.id === r.answer).length, 1, r.line);
      assert.equal(new Set(r.options.map((o) => o.text)).size, r.options.length, r.line);
      for (const o of [...r.options, r]) assert.ok(drawn(o.pic), `${r.line}: ${o.pic}`);
    }
    for (const o of [...(task.steps ?? []), ...(task.cards ?? []), ...(task.goods ?? []), ...(task.jobs ?? []), ...(task.options ?? []), ...(task.likes ?? [])]) assert.ok(drawn(o.pic), `${id}: ${o.pic}`);
    if (task.kind === 'share') assert.equal(task.jobs.length, task.people.length);
  }
});

test('the canteen accepts food and drink only, inside the money', () => {
  const shop = days.dayPlaces.cermin.stops.find((s) => s.id === 'belanja').task;
  const fine = [];
  for (let bits = 0; bits < 16; bits++) {
    const basket = shop.goods.filter((_, n) => bits & (1 << n));
    if (basket.reduce((n, g) => n + g.price, 0) <= shop.money && days.checkBasket(shop, basket.map((g) => g.id)) === null) fine.push(basket.map((g) => g.id).join('+'));
  }
  assert.deepEqual(fine, ['nasi+air']);
  assert.equal(shop.money - 3, 1); // "Baki RM1"
});

test('days out are well formed for many seeds, and the next one brings the other situations', () => {
  for (const p of dayPlaces) for (let seed = 1; seed <= 100; seed++) {
    const rand = seeded(seed), a = days.createOuting(p, rand), b = days.createOuting(p, rand, a.situations.map((s) => s.id));
    for (const d of [a, b]) {
      assert.deepEqual(d.situations.map((s) => s.stop), p.stops.map((s) => s.id));
      assert.deepEqual(d.tasks.map((t) => t.kind), p.stops.map((s) => s.task.kind));
      assert.ok(p.missions.includes(d.mission));
    }
    assert.equal(b.situations.some((s) => a.situations.some((x) => x.id === s.id)), false);
    for (const s of p.stops) if (s.task.kind === 'order') assert.notDeepEqual(days.mixSteps(s.task.steps, rand).map((x) => x.id), s.task.steps.map((x) => x.id));
  }
});

test('the days stay kind, name no religion at home, and never scold', () => {
  const text = (p) => JSON.stringify([p.hello, p.line, p.win, p.missions, p.situations, p.stops.map((s) => [s.feel, s.task])]);
  for (const p of dayPlaces) assert.doesNotMatch(text(p), /salah|bodoh|jahat|nakal|malas|teruk|dosa|pahala|tuhan|seret/i, p.id);
  for (const p of dayPlaces.filter((x) => x.id !== 'dataran')) assert.doesNotMatch(text(p), /agama|islam|hindu|buddha|kristian|sikh|masjid|gereja|kuil|tokong/i, p.id);
});

test('day progress sews its own button, keeps the school day, and reads old saves', () => {
  const store = memory();
  store.setItem(pg.GEBU_STORAGE_KEY, JSON.stringify({ version: 1, buttons: ['sekolah'], sekolah: { visits: 2, bestStars: 2, last: ['paip'], segments: { jaga: { correct: 1, tries: 2 } } } })); // saved before the other places opened
  const segments = Object.fromEntries(pg.dayStops.taman.map((s) => [s, { correct: 1, tries: 2 }]));
  const p = pg.recordOuting('taman', { stars: 3, situations: ['buaian', 'kucing', 'tablet'], segments }, store);
  assert.deepEqual(p.buttons, ['sekolah', 'taman']);
  assert.deepEqual([p.sekolah.visits, p.days.taman.visits, p.days.taman.bestStars, p.days.rumah.visits], [2, 1, 3, 0]);
  assert.deepEqual(pg.readGebuProgress(store).days.taman, { visits: 1, bestStars: 3, last: ['buaian', 'kucing', 'tablet'], segments });
  assert.deepEqual(pg.gebuTotals(p), { visits: 3, stars: 3 });
});
