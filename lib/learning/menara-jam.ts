// Menara Jam (Clock Tower): Pulau Nombor, topic 5.0 Masa.
// Limits from the Dokumen Kurikulum: whole hours only, never minutes; morning, midday, afternoon and night; one
// Gregorian calendar page. The calendar is the real one for CALENDAR_YEAR.
import { bi, type Bi } from './lang';
import type { BusLevel } from './matematik';
import { between, pick, range, sample, shuffle, threeChoices, type Rand } from './rand';

export const jamLevels: readonly { level: BusLevel; name: Bi; detail: Bi; standards: string[] }[] = [
  { level: 1, name: bi('Putar jarum jam', 'Turn the clock'), detail: bi('Masa dalam jam', 'Time in hours'), standards: ['5.1.1'] },
  { level: 2, name: bi('Matahari bergerak', 'The moving sun'), detail: bi('Pagi, tengah hari, petang, malam', 'Morning, midday, afternoon, night'), standards: ['5.1.2'] },
  { level: 3, name: bi('Buka kalendar', 'Open the calendar'), detail: bi('Tarikh, hari dan bulan', 'Dates, days and months'), standards: ['5.2.1'] },
];

const hourMs = ['', 'satu', 'dua', 'tiga', 'empat', 'lima', 'enam', 'tujuh', 'lapan', 'sembilan', 'sepuluh', 'sebelas', 'dua belas'];
const hourEn = ['', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten', 'eleven', 'twelve'];
/** Any whole number of hours as a clock number, 1 to 12. */
export const onClock = (n: number) => ((((n - 1) % 12) + 12) % 12) + 1;
export const oclock = (h: number): Bi => bi(`pukul ${h}`, `${h} o’clock`);
const oclockWords = (h: number): Bi => bi(`pukul ${hourMs[h]}`, `${hourEn[h]} o’clock`);

export type Part = 'pagi' | 'tengah' | 'petang' | 'malam';
export const parts: readonly Part[] = ['pagi', 'tengah', 'petang', 'malam'];
export const partName: Record<Part, Bi> = { pagi: bi('pagi', 'morning'), tengah: bi('tengah hari', 'midday'), petang: bi('petang', 'afternoon'), malam: bi('malam', 'night') };
export type ActId = 'bangun' | 'sarapan' | 'sekolah' | 'makan' | 'kebun' | 'bola' | 'malam' | 'tidur';
/** at: hour of the day, used for ordering only. Times that people name in two ways (1 o'clock, 7 o'clock) are left out. */
export const acts: Record<ActId, { name: Bi; at: number; part: Part }> = {
  bangun: { name: bi('Bangun tidur', 'Wake up'), at: 6, part: 'pagi' }, sarapan: { name: bi('Sarapan', 'Breakfast'), at: 8, part: 'pagi' }, sekolah: { name: bi('Belajar di sekolah', 'Learn at school'), at: 10, part: 'pagi' },
  makan: { name: bi('Makan tengah hari', 'Lunch'), at: 12, part: 'tengah' }, kebun: { name: bi('Siram pokok', 'Water the plants'), at: 15, part: 'petang' }, bola: { name: bi('Main bola', 'Play football'), at: 17, part: 'petang' },
  malam: { name: bi('Makan malam', 'Dinner'), at: 20, part: 'malam' }, tidur: { name: bi('Tidur', 'Go to sleep'), at: 21, part: 'malam' },
};
export const actHour = (id: ActId) => onClock(acts[id].at);
/** "8 pagi", "8 in the morning". */
export const actTime = (id: ActId): Bi => { const { part } = acts[id], h = actHour(id); return bi(`${h} ${partName[part].ms}`, part === 'tengah' ? `${h} midday` : part === 'malam' ? `${h} at night` : `${h} in the ${partName[part].en}`); };

export const CALENDAR_YEAR = 2027;
export const days: readonly Bi[] = [bi('Ahad', 'Sunday'), bi('Isnin', 'Monday'), bi('Selasa', 'Tuesday'), bi('Rabu', 'Wednesday'), bi('Khamis', 'Thursday'), bi('Jumaat', 'Friday'), bi('Sabtu', 'Saturday')];
/** Short names for the top of the calendar. */
export const dayShort: Record<'ms' | 'en', readonly string[]> = { ms: ['Ahd', 'Isn', 'Sel', 'Rab', 'Kha', 'Jum', 'Sab'], en: ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'] };
export const months: readonly Bi[] = [bi('Januari', 'January'), bi('Februari', 'February'), bi('Mac', 'March'), bi('April', 'April'), bi('Mei', 'May'), bi('Jun', 'June'), bi('Julai', 'July'), bi('Ogos', 'August'), bi('September', 'September'), bi('Oktober', 'October'), bi('November', 'November'), bi('Disember', 'December')];
/** month: 0 to 11. */
export const daysIn = (month: number, year = CALENDAR_YEAR) => new Date(Date.UTC(year, month + 1, 0)).getUTCDate();
export const weekday = (month: number, date: number, year = CALENDAR_YEAR) => new Date(Date.UTC(year, month, date)).getUTCDay();
export const datesOn = (month: number, day: number) => range(1, daysIn(month)).filter((d) => weekday(month, d) === day);
export const fullDate = (month: number, date: number): Bi => bi(`${date} ${months[month].ms}`, `${date} ${months[month].en}`);

export type EventId = 'lahir' | 'kelah' | 'sukan' | 'kucing';
export const eventName: Record<EventId, Bi> = { lahir: bi('hari lahir Aina', 'Aina’s birthday'), kelah: bi('hari berkelah', 'the picnic'), sukan: bi('hari sukan', 'sports day'), kucing: bi('hari mandikan kucing', 'cat bath day') };
export type Page = { month: number; events: { id: EventId; date: number }[] };

export type JamRound =
  | { kind: 'putar'; code: '5.1.1'; say: 'angka' | 'perkataan' | 'selepas' | 'sebelum'; start: number; answer: number }
  | { kind: 'baca'; code: '5.1.1'; hour: number; choices: number[] }
  | { kind: 'waktu'; code: '5.1.2'; act: ActId; answer: Part }
  | { kind: 'susun'; code: '5.1.2'; order: ActId[]; cards: ActId[] }
  | { kind: 'tarikh'; code: '5.2.1'; page: Page; answer: number }
  | { kind: 'acara'; code: '5.2.1'; page: Page; event: EventId; answer: number; choices: number[] }
  | { kind: 'pertama'; code: '5.2.1'; page: Page; day: number; answer: number }
  | { kind: 'bilang'; code: '5.2.1'; page: Page; day: number; answer: number; choices: number[] }
  | { kind: 'bulan'; code: '5.2.1'; page: Page; next: boolean; answer: number; choices: number[] };
export const ROUNDS_PER_VISIT = 5;

function turnRound(say: 'angka' | 'perkataan' | 'selepas' | 'sebelum', answer: number, rand: Rand): JamRound {
  const start = say === 'selepas' ? onClock(answer - 1) : say === 'sebelum' ? onClock(answer + 1) : onClock(answer + pick([-4, -3, -2, 2, 3, 4], rand));
  return { kind: 'putar', code: '5.1.1', say, start, answer };
}
// Reading the long hand by mistake gives 12, so 12 is offered whenever it is wrong.
const readRound = (hour: number, rand: Rand): JamRound => ({ kind: 'baca', code: '5.1.1', hour, choices: threeChoices(hour, [...(hour === 12 ? [] : [12]), ...shuffle([onClock(hour + 1), onClock(hour - 1)], rand), onClock(hour + 2)], () => true, rand) });
function orderRound(count: number, rand: Rand): JamRound {
  const order = sample(Object.keys(acts) as ActId[], count, rand).sort((a, b) => acts[a].at - acts[b].at);
  let cards = shuffle(order, rand);
  for (let i = 0; i < 20 && cards.every((c, n) => c === order[n]); i++) cards = shuffle(order, rand);
  if (cards.every((c, n) => c === order[n])) cards = order.slice().reverse();
  return { kind: 'susun', code: '5.1.2', order, cards };
}
const partRound = (act: ActId): JamRound => ({ kind: 'waktu', code: '5.1.2', act, answer: acts[act].part });
const threeDays = (day: number, rand: Rand) => shuffle([day, (day + 1) % 7, (day + 6) % 7], rand);

function calendarVisit(rand: Rand): JamRound[] {
  const month = between(rand, 0, 11), last = daysIn(month);
  const dates = sample(range(2, last), 4, rand);
  const page: Page = { month, events: (Object.keys(eventName) as EventId[]).map((id, i) => ({ id, date: dates[i] })).sort((a, b) => a.date - b.date) };
  const event = pick(page.events, rand), [first, many] = sample(range(0, 6), 2, rand);
  const count = datesOn(month, many).length, next = rand() < 0.5, answer = (month + (next ? 1 : 11)) % 12;
  const plain = range(1, last).filter((d) => !dates.includes(d));
  return [
    { kind: 'tarikh', code: '5.2.1', page, answer: pick(plain, rand) },
    { kind: 'acara', code: '5.2.1', page, event: event.id, answer: weekday(month, event.date), choices: threeDays(weekday(month, event.date), rand) },
    { kind: 'pertama', code: '5.2.1', page, day: first, answer: datesOn(month, first)[0] },
    { kind: 'bilang', code: '5.2.1', page, day: many, answer: count, choices: count === 4 ? [3, 4, 5] : [4, 5, 6] },
    { kind: 'bulan', code: '5.2.1', page, next, answer, choices: shuffle([answer, (month + (next ? 11 : 1)) % 12, (month + (next ? 2 : 10)) % 12], rand) },
  ];
}

/** One visit: five rounds. */
export function jamVisit(level: BusLevel, rand: Rand = Math.random): JamRound[] {
  if (level === 1) { const h = sample(range(1, 12), 5, rand); return [turnRound('angka', h[0], rand), readRound(h[1], rand), turnRound('perkataan', h[2], rand), readRound(h[3], rand), turnRound(rand() < 0.5 ? 'selepas' : 'sebelum', h[4], rand)]; }
  if (level === 2) {
    const [a, b, c] = sample(parts, 3, rand).map((p) => pick((Object.keys(acts) as ActId[]).filter((id) => acts[id].part === p), rand));
    return [partRound(a), orderRound(3, rand), partRound(b), orderRound(4, rand), partRound(c)];
  }
  return calendarVisit(rand);
}

export function jamPrompt(r: JamRound): Bi {
  switch (r.kind) {
    case 'putar': {
      if (r.say === 'angka' || r.say === 'perkataan') { const t = r.say === 'angka' ? oclock(r.answer) : oclockWords(r.answer); return bi(`Cicak mahu bangun ${t.ms}. Putar jam, kemudian bunyikan loceng!`, `Gecko wants to wake up at ${t.en}. Turn the clock, then ring the bell!`); }
      const now = oclock(r.start);
      return r.say === 'selepas' ? bi(`Sekarang ${now.ms}. Putar jam ke satu jam selepas itu.`, `It is ${now.en} now. Turn the clock to one hour after that.`) : bi(`Sekarang ${now.ms}. Putar jam ke satu jam sebelum itu.`, `It is ${now.en} now. Turn the clock to one hour before that.`);
    }
    case 'baca': return bi('Pukul berapa sekarang?', 'What time is it?');
    case 'waktu': return bi(`${acts[r.act].name.ms}, pukul ${actHour(r.act)}. Waktu bila?`, `${acts[r.act].name.en}, ${actHour(r.act)} o’clock. What time of day is it?`);
    case 'susun': return bi('Mana yang dahulu? Tekan ikut urutan masa, dari pagi hingga malam.', 'Which comes first? Tap them in order, from morning to night.');
    case 'tarikh': { const d = fullDate(r.page.month, r.answer); return bi(`Tekan ${d.ms} pada kalendar.`, `Tap ${d.en} on the calendar.`); }
    case 'acara': { const e = eventName[r.event]; return bi(`Cari gambar ${e.ms}. Jatuh pada hari apa?`, `Find the picture for ${e.en}. Which day of the week is it on?`); }
    case 'pertama': return bi(`Tekan hari ${days[r.day].ms} yang pertama dalam bulan ini.`, `Tap the first ${days[r.day].en} of the month.`);
    case 'bilang': return bi(`Bulan ini ada berapa hari ${days[r.day].ms}?`, `How many ${days[r.day].en}s are there this month?`);
    case 'bulan': return r.next ? bi(`Bulan apa selepas ${months[r.page.month].ms}?`, `Which month comes after ${months[r.page.month].en}?`) : bi(`Bulan apa sebelum ${months[r.page.month].ms}?`, `Which month comes before ${months[r.page.month].en}?`);
  }
}
/** got: the hour or date the child has just given. */
export function jamHint(r: JamRound, got = 0): Bi {
  switch (r.kind) {
    case 'putar': return bi(`Cicak berdengkur… Jam ini tunjuk pukul ${got}. Lihat jarum yang pendek.`, `Gecko is snoring… This clock says ${got} o’clock. Look at the short hand.`);
    case 'baca': return bi('Cicak menguap. Jarum pendek tunjuk jam. Nombor berapa?', 'Gecko yawns. The short hand shows the hour. Which number is it on?');
    case 'waktu': return bi('Eh, matahari keliru! Bila kamu selalu buat begini?', 'Oh, the sun is confused! When do you usually do this?');
    case 'susun': return bi('Matahari berpusing! Pagi dahulu, kemudian tengah hari, petang dan malam.', 'The sun is dizzy! Morning first, then midday, afternoon and night.');
    case 'tarikh': return bi(`Itu ${got} haribulan. Cari nombor ${r.answer}.`, `That is date number ${got}. Look for the number ${r.answer}.`);
    case 'acara': return bi('Letak jari pada gambar, kemudian naik ke atas sampai nama hari.', 'Put a finger on the picture, then go up to the name of the day.');
    case 'pertama': { const d = days[weekday(r.page.month, got || 1)]; return weekday(r.page.month, got || 1) === r.day ? bi(`Betul, itu hari ${d.ms}. Ada yang lebih awal!`, `Yes, that is a ${d.en}. There is an earlier one!`) : bi(`Itu hari ${d.ms}. Cari di bawah ${days[r.day].ms}.`, `That is a ${d.en}. Look under ${days[r.day].en}.`); }
    case 'bilang': return bi(`Cari ${days[r.day].ms}, kemudian bilang nombor di bawahnya.`, `Find ${days[r.day].en}, then count the numbers under it.`);
    case 'bulan': return bi('Sebut nama bulan kuat-kuat dari Januari!', 'Say the months out loud from January!');
  }
}
export function jamFact(r: JamRound): Bi {
  const cap = (b: Bi) => bi(b.ms[0].toUpperCase() + b.ms.slice(1), b.en[0].toUpperCase() + b.en.slice(1));
  switch (r.kind) {
    case 'putar': case 'baca': {
      const h = r.kind === 'putar' ? r.answer : r.hour;
      if (r.kind === 'putar' && r.say === 'selepas') return bi(`Selepas pukul ${r.start} ialah pukul ${h}`, `After ${r.start} o’clock comes ${h} o’clock`);
      if (r.kind === 'putar' && r.say === 'sebelum') return bi(`Sebelum pukul ${r.start} ialah pukul ${h}`, `Before ${r.start} o’clock comes ${h} o’clock`);
      return bi(`Pukul ${h} = ${oclockWords(h).ms}`, `${h} o’clock = ${oclockWords(h).en}`);
    }
    case 'waktu': return bi(`${acts[r.act].name.ms}: pukul ${actTime(r.act).ms}`, `${acts[r.act].name.en}: ${actTime(r.act).en}`);
    case 'susun': return bi(r.order.map((id) => actTime(id).ms).join(' → '), r.order.map((id) => actTime(id).en).join(' → '));
    case 'tarikh': { const d = fullDate(r.page.month, r.answer), w = days[weekday(r.page.month, r.answer)]; return bi(`${d.ms} ialah hari ${w.ms}`, `${d.en} is a ${w.en}`); }
    case 'acara': { const e = cap(eventName[r.event]), d = fullDate(r.page.month, r.page.events.find((x) => x.id === r.event)!.date), w = days[r.answer]; return bi(`${e.ms}: ${w.ms}, ${d.ms}`, `${e.en}: ${w.en}, ${d.en}`); }
    case 'pertama': { const d = fullDate(r.page.month, r.answer); return bi(`${days[r.day].ms} pertama ialah ${d.ms}`, `The first ${days[r.day].en} is ${d.en}`); }
    case 'bilang': return bi(`Ada ${r.answer} hari ${days[r.day].ms}`, `There are ${r.answer} ${days[r.day].en}s`);
    case 'bulan': { const m = months[r.page.month], a = months[r.answer]; return r.next ? bi(`Selepas ${m.ms} ialah ${a.ms}`, `After ${m.en} comes ${a.en}`) : bi(`Sebelum ${m.ms} ialah ${a.ms}`, `Before ${m.en} comes ${a.en}`); }
  }
}
