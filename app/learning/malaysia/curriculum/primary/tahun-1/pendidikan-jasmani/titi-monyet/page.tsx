import { CornerPage } from '@/components/learning/zoo/zoo-pages';
import { zooPath } from '@/lib/learning/zoo-gerak-geri';
import { createEducationalMetadata } from '@/lib/seo';

export const metadata = createEducationalMetadata({ title: 'Titi Monyet: Pendidikan Jasmani Tahun 1 | Zalea Studio', description: 'Permainan Pendidikan Jasmani Tahun 1 (SK): beza gerakan yang berpindah tempat dengan gerakan di tempat sendiri. Kemudian bangun dan tiru Jojo. Percuma.', path: zooPath + '/titi-monyet' });
export default function Page() { return <CornerPage id="monyet" />; }
