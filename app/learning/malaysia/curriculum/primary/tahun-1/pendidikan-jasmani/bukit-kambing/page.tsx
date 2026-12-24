import { CornerPage } from '@/components/learning/zoo/zoo-pages';
import { zooPath } from '@/lib/learning/zoo-gerak-geri';
import { createEducationalMetadata } from '@/lib/seo';

export const metadata = createEducationalMetadata({ title: 'Bukit Kambing: Pendidikan Jasmani Tahun 1 | Zalea Studio', description: 'Permainan Pendidikan Jasmani Tahun 1 (SK): panaskan dan sejukkan badan, jantung dan minum air. Kemudian bangun dan tiru Jojo. Percuma.', path: zooPath + '/bukit-kambing' });
export default function Page() { return <CornerPage id="kambing" />; }
