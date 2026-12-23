import { TamanUlatPage } from '@/components/learning/matematik/matematik-pages';
import { tamanUlatPath } from '@/lib/learning/matematik';
import { createEducationalMetadata } from '@/lib/seo';

export const metadata = createEducationalMetadata({ title: 'Taman Ulat: Ukuran Panjang, Tahun 1 | Zalea Studio', description: 'Permainan Matematik Tahun 1: ukur ulat dengan daun dan pembaris, baca sentimeter dan banding hingga tiga objek. Percuma.', path: tamanUlatPath });
export default function Page() { return <TamanUlatPage />; }
