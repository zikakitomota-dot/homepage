import { BasSekolahPage } from '@/components/learning/matematik/matematik-pages';
import { basSekolahPath } from '@/lib/learning/matematik';
import { createEducationalMetadata } from '@/lib/seo';

export const metadata = createEducationalMetadata({ title: 'Bas Sekolah: Tambah dan Tolak Tahun 1 | Zalea Studio', description: 'Permainan Matematik Tahun 1: bantu murid naik dan turun bas, kemudian kira. Tambah hingga 30 dan tolak dalam lingkungan 30, percuma.', path: basSekolahPath });
export default function Page() { return <BasSekolahPage />; }
