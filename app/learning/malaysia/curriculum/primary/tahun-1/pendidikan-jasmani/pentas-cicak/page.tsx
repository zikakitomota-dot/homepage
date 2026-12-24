import { CornerPage } from '@/components/learning/zoo/zoo-pages';
import { zooPath } from '@/lib/learning/zoo-gerak-geri';
import { createEducationalMetadata } from '@/lib/seo';

export const metadata = createEducationalMetadata({ title: 'Pentas Cicak: Pendidikan Jasmani Tahun 1 | Zalea Studio', description: 'Permainan Pendidikan Jasmani Tahun 1 (SK): kiri, kanan dan gerakan empat kiraan macam cermin. Kemudian bangun dan tiru Jojo. Percuma.', path: zooPath + '/pentas-cicak' });
export default function Page() { return <CornerPage id="cicak" />; }
