import { ZooPage } from '@/components/learning/zoo/zoo-pages';
import { zooPath } from '@/lib/learning/zoo-gerak-geri';
import { createEducationalMetadata } from '@/lib/seo';

export const metadata = createEducationalMetadata({ title: 'Pendidikan Jasmani Tahun 1 (KP2027) | Zoo Gerak-Geri | Zalea Studio', description: 'Zoo Gerak-Geri: aktiviti Pendidikan Jasmani Tahun 1 (SK) mengikut KP2027. Teka gaya haiwan, kemudian bangun dan tiru. Percuma dan tanpa akaun.', path: zooPath });
export default function Page() { return <ZooPage />; }
