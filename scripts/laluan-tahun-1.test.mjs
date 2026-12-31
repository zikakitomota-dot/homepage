import test from 'node:test';
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
import { mkdtempSync, readFileSync, rmSync } from 'node:fs';
import { join } from 'node:path';
import { tmpdir } from 'node:os';
import { spawnSync } from 'node:child_process';

// laluan.ts imports its neighbours by relative path, so tsc compiles them together.
const out = mkdtempSync(join(tmpdir(), 'zalea-laluan-'));
const compiled = spawnSync(process.execPath, ['node_modules/typescript/bin/tsc', 'lib/learning/laluan.ts', '--module', 'commonjs', '--moduleResolution', 'node', '--target', 'es2022', '--skipLibCheck', '--resolveJsonModule', '--esModuleInterop', '--outDir', out, '--rootDir', 'lib/learning'], { encoding: 'utf8' });
if (compiled.status) throw Error(compiled.stdout + compiled.stderr);
const require = createRequire(import.meta.url);
const lt = require(join(out, 'laluan.js'));
test.after(() => rmSync(out, { recursive: true, force: true }));

test('the map has the seven KP2027 Year 1 SK subjects, in loop order', () => {
  assert.deepEqual(lt.subjects.map((s) => s.name), ['Bahasa Melayu', 'Bahasa Inggeris', 'Matematik', 'Alam dan Manusia', 'Pendidikan Islam', 'Pendidikan Moral', 'Pendidikan Jasmani']);
  assert.equal(new Set(lt.subjects.map((s) => s.colour)).size, 7);
  for (const s of lt.subjects) assert.ok(s.x >= 0 && s.x <= 1000 && s.y >= 0 && s.y <= 560, s.id);
});

test('open stations lead to the subject worlds', () => {
  assert.deepEqual(lt.openSubjects.map((s) => [s.id, s.world.name, s.world.route]), [
    ['bm', 'Radio Kata', '/learning/malaysia/curriculum/primary/tahun-1/bahasa-melayu'],
    ['bi', 'The Wobbly Hotel', '/learning/malaysia/curriculum/primary/tahun-1/bahasa-inggeris'],
    ['mat', 'Pulau Nombor', '/learning/malaysia/curriculum/primary/tahun-1/matematik'],
    ['adm', 'Kampung Adiwira', '/learning/malaysia/curriculum/primary/tahun-1/alam-dan-manusia'],
    ['pi', 'Rumah Pokok Kelip', '/learning/malaysia/curriculum/primary/tahun-1/pendidikan-islam'],
    ['pm', 'Pekan Gebu', '/learning/malaysia/curriculum/primary/tahun-1/pendidikan-moral'],
    ['pj', 'Zoo Gerak-Geri', '/learning/malaysia/curriculum/primary/tahun-1/pendidikan-jasmani'],
  ]);
  assert.equal(lt.laluanPath, '/learning/malaysia/curriculum/primary/tahun-1');
});

test('the ticket counts stamped subjects and stars', () => {
  assert.deepEqual(lt.ticket({}), { stamped: 0, stars: 0, total: 7, open: 7 });
  assert.deepEqual(lt.ticket({ bm: { played: true, stars: 7 }, mat: { played: false, stars: 0 } }), { stamped: 1, stars: 7, total: 7, open: 7 });
  assert.equal(lt.ticket({ bm: { played: true, stars: 3 }, mat: { played: true, stars: 4 } }).stamped, 2);
});

test('the Tahun 1 page is the train map, and the worlds link back to it', () => {
  const page = readFileSync('app/learning/malaysia/curriculum/primary/tahun-1/page.tsx', 'utf8');
  assert.match(page, /LaluanPage/);
  assert.match(page, /index: false/);
  for (const f of ['components/learning/radio-kata/radio-kata-page.tsx', 'components/learning/matematik/matematik-pages.tsx', 'components/learning/wobbly-hotel/hotel-pages.tsx', 'components/learning/rumah-pokok/tree-pages.tsx', 'components/learning/zoo/zoo-pages.tsx', 'components/learning/pekan-gebu/gebu-pages.tsx']) assert.match(readFileSync(f, 'utf8'), /<BackLink to="laluan" \/>/, f);
  assert.match(readFileSync('components/learning/back-link.tsx', 'utf8'), /laluan: \{ href: laluanPath/);
  const map = readFileSync('components/learning/laluan/train-map.tsx', 'utf8');
  assert.match(map, /prefers-reduced-motion/);
  assert.match(readFileSync('components/learning/laluan/laluan-page.tsx', 'utf8'), /bukan penerbitan atau pengesahan rasmi/);
});
