// Taman Ulat (Caterpillar Garden): Pulau Nombor, topic 6.0 Ukuran Panjang.
// Limits from the Dokumen Kurikulum: first same-sized objects and body units, then centimetres on a ruler, starting at 0
// or at another number; comparing at most three objects. A centimetre here is one gap on the drawn ruler.
import { bi, type Bi } from './lang';
import type { BusLevel } from './matematik';
import { between, pick, range, sample, shuffle, threeChoices, type Rand } from './rand';

export const ulatLevels: readonly { level: BusLevel; name: Bi; detail: Bi; standards: string[] }[] = [
  { level: 1, name: bi('Ukur dengan daun', 'Measure with leaves'), detail: bi('Daun, klip kertas dan jengkal', 'Leaves, paper clips and hand spans'), standards: ['6.1.1', '6.1.2'] },
  { level: 2, name: bi('Ulat di atas pembaris', 'Caterpillar on a ruler'), detail: bi('Baca sentimeter (cm)', 'Read centimetres (cm)'), standards: ['6.2.1', '6.2.2'] },
  { level: 3, name: bi('Siapa paling panjang?', 'Who is the longest?'), detail: bi('Banding hingga tiga', 'Compare up to three'), standards: ['6.2.3'] },
];

/** The drawn ruler, in centimetres. */
export const RULER = 12;
/** The most units the garden bed holds in Level 1. */
export const BED = 9;
export type UnitId = 'daun' | 'klip' | 'pemadam';
export const unitName: Record<UnitId, Bi> = { daun: bi('daun', 'leaves'), klip: bi('klip kertas', 'paper clips'), pemadam: bi('pemadam', 'erasers') };
export const bugs = ['Gebu', 'Lulu', 'Kiki'] as const;

/** One caterpillar on the ruler: where its tail is and how long it is. */
export type Bug = { at: number; len: number };
export type Choice = number | 'sama';
export type UlatRound =
  | { kind: 'susunatur'; code: '6.1.1'; unit: UnitId; answer: number }
  | { kind: 'jengkal'; code: '6.1.1'; small: number; big: number; want: 'banyak' | 'sedikit'; answer: 'adik' | 'ayah' }
  | { kind: 'banding'; code: '6.1.2' | '6.2.3'; unit: UnitId | 'cm'; bugs: Bug[]; want: 'panjang' | 'pendek'; answer: Choice }
  | { kind: 'tumbuh'; code: '6.2.1'; start: number; answer: number }
  | { kind: 'ukur'; code: '6.2.2'; bug: Bug; answer: number; choices: number[] }
  | { kind: 'tinggi'; code: '6.2.3'; heights: number[]; want: 'tinggi' | 'rendah'; answer: number }
  | { kind: 'beza'; code: '6.2.3'; bugs: Bug[]; answer: number; choices: number[] }
  | { kind: 'baris'; code: '6.2.3'; bugs: Bug[]; order: number[] };
export const ROUNDS_PER_VISIT = 5;

const layRound = (unit: UnitId, answer: number): UlatRound => ({ kind: 'susunatur', code: '6.1.1', unit, answer });
function handRound(rand: Rand): UlatRound {
  const big = between(rand, 2, 4), small = big + between(rand, 2, 3), want = rand() < 0.5 ? 'banyak' : 'sedikit';
  return { kind: 'jengkal', code: '6.1.1', small, big, want, answer: want === 'banyak' ? 'adik' : 'ayah' };
}
/** Tails start in different places, so the caterpillar that reaches furthest is not always the longest. */
function compareRound(code: '6.1.2' | '6.2.3', unit: UnitId | 'cm', count: 2 | 3, same: boolean, rand: Rand): UlatRound {
  const room = unit === 'cm' ? RULER : BED, want = rand() < 0.5 ? 'panjang' : 'pendek';
  const first = between(rand, 3, room - 2);
  const lens = same ? [first, first] : sample(range(3, room - 1), count, rand);
  const list = lens.map((len) => ({ at: between(rand, 0, room - len), len }));
  // Equal caterpillars lying side by side would give the answer away.
  if (same && list[0].at === list[1].at) list[1].at = list[1].at ? list[1].at - 1 : 1;
  return { kind: 'banding', code, unit, bugs: list, want, answer: same ? 'sama' : lens.indexOf((want === 'panjang' ? Math.max : Math.min)(...lens)) };
}
function growRound(rand: Rand): UlatRound { const answer = between(rand, 4, RULER), start = pick(range(1, RULER).filter((n) => Math.abs(n - answer) >= 2 && Math.abs(n - answer) <= 5), rand); return { kind: 'tumbuh', code: '6.2.1', start, answer }; }
function readRound(at: number, rand: Rand): UlatRound {
  const len = between(rand, 3, RULER - at), end = at + len;
  // Reading only the end mark is the usual slip when the tail is not at 0, so it is always offered then.
  return { kind: 'ukur', code: '6.2.2', bug: { at, len }, answer: len, choices: threeChoices(len, [...(at ? [end] : []), ...shuffle([len + 1, len - 1], rand)], (n) => n >= 1 && n <= RULER + 1, rand) };
}
function tallRound(rand: Rand): UlatRound {
  const heights = sample(range(6, 19), 3, rand).map((n) => n * 5), want = rand() < 0.5 ? 'tinggi' : 'rendah';
  return { kind: 'tinggi', code: '6.2.3', heights, want, answer: heights.indexOf((want === 'tinggi' ? Math.max : Math.min)(...heights)) };
}
function gapRound(rand: Rand): UlatRound {
  const answer = between(rand, 1, 5), short = between(rand, 3, RULER - answer);
  return { kind: 'beza', code: '6.2.3', bugs: [{ at: 0, len: short + answer }, { at: 0, len: short }], answer, choices: threeChoices(answer, shuffle([answer + 1, answer - 1, answer + 2], rand), (n) => n >= 1, rand).sort((a, b) => a - b) };
}
function lineRound(rand: Rand): UlatRound {
  const lens = sample(range(2, RULER - 1), 3, rand);
  return { kind: 'baris', code: '6.2.3', bugs: lens.map((len) => ({ at: between(rand, 0, RULER - len), len })), order: [0, 1, 2].sort((a, b) => lens[a] - lens[b]) };
}

