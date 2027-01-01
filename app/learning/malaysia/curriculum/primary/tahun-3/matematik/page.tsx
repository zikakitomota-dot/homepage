import { SeaWorldPage } from '@/components/learning/tahun-3/sea-pages';
import { kapalPath } from '@/lib/learning/tahun-3';
import { createEducationalMetadata } from '@/lib/seo';

export const metadata = createEducationalMetadata({ title: 'Matematik Tahun 3 (KSSR) | Kapal Karam | Zalea Studio', description: 'Kapal Karam: permainan Matematik Tahun 3 KSSR (Semakan 2017), bermula dengan perseratus, perpuluhan dan peratus. Percuma dan tanpa akaun.', path: kapalPath });
export default function Page() { return <SeaWorldPage world="kapal" />; }
