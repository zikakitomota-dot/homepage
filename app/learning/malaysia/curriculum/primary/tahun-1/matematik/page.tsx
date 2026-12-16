import { MatematikSubjectPage } from '@/components/learning/matematik/matematik-pages';
import { matematikPath } from '@/lib/learning/matematik';
import { createEducationalMetadata } from '@/lib/seo';

export const metadata = createEducationalMetadata({ title: 'Matematik Tahun 1 (KP2027) | Pulau Nombor | Zalea Studio', description: 'Latihan Matematik Tahun 1 KP2027 sambil bermain: tambah dan tolak hingga 30 dan banyak lagi. Percuma, tanpa akaun, dalam Bahasa Melayu.', path: matematikPath });
export default function Page() { return <MatematikSubjectPage />; }
