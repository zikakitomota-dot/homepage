import test from 'node:test';
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
import { existsSync, mkdtempSync, readFileSync, rmSync } from 'node:fs';
import { join } from 'node:path';
import { tmpdir } from 'node:os';
import { spawnSync } from 'node:child_process';

const out = mkdtempSync(join(tmpdir(), 'zalea-konsert-'));
const compiled = spawnSync(process.execPath, ['node_modules/typescript/bin/tsc', 'lib/learning/pentas-konsert.ts', '--module', 'commonjs', '--moduleResolution', 'node', '--target', 'es2022', '--skipLibCheck', '--outDir', out], { encoding: 'utf8' });
if (compiled.status) throw Error(compiled.stdout + compiled.stderr);
const require = createRequire(import.meta.url);
const pk = require(join(out, 'pentas-konsert.js'));
test.after(() => rmSync(out, { recursive: true, force: true }));

function seeded(s) { return () => (s = (s * 16807) % 2147483647) / 2147483647; }
const memory = () => { const data = new Map(); return { getItem: (k) => data.get(k) ?? null, setItem: (k, v) => data.set(k, v), data }; };

test('three acts use the SP codes the DK names for Aspek Seni Bahasa', () => {
  assert.deepEqual(pk.acts.map((a) => a.id), ['lagu', 'cerita', 'lakonan']);
  assert.deepEqual(pk.acts[0].standards, ['SP 1.1.2', 'SP 3.1.1', 'SP 3.1.2']);
  assert.deepEqual(pk.acts[1].standards, ['SP 2.3.2', 'SP 3.2.2', 'SP 3.2.3']);
  assert.deepEqual(pk.acts[2].standards, ['SP 2.3.3', 'SP 3.2.3']);
  assert.equal(new Set(pk.konsertStandards).size, pk.konsertStandards.length);
  assert.equal(pk.konsertStandards.length, 7);
});

test('every song syllable has a singable note and a beat, and every lyric question matches its song', () => {
  for (const song of pk.songs) {
    assert.equal(song.lines.length, 4, song.id);
    for (const l of song.lines) {
      assert.equal(l.notes.length, l.syllables.length, `${song.id}: ${pk.lineText(l)}`);
      assert.equal(l.beats.length, l.syllables.length);
      assert.ok(l.notes.every((n) => Number.isInteger(n) && n >= 57 && n <= 74), 'notes stay in a child’s singing range');
      assert.ok(l.beats.every((b) => b > 0 && b <= 4));
    }
    const words = song.lines.map(pk.lineText).join(' ');
    for (const q of song.questions) {
      assert.match(q.prompt, /___/);
      assert.ok(words.includes(q.prompt.replace('___', q.answer)), `${song.id}: ${q.prompt}`);
      assert.ok(!q.wrong.includes(q.answer) && new Set(q.wrong).size === q.wrong.length);
    }
  }
  assert.equal(pk.lineText(pk.songs[1].lines[1]), 'Jom kemas sama-sama,');
  assert.equal(pk.lineText(pk.songs[0].lines[0]), 'Ba, bi, bu, baju biru,');
  assert.equal(pk.syllableText('ba~'), 'ba');
  assert.ok(Math.abs(pk.midiToHz(69) - 440) < 1e-9);
});

test('stories have four pictures, three questions, two acting lines and a polite reply', () => {
  const feelingIds = pk.feelings.map((f) => f.id);
  for (const s of pk.stories) {
    assert.equal(s.panels.length, 4, s.id);
    for (const p of s.panels) {
      assert.match(p.text, /^[A-Z].*[.!”]$/, p.text);
      assert.ok(p.people.length >= 1 && p.people.length <= 2);
      assert.ok(p.people.every((x) => x.who in pk.characters && feelingIds.includes(x.feeling)));
    }
    assert.equal(s.questions.length, 3);
    for (const q of [...s.questions, s.reply]) assert.ok(q.wrong.length === 2 && !q.wrong.includes(q.answer), q.prompt);
    assert.equal(s.lines.length, 2);
    assert.ok(s.lines.every((l) => feelingIds.includes(l.feeling) && l.who in pk.characters));
    assert.notEqual(s.lines[0].feeling, s.lines[1].feeling, 'the two lines practise different feelings');
    assert.ok(/Terima kasih/.test(s.reply.answer));
  }
});

