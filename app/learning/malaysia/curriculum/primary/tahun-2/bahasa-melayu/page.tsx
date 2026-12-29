import { PustakaPage } from '@/components/learning/perpustakaan/pustaka-pages';
import { pustakaPath } from '@/lib/learning/tahun-2';
import { createEducationalMetadata } from '@/lib/seo';

export const metadata = createEducationalMetadata({ title: 'Bahasa Melayu Tahun 2 (KSSR) | Perpustakaan Ajaib | Zalea Studio', description: 'Perpustakaan Ajaib: sepuluh permainan Bahasa Melayu Tahun 2 KSSR (Semakan 2017), daripada suku kata hingga pantun. Percuma dan tanpa akaun.', path: pustakaPath });
export default function Page() { return <PustakaPage />; }
