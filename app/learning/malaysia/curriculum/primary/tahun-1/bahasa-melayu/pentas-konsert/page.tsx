import { PentasKonsertPage } from '@/components/learning/radio-kata/pentas-konsert-page';
import { konsertPath } from '@/lib/learning/pentas-konsert';
import { createEducationalMetadata } from '@/lib/seo';

export const metadata = createEducationalMetadata({ title: 'Pentas Konsert: Seni Bahasa Melayu Tahun 1 | Zalea Studio', description: 'Persembahan tiga babak Radio Kata: nyanyi lagu dan lengkapkan lirik, baca dan susun cerita, kemudian berlakon dengan perasaan. Aktiviti seni bahasa Bahasa Melayu Tahun 1 (SK), percuma.', path: konsertPath });
export default function Page() { return <PentasKonsertPage />; }
