import { SelamPage } from '@/components/learning/tahun-3/sea-pages';
import { selamPath } from '@/lib/learning/tahun-3';
import { createEducationalMetadata } from '@/lib/seo';

export const metadata = { ...createEducationalMetadata({ title: 'Selaman Tahun 3: Kurikulum Sekolah Malaysia Tahun 3 | Zalea Studio', description: 'Peta bawah laut Tahun 3 (SK): satu tempat bagi setiap subjek. Matematik dan Sains sudah dibuka. Percuma dan tanpa akaun.', path: selamPath, image: null }), robots: { index: false, follow: true } };
export default function Page() { return <SelamPage />; }
