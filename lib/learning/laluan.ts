// Laluan Tahun 1: the train-map hub. One station per KP2027 Year 1 SK core subject; each open station leads to
// that subject's world (Radio Kata, The Wobbly Hotel, Pulau Nombor, Kampung Adiwira). The subject list follows the KP2027 Tahun 1 SK structure:
// Sains, Seni and Kesihatan sit inside Alam dan Manusia (Pembelajaran Bersepadu) in Tahap I.
import { bi, type Bi } from './lang';
import { bahasaMelayuPath, malaysiaCurriculumPath } from './curriculum';
import { matematikPath } from './matematik';
import { alamPath } from './alam-manusia';
import { hotelPath } from './wobbly-hotel';
import { pokokPath } from './rumah-pokok';
import { zooPath } from './zoo-gerak-geri';
import { gebuPath } from './pekan-gebu';

export const laluanPath = malaysiaCurriculumPath + '/primary/tahun-1';

export type SubjectId = 'bm' | 'bi' | 'mat' | 'adm' | 'pi' | 'pm' | 'pj';
export type Subject = {
  id: SubjectId;
  name: string; // the subject's official Malay name, the same in both languages
  nameEn: string;
  world?: { name: string; nameEn: string; route: string };
  colour: string;
  /** Where the station sits on the loop, in the 1000 x 560 map box. */
  x: number; y: number; side: 'top' | 'bottom' | 'right';
  note?: Bi;
};

export const subjects: readonly Subject[] = [
  { id: 'bm', name: 'Bahasa Melayu', nameEn: 'Malay Language', world: { name: 'Radio Kata', nameEn: 'Word Radio', route: bahasaMelayuPath }, colour: '#a3361a', x: 220, y: 140, side: 'top' },
  { id: 'bi', name: 'Bahasa Inggeris', nameEn: 'English', world: { name: 'The Wobbly Hotel', nameEn: 'The Wobbly Hotel', route: hotelPath }, colour: '#1f4f8a', x: 500, y: 140, side: 'top' },
  { id: 'mat', name: 'Matematik', nameEn: 'Mathematics', world: { name: 'Pulau Nombor', nameEn: 'Number Island', route: matematikPath }, colour: '#e0a400', x: 780, y: 140, side: 'top' },
  { id: 'adm', name: 'Alam dan Manusia', nameEn: 'Nature and People', world: { name: 'Kampung Adiwira', nameEn: 'Superhero Village', route: alamPath }, colour: '#1d7a43', x: 880, y: 280, side: 'right', note: bi('Pembelajaran Bersepadu', 'Integrated learning') },
  { id: 'pi', name: 'Pendidikan Islam', nameEn: 'Islamic Education', world: { name: 'Rumah Pokok Kelip', nameEn: 'Kelip’s Tree House', route: pokokPath }, colour: '#0f6b5c', x: 780, y: 420, side: 'bottom' },
  { id: 'pm', name: 'Pendidikan Moral', nameEn: 'Moral Education', world: { name: 'Pekan Gebu', nameEn: 'Fluffy Town', route: gebuPath }, colour: '#6b2fb3', x: 500, y: 420, side: 'bottom' },
  { id: 'pj', name: 'Pendidikan Jasmani', nameEn: 'Physical Education', world: { name: 'Zoo Gerak-Geri', nameEn: 'The Copycat Zoo', route: zooPath }, colour: '#d9611f', x: 220, y: 420, side: 'bottom' },
];
export const openSubjects = subjects.filter((s) => s.world);

/** The loop track the stations sit on (same 1000 x 560 box). */
export const LOOP = 'M180 140H820Q880 140 880 200V360Q880 420 820 420H180Q120 420 120 360V200Q120 140 180 140Z';

export type SubjectStamp = { played: boolean; stars: number };
/** Totals for the ticket: subjects played (stamped) and stars collected across the open worlds. */
export function ticket(stamps: Partial<Record<SubjectId, SubjectStamp>>) {
  const list = subjects.map((s) => stamps[s.id]).filter((x): x is SubjectStamp => !!x);
  return { stamped: list.filter((x) => x.played).length, stars: list.reduce((n, x) => n + x.stars, 0), total: subjects.length, open: openSubjects.length };
}
