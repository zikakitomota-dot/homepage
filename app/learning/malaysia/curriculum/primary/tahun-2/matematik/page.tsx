import { KilangCoklatPage } from '@/components/learning/kilang-coklat/kilang-pages';
import { kilangPath } from '@/lib/learning/tahun-2';
import { createEducationalMetadata } from '@/lib/seo';

export const metadata = createEducationalMetadata({ title: 'Matematik Tahun 2 (KSSR) | Kilang Coklat | Zalea Studio', description: 'Kilang Coklat: sembilan permainan Matematik Tahun 2 KSSR (Semakan 2017), daripada nombor hingga carta palang. Percuma dan tanpa akaun.', path: kilangPath });
export default function Page() { return <KilangCoklatPage />; }
