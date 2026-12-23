import { MenaraTinjauPage } from '@/components/learning/alam/alam-pages';
import { menaraTinjauPath } from '@/lib/learning/alam-manusia';
import { createEducationalMetadata } from '@/lib/seo';

export const metadata = createEducationalMetadata({ title: 'Menara Tinjau: Cahaya dan Mercu Tanda Tahun 1 | Zalea Studio', description: 'Misi Menara Tinjau untuk Alam dan Manusia Tahun 1 (SK): sumber cahaya, kraf cahaya dan mercu tanda di Malaysia dan luar negara. Percuma.', path: menaraTinjauPath });
export default function Page() { return <MenaraTinjauPage />; }
