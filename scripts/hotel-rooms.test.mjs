// Post Room, Music Room and Lost and Found: the last three rooms of The Wobbly Hotel.
import test from 'node:test';
import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { createRequire } from 'node:module';
import { existsSync, mkdtempSync, readFileSync, readdirSync, rmSync } from 'node:fs';
import { join } from 'node:path';
import { tmpdir } from 'node:os';
import { spawnSync } from 'node:child_process';

const out = mkdtempSync(join(tmpdir(), 'zalea-hotel-rooms-'));
const compiled = spawnSync(process.execPath, ['node_modules/typescript/bin/tsc', 'lib/learning/post-room.ts', 'lib/learning/music-room.ts', 'lib/learning/lost-and-found.ts', '--module', 'commonjs', '--moduleResolution', 'node', '--target', 'es2022', '--skipLibCheck', '--resolveJsonModule', '--esModuleInterop', '--outDir', out, '--rootDir', 'lib'], { encoding: 'utf8' });
if (compiled.status) throw Error(compiled.stdout + compiled.stderr);
const load = (name) => createRequire(import.meta.url)(join(out, 'learning', name + '.js'));
const post = load('post-room'), music = load('music-room'), lost = load('lost-and-found'), wh = load('wobbly-hotel');
test.after(() => rmSync(out, { recursive: true, force: true }));
function seeded(seed) { let s = seed >>> 0; return () => ((s = (s * 1664525 + 1013904223) >>> 0) / 2 ** 32); }
function memory() { const d = new Map(); return { getItem: (k) => d.get(k) ?? null, setItem: (k, v) => d.set(k, v) }; }
const SEEDS = 600;

test('Post Room days are fair for many seeds', () => {
  const seen = new Set();
  for (let seed = 1; seed <= SEEDS; seed++) {
    const day = post.createPostDay(seeded(seed * 7919));
    assert.deepEqual(day.map((r) => r.kind), ['letters', 'letters', 'letters', 'names', 'names', 'spelling', 'spelling', 'spelling', 'messages', 'messages', 'me']);
    const traced = day.slice(0, 3).map((r) => r.letter);
    assert.equal(new Set(traced.map((l) => l.toLowerCase())).size, 3); assert.equal(traced.filter(post.isCapital).length, 1);
    for (const r of day) {
      const note = JSON.stringify(r);
      if (r.kind === 'spelling') {
        assert.equal(r.keys.length, 8, note); assert.equal(new Set(r.keys).size, 8, note);
        assert.ok([...r.typed.word].every((l) => r.keys.includes(l)), note); seen.add(r.typed.word);
      } else if (r.kind === 'messages') {
        assert.deepEqual([...r.strips].sort(), post.strips(r.message).sort(), note);
        assert.notEqual(r.strips.join(' '), r.message.text); assert.equal(new Set(r.strips).size, r.strips.length, note);
      }
    }
    assert.notEqual(day[5].typed.word, day[6].typed.word); assert.notEqual(day[8].message.id, day[9].message.id);
  }
  assert.equal(seen.size, post.typedWords.length);
});

test('only names get capitals on an envelope', () => {
  for (const e of post.envelopes) {
    const text = post.envelopeLines(e).map((l) => l.words.map((w) => w.map((s) => (s.capital ? s.letter.toUpperCase() : s.letter)).join('')).join(' '));
    assert.match(text[1], /^[A-Z][a-z]+$/); assert.ok(!/\b(My|Friend|Cat)\b/.test(text[0]), text[0]);
    assert.match(text[0], /(^|my friend |my cat )[A-Z][a-z]+( [A-Z][a-z]+)?$/);
  }
});

test('ink follows a finger along the stroke and blots far away from it', () => {
  const path = Array.from({ length: 20 }, (_, i) => ({ x: 50, y: 15 + i * 4 }));
  assert.deepEqual(post.trace(path, -1, path[0], path[19]), { at: 19, blot: false }, 'one quick swipe draws the line');
  assert.equal(post.trace(path, -1, path[19], path[19]).at, -1, 'the end is not the start');
  const half = post.trace(path, -1, path[0], path[8]);
  assert.ok(half.at >= 8 && half.at < 13); assert.equal(post.trace(path, half.at, path[8], { x: 5, y: 47 }).blot, true);
  assert.equal(post.trace(path, half.at, path[8], { x: 60, y: 50 }).blot, false, 'a small wobble is fine');
  for (const [id, strokes] of Object.entries(post.letters)) for (const d of strokes) assert.match(d, /^M[\d .]+[A-Z]/, id);
});

