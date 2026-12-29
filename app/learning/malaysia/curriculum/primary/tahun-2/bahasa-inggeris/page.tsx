import { BigTopPage } from '@/components/learning/big-top/bigtop-pages';
import { sarkasPath } from '@/lib/learning/tahun-2';
import { createEducationalMetadata } from '@/lib/seo';

export const metadata = createEducationalMetadata({ title: 'Bahasa Inggeris Tahun 2 (KSSR) | The Big Top | Zalea Studio', description: 'The Big Top: sepuluh permainan Bahasa Inggeris Tahun 2 KSSR (Semakan 2017), daripada fonik hingga menulis ayat. Percuma dan tanpa akaun.', path: sarkasPath });
export default function Page() { return <BigTopPage />; }
