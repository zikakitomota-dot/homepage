import { KlinikCeriaPage } from '@/components/learning/alam/alam-pages';
import { klinikCeriaPath } from '@/lib/learning/alam-manusia';
import { createEducationalMetadata } from '@/lib/seo';

export const metadata = createEducationalMetadata({ title: 'Klinik Ceria: Kesihatan Diri Tahun 1 | Zalea Studio', description: 'Misi Klinik Ceria untuk Alam dan Manusia Tahun 1 (SK): kebersihan diri, cuci tangan, hidangan makan utama, postur yang betul serta tidur dan rehat. Percuma.', path: klinikCeriaPath });
export default function Page() { return <KlinikCeriaPage />; }
