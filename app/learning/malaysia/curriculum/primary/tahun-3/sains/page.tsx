import { SeaWorldPage } from '@/components/learning/tahun-3/sea-pages';
import { pausPath } from '@/lib/learning/tahun-3';
import { createEducationalMetadata } from '@/lib/seo';

export const metadata = createEducationalMetadata({ title: 'Sains Tahun 3 (KSSR) | Paus Besi | Zalea Studio', description: 'Paus Besi: permainan Sains Tahun 3 KSSR (Semakan 2017), bermula dengan takal. Percuma dan tanpa akaun.', path: pausPath });
export default function Page() { return <SeaWorldPage world="paus" />; }
