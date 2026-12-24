import { CornerPage } from '@/components/learning/zoo/zoo-pages';
import { zooPath } from '@/lib/learning/zoo-gerak-geri';
import { createEducationalMetadata } from '@/lib/seo';

export const metadata = createEducationalMetadata({ title: 'Denai Ular: Pendidikan Jasmani Tahun 1 | Zalea Studio', description: 'Permainan Pendidikan Jasmani Tahun 1 (SK): pandu ular ikut arah dan kenal laluan lurus, zig-zag, berlengkok dan berlingkar. Kemudian bangun dan tiru Jojo. Percuma.', path: zooPath + '/denai-ular' });
export default function Page() { return <CornerPage id="ular" />; }
