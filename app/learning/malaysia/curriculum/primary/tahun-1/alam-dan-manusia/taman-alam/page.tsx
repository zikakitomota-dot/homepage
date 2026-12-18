import { TamanAlamPage } from '@/components/learning/alam/alam-pages';
import { tamanAlamPath } from '@/lib/learning/alam-manusia';
import { createEducationalMetadata } from '@/lib/seo';

export const metadata = createEducationalMetadata({ title: 'Taman Alam: Benda Hidup dan Bukan Hidup Tahun 1 | Zalea Studio', description: 'Misi Taman Alam untuk Alam dan Manusia Tahun 1 (SK): isih benda hidup dan bukan hidup, pilih keperluan asas dan kehendak, serta kenal dan urus perasaan. Percuma.', path: tamanAlamPath });
export default function Page() { return <TamanAlamPage />; }
