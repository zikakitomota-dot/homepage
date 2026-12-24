import { CornerPage } from '@/components/learning/zoo/zoo-pages';
import { zooPath } from '@/lib/learning/zoo-gerak-geri';
import { createEducationalMetadata } from '@/lib/seo';

export const metadata = createEducationalMetadata({ title: 'Sarang Datuk Harimau: Pendidikan Jasmani Tahun 1 | Zalea Studio', description: 'Permainan Pendidikan Jasmani Tahun 1 (SK): main congkak dan permainan tradisional Datuk Harimau. Kemudian bangun dan tiru Jojo. Percuma.', path: zooPath + '/sarang-datuk-harimau' });
export default function Page() { return <CornerPage id="harimau" />; }
