import { CornerPage } from '@/components/learning/zoo/zoo-pages';
import { zooPath } from '@/lib/learning/zoo-gerak-geri';
import { createEducationalMetadata } from '@/lib/seo';

export const metadata = createEducationalMetadata({ title: 'Kolam Anjing Laut: Pendidikan Jasmani Tahun 1 | Zalea Studio', description: 'Permainan Pendidikan Jasmani Tahun 1 (SK): cara membaling, menangkap dan menendang bola. Kemudian bangun dan tiru Jojo. Percuma.', path: zooPath + '/kolam-anjing-laut' });
export default function Page() { return <CornerPage id="anjing-laut" />; }