/** One visit: five rounds. */
export function ulatVisit(level: BusLevel, rand: Rand = Math.random): UlatRound[] {
  if (level === 1) {
    const [a, b, c, d] = shuffle([...(Object.keys(unitName) as UnitId[]), 'daun' as const], rand), [m, n] = sample(range(3, BED), 2, rand);
    return [layRound(a, m), compareRound('6.1.2', c, 2, rand() < 0.3, rand), handRound(rand), layRound(b, n), compareRound('6.1.2', d, 3, false, rand)];
  }
  if (level === 2) { const [p, q] = sample([1, 2, 3, 4, 5], 2, rand); return [growRound(rand), readRound(0, rand), growRound(rand), readRound(p, rand), readRound(q, rand)]; }
  return [compareRound('6.2.3', 'cm', 2, rand() < 0.3, rand), tallRound(rand), gapRound(rand), lineRound(rand), compareRound('6.2.3', 'cm', 3, false, rand)];
}

const count = (n: number, unit: UnitId | 'cm'): Bi => (unit === 'cm' ? bi(`${n} cm`, `${n} cm`) : bi(`${n} ${unitName[unit].ms}`, `${n} ${unitName[unit].en}`));
export function ulatPrompt(r: UlatRound): Bi {
  switch (r.kind) {
    case 'susunatur': return bi(`Gebu panjang berapa ${unitName[r.unit].ms}? Susun dari ekor sampai kepala.`, `How many ${unitName[r.unit].en} long is Gebu? Line them up from tail to head.`);
    case 'jengkal': return r.want === 'banyak' ? bi('Adik dan Ayah mengukur bangku yang sama dengan jengkal. Siapa perlu lebih banyak jengkal?', 'Little Brother and Dad measure the same bench in hand spans. Who needs more hand spans?') : bi('Adik dan Ayah mengukur bangku yang sama dengan jengkal. Siapa perlu kurang jengkal?', 'Little Brother and Dad measure the same bench in hand spans. Who needs fewer hand spans?');
    case 'banding': return r.bugs.length === 2 ? (r.want === 'panjang' ? bi('Ulat mana lebih panjang?', 'Which caterpillar is longer?') : bi('Ulat mana lebih pendek?', 'Which caterpillar is shorter?')) : r.want === 'panjang' ? bi('Ulat mana paling panjang?', 'Which caterpillar is the longest?') : bi('Ulat mana paling pendek?', 'Which caterpillar is the shortest?');
    case 'tumbuh': return bi(`Biar Gebu jadi ${r.answer} cm panjang.`, `Make Gebu ${r.answer} cm long.`);
    case 'ukur': return bi('Berapa sentimeter panjang Gebu?', 'How many centimetres long is Gebu?');
    case 'tinggi': return r.want === 'tinggi' ? bi('Bunga mana paling tinggi? Baca ukurannya.', 'Which flower is the tallest? Read the measurements.') : bi('Bunga mana paling rendah? Baca ukurannya.', 'Which flower is the shortest? Read the measurements.');
    case 'beza': return bi(`${bugs[0]} lebih panjang daripada ${bugs[1]}. Lebih berapa cm?`, `${bugs[0]} is longer than ${bugs[1]}. How many cm longer?`);
    case 'baris': return bi('Perarakan ulat! Tekan dari yang paling pendek hingga paling panjang.', 'Caterpillar parade! Tap them from shortest to longest.');
  }
}
/** got: how many units are laid, or how long Gebu is now. */
export function ulatHint(r: UlatRound, got = 0): Bi {
  switch (r.kind) {
    case 'susunatur': return got < r.answer ? bi('Kepala Gebu belum sampai! Tambah lagi.', 'It doesn’t reach Gebu’s head yet! Add more.') : bi('Oh, terlebih! Gebu tak sepanjang itu.', 'Oh, too many! Gebu isn’t that long.');
    case 'jengkal': return bi('Cuba lihat tangan mereka. Tangan siapa kecil?', 'Look at their hands. Whose hand is small?');
    case 'banding': return bi(r.unit === 'cm' ? 'Hihi, jangan tertipu! Bilang petak di bawah badan ulat.' : `Hihi, jangan tertipu! Bilang ${unitName[r.unit].ms} setiap ulat.`, r.unit === 'cm' ? 'Hee hee, don’t be tricked! Count the squares under each body.' : `Hee hee, don’t be tricked! Count the ${unitName[r.unit].en} for each one.`);
    case 'tumbuh': return got < r.answer ? bi(`Gebu baru ${got} cm. Dia masih lapar!`, `Gebu is only ${got} cm. Still hungry!`) : bi(`Burp! Gebu sudah ${got} cm. Terlebih makan!`, `Burp! Gebu is ${got} cm now. That was too much!`);
    case 'ukur': return r.bug.at ? bi('Ekor Gebu bukan di 0. Lihat, Gebu berundur ke 0!', 'Gebu’s tail is not at 0. Look, Gebu backs up to 0!') : bi('Mula di 0. Baca nombor di hujung kepala Gebu.', 'Start at 0. Read the number at the tip of Gebu’s head.');
    case 'tinggi': return bi('Hati-hati, ada bunga yang berdiri di atas pasu! Baca nombor cm.', 'Careful, some flowers are standing on pots! Read the cm numbers.');
    case 'beza': return bi(`Bilang petak dari hujung ${bugs[1]} ke hujung ${bugs[0]}.`, `Count the squares from the tip of ${bugs[1]} to the tip of ${bugs[0]}.`);
    case 'baris': return bi('Oh, tersalah baris! Bilang petak di bawah setiap ulat.', 'Oh, wrong place in line! Count the squares under each one.');
  }
}
export function ulatFact(r: UlatRound): Bi {
  switch (r.kind) {
    case 'susunatur': { const c = count(r.answer, r.unit); return bi(`Panjang Gebu = ${c.ms}`, `Gebu is ${c.en} long`); }
    case 'jengkal': return bi(`Adik ${r.small} jengkal, Ayah ${r.big} jengkal. Tangan mereka tidak sama besar.`, `Little Brother ${r.small} spans, Dad ${r.big} spans. Their hands are not the same size.`);
    case 'banding': {
      if (r.answer === 'sama') { const c = count(r.bugs[0].len, r.unit); return bi(`Sama panjang: ${c.ms}`, `The same length: ${c.en}`); }
      const line = (l: 'ms' | 'en') => r.bugs.map((b, i) => `${bugs[i]} ${count(b.len, r.unit)[l]}`).join(', ');
      return bi(line('ms'), line('en'));
    }
    case 'tumbuh': return bi(`Dari 0 hingga ${r.answer} ialah ${r.answer} cm`, `From 0 to ${r.answer} is ${r.answer} cm`);
    case 'ukur': return bi(`Dari ${r.bug.at} hingga ${r.bug.at + r.bug.len} ialah ${r.answer} cm`, `From ${r.bug.at} to ${r.bug.at + r.bug.len} is ${r.answer} cm`);
    case 'tinggi': { const h = r.heights[r.answer]; return r.want === 'tinggi' ? bi(`${h} cm paling tinggi`, `${h} cm is the tallest`) : bi(`${h} cm paling rendah`, `${h} cm is the shortest`); }
    case 'beza': return bi(`${r.bugs[0].len} cm lebih ${r.answer} cm daripada ${r.bugs[1].len} cm`, `${r.bugs[0].len} cm is ${r.answer} cm more than ${r.bugs[1].len} cm`);
    case 'baris': { const t = r.order.map((i) => `${r.bugs[i].len} cm`).join(' → '); return bi(t, t); }
  }
}
