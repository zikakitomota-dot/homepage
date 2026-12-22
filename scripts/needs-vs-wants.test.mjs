import assert from 'node:assert/strict';
import test from 'node:test';
import { createRequire } from 'node:module';
import { mkdtempSync, readFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { spawnSync } from 'node:child_process';

const output = mkdtempSync(join(tmpdir(), 'zalea-needs-vs-wants-'));
const compile = spawnSync(process.execPath, ['node_modules/typescript/bin/tsc', 'lib/games/needs-vs-wants.ts', 'lib/games/registry.ts', '--rootDir', 'lib', '--module', 'commonjs', '--target', 'es2022', '--outDir', output, '--esModuleInterop', '--skipLibCheck'], { encoding: 'utf8' });
if (compile.status !== 0) throw Error(compile.stdout + compile.stderr);
const require = createRequire(import.meta.url);
const m = require(join(output, 'games/needs-vs-wants.js'));
const { gameRegistry } = require(join(output, 'games/registry.js'));
const { pictureIds } = require(join(output, 'games/town-things.js'));
process.on('exit', () => rmSync(output, { recursive: true, force: true }));
const seeded = (seed) => () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };

test('every market day can be solved, with coins left to choose with', () => {
  assert.equal(m.marketDays.length, 9); assert.equal(new Set(m.marketDays.map((d) => d.id)).size, 9);
  for (const day of m.marketDays) {
    const needs = day.items.filter((i) => i.need), others = day.items.filter((i) => !i.need), basket = needs.map((i) => i.id);
    assert.ok(needs.length >= 2 && others.length >= 2, day.id); assert.equal(new Set(day.items.map((i) => i.id)).size, day.items.length);
    assert.ok(others.some((i) => i.price <= m.coinsLeft(day, basket)), `${day.id}: a treat is possible`);
    assert.ok(m.spent(day, day.items.map((i) => i.id)) > day.coins, `${day.id}: not everything fits`);
    assert.deepEqual(m.missingNeeds(day, basket), []); assert.equal(m.missingNeeds(day, []).length, needs.length);
    for (const i of day.items) { assert.ok(pictureIds.includes(i.id), i.id); assert.ok(i.price >= 1); if (i.need) assert.match(i.note, /\?$/, i.id); }
  }
});

test('some things are a need on one day and a want on another', () => {
  const kinds = (id) => new Set(m.marketDays.flatMap((d) => d.items.filter((i) => i.id === id).map((i) => i.need)));
  for (const id of ['umbrella', 'hat', 'blanket', 'swimsuit']) assert.equal(kinds(id).size, 2, id);
});

test('saving and treating are both praised, and wants are never called wrong', () => {
  const rain = m.marketDays.find((d) => d.id === 'rain');
  assert.equal(m.doneMessage(rain, ['umbrella', 'lunch']), 'You got what today needs and saved 2 coins.');
  assert.equal(m.doneMessage(rain, ['umbrella', 'lunch', 'stickers']), 'You got what today needs first. Then you chose: stickers. You still have 1 coin.');
  assert.equal(m.doneMessage(rain, ['umbrella', 'lunch', 'balloon']), 'You got what today needs first. Then you chose: balloon. You used all your coins.');
  assert.doesNotMatch(JSON.stringify(m.marketDays), /wrong|\bbad\b|waste|greedy/i);
});

test('a week is five different days with every item kept', () => {
  for (let seed = 1; seed < 60; seed++) {
    const week = m.createMarketWeek(seeded(seed)); assert.equal(new Set(week.map((d) => d.id)).size, 5);
    for (const day of week) assert.deepEqual(day.items.map((i) => i.id).sort(), m.marketDays.find((d) => d.id === day.id).items.map((i) => i.id).sort());
  }
});

test('the game is open in the town, the lists and the sitemap, with no ads', () => {
  const slug = 'needs-vs-wants', entry = gameRegistry.find((g) => g.gameId === slug);
  assert.equal(entry.status, 'available'); assert.equal(entry.route, `/games/life-skills/${slug}`);
  assert.ok(readFileSync('app/sitemap.ts', 'utf8').includes(`'${entry.route}'`));
  const page = readFileSync(`app${entry.route}/page.tsx`, 'utf8');
  const title = /title: '([^']+)'/.exec(page)[1], description = /description: '([^']+)'/.exec(page)[1];
  assert.ok(title.length <= 60, `title ${title.length}`); assert.ok(description.length >= 70 && description.length <= 160, `description ${description.length}`);
  assert.ok(!readFileSync('lib/adsense.ts', 'utf8').includes('/games/life-skills'));
  const source = readFileSync('components/games/needs-vs-wants-game.tsx', 'utf8');
  assert.equal((source.match(/trackEvent\(/g) ?? []).length, 2); assert.doesNotMatch(source + page, /adsbygoogle|AdSlot|AdUnit/);
});
