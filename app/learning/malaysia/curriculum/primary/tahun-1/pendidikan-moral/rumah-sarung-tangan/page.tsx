import { DayPlacePage } from '@/components/learning/pekan-gebu/gebu-pages';
import { gebuPath } from '@/lib/learning/pekan-gebu';
import { createEducationalMetadata } from '@/lib/seo';

export const metadata = createEducationalMetadata({ title: 'Rumah Sarung Tangan: Pendidikan Moral Tahun 1 | Zalea Studio', description: 'Permainan Pendidikan Moral Tahun 1 (SK): kongsi kerja rumah, sayangi dan hormati ahli keluarga. Pilih, lihat apa yang berlaku dan cuba lagi. Percuma.', path: gebuPath + '/rumah-sarung-tangan' });
export default function Page() { return <DayPlacePage id="rumah" />; }
