import { KedaiGuliPage } from '@/components/learning/matematik/matematik-pages';
import { kedaiGuliPath } from '@/lib/learning/matematik';
import { createEducationalMetadata } from '@/lib/seo';

export const metadata = createEducationalMetadata({ title: 'Kedai Guli: Nombor hingga 100, Tahun 1 | Zalea Studio', description: 'Permainan Matematik Tahun 1: isi pesanan guli dalam puluh dan sa, banding dan susun nombor hingga 100, dan cari ikatan nombor hingga 18. Percuma.', path: kedaiGuliPath });
export default function Page() { return <KedaiGuliPage />; }