test('typed words finish the sentence their clip says', () => {
  const said = Object.fromEntries([...wh.clips, ...JSON.parse(readFileSync('lib/learning/front-desk-audio.json', 'utf8')).clips].map((c) => [c.id, c]));
  for (const t of post.typedWords) { assert.equal(said[t.clip].text, post.typedSentence(t)); assert.equal(said[t.clip].approval, 'approved', t.clip); assert.equal(post.roundClip({ kind: 'spelling', typed: t }), said[t.clip].path); }
});

test('Music Room shows: every line names its move, every label is in its picture', () => {
  for (const c of music.chants) { assert.equal(new Set(c.lines.map((l) => l.move)).size, 4); for (const l of c.lines) assert.match(l.text.toLowerCase(), new RegExp(`\\b${l.move}\\b`)); }
  for (const s of music.stories) {
    assert.equal(s.pages.length, 4); assert.ok(s.feel.fits.every((f) => s.feel.choices.includes(f)) && s.feel.fits.length < s.feel.choices.length);
    for (const p of s.pages) if (p.label) { assert.ok(p.things.includes(p.label), p.id); assert.ok(p.said.includes(p.label)); assert.ok(existsSync('public' + music.labelClip(p)), p.id); }
  }
  let last = null;
  for (let seed = 1; seed <= SEEDS; seed++) {
    const show = music.createShow(seeded(seed * 7919), last);
    assert.deepEqual(show.map((r) => r.kind), ['chant', 'chant', 'chant', 'chant', 'perform', 'things', 'things', 'feelings', 'things', 'order', 'like']);
    const order = show.find((r) => r.kind === 'order');
    assert.notDeepEqual(order.cards.map((c) => c.id), music.inOrder(order.cards).map((c) => c.id), 'never already in order');
    if (last) { assert.notEqual(show[4].chant.id, last[4].chant.id); assert.notEqual(show[10].story.id, last[10].story.id); }
    last = show;
  }
});

test('Lost and Found: tags have one right setting and the machine makes what they say', () => {
  const every = (lists) => lists.reduce((all, list) => all.flatMap((a) => list.map((x) => [...a, x])), [[]]);
  for (const t of lost.tags) {
    const right = every(lost.dials(t)).filter((set) => !lost.clash(t, set) && assertSame(lost.make(t, set), t.want));
    assert.deepEqual(right, [[...t.picks]], t.id);
    assert.notDeepEqual(lost.dials(t).map((d) => d[0]), [...t.picks], 'never already right');
  }
  const socks = lost.tags.find((t) => t.id === 'socks');
  assert.equal(lost.clash(socks, ['socks', 'is', 'green']), 'verb'); assert.equal(lost.make(socks, ['sock', 'is', 'green']).count, 1);
  assert.equal(lost.clash(lost.tags[0], ['a', 'umbrella']), 'article');
});
function assertSame(a, b) { return JSON.stringify([a.kind, a.colour, a.size, a.count]) === JSON.stringify([b.kind, b.colour, b.size, b.count]); }

test('Lost and Found tidy-ups are fair for many seeds', () => {
  for (const f of lost.finds) assert.ok(f.text.endsWith(lost.spotWords(f.spot) + '.') && f.text.includes(f.thing), f.id);
  for (const o of lost.owned) assert.equal(o.text, `This is ${lost.owners.find((x) => x.id === o.owner).word} ${o.thing}.`);
  for (let seed = 1; seed <= SEEDS; seed++) {
    const day = lost.createTidyUp(seeded(seed * 7919)), of = (k) => day.filter((r) => r.kind === k);
    assert.deepEqual(day.map((r) => r.kind), ['find', 'find', 'find', 'where', 'where', 'tag', 'tag', 'tag', 'tag', 'owner', 'owner', 'owner', 'owner']);
    assert.deepEqual(of('find').map((r) => r.find.spot.split('-')[0]).sort(), ['in', 'on', 'under']);
    for (const r of of('find')) { assert.equal(Object.keys(r.silly).length, 5); assert.ok(!Object.values(r.silly).includes(r.find.thing)); }
    assert.notEqual(of('where')[0].spot.split('-')[0], of('where')[1].spot.split('-')[0]); assert.notEqual(of('where')[0].where.id, of('where')[1].where.id);
    assert.equal(new Set(of('tag').map((r) => r.tag.id)).size, 4); assert.equal(new Set(of('owner').map((r) => r.owned.owner)).size, 4);
    for (const r of day) assert.ok(lost.roundClip(r), JSON.stringify(r));
  }
});

