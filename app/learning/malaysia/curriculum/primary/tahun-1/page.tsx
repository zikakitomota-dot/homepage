import { LaluanPage } from '@/components/learning/laluan/laluan-page';
import { createEducationalMetadata } from '@/lib/seo';
import { laluanPath } from '@/lib/learning/laluan';

export const metadata = { ...createEducationalMetadata({ title: 'Laluan Tahun 1: Kurikulum Sekolah Malaysia Tahun 1 | Zalea Studio', description: 'Peta kereta api Tahun 1 (SK): satu stesen bagi setiap subjek. Masuk ke Radio Kata untuk Bahasa Melayu dan Pulau Nombor untuk Matematik. Percuma dan tanpa akaun.', path: laluanPath, image: null }), robots: { index: false, follow: true } };
export default function Page() { return <LaluanPage />; }
