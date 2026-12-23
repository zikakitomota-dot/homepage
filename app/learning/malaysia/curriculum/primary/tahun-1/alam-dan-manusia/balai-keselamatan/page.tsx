import { BalaiKeselamatanPage } from '@/components/learning/alam/alam-pages';
import { balaiKeselamatanPath } from '@/lib/learning/alam-manusia';
import { createEducationalMetadata } from '@/lib/seo';

export const metadata = createEducationalMetadata({ title: 'Balai Keselamatan: Kekal Selamat Tahun 1 | Zalea Studio', description: 'Misi Balai Keselamatan untuk Alam dan Manusia Tahun 1 (SK): situasi selamat, nombor 999, pasukan keselamatan dan maklumat diri. Percuma.', path: balaiKeselamatanPath });
export default function Page() { return <BalaiKeselamatanPage />; }
