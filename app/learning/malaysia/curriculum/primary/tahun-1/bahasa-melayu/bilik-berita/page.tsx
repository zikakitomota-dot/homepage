import { BilikBeritaPage } from '@/components/learning/radio-kata/bilik-berita-page';
import { beritaPath } from '@/lib/learning/bilik-berita';
import { createEducationalMetadata } from '@/lib/seo';

export const metadata = createEducationalMetadata({ title: 'Bilik Berita: Membaca Bahasa Melayu Tahun 1 | Zalea Studio', description: 'Jadi pembaca berita! Padankan huruf, gabungkan suku kata dan baca berita pendek. Aktiviti membaca Bahasa Melayu Tahun 1 (SK), percuma dan tanpa akaun.', path: beritaPath });
export default function Page() { return <BilikBeritaPage />; }
