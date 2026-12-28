import { DulangDarabPage } from '@/components/learning/kilang-coklat/kilang-pages';
import { dulangPath } from '@/lib/learning/kilang-coklat';
import { createEducationalMetadata } from '@/lib/seo';

export const metadata = createEducationalMetadata({ title: 'Dulang Darab: Darab dan Bahagi Tahun 2 | Zalea Studio', description: 'Permainan Matematik Tahun 2: tarik dulang coklat untuk belajar sifir, darab dengan 10 dan bahagi sama banyak. Percuma, dalam Bahasa Melayu dan Inggeris.', path: dulangPath });
export default function Page() { return <DulangDarabPage />; }
