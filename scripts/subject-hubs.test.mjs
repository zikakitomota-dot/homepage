import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';

const read = (path) => readFileSync(path, 'utf8');
const registry = read('lib/games/registry.ts');
const slugs = (subject) => [...registry.matchAll(new RegExp(`subjectId: '${subject}'.*?gameId: '([^']+)'.*?status: 'available'`, 'g'))].map((match) => match[1]);

test('every Maths, Science, Geography, Logic and Life Skills game has its own place in its hub scene', () => {
  for (const [subject, file, count] of [['science', 'nature-camp', 8], ['geography', 'world-map-hub', 6], ['logic', 'puzzle-box-hub', 8], ['mathematics', 'workshop', 11], ['life-skills', 'town', 8], ['art-music', 'carousel', 4]]) {
    const games = slugs(subject); const source = read(`components/games/${file}.tsx`);
    assert.equal(games.length, count, subject);
    for (const slug of games) assert.ok(source.includes(`'${slug}'`), `${subject}: ${slug}`);
  }
});

test('each subject page shows its own hub', () => {
  for (const [subject, hub] of [['english', 'StoryLibrary'], ['math', 'WorkshopHub'], ['science', 'NatureCamp'], ['geography', 'WorldMapHub'], ['logic', 'PuzzleBoxHub'], ['life-skills', 'TownHub'], ['art-music', 'CarouselHub']]) assert.ok(read(`app/games/${subject}/page.tsx`).includes(`<${hub} `), subject);
});

test('the map picture exists and stays small', () => {
  assert.ok(existsSync('public/images/games/world-map.svg'));
  assert.ok(read('public/images/games/world-map.svg').length < 100_000);
});

test('subject pages open straight on the games, with the reading folded away for grown-ups', () => {
  const shell = read('components/games/subject-page.tsx'), band = shell.slice(shell.indexOf('<section className="sp-hero"'), shell.indexOf('</section>'));
  assert.doesNotMatch(band, /\{intro\}|badge|Start playing|<p[ >]/); assert.ok(shell.indexOf('{intro}') > shell.indexOf('<GoodToKnow title="For grown-ups">'));
  for (const subject of ['english', 'math', 'science', 'geography', 'logic', 'life-skills', 'art-music']) {
    const page = read(`app/games/${subject}/page.tsx`);
    assert.doesNotMatch(page, /badges=|<GoodToKnow|learning path/, subject); assert.match(page, /<Fold title="/, subject);
  }
});
