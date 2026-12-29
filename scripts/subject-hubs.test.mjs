import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';

const read = (path) => readFileSync(path, 'utf8');
const registry = read('lib/games/registry.ts');
const slugs = (subject) => [...registry.matchAll(new RegExp(`subjectId: '${subject}'.*?gameId: '([^']+)'.*?status: 'available'`, 'g'))].map((match) => match[1]);

test('every Maths, Science, Geography, Logic and Life Skills game has its own place in its hub scene', () => {
  for (const [subject, file, count] of [['science', 'nature-camp', 6], ['geography', 'world-map-hub', 6], ['logic', 'puzzle-box-hub', 7], ['mathematics', 'workshop', 7], ['life-skills', 'town', 5]]) {
    const games = slugs(subject); const source = read(`components/games/${file}.tsx`);
    assert.equal(games.length, count, subject);
    for (const slug of games) assert.ok(source.includes(`'${slug}'`), `${subject}: ${slug}`);
  }
});

test('each subject page shows its own hub', () => {
  for (const [subject, hub] of [['english', 'StoryLibrary'], ['math', 'WorkshopHub'], ['science', 'NatureCamp'], ['geography', 'WorldMapHub'], ['logic', 'PuzzleBoxHub'], ['life-skills', 'TownHub']]) assert.ok(read(`app/games/${subject}/page.tsx`).includes(`<${hub} `), subject);
});

test('the map picture exists and stays small', () => {
  assert.ok(existsSync('public/images/games/world-map.svg'));
  assert.ok(read('public/images/games/world-map.svg').length < 100_000);
});
