import { JamuanPage } from '@/components/learning/rumah-pokok/tree-pages';
import { jamuanPath } from '@/lib/learning/rumah-pokok';
import { createEducationalMetadata } from '@/lib/seo';

export const metadata = createEducationalMetadata({ title: 'Jamuan Kelip: Adab Makan dan Bantu Keluarga | Pendidikan Islam Tahun 1', description: 'Permainan akhlak Tahun 1 (SK): sambut tetamu dengan sopan, kongsi kuih dan bantu keluarga. Percuma dan tanpa akaun. Penjajaran KP2027 sementara.', path: jamuanPath });
export default function Page() { return <JamuanPage />; }
