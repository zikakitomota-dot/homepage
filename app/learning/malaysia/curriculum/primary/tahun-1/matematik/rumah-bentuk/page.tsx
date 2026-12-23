import { RumahBentukPage } from '@/components/learning/matematik/matematik-pages';
import { rumahBentukPath } from '@/lib/learning/matematik';
import { createEducationalMetadata } from '@/lib/seo';

export const metadata = createEducationalMetadata({ title: 'Rumah Bentuk: Bentuk 2D, Tahun 1 | Zalea Studio', description: 'Permainan Matematik Tahun 1: kenal segi empat sama, segi empat tepat, segi tiga dan bulatan, sambung pola dan cari bentuk dalam gambar. Percuma.', path: rumahBentukPath });
export default function Page() { return <RumahBentukPage />; }
