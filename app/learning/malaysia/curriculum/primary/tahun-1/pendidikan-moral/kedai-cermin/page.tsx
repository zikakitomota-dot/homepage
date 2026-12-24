import { DayPlacePage } from '@/components/learning/pekan-gebu/gebu-pages';
import { gebuPath } from '@/lib/learning/pekan-gebu';
import { createEducationalMetadata } from '@/lib/seo';

export const metadata = createEducationalMetadata({ title: 'Kedai Cermin: Pendidikan Moral Tahun 1 | Zalea Studio', description: 'Permainan Pendidikan Moral Tahun 1 (SK): kenali diri, jaga kebersihan, urus masa dan berbelanja dengan hemat. Pilih, lihat apa yang berlaku dan cuba lagi. Percuma.', path: gebuPath + '/kedai-cermin' });
export default function Page() { return <DayPlacePage id="cermin" />; }
