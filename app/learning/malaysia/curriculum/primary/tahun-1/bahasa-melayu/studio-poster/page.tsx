import { StudioPosterPage } from '@/components/learning/radio-kata/studio-poster-page';
import { posterPath } from '@/lib/learning/studio-poster';
import { createEducationalMetadata } from '@/lib/seo';

export const metadata = createEducationalMetadata({ title: 'Studio Poster: Menulis Bahasa Melayu Tahun 1 | Zalea Studio', description: 'Buat poster Radio Kata: lakar corak, tekap huruf dan bina ayat, kemudian cetak dan salin dengan pensel. Aktiviti menulis Bahasa Melayu Tahun 1 (SK), percuma.', path: posterPath });
export default function Page() { return <StudioPosterPage />; }
