import assert from 'node:assert/strict';
import test from 'node:test';
import { createRequire } from 'node:module';
import { mkdtempSync, readFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { spawnSync } from 'node:child_process';

const output = mkdtempSync(join(tmpdir(), 'zalea-daily-routine-'));
const compile = spawnSync(process.execPath, ['node_modules/typescript/bin/tsc', 'lib/games/daily-routine.ts', 'lib/games/registry.ts', '--rootDir', 'lib', '--module', 'commonjs', '--target', 'es2022', '--outDir', output, '--esModuleInterop', '--skipLibCheck'], { encoding: 'utf8' });
if (compile.status !== 0) throw Error(compile.stdout + compile.stderr);
const require = createRequire(import.meta.url);
const m = require(join(output, 'games/daily-routine.js'));
const { gameRegistry } = require(join(output, 'games/registry.js'));
const { pictureIds } = require(join(output, 'games/town-things.js'));
process.on('exit', () => rmSync(output, { recursive: true, force: true }));
const seeded = (seed) => () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };

const permutations = (items) => items.length < 2 ? [items] : items.flatMap((x, i) => permutations([...items.slice(0, i), ...items.slice(i + 1)]).map((rest) => [x, ...rest]));
const all = m.partsOfDay.flatMap((part) => m.routineRounds[part]);
const orders = all.filter((round) => round.kind === 'order');

test('every part of the day has four ordering jobs and two fixes, with drawn pictures', () => {
  for (const part of m.partsOfDay) {
    const kinds = m.routineRounds[part].map((r) => r.kind);
    assert.equal(kinds.filter((k) => k === 'order').length, 4, part); assert.equal(kinds.filter((k) => k === 'fix').length, 2, part);
    assert.equal(new Set(m.planChoices[part].map((s) => s.text)).size, 8);
  }
  assert.equal(new Set(all.map((round) => round.id)).size, all.length);
  for (const round of all) {
    const steps = round.steps ?? round.choices;
    assert.equal(new Set(steps.map((s) => s.text)).size, steps.length, round.id);
    for (const s of steps) { assert.ok(pictureIds.includes(s.pic), `${round.id} ${s.pic}`); assert.ok(s.text.length <= 26, s.text); }
  }
});

test('the listed order always works, and only jobs with a flexible note have several answers', () => {
  for (const round of orders) {
    const listed = round.steps.map((_, i) => i), valid = permutations(listed).filter((order) => !m.brokenRule(round, order));
    assert.equal(m.brokenRule(round, listed), null, round.id);
    assert.equal(valid.length > 1, Boolean(round.flexible), `${round.id} has ${valid.length} orders`);
    for (const r of round.rules) assert.ok(r.why.length > 10 && r.before !== r.after, round.id);
  }
});

test('after a mistake, the cards that stay can always be finished correctly', () => {
  for (const round of orders) for (const order of permutations(round.steps.map((_, i) => i))) {
    const broken = m.brokenRule(round, order); if (!broken) continue;
    const kept = order.slice(0, m.keepCount(order, broken)), rest = order.filter((n) => !kept.includes(n));
    assert.ok(kept.length < order.length);
    assert.ok(permutations(rest).some((end) => !m.brokenRule(round, [...kept, ...end])), `${round.id} ${order}`);
  }
});

test('trays are fair: every card is there and an ordering job never starts solved', () => {
  for (let seed = 1; seed < 60; seed++) for (const round of all) {
    const tray = m.trayFor(round, seeded(seed));
    assert.deepEqual(tray.slice().sort(), (round.steps ?? round.choices).map((_, i) => i));
    if (round.kind === 'order') assert.ok(m.brokenRule(round, tray), round.id); else assert.ok(round.choices[round.answer]);
  }
});

test('the game is open in the town, the lists and the sitemap, with no ads', () => {
  const slug = 'daily-routine-builder', entry = gameRegistry.find((g) => g.gameId === slug);
  assert.equal(entry.status, 'available'); assert.equal(entry.route, `/games/life-skills/${slug}`);
  assert.ok(readFileSync('app/sitemap.ts', 'utf8').includes(`'${entry.route}'`));
  const page = readFileSync(`app${entry.route}/page.tsx`, 'utf8');
  const title = /title: '([^']+)'/.exec(page)[1], description = /description: '([^']+)'/.exec(page)[1];
  assert.ok(title.length <= 60, `title ${title.length}`); assert.ok(description.length >= 70 && description.length <= 160, `description ${description.length}`);
  assert.ok(!readFileSync('lib/adsense.ts', 'utf8').includes('/games/life-skills'));
  const source = readFileSync('components/games/daily-routine-game.tsx', 'utf8');
  assert.equal((source.match(/trackEvent\(/g) ?? []).length, 2); assert.doesNotMatch(source + page, /adsbygoogle|AdSlot|AdUnit/);
});
