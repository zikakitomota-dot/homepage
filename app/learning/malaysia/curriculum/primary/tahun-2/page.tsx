import { MisiPage } from '@/components/learning/tahun-2/misi-page';
import { misiPath } from '@/lib/learning/tahun-2';
import { createEducationalMetadata } from '@/lib/seo';

export const metadata = { ...createEducationalMetadata({ title: 'Misi Tahun 2: Kurikulum Sekolah Malaysia Tahun 2 | Zalea Studio', description: 'Peta roket Tahun 2 (SK): satu planet bagi setiap subjek. Matematik, Sains, Bahasa Melayu, Bahasa Inggeris, Pendidikan Islam, Moral serta Jasmani dan Kesihatan. Percuma dan tanpa akaun.', path: misiPath, image: null }), robots: { index: false, follow: true } };
export default function Page() { return <MisiPage />; }