for (const [room, lib] of [['post-room', post], ['music-room', music], ['lost-and-found', lost]]) test(`${room}: every new clip says its words, and the files match the list`, () => {
  const byId = Object.fromEntries(lib.clips.map((c) => [c.id, c]));
  assert.deepEqual(Object.keys(byId).sort(), Object.keys(lib.clipTexts).sort());
  for (const [id, text] of Object.entries(lib.clipTexts)) {
    assert.equal(byId[id].text, text, id);
    assert.equal(createHash('sha256').update(readFileSync(`public${byId[id].path}`)).digest('hex'), byId[id].sha256, id);
    assert.ok(byId[id].duration > 0.4 && byId[id].duration < 6, `${id} lasts ${byId[id].duration}s`);
  }
  assert.equal(readdirSync(`public/audio/${room}`).filter((f) => f.endsWith('.wav')).length, Object.keys(lib.clipTexts).length);
  assert.match(readFileSync('scripts/validate-curriculum-release.mjs', 'utf8'), new RegExp(`'${room}'`), 'the release gate checks this room');
});

test('the new rooms never use the microphone or camera, and are in both apps and the activity list', () => {
  const list = readFileSync('components/learning/curriculum-pages.tsx', 'utf8');
  for (const [slug, path] of [['post-room', 'postRoomPath'], ['music-room', 'musicRoomPath'], ['lost-and-found', 'lostAndFoundPath']]) {
    assert.doesNotMatch(readFileSync(`components/learning/wobbly-hotel/${slug}-game.tsx`, 'utf8'), /getUserMedia|MediaRecorder|SpeechRecognition/);
    for (const base of ['learning/malaysia/curriculum', 'games/kurikulum']) assert.ok(existsSync(`app/${base}/primary/tahun-1/bahasa-inggeris/${slug}/page.tsx`));
    assert.match(list, new RegExp(`href:${path}\\}`));
  }
  assert.doesNotMatch(readFileSync('components/learning/wobbly-hotel/hotel-map.tsx', 'utf8'), /Coming soon|Akan datang/);
});

test('the new rooms keep their own progress and leave older progress as it was', () => {
  const store = memory();
  // Saved before these rooms opened.
  store.setItem(wh.HOTEL_STORAGE_KEY, '{"version":1,"keys":["service","desk","breakfast"],"shifts":4,"bestStars":3,"lastGuest":"bird","service":{"words":{"correct":4,"tries":5}},"desk":{"visits":1,"bestStars":1,"segments":{}},"breakfast":{"visits":2,"bestStars":2,"segments":{"menu":{"correct":3,"tries":4}}}}');
  const one = { correct: 1, tries: 2 };
  wh.recordPost({ stars: 3, segments: { letters: one, names: one, spelling: one, messages: one } }, store);
  wh.recordMusic({ stars: 2, segments: { chant: one, things: one, feelings: one, order: one } }, store);
  const p = wh.recordLost({ stars: 1, segments: { places: one, tags: one, owners: one } }, store);
  assert.deepEqual(p.keys, ['service', 'desk', 'breakfast', 'post', 'music', 'lost']); assert.equal(p.lastGuest, 'bird');
  assert.equal(p.shifts, 4); assert.deepEqual(p.service.words, { correct: 4, tries: 5 }); assert.deepEqual(p.breakfast.segments.menu, { correct: 3, tries: 4 });
  assert.deepEqual(p.post.segments.names, one); assert.deepEqual(p.music.segments.order, one); assert.deepEqual(p.lost.segments.tags, one);
  assert.deepEqual(wh.readHotelProgress(store), p); assert.deepEqual(wh.hotelTotals(p), { visits: 10, stars: 12 });
  for (const r of wh.rooms) assert.ok(wh.roomReport(r.id, p).visits > 0, r.id);
});
