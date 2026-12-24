import { DayPlacePage } from '@/components/learning/pekan-gebu/gebu-pages';
import { gebuPath } from '@/lib/learning/pekan-gebu';
import { createEducationalMetadata } from '@/lib/seo';

export const metadata = createEducationalMetadata({ title: 'Taman Pompom: Pendidikan Moral Tahun 1 | Zalea Studio', description: 'Permainan Pendidikan Moral Tahun 1 (SK): bercakap dengan sopan, sayangi haiwan dan guna peranti digital dengan baik. Pilih, lihat apa yang berlaku dan cuba lagi. Percuma.', path: gebuPath + '/taman-pompom' });
export default function Page() { return <DayPlacePage id="taman" />; }
