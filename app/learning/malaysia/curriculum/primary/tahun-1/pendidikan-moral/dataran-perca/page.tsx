import { DayPlacePage } from '@/components/learning/pekan-gebu/gebu-pages';
import { gebuPath } from '@/lib/learning/pekan-gebu';
import { createEducationalMetadata } from '@/lib/seo';

export const metadata = createEducationalMetadata({ title: 'Dataran Perca: Pendidikan Moral Tahun 1 | Zalea Studio', description: 'Permainan Pendidikan Moral Tahun 1 (SK): kenali pelbagai bangsa, bahasa, budaya dan kepercayaan di Malaysia. Pilih, lihat apa yang berlaku dan cuba lagi. Percuma.', path: gebuPath + '/dataran-perca' });
export default function Page() { return <DayPlacePage id="dataran" />; }