test('a show mixes song and story, shuffles choices and never shows the pictures already in order', () => {
  for (let seed = 1; seed < 300; seed++) {
    const show = pk.createShow(seeded(seed));
    assert.notDeepEqual(show.order, [0, 1, 2, 3]);
    assert.deepEqual([...show.order].sort(), [0, 1, 2, 3]);
    for (const q of [...show.songQuestions, ...show.storyQuestions, show.reply]) {
      assert.equal(q.choices.length, 3);
      assert.deepEqual([...q.choices].sort(), [q.answer, ...q.wrong].sort());
    }
  }
  for (let seed = 1; seed < 50; seed++) {
    const show = pk.createShow(seeded(seed), { song: 'suku-kata', story: 'bola-ali' });
    assert.equal(show.song.id, 'jom-kemas');
    assert.equal(show.story.id, 'pokok-kavin');
  }
  assert.deepEqual([0, 1, 2, 3, 9].map(pk.konsertStars), [3, 2, 2, 1, 1]);
});

test('progress is cleaned on read and stays on the device', () => {
  const store = memory();
  assert.equal(pk.readKonsertProgress(store).shows, 0);
  const acts = { lagu: { correct: 2, tries: 3 }, cerita: { correct: 3, tries: 4 }, lakonan: { correct: 3, tries: 3 } };
  pk.recordShow({ stars: 2, song: 'suku-kata', story: 'bola-ali', acts, performed: true, adultWatched: true }, store);
  const p = pk.recordShow({ stars: 3, song: 'jom-kemas', story: 'pokok-kavin', acts, performed: false, adultWatched: true }, store);
  assert.equal(p.shows, 2); assert.equal(p.bestStars, 3);
  assert.deepEqual(p.acts.lagu, { correct: 4, tries: 6 });
  assert.equal(p.performed, 1); assert.equal(p.adultWatched, 1, 'a watcher only counts when the child acted');
  assert.equal(p.lastSong, 'jom-kemas');
  const bad = pk.parseKonsertProgress(JSON.stringify({ version: 1, shows: -3, bestStars: 9, lastSong: 'x', lastStory: 'bola-ali', acts: { lagu: { correct: 5, tries: 2 } }, performed: 2, adultWatched: 7 }));
  assert.equal(bad.shows, 0); assert.equal(bad.bestStars, 0); assert.equal(bad.lastSong, null); assert.equal(bad.lastStory, 'bola-ali');
  assert.deepEqual(bad.acts.lagu, { correct: 0, tries: 0 }); assert.equal(bad.adultWatched, 2);
  store.setItem(pk.KONSERT_STORAGE_KEY, '{oops'); assert.equal(pk.readKonsertProgress(store).shows, 0);
});

test('page, route, sitemap, Radio Kata and the Tahun 1 list all include Pentas Konsert', () => {
  const route = 'app/learning/malaysia/curriculum/primary/tahun-1/bahasa-melayu/pentas-konsert/page.tsx';
  assert.ok(existsSync(route));
  assert.match(readFileSync(route, 'utf8'), /createEducationalMetadata/);
  assert.match(readFileSync('app/sitemap.ts', 'utf8'), /konsertRoutes\.map/);
  assert.match(readFileSync('lib/learning/radio-kata.ts', 'utf8'), /game: \{ title: 'Pentas Konsert', route: konsertPath/);
  assert.match(readFileSync('components/learning/curriculum-pages.tsx', 'utf8'), /href=\{konsertPath\}/);
  const game = readFileSync('components/learning/radio-kata/pentas-konsert-game.tsx', 'utf8');
  assert.match(game, /lang="ms"/);
  assert.doesNotMatch(game, /getUserMedia|MediaRecorder/, 'no microphone or camera');
  assert.match(readFileSync('components/learning/radio-kata/pentas-konsert-page.tsx', 'utf8'), /bukan penerbitan atau pengesahan rasmi/);
});
