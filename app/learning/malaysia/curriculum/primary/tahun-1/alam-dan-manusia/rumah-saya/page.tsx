import { RumahSayaPage } from '@/components/learning/alam/alam-pages';
import { rumahSayaPath } from '@/lib/learning/alam-manusia';
import { createEducationalMetadata } from '@/lib/seo';

export const metadata = createEducationalMetadata({ title: 'Rumah Saya: Tubuh, Deria dan Keluarga Tahun 1 | Zalea Studio', description: 'Misi Rumah Saya untuk Alam dan Manusia Tahun 1 (SK): bahagian tubuh, deria, perubahan diri dan kasih sayang dalam keluarga. Percuma.', path: rumahSayaPath });
export default function Page() { return <RumahSayaPage />; }
