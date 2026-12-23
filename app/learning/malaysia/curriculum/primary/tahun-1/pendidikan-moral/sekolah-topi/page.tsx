import { SekolahTopiPage } from '@/components/learning/pekan-gebu/gebu-pages';
import { sekolahTopiPath } from '@/lib/learning/pekan-gebu';
import { createEducationalMetadata } from '@/lib/seo';

export const metadata = createEducationalMetadata({ title: 'Sekolah Topi: Pendidikan Moral Tahun 1 | Zalea Studio', description: 'Permainan Pendidikan Moral Tahun 1 (SK): jaga kemudahan dan kebersihan sekolah, hormati warga sekolah dan patuhi peraturan. Pilih, lihat apa yang berlaku dan cuba lagi. Percuma.', path: sekolahTopiPath });
export default function Page() { return <SekolahTopiPage />; }
