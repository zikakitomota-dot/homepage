import { MarkasAdiwiraPage } from '@/components/learning/alam/alam-pages';
import { markasAdiwiraPath } from '@/lib/learning/alam-manusia';
import { createEducationalMetadata } from '@/lib/seo';

export const metadata = createEducationalMetadata({ title: 'Markas Adiwira: Selesaikan Masalah Tahun 1 | Zalea Studio', description: 'Misi akhir Kampung Adiwira untuk Alam dan Manusia Tahun 1 (SK): cari masalah harian, susun langkah dan rancang pentas keluarga. Percuma.', path: markasAdiwiraPath });
export default function Page() { return <MarkasAdiwiraPage />; }
