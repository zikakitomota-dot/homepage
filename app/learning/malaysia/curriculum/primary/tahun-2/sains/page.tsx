import { MakmalCiptaPage } from '@/components/learning/makmal-cipta/makmal-pages';
import { makmalPath } from '@/lib/learning/tahun-2';
import { createEducationalMetadata } from '@/lib/seo';

export const metadata = createEducationalMetadata({ title: 'Sains Tahun 2 (KSSR) | Makmal Cipta | Zalea Studio', description: 'Makmal Cipta: sepuluh permainan Sains Tahun 2 KSSR (Semakan 2017), daripada litar elektrik hingga kitar air. Percuma dan tanpa akaun.', path: makmalPath });
export default function Page() { return <MakmalCiptaPage />; }
